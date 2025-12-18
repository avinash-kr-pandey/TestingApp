import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/components/store/store";
import { CartItem, toggleCart } from "@/components/store/cartSlice";
// import { RootState } from "../store/store";
// import { CartItem, toggleCart } from "../store/cartSlice";
// import { toggleCart } from "../store/cartSlice";
// import { CartItem } from "../store/cartSlice";

// Cart Icon Component
function CartIcon() {
  const dispatch = useDispatch();
  const { items: cartItems } = useSelector((state: RootState) => state.cart);

  const cartItemsCount = cartItems.reduce(
    (total: number, item: CartItem) => total + item.quantity,
    0
  );

  return (
    <TouchableOpacity
      style={styles.cartIconContainer}
      onPress={() => dispatch(toggleCart())}
    >
      {/* <Ionicons name="cart-outline" size={24} color="#FFFFFF" />
      {cartItemsCount > 0 && (
        <View style={styles.cartBadge}>
          <Text style={styles.cartBadgeText}>
            {cartItemsCount > 9 ? "9+" : cartItemsCount}
          </Text>
        </View>
      )} */}
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FFD700",
        tabBarInactiveTintColor: "#FF69B4",
        tabBarStyle: {
          backgroundColor: "#FFF0F5",
          borderTopWidth: 2,
          borderTopColor: "#FFD700",
          height: 75,
          paddingTop: 8,
          paddingBottom: 8,
          // Add shadow for better appearance
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 8,
        },
        headerStyle: {
          backgroundColor: "#FF69B4",
          // Add shadow to header
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 8,
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginBottom: 4,
        },
        headerRight: () => <CartIcon />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerTitle: "MyStore - Premium Shopping",
          tabBarIcon: ({ focused, color }) => (
            <View
              style={[
                styles.iconContainer,
                focused && styles.iconContainerFocused,
              ]}
            >
              <Ionicons name="home" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          headerTitle: "About Us",
          tabBarIcon: ({ focused, color }) => (
            <View
              style={[
                styles.iconContainer,
                focused && styles.iconContainerFocused,
              ]}
            >
              <Ionicons name="information-circle" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: "Contact",
          headerTitle: "Contact Us",
          tabBarIcon: ({ focused, color }) => (
            <View
              style={[
                styles.iconContainer,
                focused && styles.iconContainerFocused,
              ]}
            >
              <Ionicons name="mail" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerTitle: "My Profile",
          tabBarIcon: ({ focused, color }) => (
            <View
              style={[
                styles.iconContainer,
                focused && styles.iconContainerFocused,
              ]}
            >
              <Ionicons name="person" size={24} color={color} />
            </View>
          ),
        }}
      />
      {/* Hidden tabs - better approach */}
      <Tabs.Screen
        name="product-details/[id]"
        options={{
          href: null, // Better way to hide from tab bar
        }}
      />
      {/* Add other hidden pages if needed */}
      <Tabs.Screen
        name="shipping"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="invoice"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 2,
  },
  iconContainerFocused: {
    backgroundColor: "rgba(255, 215, 0, 0.1)", // Light gold background when focused
  },
  cartIconContainer: {
    marginRight: 15,
    position: "relative",
    padding: 8,
    borderRadius: 8,
    // Add hover effect
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FFD700",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FF69B4",
    // Add shadow to badge
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  cartBadgeText: {
    color: "#8B4513",
    fontSize: 10,
    fontWeight: "bold",
  },
});

