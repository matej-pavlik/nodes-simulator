import { faker } from '@faker-js/faker';
import request from 'supertest';
import { describe, expect, test, vi } from 'vitest';
import app from '@/app/app'; // TODO Should not be allowed to import from higher layer
import { db } from '@/shared/model';
import { generateNode } from '../lib/nodeFactories';
import { runNodesWorker } from '../workers/nodeWorkers';

describe('Get nodes', () => {
  test('Gets nodes and updates them periodically', async () => {
    const url = '/api/nodes/';
    const nodes = [
      { ...generateNode(), name: 'Worker Node Alpha' },
      { ...generateNode(), name: 'Worker Node Beta' },
      { ...generateNode(), name: 'Worker Node Gamma' },
    ];
    nodes.forEach(db.nodes.save);
    vi.useFakeTimers();
    faker.seed([4, 5]);
    runNodesWorker({ intervalMs: 1000 });
    const expected = {
      items: nodes,
    };

    const res = await request(app).get(url).send();

    expect(res.body).toEqual(expected);

    await vi.advanceTimersByTimeAsync(1050);
    const resTimeElapsed = await request(app).get(url).send();

    expect(resTimeElapsed.body).not.toEqual(expected);
  });
});
