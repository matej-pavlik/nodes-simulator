import httpMocks from 'node-mocks-http';
import { vi } from 'vitest';
import { db as sharedDb } from '@/shared/model';

export function clearDatabase(db: typeof sharedDb) {
  Object.values(db).forEach((repository) => {
    repository.deleteAll();
  });
}

export function createRequest() {
  return httpMocks.createRequest();
}

export function createResponse() {
  const res = httpMocks.createResponse();
  res.status = vi.fn().mockReturnThis();
  res.json = vi.fn().mockReturnThis();
  return res;
}

export function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
