import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../lib/prisma';

export const getFlows = async (req: AuthRequest, res: Response) => {
  const { orgId } = req.params;
  const flows = await prisma.flow.findMany({ where: { organizationId: orgId } });
  res.json(flows);
};

export const saveFlow = async (req: AuthRequest, res: Response) => {
  const { orgId } = req.params;
  const { id, name, nodes, edges } = req.body;
  if (id) {
    const flow = await prisma.flow.update({
      where: { id },
      data: { name, nodes, edges }
    });
    return res.json(flow);
  }
  const flow = await prisma.flow.create({
    data: { name, nodes, edges, organizationId: orgId }
  });
  res.json(flow);
};
