import { Router } from 'express';
import { MessageController } from '../controllers/message.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const messageController = new MessageController();

// جميع هذه الروابط محمية
router.use(authMiddleware);

router.get('/', (req, res) => messageController.getMessages(req, res));
router.post('/', (req, res) => messageController.sendMessage(req, res));
router.delete('/:id', (req, res) => messageController.deleteMessage(req, res));
router.put('/:id', (req, res) => messageController.updateMessage(req, res));

export default router;