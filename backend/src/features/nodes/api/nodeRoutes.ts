import { Router } from 'express';
import { getNodes } from './nodeHandlers';

const nodesRouter = Router();

nodesRouter.get('/', getNodes);

export default nodesRouter;
