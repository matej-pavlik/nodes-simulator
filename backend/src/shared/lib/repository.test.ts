import { describe, expect, test } from 'vitest';
import { createRepository } from './repository';

describe('createRepository()', () => {
  test('save, findAll, updateAll, deleteAll', () => {
    const repository = createRepository<{ id: string; name: string }>();

    repository.save({ id: '1', name: 'Item 1' });
    repository.save({ id: '2', name: 'Item 2' });
    repository.save({ id: '2', name: 'Item 2 (second time)' }); // NOTE Should overwrite entry if it already exists

    expect(repository.findAll()).toEqual([
      { id: '1', name: 'Item 1' },
      { id: '2', name: 'Item 2 (second time)' },
    ]);

    repository.updateAll((item) => ({ ...item, name: `${item.name} (updated)` }));

    expect(repository.findAll()).toEqual([
      { id: '1', name: 'Item 1 (updated)' },
      { id: '2', name: 'Item 2 (second time) (updated)' },
    ]);

    repository.deleteAll();

    expect(repository.findAll()).toEqual([]);
  });

  test('Throws if saving item without id', () => {
    // @ts-expect-error Should extend { id: string }
    const repository = createRepository<{ name: string }>();

    expect(() => {
      repository.save({ name: 'Item without id' });
    }).toThrowError(new TypeError('Cannot save an item without id'));
    expect(() => {
      // @ts-expect-error Should warn about invalid type
      repository.save('invalid item');
    }).toThrowError(new TypeError('Cannot save an item without id'));
  });
});
