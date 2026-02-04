export interface GetNodesResponse {
  items: Node[];
}

export interface Node {
  id: string;
  cpuUsage: number;
  memoryUsage: number;
  name: string;
  status: NodeStatus;
  timestamp: string;
}

export type NodeStatus = 'maintenance' | 'offline' | 'online';
