import type { Node } from './entities';
import { createRepository } from '../lib/repository';

// NOTE: Database simulation for demonstration purposes
export const db = {
  nodes: createRepository<Node>(),
};
