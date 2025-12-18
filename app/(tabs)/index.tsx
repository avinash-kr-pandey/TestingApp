// app/index.tsx
import React, { useEffect } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "expo-router";

import LoadingSpinner from "@/components/shared/LoadingSpinner";
import BannerSection from "@/components/home/BannerSection";
import CategorySection from "@/components/home/CategorySection";
import AdSection from "@/components/home/AdSection";
import ProductGrid from "@/components/home/ProductGrid";
import { RootState } from "@/components/store/store";
import { getProducts } from "@/components/store/productsSlice";

export default function HomeScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const featuredProducts = items.slice(0, 4);
  const latestProducts = items.slice(4, 10);

  const handleProductPress = (product: any) => {
    router.push(`/product-details/${product.id}`);
  };

  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => dispatch(getProducts())}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* REMOVED CUSTOM HEADER FROM HERE */}

      {/* Banner Section */}
      <BannerSection />

      {/* Categories Section */}
      <CategorySection />

      {/* Featured Products */}
      <ProductGrid
        products={featuredProducts}
        title="Featured Products"
        layout="vertical"
        onProductPress={handleProductPress}
      />

      {/* Ad Section */}
      <AdSection />

      {/* Latest Products */}
      <ProductGrid
        products={latestProducts}
        title="Latest Products"
        layout="vertical"
        onProductPress={handleProductPress}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: "red",
    marginBottom: 20,
    textAlign: "center",
  },
  retryButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
