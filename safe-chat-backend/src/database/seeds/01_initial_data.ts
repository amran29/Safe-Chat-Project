import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // 1. حذف البيانات القديمة
    await knex("messages").del();
    await knex("users").del();

    // 2. إضافة مستخدمين وهميين
    // بما أننا نستخدم UUID أوتوماتيكي، سنستخدم returning لجلب الـ IDs
    const users = await knex("users").insert([
        {
            google_id: "google_123",
            email: "test1@example.com",
            name: "Ahmed Ali",
            avatar: "https://via.placeholder.com/150"
        },
        {
            google_id: "google_456",
            email: "test2@example.com",
            name: "Sarah Smith",
            avatar: "https://via.placeholder.com/150"
        }
    ]).returning("id");

    const user1_id = users[0].id;
    const user2_id = users[1].id;

    // 3. إضافة رسائل وهمية
    await knex("messages").insert([
        { content: "مرحباً، هل التطبيق يعمل؟", user_id: user1_id },
        { content: "نعم، الباك اند يعمل بنجاح!", user_id: user2_id },
        { content: "رسالة محذوفة", user_id: user1_id, deleted_at: knex.fn.now() } // تجربة الحذف المنطقي
    ]);
}