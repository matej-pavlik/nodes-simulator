import type { SWRConfiguration } from 'swr';
import { clientEnv } from './env';

export const swrConfig: SWRConfiguration = {
  fetcher: (url: string) => fetch(`${clientEnv.VITE_API_URL}${url}`).then((res) => res.json()), // prettier-ignore
};
