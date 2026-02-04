import { runNodesWorker, seedNodes } from '@/features/nodes';
import { env } from '@/shared/config';
import app from './app';

seedNodes({ count: 50 });
runNodesWorker({ intervalMs: 1000 });

app.listen(env.SERVER_PORT, () => {
  console.log(`App listening on http://localhost:${String(env.SERVER_PORT)}`);
});
