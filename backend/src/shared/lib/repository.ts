// NOTE: This function creates an in-memory repository for demonstration purposes
export function createRepository<T extends { id: string }>() {
  const items: Map<string, T> = new Map();

  function findAll() {
    return [...items.values()];
  }

  function save(item: T) {
    if (!item.id) {
      throw new TypeError('Cannot save an item without id');
    }

    items.set(item.id, item);
  }

  function updateAll(updateFn: (item: T) => T) {
    items.forEach((item, id) => {
      items.set(id, updateFn(item));
    });
  }

  function deleteAll() {
    items.clear();
  }

  return { deleteAll, findAll, save, updateAll };
}
