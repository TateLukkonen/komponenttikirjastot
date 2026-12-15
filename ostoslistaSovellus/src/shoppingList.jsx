import { useState } from "react";

import Form from "./Form";
import ItemList from "./ItemList";
import ShoppingListContext from "./shoppingListContext";
import { addShoppingItem, removeShoppingItem } from "./shoppingListUtils";

function ShoppingList() {
  const [items, setItems] = useState([]);

  function addItem(newItemText) {
    const newItem = {
      id: crypto.randomUUID(),
      text: newItemText,
    };

    setItems((prevItems) => addShoppingItem(prevItems, newItem));
  }

  function removeItem(id) {
    setItems((prevItems) => removeShoppingItem(prevItems, id));
  }

  return (
    <ShoppingListContext.Provider value={{ items, addItem, removeItem }}>
      <div>
        <Form />
        <ItemList />
      </div>
    </ShoppingListContext.Provider>
  );
}

export default ShoppingList;
