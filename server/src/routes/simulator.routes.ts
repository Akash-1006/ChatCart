import { Router } from 'express';
import { simulateIncomingMessage } from '../simulator/webhook';
const router = Router();

router.post('/incoming', async (req, res) => {
  const { orgId, platformId, text } = req.body;
  await simulateIncomingMessage(orgId, platformId, text);
  res.json({ status: 'success' });
});

export default router;
