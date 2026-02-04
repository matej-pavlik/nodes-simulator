import { describe, expect, test } from 'vitest';
import type { Node } from '@/shared/model';
import { db } from '@/shared/model';
import { createRequest, createResponse } from '#test/utils';
import { getNodes } from './nodeHandlers';

describe('getNodes()', () => {
  test('Gets nodes from database and order by name', () => {
    const nodes: Node[] = [
      {
        id: 'rnjfVeStR9pyk-VYDHOxm',
        cpuUsage: 98,
        memoryUsage: 120.725518450814,
        name: 'repentant-hovel-61',
        status: 'online',
        timestamp: '2026-02-02T00:51:47.283Z',
      },
      {
        id: 'cRDCPG4XL_MIRWEe774A-',
        cpuUsage: 63,
        memoryUsage: 52.9569180241819,
        name: 'dearest-overheard-116',
        status: 'online',
        timestamp: '2026-02-02T00:51:47.283Z',
      },
    ];
    nodes.forEach(db.nodes.save);
    const req = createRequest();
    const res = createResponse();
    const expected = {
      items: [
        // NOTE: Should be ordered by name
        {
          id: 'cRDCPG4XL_MIRWEe774A-',
          cpuUsage: 63,
          memoryUsage: 52.9569180241819,
          name: 'dearest-overheard-116',
          status: 'online',
          timestamp: '2026-02-02T00:51:47.283Z',
        },
        {
          id: 'rnjfVeStR9pyk-VYDHOxm',
          cpuUsage: 98,
          memoryUsage: 120.725518450814,
          name: 'repentant-hovel-61',
          status: 'online',
          timestamp: '2026-02-02T00:51:47.283Z',
        },
      ],
    };

    getNodes(req, res);

    expect(res.json).toHaveBeenCalledWith(expected);
  });
});
