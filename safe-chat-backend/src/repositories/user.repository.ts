import db from '../database/db';
import { User } from '../models/types';

export class UserRepository {
  // البحث عن مستخدم بواسطة معرف جوجل (لتسجيل الدخول)
  async findByGoogleId(googleId: string): Promise<User | undefined> {
    return db<User>('users').where({ google_id: googleId }).first();
  }

  // البحث عن مستخدم بواسطة الـ ID
  async findById(id: string): Promise<User | undefined> {
    return db<User>('users').where({ id }).first();
  }

  // إنشاء مستخدم جديد
  async create(user: Partial<User>): Promise<User> {
    const [newUser] = await db<User>('users').insert(user).returning('*');
    return newUser;
  }
}