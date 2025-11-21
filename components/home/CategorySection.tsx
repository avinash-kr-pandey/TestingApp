import { Link } from "expo-router";
import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

export default function CategorySection() {
  const categories = [
    { id: 1, name: "Electronics", icon: "📱", count: 45, color: "#FF69B4" },
    { id: 2, name: "Fashion", icon: "👗", count: 32, color: "#FFD700" },
    { id: 3, name: "Jewelery", icon: "💎", count: 28, color: "#FF69B4" },
    { id: 4, name: "Books", icon: "📚", count: 15, color: "#FFD700" },
    { id: 5, name: "Sports", icon: "⚽", count: 22, color: "#FF69B4" },
    { id: 6, name: "Home & Garden", icon: "🏠", count: 18, color: "#FFD700" },
    { id: 7, name: "Beauty & Care", icon: "💄", count: 25, color: "#FF69B4" },
    { id: 8, name: "Toys & Games", icon: "🧸", count: 20, color: "#FFD700" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <Text style={styles.sectionSubtitle}>
            Find your favorite products
          </Text>
        </View>
        <Link href="/categories" asChild>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryCard,
              {
                backgroundColor:
                  category.color === "#FFD700"
                    ? "rgba(255, 215, 0, 0.1)"
                    : "rgba(255, 105, 180, 0.1)",
              },
            ]}
          >
            {/* Background Pattern */}
            <View
              style={[
                styles.backgroundPattern,
                { backgroundColor: category.color, opacity: 0.1 },
              ]}
            />

            <View
              style={[
                styles.iconWrapper,
                {
                  borderColor: category.color,
                  backgroundColor:
                    category.color === "#FFD700"
                      ? "rgba(255, 215, 0, 0.2)"
                      : "rgba(255, 105, 180, 0.2)",
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: category.color },
                ]}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
              </View>
            </View>

            <Text style={styles.categoryName} numberOfLines={2}>
              {category.name}
            </Text>
            <Text style={styles.categoryCount}>{category.count}+ products</Text>

            {/* Shine Effect */}
            <View style={styles.shineEffect} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    backgroundColor: "#FFF8F0",
    paddingVertical: 15,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#8B4513",
    textShadowColor: "#FFD700",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#A0522D",
    marginTop: 4,
    fontWeight: "500",
  },
  seeAllButton: {
    backgroundColor: "#FF69B4",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#FFD700",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryCard: {
    borderRadius: 22,
    padding: 18,
    marginHorizontal: 6,
    alignItems: "center",
    width: 140, // Increased width
    height: 170, // Increased height
    shadowColor: "#FF69B4",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 2,
    borderColor: "#FFD700",
    position: "relative",
    overflow: "hidden",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.05,
  },
  iconWrapper: {
    padding: 6,
    borderRadius: 20,
    borderWidth: 2,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#8B4513",
    textAlign: "center",
    marginBottom: 6,
    lineHeight: 18, // Added line height for better readability
    minHeight: 36, // Fixed height for 2 lines
    textShadowColor: "#FFD700",
    textShadowOffset: { width: 0.5, height: 0.5 },
    textShadowRadius: 1,
  },
  categoryCount: {
    fontSize: 12,
    color: "#A0522D",
    fontWeight: "600",
    marginTop: 2,
  },
  shineEffect: {
    position: "absolute",
    top: -40,
    left: -40,
    width: 60,
    height: 60,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 30,
    transform: [{ rotate: "45deg" }],
  },
});
