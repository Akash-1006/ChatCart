import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../lib/prisma';

export const getSubscribers = async (req: AuthRequest, res: Response) => {
  const { orgId } = req.params;
  const subscribers = await prisma.subscriber.findMany({
    where: { organizationId: orgId },
    include: { tags: true }
  });
  res.json(subscribers);
};

export const getMessages = async (req: AuthRequest, res: Response) => {
  const { subscriberId } = req.params;
  const messages = await prisma.message.findMany({
    where: { subscriberId },
    orderBy: { createdAt: 'asc' }
  });
  res.json(messages);
};

export const sendMessage = async (req: AuthRequest, res: Response) => {
  const { subscriberId } = req.params;
  const { text, mediaUrl } = req.body;
  const message = await prisma.message.create({
    data: {
      text,
      mediaUrl,
      direction: 'OUTBOUND',
      subscriberId
    }
  });
  // In a real app, this would trigger the FB/IG API call
  res.json(message);
};
