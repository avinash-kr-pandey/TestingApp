import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "./store/store";
import CartSheet from "@/components/cart/CartSheet";
import GlobalCartIcon from "@/components/cart/GlobalCartIcon";

export default function RootLayout() {
  return (
    <Provider store={store}>
      {/* 👇 Global Cart Icon - yeh har screen par dikhega */}
      <GlobalCartIcon />

      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="product-details/[id]"
          options={{
            headerShown: true,
            title: "Product Details",
            headerStyle: {
              backgroundColor: "#FF69B4",
            },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: {
              fontWeight: "bold",
              fontSize: 20,
            },
          }}
        />
      </Stack>

      {/* Global Cart Sheet */}
      <CartSheet />
    </Provider>
  );
}
