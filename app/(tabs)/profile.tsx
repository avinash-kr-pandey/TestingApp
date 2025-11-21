import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Define TypeScript interfaces
interface User {
  name: string;
  email: string;
  joinDate: string;
  orders: number;
  wishlist: number;
}

export default function ProfileScreen() {
  const [user, setUser] = useState<User>({
    name: "Avinash",
    email: "avinash@example.com",
    joinDate: "January 2024",
    orders: 0,
    wishlist: 0,
  });

  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const [nameOptions] = useState<string[]>([
    "Avinash",
    "Avinash Kumar",
    "Avinash Sharma",
    "Avinash Patel",
  ]);

  const handleNameSelect = (selectedName: string): void => {
    setUser({ ...user, name: selectedName });
    setDropdownVisible(false);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Winter-themed Background */}
      <View style={styles.winterHeader}>
        <View style={styles.snowFlake} />
        <View style={[styles.snowFlake, { top: 40, left: 50 }]} />
        <View style={[styles.snowFlake, { top: 80, right: 30 }]} />
      </View>

      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="snow" size={40} color="#007AFF" />
          </View>
          <View style={styles.avatarOverlay}>
            <Ionicons name="camera" size={20} color="white" />
          </View>
        </View>

        {/* Name with Dropdown */}
        <TouchableOpacity
          style={styles.nameContainer}
          onPress={() => setDropdownVisible(true)}
        >
          <Text style={styles.userName}>{user.name}</Text>
          <Ionicons
            name="chevron-down"
            size={16}
            color="#333"
            style={styles.dropdownIcon}
          />
        </TouchableOpacity>

        <Text style={styles.userEmail}>{user.email}</Text>
        <Text style={styles.joinDate}>Member since {user.joinDate}</Text>
      </View>

      {/* Stats with Winter Theme */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <Ionicons name="cube" size={24} color="#007AFF" />
          </View>
          <Text style={styles.statNumber}>{user.orders}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <Ionicons name="heart" size={24} color="#FF6B6B" />
          </View>
          <Text style={styles.statNumber}>{user.wishlist}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <Ionicons name="star" size={24} color="#FFD700" />
          </View>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menuContainer}>
        <View style={styles.menuHeader}>
          <Ionicons name="settings" size={20} color="#007AFF" />
          <Text style={styles.menuTitle}>Account Settings</Text>
        </View>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="person" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Personal Information</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="lock-closed" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Privacy & Security</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="notifications" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Notifications</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="card" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Payment Methods</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <View style={[styles.menuHeader, { marginTop: 20 }]}>
          <Ionicons name="help-buoy" size={20} color="#007AFF" />
          <Text style={styles.menuTitle}>Support</Text>
        </View>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="help-circle" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Help & Support</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="document-text" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Terms & Conditions</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="shield-checkmark" size={24} color="#007AFF" />
          <Text style={styles.menuText}>Privacy Policy</Text>
          <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out" size={24} color="#FF3B30" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      {/* Name Dropdown Modal */}
      <Modal
        visible={isDropdownVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setDropdownVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.dropdownContainer}>
              <Text style={styles.dropdownTitle}>Select Name</Text>
              {nameOptions.map((name: string, index: number) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dropdownItem,
                    user.name === name && styles.dropdownItemSelected,
                  ]}
                  onPress={() => handleNameSelect(name)}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      user.name === name && styles.dropdownItemTextSelected,
                    ]}
                  >
                    {name}
                  </Text>
                  {user.name === name && (
                    <Ionicons name="checkmark" size={20} color="#007AFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </ScrollView>
  );
}

// Styles remain the same as previous version
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f8ff",
  },
  winterHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: "#667eea",
  },
  snowFlake: {
    position: "absolute",
    width: 8,
    height: 8,
    backgroundColor: "white",
    borderRadius: 4,
    top: 20,
    left: 30,
  },
  profileHeader: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "white",
    margin: 15,
    marginTop: 60,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#e6f2ff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#007AFF",
  },
  avatarOverlay: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#007AFF",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "white",
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginRight: 5,
  },
  dropdownIcon: {
    marginLeft: 5,
  },
  userEmail: {
    fontSize: 16,
    color: "#666",
    marginBottom: 5,
  },
  joinDate: {
    fontSize: 14,
    color: "#999",
    fontStyle: "italic",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 20,
    margin: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E5E5EA",
  },
  menuContainer: {
    backgroundColor: "white",
    margin: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: "hidden",
  },
  menuHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f8f9fa",
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginLeft: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    marginLeft: 15,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    padding: 15,
    margin: 15,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoutText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF3B30",
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  dropdownContainer: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    width: "80%",
    maxWidth: 300,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    textAlign: "center",
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 8,
    marginBottom: 5,
  },
  dropdownItemSelected: {
    backgroundColor: "#e6f2ff",
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#333",
  },
  dropdownItemTextSelected: {
    color: "#007AFF",
    fontWeight: "600",
  },
});
