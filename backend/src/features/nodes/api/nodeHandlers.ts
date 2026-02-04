import type { Request, Response } from 'express';
import { orderBy } from 'lodash-es';
import type { Node } from '@/shared/model';
import { db } from '@/shared/model';

export function getNodes(req: Request, res: Response<{ items: Node[] }>) {
  res.json({ items: orderBy(db.nodes.findAll(), 'name') });
}
