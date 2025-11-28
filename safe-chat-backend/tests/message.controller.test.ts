import { MessageController } from '../src/controllers/message.controller';
import { MessageRepository } from '../src/repositories/message.repository';
import { Request, Response } from 'express';
import db from '../src/database/db';

describe('MessageController', () => {
  let controller: MessageController;
  let mockReq: any;
  let mockRes: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  afterAll(async () => {
    await db.destroy();
  });

  beforeEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();

    controller = new MessageController();

    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnThis();
    mockRes = {
      status: statusMock,
      json: jsonMock,
    };
  });

  // 1. اختبار الإرسال (موجود سابقاً)
  it('should create a message and return 201', async () => {
    mockReq = {
      body: { content: 'Hello World' },
      user: { userId: '123', email: 'test@test.com' },
      app: { get: jest.fn() }
    };

    jest.spyOn(MessageRepository.prototype, 'create')
        .mockResolvedValue({ id: '1', content: 'Hello World' } as any);

    await controller.sendMessage(mockReq as Request, mockRes as Response);

    expect(statusMock).toHaveBeenCalledWith(201);
    expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({
        content: 'Hello World'
    }));
  });

  // 2. اختبار التحقق من المحتوى (موجود سابقاً)
  it('should return 400 if content is missing', async () => {
    mockReq = {
      body: {}, 
      user: { userId: '123' },
    };

    await controller.sendMessage(mockReq as Request, mockRes as Response);

    expect(statusMock).toHaveBeenCalledWith(400);
  });

  // 3. اختبار الجلب (موجود سابقاً)
  it('should return messages list', async () => {
      mockReq = { query: { page: '1' } };
      
      jest.spyOn(MessageRepository.prototype, 'findLatest')
        .mockResolvedValue([]);

      await controller.getMessages(mockReq as Request, mockRes as Response);
      
      expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({
          data: [],
          page: 1
      }));
  });

  // ✅ 4. اختبار التعديل (جديد)
  it('should update a message successfully', async () => {
    mockReq = { 
      params: { id: 'msg_1' },
      body: { content: 'Updated Text' },
      user: { userId: 'user_1' }, // المستخدم الحالي
      app: { get: jest.fn() } 
    };

    // محاكاة أن الرسالة موجودة وتعود لنفس المستخدم
    jest.spyOn(MessageRepository.prototype, 'findById')
      .mockResolvedValue({ id: 'msg_1', user_id: 'user_1', content: 'Old' } as any);

    // محاكاة عملية التحديث
    jest.spyOn(MessageRepository.prototype, 'update')
      .mockResolvedValue({ id: 'msg_1', content: 'Updated Text' } as any);

    await controller.updateMessage(mockReq as Request, mockRes as Response);

    expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({
        content: 'Updated Text'
    }));
  });

  // ✅ 5. اختبار الحذف (جديد)
  it('should delete a message successfully', async () => {
    mockReq = { 
      params: { id: 'msg_1' },
      user: { userId: 'user_1' }, 
      app: { get: jest.fn() } 
    };

    // محاكاة أن الرسالة موجودة
    jest.spyOn(MessageRepository.prototype, 'findById')
      .mockResolvedValue({ id: 'msg_1', user_id: 'user_1' } as any);

    // محاكاة الحذف
    jest.spyOn(MessageRepository.prototype, 'softDelete')
      .mockResolvedValue(undefined);

    await controller.deleteMessage(mockReq as Request, mockRes as Response);

    expect(jsonMock).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Message deleted successfully'
    }));
  });

  // ✅ 6. اختبار منع حذف رسالة شخص آخر (Security Test)
  it('should prevent deleting others messages', async () => {
    mockReq = { 
      params: { id: 'msg_1' },
      user: { userId: 'hacker_user' }, // مستخدم دخيل
    };

    // الرسالة تعود لـ owner_user
    jest.spyOn(MessageRepository.prototype, 'findById')
      .mockResolvedValue({ id: 'msg_1', user_id: 'owner_user' } as any);

    await controller.deleteMessage(mockReq as Request, mockRes as Response);

    expect(statusMock).toHaveBeenCalledWith(403); // Forbidden
  });

  // ✅ 7. اختبار التعامل مع أخطاء السيرفر (لرفع التغطية)
  it('should return 500 if database fails', async () => {
    mockReq = { query: { page: '1' } };
    
    // نجبر الـ Repository على رمي خطأ
    jest.spyOn(MessageRepository.prototype, 'findLatest')
      .mockRejectedValue(new Error('Database Connection Error'));

    await controller.getMessages(mockReq as Request, mockRes as Response);
    
    // نتوقع أن السيرفر يرد برقم 500 ولا ينهار
    expect(statusMock).toHaveBeenCalledWith(500);
  });

});