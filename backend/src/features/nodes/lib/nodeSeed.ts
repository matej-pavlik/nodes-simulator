import { times } from 'lodash-es';
import { db } from '@/shared/model';
import { generateNode } from './nodeFactories';

export function seedNodes({ count }: { count: number }) {
  times(count, generateNode).forEach(db.nodes.save);
}
