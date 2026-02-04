import { describe, expect, test } from 'vitest';
import { render } from '#test/utils';
import type { Node } from '../api/nodeDTO';
import NodeCard from './NodeCard';

function createNode(): Node {
  return {
    id: 'kstJIcAoOuGxhwgai5JxT',
    cpuUsage: 67,
    memoryUsage: 70.9777295912068,
    name: 'Worker Node Alpha',
    status: 'online',
    timestamp: '2026-02-02T10:52:05.072Z',
  };
}

describe('<NodeCard />', () => {
  test('Correct visibility (status: online)', async () => {
    const node: Node = {
      id: 'kstJIcAoOuGxhwgai5JxT',
      cpuUsage: 67,
      memoryUsage: 70.9777295912068,
      name: 'Worker Node Alpha',
      status: 'online',
      timestamp: '2026-02-02T10:52:05.072Z',
    };
    const { getByRole, getByText } = await render(<NodeCard node={node} />);

    await expect.element(getByRole('article', { name: 'Worker Node Alpha' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'Worker Node Alpha' })).toBeVisible();
    await expect.element(getByText('Status: Online')).toBeVisible();
    await expect.element(getByText('CPU usage: 67%')).toBeVisible();
    await expect.element(getByText('Memory usage: 70.98 GB')).toBeVisible();
    await expect.element(getByText('Last updated: 2. 2. 2026 10:52:05')).toBeVisible();
    await expect.element(getByRole('img', { name: 'CPU usage warning' })).not.toBeInTheDocument();
  });

  test('Status: offline', async () => {
    const node: Node = {
      ...createNode(),
      cpuUsage: 0,
      memoryUsage: 0,
      status: 'offline',
    };
    const { getByText } = await render(<NodeCard node={node} />);

    await expect.element(getByText('Status: Offline')).toBeVisible();
    await expect.element(getByText('Memory usage: 0 GB')).toBeVisible();
  });

  test('Status: maintenance', async () => {
    const node: Node = {
      ...createNode(),
      status: 'maintenance',
    };
    const { getByText } = await render(<NodeCard node={node} />);

    await expect.element(getByText('Status: Maintenance')).toBeVisible();
  });

  test('High CPU usage', async () => {
    const node = {
      ...createNode(),
      cpuUsage: 80.01,
    };
    const { getByRole } = await render(<NodeCard node={node} />);

    await expect.element(getByRole('img', { name: 'CPU usage warning' })).toBeVisible();
  });
});
