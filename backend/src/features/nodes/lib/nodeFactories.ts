import { faker } from '@faker-js/faker';
import type { Node, NodeStatus } from '@/shared/model';

export function generateCpuUsage({ status }: { status: NodeStatus }) {
  return status === 'offline' ? 0 : faker.number.int({ max: 100, min: 0 });
}

export function generateMemoryUsage({ status }: { status: NodeStatus }) {
  return status === 'offline' ? 0 : faker.number.float({ max: 128, min: 0 });
}

export function generateNode(): Node {
  const status = faker.helpers.arrayElement(['maintenance', 'offline', 'online']);

  return {
    id: faker.string.nanoid(),
    cpuUsage: generateCpuUsage({ status }),
    memoryUsage: generateMemoryUsage({ status }),
    name: `${faker.internet.domainWord()}-${String(faker.number.int({ max: 120 }))}`,
    status,
    timestamp: new Date().toISOString(),
  };
}

export function updateNode(node: Node): Node {
  const { cpuUsage, memoryUsage, status, timestamp } = generateNode();
  return { ...node, cpuUsage, memoryUsage, status, timestamp };
}
