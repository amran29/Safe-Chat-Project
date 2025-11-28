import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// واجهة مخصصة لتوسيع نوع Request ليشمل بيانات المستخدم
export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // 1. جلب التوكن من الهيدر (Authorization: Bearer <TOKEN>)
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // نأخذ الجزء الثاني بعد كلمة Bearer

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    // 2. التحقق من التوكن
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    
    // 3. إرفاق بيانات المستخدم بالطلب لنستخدمها لاحقاً
    (req as AuthenticatedRequest).user = decoded as { userId: string; email: string };
    
    next(); // السماح بالمرور
  } catch (err) {
    return res.status(403).json({ error: 'Forbidden: Invalid token' });
  }
};