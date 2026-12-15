export function addShoppingItem(items, newItem) {
  return [...items, newItem];
}

export function removeShoppingItem(items, id) {
  return items.filter((item) => item.id !== id);
}
