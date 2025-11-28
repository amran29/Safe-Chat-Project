import db from '../database/db';
import { Message, MessageWithUser } from '../models/types';

export class MessageRepository {
  // إنشاء رسالة جديدة
  async create(message: Partial<Message>): Promise<MessageWithUser> {
    // 1. إدخال الرسالة
    const [newMessage] = await db<Message>('messages').insert(message).returning('*');

    // 2. جلب بيانات المرسل لإرجاعها فوراً (للـ Real-time)
    const user = await db('users').where('id', message.user_id).first();

    return {
      ...newMessage,
      sender_name: user.name,
      sender_avatar: user.avatar,
    };
  }

  // جلب الرسائل (Pagination)
  async findLatest(limit: number, offset: number): Promise<MessageWithUser[]> {
    return db('messages')
      .join('users', 'messages.user_id', 'users.id') // دمج مع جدول المستخدمين لجلب الأسماء
      .select(
        'messages.*',
        'users.name as sender_name',
        'users.avatar as sender_avatar'
      )
      .whereNull('messages.deleted_at') // شرط: عدم جلب الرسائل المحذوفة
      .orderBy('messages.created_at', 'desc') // الأحدث أولاً
      .limit(limit)
      .offset(offset);
  }

  // البحث عن رسالة بالـ ID (للتحقق من الملكية قبل الحذف)
  async findById(id: string): Promise<Message | undefined> {
    return db<Message>('messages').where({ id }).first();
  }

  async update(id: string, content: string): Promise<MessageWithUser | undefined> {
    const [updatedMessage] = await db('messages')
      .where({ id })
      .update({ content, updated_at: new Date() }) // نحدث المحتوى والوقت
      .returning('*');
    
    // نحتاج لإعادة بيانات المستخدم مع الرسالة المحدثة
    if (updatedMessage) {
        const user = await db('users').where('id', updatedMessage.user_id).first();
        return {
            ...updatedMessage,
            sender_name: user.name,
            sender_avatar: user.avatar,
        };
    }
    return undefined;
  }

  // الحذف المنطقي (Soft Delete)
  async softDelete(id: string): Promise<void> {
    await db('messages')
      .where({ id })
      .update({ deleted_at: new Date() }); // نحدث تاريخ الحذف فقط ولا نحذف السجل
  }
}