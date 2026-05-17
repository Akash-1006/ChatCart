import prisma from '../lib/prisma';

export const simulateIncomingMessage = async (orgId: string, platformId: string, text: string) => {
  let subscriber = await prisma.subscriber.findUnique({
    where: { platformId_organizationId: { platformId, organizationId: orgId } }
  });

  if (!subscriber) {
    subscriber = await prisma.subscriber.create({
      data: {
        platformId,
        organizationId: orgId,
        firstName: 'Mock',
        lastName: 'User'
      }
    });
  }

  await prisma.message.create({
    data: {
      text,
      direction: 'INBOUND',
      subscriberId: subscriber.id
    }
  });

  console.log(`Received message from ${platformId}: ${text}`);
  // Logic to trigger automation flow would go here
};
