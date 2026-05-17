import { Router } from 'express';
import { getSubscribers, getMessages, sendMessage } from '../controllers/subscriber.controller';
import { authenticate } from '../middleware/auth';
const router = Router();
router.get('/:orgId', authenticate, getSubscribers);
router.get('/messages/:subscriberId', authenticate, getMessages);
router.post('/messages/:subscriberId', authenticate, sendMessage);
export default router;
