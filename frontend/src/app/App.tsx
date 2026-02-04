import { NodesPage } from '@/features/nodes';
import AppProvider from './AppProvider';

export default function App() {
  return (
    <AppProvider>
      <NodesPage />
    </AppProvider>
  );
}
