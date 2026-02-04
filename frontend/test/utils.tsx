import type { ReactNode } from 'react';
import type { ComponentRenderOptions } from 'vitest-browser-react';
import { SWRConfig } from 'swr';
import { render as vitestRender } from 'vitest-browser-react';
import AppProvider from '@/app/AppProvider';
import { clientEnv } from '@/shared/config';

export function render(ui: ReactNode, options: ComponentRenderOptions = {}) {
  return vitestRender(
    <AppProvider>
      {/* NOTE: Disable SWR cache */}
      <SWRConfig value={{ provider: () => new Map() }}>{ui}</SWRConfig>
    </AppProvider>,
    options,
  );
}

export function url(path: string) {
  return `${clientEnv.VITE_API_URL}${path}`;
}
