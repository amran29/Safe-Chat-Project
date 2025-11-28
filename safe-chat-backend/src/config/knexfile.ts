import type { Knex } from "knex";
import * as dotenv from "dotenv"; // تعديل هنا
import * as path from "path";     // تعديل هنا

// تعديل مسار قراءة ملف .env لأنه أصبح في المجلد الأعلى بمرحلتين
dotenv.config({ path: path.join(__dirname, "../../.env") });

const config: { [key: string]: Knex.Config } = {
  development: {
    client: "pg",
    connection: process.env.DATABASE_URL,
    migrations: {
      // نخرج من config ثم ندخل database/migrations
      directory: path.join(__dirname, "../database/migrations"),
      extension: "ts"
    },
    seeds: {
      directory: path.join(__dirname, "../database/seeds"),
      extension: "ts"
    }
  }
};

export default config;