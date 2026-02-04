import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { getLists, saveLists } from "../storage/shoppingStorage";
import { ShoppingList } from "../types/shopping";

type ShoppingListContextType = {
  lists: ShoppingList[];
  createNewList: () => void;
  addItem: (listId: string, name: string) => void;
  toggleItem: (listId: string, itemId: string) => void;
  removeItem: (listId: string, itemId: string) => void;
};

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export function ShoppingListProvider({ children }: { children: React.ReactNode }) {
  const [lists, setLists] = useState<ShoppingList[]>([]);

  useEffect(() => {
    loadLists();
  }, []);

  useEffect(() => {
    saveLists(lists);
  }, [lists]);

  async function loadLists() {
    const storedLists = await getLists();
    setLists(storedLists);
  }

  function createNewList() {
    const newList: ShoppingList = {
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      items: [],
    };

    setLists((prev) => [newList, ...prev]);
  }

  function addItem(listId: string, name: string) {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: [...list.items, { id: uuidv4(), name, checked: false }],
            }
          : list
      )
    );
  }

  function toggleItem(listId: string, itemId: string) {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, checked: !item.checked } : item
              ),
            }
          : list
      )
    );
  }

  function removeItem(listId: string, itemId: string) {
    setLists((prev) =>
      prev.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: list.items.filter((item) => item.id !== itemId),
            }
          : list
      )
    );
  }

  return (
    <ShoppingListContext.Provider
      value={{ lists, createNewList, addItem, toggleItem, removeItem }}
    >
      {children}
    </ShoppingListContext.Provider>
  );
}

export function useShoppingList() {
  const context = useContext(ShoppingListContext);

  if (!context) {
    throw new Error("useShoppingList must be used within ShoppingListProvider");
  }

  return context;
}
