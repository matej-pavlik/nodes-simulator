/* eslint-disable @typescript-eslint/no-confusing-void-expression */

import { delay, http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import { render, url } from '#test/utils';
import type { GetNodesResponse, Node } from '../api/nodeDTO';
import NodesPage from './NodesPage';

function createNode(overrides: Partial<Node>): Node {
  return {
    id: 'sample-id',
    cpuUsage: 50,
    memoryUsage: 32.5,
    name: 'Worker Node Sample',
    status: 'online',
    timestamp: '2026-02-02T10:52:05.072Z',
    ...overrides,
  };
}

function createNodesHandler(res: GetNodesResponse) {
  return http.get(url('/api/nodes'), () => HttpResponse.json(res));
}

// Setup server
const server = setupWorker();

describe('<NodesPage />', () => {
  beforeAll(() => server.start({ onUnhandledRequest: 'error', quiet: true }));
  beforeEach(() => server.resetHandlers());
  // NOTE: Comment the line below to keep MSW mocked responses in Vitest UI's test preview for `<NodesPage>` interval refetch
  afterAll(() => server.stop());

  test('Correct visibility, filtering', async () => {
    server.resetHandlers(
      createNodesHandler({
        items: [
          createNode({ id: 'some-id-1', name: 'Node (maintenance)', status: 'maintenance' }),
          createNode({ id: 'some-id-2', name: 'Node (offline)', status: 'offline' }),
          createNode({ id: 'some-id-3', name: 'Node (online)', status: 'online' }),
        ],
      }),
    );
    vi.useFakeTimers();
    const { getByRole } = await render(<NodesPage />);

    await expect.element(getByRole('heading', { name: 'Nodes' })).toBeVisible();
    await expect.element(getByRole('combobox', { name: 'Filter by status' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (maintenance)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (offline)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (online)' })).toBeVisible();

    await getByRole('combobox').selectOptions('Maintenance');

    await expect.element(getByRole('article', { name: 'Node (maintenance)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (offline)' })).not.toBeInTheDocument();
    await expect.element(getByRole('article', { name: 'Node (online)' })).not.toBeInTheDocument();

    await getByRole('combobox').selectOptions('Offline');

    await expect.element(getByRole('article', { name: 'Node (maintenance)' })).not.toBeInTheDocument(); // prettier-ignore
    await expect.element(getByRole('article', { name: 'Node (offline)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (online)' })).not.toBeInTheDocument();

    await getByRole('combobox').selectOptions('Online');

    await expect.element(getByRole('article', { name: 'Node (maintenance)' })).not.toBeInTheDocument(); // prettier-ignore
    await expect.element(getByRole('article', { name: 'Node (offline)' })).not.toBeInTheDocument();
    await expect.element(getByRole('article', { name: 'Node (online)' })).toBeVisible();

    server.resetHandlers(
      createNodesHandler({
        items: [
          createNode({ id: 'some-id-1', name: 'Node (maintenance) (new)', status: 'maintenance' }),
          createNode({ id: 'some-id-2', name: 'Node (offline) (new)', status: 'offline' }),
          createNode({ id: 'some-id-3', name: 'Node (online) (new)', status: 'online' }),
        ],
      }),
    );
    await vi.advanceTimersByTimeAsync(5000);

    await expect.element(getByRole('article', { exact: true, name: 'Node (online)' })).not.toBeInTheDocument(); // prettier-ignore
    await expect.element(getByRole('article', { name: 'Node (online) (new)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (offline) (new)' })).not.toBeInTheDocument(); // prettier-ignore
    await expect.element(getByRole('article', { name: 'Node (maintenance) (new)' })).not.toBeInTheDocument(); // prettier-ignore

    await getByRole('combobox').selectOptions('All statuses');

    await expect.element(getByRole('article', { name: 'Node (maintenance) (new)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (offline) (new)' })).toBeVisible();
    await expect.element(getByRole('article', { name: 'Node (online) (new)' })).toBeVisible();
  });

  test('Loading', async () => {
    server.resetHandlers(
      http.get(url('/api/nodes'), async () => {
        await delay('infinite');
      }),
    );
    const { getByText } = await render(<NodesPage />);

    await expect.element(getByText('Loading...')).toBeVisible();
    await expect.element(getByText('No nodes found')).not.toBeInTheDocument();
  });

  test('No nodes found', async () => {
    server.resetHandlers(
      createNodesHandler({
        items: [createNode({ name: 'Node - offline', status: 'offline' })],
      }),
    );
    const { getByRole, getByText } = await render(<NodesPage />);

    await getByRole('combobox').selectOptions('Online');
    await expect.element(getByText('No nodes found')).toBeVisible();
  });
});
