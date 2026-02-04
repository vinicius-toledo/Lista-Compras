import { ShoppingListProvider } from "@/src/context/ShoppingListCopntext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <ShoppingListProvider>
      <Stack
        screenOptions={{
          headerTitleAlign: "center",
        }}
      />
      <StatusBar style="auto" />
    </ShoppingListProvider>
  );
}
