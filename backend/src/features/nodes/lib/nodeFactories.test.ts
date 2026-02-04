import { faker } from '@faker-js/faker';
import { describe, expect, test, vi } from 'vitest';
import z from 'zod';
import type { Node } from '@/shared/model';
import { generateCpuUsage, generateMemoryUsage, generateNode, updateNode } from './nodeFactories';

describe('generateCpuUsage()', () => {
  test('Returns 0 for offline status', () => {
    const expected = 0;

    const actual = generateCpuUsage({ status: 'offline' });

    expect(actual).toEqual(expected);
  });

  test('Generates correct number', () => {
    const expected = expect.schemaMatching(z.int().min(0).max(100));

    const actual = generateCpuUsage({ status: 'online' });

    expect(actual).toEqual(expected);
  });

  test('Generates different values for online and maintenance statuses', () => {
    faker.seed([42, 43, 44, 45]); // NOTE: This makes faker deterministic, so that the same values are `randomly` generated each time
    const expectedSize = 4;

    const usages = new Set<number>();
    usages.add(generateCpuUsage({ status: 'online' }));
    usages.add(generateCpuUsage({ status: 'online' }));
    usages.add(generateCpuUsage({ status: 'maintenance' }));
    usages.add(generateCpuUsage({ status: 'maintenance' }));

    expect(usages.size).toEqual(expectedSize);
  });
});

describe('generateMemoryUsage()', () => {
  test('Returns 0 for offline status', () => {
    const expected = 0;

    const actual = generateMemoryUsage({ status: 'offline' });

    expect(actual).toEqual(expected);
  });

  test('Generates correct number', () => {
    const expected = expect.schemaMatching(z.number().min(0).max(128));

    const actual = generateMemoryUsage({ status: 'online' });

    expect(actual).toEqual(expected);
  });

  test('Generates different values for online and maintenance statuses', () => {
    faker.seed([42, 43, 44, 45]);
    const expectedSize = 4;

    const usages = new Set<number>();
    usages.add(generateMemoryUsage({ status: 'online' }));
    usages.add(generateMemoryUsage({ status: 'online' }));
    usages.add(generateMemoryUsage({ status: 'maintenance' }));
    usages.add(generateMemoryUsage({ status: 'maintenance' }));

    expect(usages.size).toEqual(expectedSize);
  });
});

describe('generateNode()', () => {
  test('Generates a node with correct properties', () => {
    const expected = {
      id: expect.schemaMatching(z.nanoid()),
      cpuUsage: expect.schemaMatching(z.int().min(0).max(100)),
      memoryUsage: expect.schemaMatching(z.number().min(0).max(128)),
      name: expect.schemaMatching(z.string().min(1)),
      status: expect.schemaMatching(z.enum(['maintenance', 'offline', 'online'])),
      timestamp: expect.schemaMatching(z.iso.datetime()),
    };

    const actual = generateNode();

    expect(actual).toEqual(expected);
  });

  test('Generates different values for each property', () => {
    vi.useFakeTimers();
    faker.seed([11, 13]);
    const node1 = generateNode();
    vi.setSystemTime(new Date().getTime() + 1000);
    const node2 = generateNode();

    Object.keys(node1).forEach((key) => {
      const value1 = node1[key as keyof Node];
      const value2 = node2[key as keyof Node];

      expect(value1, `Values for key "${key}" should be different`).not.toEqual(value2);
    });
  });

  test('Generates 0% CPU and memory usage for offline nodes', () => {
    faker.seed([5]);
    const expected = expect.objectContaining({
      cpuUsage: 0,
      memoryUsage: 0,
      status: 'offline',
    });

    const actual = generateNode();

    expect(actual).toEqual(expected);
  });
});

describe('updateNode()', () => {
  test('Updates cpuUsage, memoryUsage, status and timestamp', () => {
    vi.useFakeTimers();
    faker.seed([1, 2]);
    const node = generateNode();

    vi.setSystemTime(new Date().getTime() + 1000);
    const updatedNode = updateNode(node);

    expect(updatedNode.id).toEqual(node.id);
    expect(updatedNode.name).toEqual(node.name);
    expect(updatedNode.cpuUsage).not.toEqual(node.cpuUsage);
    expect(updatedNode.memoryUsage).not.toEqual(node.memoryUsage);
    expect(updatedNode.status).not.toEqual(node.status);
    expect(updatedNode.timestamp).not.toEqual(node.timestamp);
  });
});
