export interface User {
  id: string;
  google_id: string;
  email: string;
  name: string;
  avatar?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Message {
  id: string;
  content: string;
  user_id: string;
  created_at?: Date;
  deleted_at?: Date | null;
}

// واجهة لبيانات الرسالة عند عرضها (تتضمن بيانات المرسل)
export interface MessageWithUser extends Message {
  sender_name: string;
  sender_avatar: string;
}