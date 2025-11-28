import { Request, Response } from 'express';
import { MessageRepository } from '../repositories/message.repository';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { canDeleteMessage } from '../services/message.policy';
import { z } from 'zod';

export class MessageController {
  // ✅ 1. تعريف المتغير هنا ضروري جداً
  private messageRepo: MessageRepository;

  // ✅ 2. الكونستركتور الذي يقبل الحقن (مهم للاختبارات)
  constructor(repo?: MessageRepository) {
    this.messageRepo = repo || new MessageRepository();
  }
  
  // GET /api/messages
  async getMessages(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const messages = await this.messageRepo.findLatest(limit, offset);
      
      res.json({
        data: messages,
        page: page,
        nextPage: messages.length === limit ? page + 1 : null
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch messages' });
    }
  }

  // POST /api/messages
  async sendMessage(req: Request, res: Response) {
    try {
      const user = (req as AuthenticatedRequest).user!;
      
      const schema = z.object({
        content: z.string().min(1, "Message content cannot be empty"),
      });
      
      const { content } = schema.parse(req.body);

      const newMessage = await this.messageRepo.create({
        content,
        user_id: user.userId,
      });

      const io = req.app.get('io');
      if (io) {
        io.emit('new_message', newMessage);
      }

      res.status(201).json(newMessage);
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Failed to send message' });
    }
  }

  // PUT /api/messages/:id (✅ دالة التعديل الجديدة)
  async updateMessage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = (req as AuthenticatedRequest).user!;
      const { content } = req.body;

      if (!content) return res.status(400).json({ error: "Content is required" });

      // استخدام this.messageRepo هنا يتطلب تعريفه في أعلى الكلاس
      const message = await this.messageRepo.findById(id);
      if (!message) return res.status(404).json({ error: 'Message not found' });

      // التحقق من الملكية
      if (!canDeleteMessage(user.userId, message.user_id)) {
        return res.status(403).json({ error: 'You can only edit your own messages' });
      }

      const updatedMsg = await this.messageRepo.update(id, content);
      
      // إبلاغ الجميع بالتعديل عبر السوكت
      const io = req.app.get('io');
      if (io) io.emit('message_updated', updatedMsg);

      res.json(updatedMsg);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to update message' });
    }
  }

  // DELETE /api/messages/:id
  async deleteMessage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = (req as AuthenticatedRequest).user!;

      const message = await this.messageRepo.findById(id);
      if (!message) return res.status(404).json({ error: 'Message not found' });

      if (!canDeleteMessage(user.userId, message.user_id)) {
        return res.status(403).json({ error: 'You can only delete your own messages' });
      }

      await this.messageRepo.softDelete(id);
      
      const io = req.app.get('io');
      if (io) io.emit('message_deleted', { id });

      res.json({ message: 'Message deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete message' });
    }
  }
}