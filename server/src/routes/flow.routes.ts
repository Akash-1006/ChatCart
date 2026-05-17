import { Router } from 'express';
import { getFlows, saveFlow } from '../controllers/flow.controller';
import { authenticate } from '../middleware/auth';
const router = Router();
router.get('/:orgId', authenticate, getFlows);
router.post('/:orgId', authenticate, saveFlow);
export default router;
