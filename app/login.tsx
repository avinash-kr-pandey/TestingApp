// app/login.tsx - COMPLETE FIXED VERSION WITH INLINE STYLES
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

interface SuccessModalProps {
  visible: boolean;
  type: "google" | "guest";
  onAnimationComplete: () => void;
}

const SuccessModal = ({
  visible,
  type,
  onAnimationComplete,
}: SuccessModalProps) => {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const checkmarkScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Reset animations
      scaleAnim.setValue(0.8);
      opacityAnim.setValue(0);
      progressAnim.setValue(0);
      checkmarkScale.setValue(0);

      // Animate modal entrance
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();

      // Animate checkmark icon
      Animated.sequence([
        Animated.delay(300),
        Animated.spring(checkmarkScale, {
          toValue: 1,
          tension: 100,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();

      // Animate progress bar
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();

      // Auto close after 2 seconds
      setTimeout(() => {
        onAnimationComplete();
      }, 2000);
    } else {
      // Reset when modal closes
      progressAnim.setValue(0);
      checkmarkScale.setValue(0);
    }
  }, [visible]);

  const getMessage = () => {
    return type === "google" ? "Successfully Logged In!" : "Entering As Guest";
  };

  const getSubMessage = () => {
    return type === "google"
      ? "Welcome to GoldCrown Labs"
      : "Enjoy your shopping experience";
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.modalContainer}>
        <Animated.View
          style={[
            styles.modalContent,
            {
              opacity: opacityAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Success Icon */}
          <View style={styles.successIconContainer}>
            <Animated.View
              style={{
                transform: [{ scale: checkmarkScale }],
              }}
            >
              {type === "google" ? (
                <View style={styles.googleIconCircle}>
                  <Text style={styles.googleIconText}>G</Text>
                </View>
              ) : (
                <View style={styles.guestIconCircle}>
                  <Text style={styles.guestIconText}>👤</Text>
                </View>
              )}
            </Animated.View>
          </View>

          {/* Success Message */}
          <View style={styles.messageContainer}>
            <Text style={styles.successMessage}>{getMessage()}</Text>
            <Text style={styles.successSubMessage}>{getSubMessage()}</Text>
          </View>

          {/* Loading Indicator */}
          <View style={styles.loadingContainer}>
            <View style={styles.progressBarBackground}>
              <Animated.View
                style={[
                  styles.progressBarFill,
                  {
                    width: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ["0%", "100%"],
                    }),
                  },
                ]}
              />
            </View>
            <Text style={styles.redirectingText}>Redirecting...</Text>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const Login = ({
  onLoginSuccess,
  onGuestContinue,
}: {
  onLoginSuccess: (userInfo: any) => void;
  onGuestContinue: () => void;
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successType, setSuccessType] = useState<"google" | "guest">("google");
  const [error, setError] = useState<string | null>(null);

  // Initialize animations and check for existing login
  useEffect(() => {
    checkExistingLogin();

    // Start entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 70,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const checkExistingLogin = async () => {
    try {
      const userString = await AsyncStorage.getItem("userInfo");
      if (userString) {
        const user = JSON.parse(userString);
        if (
          user.isLoggedIn &&
          Date.now() - new Date(user.loginTime).getTime() <
            7 * 24 * 60 * 60 * 1000
        ) {
          onLoginSuccess(user);
        }
      }
    } catch (err) {
      console.log("No existing login found");
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockGoogleUser = {
        id: `google_${Date.now()}`,
        name: "Google User",
        email: "user@gmail.com",
        photo: "https://via.placeholder.com/150",
        loginMethod: "google",
        loginTime: new Date().toISOString(),
        isLoggedIn: true,
        idToken: "mock_token_" + Date.now(),
        serverAuthCode: "mock_code_" + Date.now(),
      };

      console.log("Simulated Google Login Success:", mockGoogleUser);
      await AsyncStorage.setItem("userInfo", JSON.stringify(mockGoogleUser));

      setSuccessType("google");
      setShowSuccessModal(true);
    } catch (error: any) {
      console.error("Google Login Simulation Error:", error);
      setError("Failed to sign in with Google. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    setGuestLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const guestUser = {
        id: "guest_" + Date.now(),
        name: "Guest User",
        email: null,
        photo: null,
        loginMethod: "guest",
        loginTime: new Date().toISOString(),
        isLoggedIn: false,
      };

      await AsyncStorage.setItem("userInfo", JSON.stringify(guestUser));

      setSuccessType("guest");
      setShowSuccessModal(true);
    } catch (err) {
      setError("Failed to continue as guest");
    } finally {
      setGuestLoading(false);
    }
  };

  const handleAnimationComplete = () => {
    setShowSuccessModal(false);
    if (successType === "google") {
      AsyncStorage.getItem("userInfo").then((userString) => {
        if (userString) {
          const user = JSON.parse(userString);
          onLoginSuccess(user);
        } else {
          onLoginSuccess({
            name: "Google User",
            email: "user@gmail.com",
            photo: "https://via.placeholder.com/150",
          });
        }
      });
    } else {
      onGuestContinue();
    }
  };

  return (
    <View style={styles.container}>
      {/* Success Modal */}
      <SuccessModal
        visible={showSuccessModal}
        type={successType}
        onAnimationComplete={handleAnimationComplete}
      />

      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />

      {/* App Logo/Brand */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>GC</Text>
          <View style={styles.logoGlow} />
        </View>
        <Text style={styles.brandName}>GoldCrown Labs</Text>
        <Text style={styles.tagline}>Future Tech, Today</Text>
      </Animated.View>

      {/* Main Content Card */}
      <Animated.View
        style={[
          styles.contentCard,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: slideAnim.interpolate({
                  inputRange: [0, 30],
                  outputRange: [0, 20],
                }),
              },
            ],
          },
        ]}
      >
        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome 👋</Text>
          <Text style={styles.welcomeSubtitle}>
            Choose your login method to continue
          </Text>
        </View>

        {/* Google Login Button */}
        <TouchableOpacity
          style={[styles.googleButton, loading && styles.buttonDisabled]}
          onPress={handleGoogleLogin}
          disabled={loading}
          activeOpacity={0.9}
        >
          <View style={styles.buttonInner}>
            <View style={styles.googleIconContainer}>
              {loading ? (
                <ActivityIndicator size="small" color="#4285F4" />
              ) : (
                <Image
                  source={{ uri: "https://www.google.com/favicon.ico" }}
                  style={styles.googleIcon}
                />
              )}
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonMainText}>Continue with Google</Text>
              <Text style={styles.buttonSubText}>
                Sync your data across devices
              </Text>
            </View>
            <Text style={styles.arrowIcon}>→</Text>
          </View>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Guest Login Button */}
        <TouchableOpacity
          style={[styles.guestButton, guestLoading && styles.buttonDisabled]}
          onPress={handleGuestLogin}
          disabled={guestLoading}
          activeOpacity={0.8}
        >
          <View style={styles.buttonInner}>
            <View style={styles.guestIconContainer}>
              {guestLoading ? (
                <ActivityIndicator size="small" color="#64748b" />
              ) : (
                <Text style={styles.guestEmoji}>👤</Text>
              )}
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonMainText}>Continue as Guest</Text>
              <Text style={styles.buttonSubText}>
                Explore without commitment
              </Text>
            </View>
            <Text style={styles.arrowIcon}>→</Text>
          </View>
        </TouchableOpacity>

        {/* Benefits */}
        <View style={styles.benefitsContainer}>
          <View style={styles.benefitItem}>
            <Text style={styles.checkmark}>✓</Text>
            <Text style={styles.benefitText}>Secure & Private</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.checkmark}>✓</Text>
            <Text style={styles.benefitText}>No password required</Text>
          </View>
          <View style={styles.benefitItem}>
            <Text style={styles.checkmark}>✓</Text>
            <Text style={styles.benefitText}>Easy to switch accounts</Text>
          </View>
        </View>
      </Animated.View>

      {/* Footer */}
      <Animated.View
        style={[
          styles.footer,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <Text style={styles.footerText}>
          By continuing, you agree to our <Text style={styles.link}>Terms</Text>{" "}
          & <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    paddingTop: height * 0.1,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 32,
    width: "80%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f3f4f6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  successIconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#f0fdf4",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  googleIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
  },
  googleIconText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
  guestIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#8b5cf6",
    justifyContent: "center",
    alignItems: "center",
  },
  guestIconText: {
    color: "#ffffff",
    fontSize: 24,
  },
  messageContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  successMessage: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
    textAlign: "center",
  },
  successSubMessage: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 24,
  },
  loadingContainer: {
    width: "100%",
    alignItems: "center",
  },
  progressBarBackground: {
    width: 192,
    height: 6,
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#10b981",
    borderRadius: 3,
  },
  redirectingText: {
    fontSize: 14,
    color: "#6b7280",
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.4,
    backgroundColor: "#3b82f6",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
    zIndex: 10,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    position: "relative",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: 1,
  },
  logoGlow: {
    position: "absolute",
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "rgba(59, 130, 246, 0.3)",
    zIndex: -1,
  },
  brandName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
    letterSpacing: 1,
  },
  contentCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    zIndex: 10,
  },
  errorContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 12,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 14,
    textAlign: "center",
  },
  welcomeContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 24,
  },
  googleButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  guestButton: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: "#e5e7eb",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonInner: {
    flexDirection: "row",
    alignItems: "center",
  },
  googleIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  googleIcon: {
    width: 24,
    height: 24,
  },
  guestIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  guestEmoji: {
    fontSize: 20,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonMainText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 4,
  },
  buttonSubText: {
    fontSize: 14,
    color: "#6b7280",
  },
  arrowIcon: {
    fontSize: 18,
    color: "#9ca3af",
    fontWeight: "600",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  benefitsContainer: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  checkmark: {
    color: "#10b981",
    fontWeight: "bold",
    marginRight: 12,
  },
  benefitText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
  },
  link: {
    color: "#3b82f6",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

export default Login;
