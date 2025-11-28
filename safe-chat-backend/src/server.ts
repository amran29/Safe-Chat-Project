import express from 'express';
import http from 'http'; // نحتاجه لربط socket.io
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';

// استيراد المسارات
import authRoutes from './routes/auth.routes';
import messageRoutes from './routes/message.routes';

dotenv.config({ path: '../.env' }); // تأكد من المسار حسب مكان تشغيلك (أو اتركه .env إذا كان يقرأ بشكل صحيح)

const app = express();
const PORT = process.env.PORT || 3000;

// إنشاء سيرفر HTTP لدمجه مع Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // في الإنتاج، ضع رابط تطبيق Flutter أو الويب هنا
    methods: ["GET", "POST"]
  }
});

// تخزين io داخل التطبيق لنستخدمه في الـ Controllers
app.set('io', io);

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

// Socket.io Connection Logic
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Root Route
app.get('/', (req, res) => {
  res.send('Safe Chat API is running with Socket.io! 🚀');
});

// تشغيل السيرفر (نستخدم server.listen وليس app.listen)
server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});