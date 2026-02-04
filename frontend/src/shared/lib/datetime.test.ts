import { describe, expect, test } from 'vitest';
import { formatDatetime } from './datetime';

describe('formatDatetime()', () => {
  test('Formats datetime', () => {
    const datetime = '2026-02-02T14:52:05.072Z';
    const expected = '2. 2. 2026 14:52:05';

    const actual = formatDatetime(datetime);

    expect(actual).toEqual(expected);
  });
});
