import { faker } from '@faker-js/faker';
import { describe, expect, test, vi } from 'vitest';
import { db } from '@/shared/model';
import { wait } from '#test/utils';
import { generateNode } from '../lib/nodeFactories';
import { runNodesWorker, safeInterval } from './nodeWorkers';

describe('runNodesWorker()', () => {
  test('Updates nodes at specified interval', async () => {
    vi.useFakeTimers();
    faker.seed([1, 2, 3]);
    db.nodes.save(generateNode());

    runNodesWorker({ intervalMs: 1000 });

    const nodes1 = db.nodes.findAll();
    await vi.advanceTimersByTimeAsync(1000);
    const nodes2 = db.nodes.findAll();
    await vi.advanceTimersByTimeAsync(1000);
    const nodes3 = db.nodes.findAll();

    expect(nodes1).not.toEqual(nodes2);
    expect(nodes2).not.toEqual(nodes3);
  });
});

describe('safeInterval()', () => {
  test('Does not make overlapping calls', async () => {
    vi.useFakeTimers();
    const ms = 500;
    const fn = vi.fn(() => wait(1000)); // NOTE: This takes longer than interval
    const expectedCalls = 2;

    safeInterval(ms, fn);
    await vi.advanceTimersByTimeAsync(3050);

    expect(fn).toHaveBeenCalledTimes(expectedCalls);
  });
});
