import { db } from '@/shared/model';
import { updateNode } from '../lib/nodeFactories';

export function runNodesWorker({ intervalMs }: { intervalMs: number }) {
  safeInterval(intervalMs, () => db.nodes.updateAll(updateNode));
}

export function safeInterval(ms: number, fn: () => unknown) {
  // eslint-disable-next-line @typescript-eslint/no-misused-promises
  setTimeout(async () => {
    await fn();
    safeInterval(ms, fn);
  }, ms);
}
