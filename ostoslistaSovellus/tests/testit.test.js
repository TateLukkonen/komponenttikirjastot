import { describe, it, expect } from "vitest";
import { addShoppingItem, removeShoppingItem } from "../src/shoppingListUtils";

describe("addShoppingItem", () => {
  it("adds a new item to the shopping list", () => {
    const items = [{ id: "1", text: "Bread" }];
    const newItem = { id: "2", text: "Milk" };

    expect(addShoppingItem(items, newItem)).toEqual([
      { id: "1", text: "Bread" },
      { id: "2", text: "Milk" },
    ]);
  });
    
  it("adds an item to an empty shopping list", () => {
    expect(addShoppingItem([], { id: "1", text: "Bread" })).toEqual([
      { id: "1", text: "Bread" },
    ]);
  });
});

describe("removeShoppingItem", () => {
  it("removes the selected item from the shopping list", () => {
    const items = [
      { id: "1", text: "Bread" },
      { id: "2", text: "Milk" },
    ];

    expect(removeShoppingItem(items, "1")).toEqual([{ id: "2", text: "Milk" }]);
  });
});

