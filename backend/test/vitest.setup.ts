import { faker } from '@faker-js/faker';
import { afterEach, vi } from 'vitest';
import { db } from '@/shared/model';
import { clearDatabase } from './utils';

afterEach(() => {
  vi.useRealTimers();
  faker.seed();
  clearDatabase(db);
});
