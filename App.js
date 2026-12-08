// Laboratory 6: React Native (Expo) Layout and Display Components
// Name:    PERADILLA, DANNIELLE MIGUEL L.
// Section: BSIT 3-6

import React from "react";
import { View, Text, Image, ScrollView, StatusBar, StyleSheet } from "react-native";
// Step 7: SafeAreaView comes from react-native-safe-area-context (not react-native)
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = ["Reading", "Gaming", "Basketball", "Cooking"];

export default function App() {
  return (
    // Step 7: SafeAreaView keeps content away from the notch and status bar
    <SafeAreaView style={styles.container}>
      {/* Step 7: StatusBar style (light text on the dark header) */}
      <StatusBar barStyle="light-content" backgroundColor="#3a3a3a" />

      {/* Step 5: HEADER (fixed at the top) */}
      <View style={styles.header}>
        {/* Step 2: local image, circle = width = height and borderRadius = half */}
        <Image
          source={require("./assets/profile.png")}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Dannielle Miguel L. Peradilla</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* Step 5 and 6: BODY (flex: 1 fills the space, ScrollView makes it scroll) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>
          Hi! I am a third-year IT student who loves building mobile apps and
          learning new tools. I enjoy working with my groupmates on school
          projects, and I like solving problems with code. In my free time I
          try out new apps, practice programming, and relax with my hobbies.
          I want to become a software developer someday and keep learning every
          day.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {hobbies.map((hobby) => (
          <Text key={hobby} style={styles.hobby}>
            {"\u2022"} {hobby}
          </Text>
        ))}

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        {/* Step 3: online image needs an explicit width and height */}
        <Image
          source={{ uri: "https://picsum.photos/300/200" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* Step 5: FOOTER (stays at the bottom of the screen) */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {"\u00A9"} 2026 Dannielle Miguel L. Peradilla
        </Text>
      </View>
    </SafeAreaView>
  );
}

// Step 4: all styles in StyleSheet.create()
const styles = StyleSheet.create({
  // The whole screen. flex: 1 = fill all available space.
  container: {
    flex: 1,
    backgroundColor: "#3a3a3a",
  },

  // HEADER: column layout (default), centered
  header: {
    backgroundColor: "#3a3a3a",
    alignItems: "center",       // center horizontally
    justifyContent: "center",   // center vertically
    paddingVertical: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,           // half of width/height = circle
    borderWidth: 3,
    borderColor: "#ffffff",
  },
  name: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 12,
  },
  course: {
    color: "#cccccc",
    fontSize: 14,
    marginTop: 4,
  },

  // BODY: takes the remaining space between header and footer
  body: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  bodyContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginTop: 12,
    marginBottom: 6,
  },
  bio: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 20,
  },
  hobby: {
    fontSize: 14,
    color: "#555555",
    marginBottom: 4,
  },
  onlineImage: {
    width: 300,
    height: 200,
    borderRadius: 10,
    marginTop: 4,
    marginBottom: 16,
  },

  // FOOTER: row layout to show justifyContent / alignItems
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3a3a3a",
    padding: 14,
  },
  footerText: {
    color: "#ffffff",
    fontSize: 12,
  },
});
