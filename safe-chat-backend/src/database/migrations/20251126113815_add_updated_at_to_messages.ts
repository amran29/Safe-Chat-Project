import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  // نضيف عمود updated_at لجدول messages
  await knex.schema.table('messages', (table) => {
    table.timestamp('updated_at').nullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  // التراجع: حذف العمود
  await knex.schema.table('messages', (table) => {
    table.dropColumn('updated_at');
  });
}