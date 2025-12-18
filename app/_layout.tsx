// app/_layout.tsx
import CartSheet from "@/components/cart/CartSheet";
import GlobalCartIcon from "@/components/cart/GlobalCartIcon";
import { store } from "@/components/store/store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import Login from "./login";
import SplashScreen from "./SplashScreen";

// User Type Definition
interface UserInfo {
  id: string;
  name: string;
  email: string | null;
  photo: string | null;
  loginMethod: "google" | "guest" | "skip";
  loginTime: string;
  isLoggedIn: boolean;
}

export default function RootLayout() {
  const [appState, setAppState] = useState<"splash" | "login" | "main">(
    "splash"
  );
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  // Handle Splash Screen finish
  const handleSplashFinish = () => {
    setAppState("login");
  };

  // Handle successful login
  const handleLoginSuccess = async (userData: UserInfo) => {
    console.log("Login successful for user:", userData.name);
    setUserInfo(userData);
    setAppState("main");
  };

  // Handle guest/skip continuation
  const handleGuestContinue = async () => {
    console.log("Continuing as guest/skip");
    setAppState("main");
  };

  // Render based on app state
  const renderContent = () => {
    switch (appState) {
      case "splash":
        return <SplashScreen onFinish={handleSplashFinish} />;
      case "login":
        return (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onGuestContinue={handleGuestContinue}
          />
        );
      case "main":
        return <MainAppContent userInfo={userInfo} />;
      default:
        return <SplashScreen onFinish={handleSplashFinish} />;
    }
  };

  // Provider को सबसे बाहर रखें
  return <Provider store={store}>{renderContent()}</Provider>;
}

// Main App Component को अलग बनाएं
function MainAppContent({ userInfo }: { userInfo: UserInfo | null }) {
  return (
    <>
      {/* Show Global Cart Icon only if user is logged in or guest */}
      {userInfo && <GlobalCartIcon />}

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="product-details/[id]"
          options={{
            headerShown: true,
            title: "Product Details",
            headerStyle: { backgroundColor: "#FF69B4" },
            headerTintColor: "#FFFFFF",
          }}
        />
        <Stack.Screen
          name="shipping"
          options={{
            headerShown: true,
            title: "Shipping",
            headerStyle: { backgroundColor: "#FF69B4" },
            headerTintColor: "#FFFFFF",
          }}
        />
        <Stack.Screen
          name="invoice"
          options={{
            headerShown: true,
            title: "Invoice",
            headerStyle: { backgroundColor: "#FF69B4" },
            headerTintColor: "#FFFFFF",
          }}
        />
      </Stack>

      <CartSheet />
    </>
  );
}



