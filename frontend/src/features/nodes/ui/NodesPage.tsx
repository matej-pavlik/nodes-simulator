import { cva, cx } from 'class-variance-authority';
import { useState } from 'react';
import useSWR from 'swr';
import { Select } from '@/shared/ui';
import type { GetNodesResponse } from '../api/nodeDTO';
import NodeCard from './NodeCard';

const statusOptions = [
  { label: 'All statuses', value: '' },
  { label: 'Online', value: 'online' },
  { label: 'Offline', value: 'offline' },
  { label: 'Maintenance', value: 'maintenance' },
];

const scrollbar = cva('scrollbar-gutter scrollbar-thin');
const message = cva('flex justify-center text-[0.9375rem] text-gray-600', {
  variants: {
    isLoading: {
      false: null,
      true: 'animate-fade-in opacity-0 animation-delay-200',
    },
  },
});

export default function NodesPage() {
  const { data, isLoading } = useSWR<GetNodesResponse>('/api/nodes/', { refreshInterval: 1000 });
  const [status, setStatusFilter] = useState<string>('');
  /**
   * NOTE: If the number of nodes is large, the UI could have performance issues. To address this, we could leverage the
   * virtual scroll technique for the node grid via something like TanStack Virtual. I did not implement it in this project.
   */
  const filteredNodes = data?.items.filter((node) => (status ? node.status === status : true));

  return (
    <>
      {/* NOTE: min-h-min seems to not work in firefox */}
      <div className={cx('min-h-15.5 overflow-hidden', scrollbar())}>
        <div className="mx-auto mb-4 flex w-full max-w-6xl items-stretch justify-between gap-3.5 overflow-hidden">
          <h1 className="flex w-full items-center rounded-md border border-gray-200 bg-white px-4 text-lg font-bold">
            Nodes
          </h1>
          <Select
            aria-label="Filter by status"
            className="w-42"
            options={statusOptions}
            onChange={setStatusFilter}
          />
        </div>
      </div>
      <div className={cx('-mx-4 min-h-0 overflow-y-auto px-4 focus:outline-none', scrollbar())}>
        {isLoading ? (
          <span className={message({ isLoading: true })}>Loading...</span>
        ) : !filteredNodes?.length ? (
          <span className={message()}>No nodes found</span>
        ) : (
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 xs:grid-cols-[repeat(auto-fill,minmax(16.5rem,1fr))]">
            {filteredNodes.map((node) => (
              <NodeCard key={node.id} node={node} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
