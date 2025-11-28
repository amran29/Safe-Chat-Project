import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  // تفعيل إضافة UUID في البوستجريس (للحماية والأمان)
  await knex.raw('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

  // 1. إنشاء جدول المستخدمين Users
  await knex.schema.createTable("users", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("uuid_generate_v4()")); // معرف مشفر
    table.string("google_id").unique().notNullable(); // معرف جوجل
    table.string("email").unique().notNullable();
    table.string("name").notNullable();
    table.string("avatar"); // صورة البروفايل
    table.timestamps(true, true); // created_at, updated_at
  });

  // 2. إنشاء جدول الرسائل Messages
  await knex.schema.createTable("messages", (table) => {
    table.uuid("id").primary().defaultTo(knex.raw("uuid_generate_v4()"));
    table.text("content").notNullable(); // محتوى الرسالة
    
    // الربط مع جدول المستخدمين
    table
      .uuid("user_id")
      .references("id")
      .inTable("users")
      .onDelete("CASCADE"); // لو حذفنا المستخدم تحذف رسائله
      
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("deleted_at").nullable(); // Soft Delete (مهم جداً حسب الطلب)
  });
}

export async function down(knex: Knex): Promise<void> {
  // الترتيب العكسي عند الحذف
  await knex.schema.dropTableIfExists("messages");
  await knex.schema.dropTableIfExists("users");
}