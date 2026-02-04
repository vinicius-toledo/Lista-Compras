import { ShoppingList } from "@/src/types/shopping";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@shopping_lists";

export async function getLists(): Promise<ShoppingList[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  return JSON.parse(data);
}

export async function saveLists(lists: ShoppingList[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
}

export async function clearLists(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
