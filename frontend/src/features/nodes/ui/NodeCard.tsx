import { Icon } from '@iconify-icon/react';
import { cva, cx } from 'class-variance-authority';
import { capitalize } from 'lodash-es';
import { formatDatetime } from '@/shared/lib';
import type { Node } from '../api/nodeDTO';

interface NodeCardProps {
  node: Node;
}

const card = cva('rounded-md border border-gray-200', {
  variants: { status: { maintenance: 'bg-white', offline: 'bg-gray-50', online: 'bg-white' } },
});

const statusCva = cva('mt-px rounded-full px-2 py-0.5 text-xs font-semibold', {
  variants: {
    status: {
      maintenance: 'border border-yellow-200 bg-yellow-100 text-yellow-800',
      offline: 'border border-gray-200 bg-gray-100 text-gray-600',
      online: 'border border-green-200 bg-green-100 text-green-800',
    },
  },
});

const info = cva('flex h-6 items-center gap-1.5', {
  variants: { status: { maintenance: null, offline: 'text-gray-600', online: null } },
});
const infoCpuUsage = cva('', {
  variants: { isHighCpuUsage: { false: null, true: 'font-semibold text-red-500' } },
});

const highCpuUsageIcon = cva('-mr-0.5', {
  variants: { isHighCpuUsage: { false: 'hidden', true: null } },
});

export default function NodeCard({ node }: NodeCardProps) {
  const { id, cpuUsage, memoryUsage, name, status, timestamp } = node;
  const isHighCpuUsage = cpuUsage > 80;

  return (
    <article aria-labelledby={id} className={card({ status })}>
      <header
        className="rounded-t-md border-b border-gray-200 bg-white px-4 py-3 text-[0.9375rem]"
        id={id}
      >
        <h2 className="overflow-hidden text-center font-bold text-ellipsis whitespace-nowrap">
          {name}
        </h2>
      </header>
      <section className="px-4 py-3 text-sm">
        <dl className="flex flex-col gap-3">
          <div className={info({ status })}>
            <dt>Status: </dt>
            <dd className={statusCva({ status })}>{capitalize(status)}</dd>
          </div>
          <div className={cx(info({ status }), infoCpuUsage({ isHighCpuUsage }))}>
            <Icon
              aria-label="CPU usage warning"
              className={highCpuUsageIcon({ isHighCpuUsage })}
              icon="ph:warning-bold"
              role="img"
            />
            <dt>CPU usage: </dt>
            <dd>{cpuUsage}%</dd>
          </div>
          <div className={info({ status })}>
            <dt>Memory usage: </dt>
            <dd>{memoryUsage ? memoryUsage.toFixed(2) : memoryUsage} GB</dd>
          </div>
          <div className={info({ status })}>
            <dt>Last updated: </dt>
            <dd>
              <time dateTime={timestamp}>{formatDatetime(timestamp)}</time>
            </dd>
          </div>
        </dl>
      </section>
    </article>
  );
}
