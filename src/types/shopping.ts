export type Item = {
  id: string;
  name: string;
  checked: boolean;
};

export type ShoppingList = {
  id: string;
  createdAt: string;
  items: Item[];
};
