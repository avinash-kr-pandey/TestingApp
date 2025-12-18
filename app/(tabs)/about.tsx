import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="business" size={60} color="#007AFF" />
        <Text style={styles.title}>About GoldCrownlabs Solutions</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Who We Are</Text>
        <Text style={styles.description}>
          GoldCrownlabs Solutions is a leading technology company specializing
          in mobile and web application development. We are committed to
          delivering high-quality software solutions that drive business growth
          and enhance user experiences.
        </Text>

        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.description}>
          To empower businesses with innovative digital solutions that
          streamline operations, engage customers, and drive success in the
          digital age.
        </Text>

        <Text style={styles.sectionTitle}>What We Do</Text>
        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Ionicons name="phone-portrait" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Mobile App Development</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="globe" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Web Development</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="cloud" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Cloud Solutions</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="analytics" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Digital Transformation</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactInfo}>
          <View style={styles.contactItem}>
            <Ionicons name="mail" size={20} color="#666" />
            <Text style={styles.contactText}>hr@GoldCrownlabs.in</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="call" size={20} color="#666" />
            <Text style={styles.contactText}>+91 9999999999</Text>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="earth" size={20} color="#666" />
            <Text style={styles.contactText}>
              https://www.GoldCrownlabs.com
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "white",
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    color: "#333",
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#333",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#666",
    marginBottom: 15,
  },
  featureList: {
    marginVertical: 10,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  featureText: {
    fontSize: 16,
    marginLeft: 12,
    color: "#333",
  },
  contactInfo: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 12,
    color: "#666",
  },
});
