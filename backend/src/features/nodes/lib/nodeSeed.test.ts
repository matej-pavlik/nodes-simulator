import { describe, expect, test } from 'vitest';
import { db } from '@/shared/model';
import { seedNodes } from './nodeSeed';

describe('seedNodes()', () => {
  test('Generates nodes in database', () => {
    const expectedCount = 10;

    seedNodes({ count: 10 });

    expect(db.nodes.findAll().length).toEqual(expectedCount);
  });
});
