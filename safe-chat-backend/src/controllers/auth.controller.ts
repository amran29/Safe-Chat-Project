import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { z } from 'zod'; // مكتبة تحقق قوية

const authService = new AuthService();

export class AuthController {
  // دالة تسجيل الدخول
  async login(req: Request, res: Response) {
    try {
      // 1. التحقق من المدخلات (Validation)
      const schema = z.object({
        idToken: z.string().min(1, "Google Token is required"),
      });
      
      const { idToken } = schema.parse(req.body);

      // 2. استدعاء الخدمة
      const result = await authService.loginWithGoogle(idToken);

      // 3. الرد بالنجاح
      res.json(result);
    } catch (error: any) {
      console.error(error);
      res.status(400).json({ error: error.message || 'Login failed' });
    }
  }
}