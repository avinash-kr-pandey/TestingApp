import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Dimensions,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/components/store/store";
import { addToCart } from "@/components/store/cartSlice";
// import { RootState } from "@/app/store/store";
// import { addToCart } from "@/app/store/cartSlice";

const { width: screenWidth } = Dimensions.get("window");

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { items: cartItems } = useSelector((state: RootState) => state.cart);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product:", error);
      Alert.alert("Error", "Failed to load product details");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity,
    };

    dispatch(addToCart(cartItem));

    Alert.alert(
      "Added to Cart",
      `${quantity} x ${product.title} added to cart successfully!`,
      [{ text: "OK" }]
    );
  };

  const handleBuyNow = () => {
    if (!product) return;

    // Add to cart first
    const cartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: quantity,
    };

    dispatch(addToCart(cartItem));

    // Navigate to shipping page
    router.push("/shipping");
  };

  const handleAddToWishlist = () => {
    setIsFavorite(!isFavorite);
    Alert.alert(
      isFavorite ? "Removed from Wishlist" : "Added to Wishlist",
      isFavorite
        ? "Product removed from your wishlist"
        : "Product added to your wishlist"
    );
  };

  const handleShare = () => {
    Alert.alert("Share Product", "Share this product with friends!");
  };

  const getDiscountedPrice = (price: number) => {
    const discount = 0.2; // 20% discount
    return (price * (1 - discount)).toFixed(2);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Ionicons key={i} name="star" size={16} color="#FFD700" />);
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#FFD700" />
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons
          key={`empty-${i}`}
          name="star-outline"
          size={16}
          color="#FFD700"
        />
      );
    }

    return stars;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF69B4" />
          <Text style={styles.loadingText}>Loading product details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Ionicons name="sad-outline" size={64} color="#FF69B4" />
          <Text style={styles.errorText}>Product not found</Text>
          <Text style={styles.errorSubtext}>
            The product you&rsquo;re looking for doesn&rsquo;t exist or has been
            removed.
          </Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="white" />
            <Text style={styles.retryButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
      
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Product Image Section */}
          <View style={styles.imageSection}>
            <View style={styles.imageContainer}>
              {imageLoading && (
                <View style={styles.imagePlaceholder}>
                  <ActivityIndicator size="small" color="#FF69B4" />
                </View>
              )}
              <Image
                source={{ uri: product.image }}
                style={styles.mainImage}
                resizeMode="contain"
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
              />

              {/* Discount Badge */}
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>20% OFF</Text>
              </View>
            </View>
          </View>

          {/* Product Info Section */}
          <View style={styles.infoContainer}>
            {/* Category and Rating */}
            <View style={styles.metaInfo}>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{product.category}</Text>
              </View>
              <View style={styles.ratingContainer}>
                {renderStars(product.rating.rate)}
                <Text style={styles.ratingText}>
                  {product.rating.rate} ({product.rating.count} reviews)
                </Text>
              </View>
            </View>

            {/* Product Title */}
            <Text style={styles.title}>{product.title}</Text>

            {/* Price Section */}
            <View style={styles.priceSection}>
              <View style={styles.priceContainer}>
                <Text style={styles.currentPrice}>
                  ${getDiscountedPrice(product.price)}
                </Text>
                <Text style={styles.originalPrice}>
                  ${product.price.toFixed(2)}
                </Text>
                <Text style={styles.discountPercent}>20% off</Text>
              </View>
              <View style={styles.stockInfo}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.stockText}>In Stock</Text>
              </View>
            </View>

            {/* Description Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{product.description}</Text>
            </View>

            {/* Quantity Selector */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quantity</Text>
              <View style={styles.quantitySection}>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity === 1}
                  >
                    <Ionicons
                      name="remove"
                      size={20}
                      color={quantity === 1 ? "#CCC" : "#333"}
                    />
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>{quantity}</Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => setQuantity(quantity + 1)}
                  >
                    <Ionicons name="add" size={20} color="#333" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.quantityPrice}>
                  Total: ${(product.price * quantity * 0.8).toFixed(2)}
                </Text>
              </View>
            </View>

            {/* Features & Benefits */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Features & Benefits</Text>
              <View style={styles.featuresList}>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Premium Quality</Text>
                    <Text style={styles.featureDescription}>
                      Made with high-quality materials for long-lasting use
                    </Text>
                  </View>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="rocket" size={20} color="#2196F3" />
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>Free Shipping</Text>
                    <Text style={styles.featureDescription}>
                      Free delivery on all orders above $50
                    </Text>
                  </View>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="refresh-circle" size={20} color="#FF9800" />
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>30 Days Return</Text>
                    <Text style={styles.featureDescription}>
                      Easy returns within 30 days of purchase
                    </Text>
                  </View>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="shield-checkmark" size={20} color="#9C27B0" />
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>1 Year Warranty</Text>
                    <Text style={styles.featureDescription}>
                      Manufacturer warranty included
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Fixed Footer Buttons */}
        <View style={styles.footer}>
          <View style={styles.footerInfo}>
            <Text style={styles.footerTotal}>
              Total: ${(product.price * quantity * 0.8).toFixed(2)}
            </Text>
            <Text style={styles.footerSavings}>
              You save: ${(product.price * quantity * 0.2).toFixed(2)}
            </Text>
          </View>
          <View style={styles.footerButtons}>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={handleAddToCart}
            >
              <Ionicons name="cart-outline" size={20} color="#FF69B4" />
              <Text style={styles.cartButtonText}>Add to Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
              <Text style={styles.buyButtonText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  headerButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
    marginTop: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  errorText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageSection: {
    backgroundColor: "#f8f8f8",
    paddingVertical: 20,
  },
  imageContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    height: 300,
  },
  imagePlaceholder: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  mainImage: {
    width: screenWidth * 0.8,
    height: 250,
  },
  discountBadge: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#FF69B4",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  discountText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fff",
  },
  infoContainer: {
    padding: 20,
  },
  metaInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: "#E8F5E8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4CAF50",
    textTransform: "capitalize",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
    lineHeight: 28,
  },
  priceSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  currentPrice: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF69B4",
  },
  originalPrice: {
    fontSize: 18,
    color: "#999",
    textDecorationLine: "line-through",
  },
  discountPercent: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4CAF50",
    backgroundColor: "#E8F5E8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  stockInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  stockText: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "500",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#666",
  },
  quantitySection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
    padding: 8,
  },
  quantityButton: {
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 16,
    minWidth: 30,
    textAlign: "center",
    color: "#333",
  },
  quantityPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF69B4",
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 12,
    backgroundColor: "#f8f8f8",
    borderRadius: 12,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    padding: 16,
    gap: 12,
  },
  footerInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  footerSavings: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "500",
  },
  footerButtons: {
    flexDirection: "row",
    gap: 12,
  },
  cartButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#FF69B4",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  cartButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF69B4",
  },
  buyButton: {
    flex: 1,
    backgroundColor: "#FF69B4",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buyButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF69B4",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  retryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
