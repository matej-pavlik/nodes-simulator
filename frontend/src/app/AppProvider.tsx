import type { PropsWithChildren } from 'react';
import { SWRConfig } from 'swr';
import { swrConfig } from '@/shared/config';

export default function AppProvider({ children }: PropsWithChildren) {
  return (
    <SWRConfig value={swrConfig}>
      <div className="max-h-screen font-sans text-gray-800 antialiased">
        <div className="flex max-h-screen flex-col overflow-hidden p-4">{children}</div>
      </div>
    </SWRConfig>
  );
}
