import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// --- Simple Text Icons for Demo ---
const GoogleIcon = () => <Text style={styles.googleIcon}>G</Text>;
const FacebookIcon = () => <Text style={styles.fbIcon}>f</Text>;
const AppleIcon = () => <Text style={styles.appleIcon}></Text>;
const MailIcon = () => <Text style={styles.mailIcon}>@</Text>;

// --- Profile Screen ---
const ProfileScreen = () => {
  return (
    <ScrollView style={styles.profileContainer} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.profileTitle}>Profile</Text>
        <TouchableOpacity>
          <Text style={{ fontSize: 28 }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Promo Card */}
      <View style={styles.promoCard}>
        <View style={styles.promoTextContainer}>
          <Text style={styles.promoText}>
            Sign up to make sure your progress and stats won’t be lost
          </Text>
        </View>
        <View style={styles.promoIconContainer}>
          <Text style={styles.promoKeyIcon}>🔑</Text>
          <Text style={styles.promoLockIcon}>🔒</Text>
        </View>
      </View>

      {/* Google Button */}
      <TouchableOpacity style={styles.googleButton}>
        <GoogleIcon />
        <Text style={styles.googleButtonText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Social Buttons */}
      <View style={styles.socialButtonsContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <FacebookIcon />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <AppleIcon />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButton}>
          <MailIcon />
        </TouchableOpacity>
      </View>

      {/* Achievements */}
      <Text style={styles.achievementsTitle}>Achievements</Text>
      <View style={styles.achievementsContainer}>
        <View style={styles.achievementCircle} />
        <View style={styles.achievementCircle} />
      </View>
    </ScrollView>
  );
};

// --- Main App ---
export default function BlynkrApp() {
  return (
    <View style={styles.container}>
      <ProfileScreen />
      <View style={styles.nowPlayingBanner}>
        <Text style={styles.nowPlayingImage}>🖼️</Text>
        <View>
          <Text style={styles.nowPlayingTitle}>Thinking, Fast and Slow</Text>
          <Text style={styles.nowPlayingTime}>🎧 6 mins left</Text>
        </View>
      </View>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  profileContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
  },
  profileTitle: {
    fontWeight: "bold",
    fontSize: 34,
    color: "#fff",
  },
  promoCard: {
    backgroundColor: "#1C1C1E",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  promoTextContainer: {
    flex: 1,
  },
  promoText: {
    fontSize: 16,
    color: "#fff",
    marginRight: 10,
  },
  promoIconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  promoKeyIcon: {
    fontSize: 40,
    color: "#A020F0",
    marginRight: 10,
  },
  promoLockIcon: {
    fontSize: 50,
    color: "#FFA500",
  },
  googleButton: {
    backgroundColor: "#7DF9FF",
    borderRadius: 25,
    padding: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  googleIcon: {
    fontSize: 20,
    color: "black",
    fontWeight: "bold",
  },
  googleButtonText: {
    fontWeight: "bold",
    fontSize: 17,
    color: "#000",
    marginLeft: 10,
  },
  socialButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },
  socialButton: {
    backgroundColor: "#2C2C2E",
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  fbIcon: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  appleIcon: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  mailIcon: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  achievementsTitle: {
    fontWeight: "bold",
    fontSize: 22,
    color: "#fff",
    marginBottom: 15,
  },
  achievementsContainer: {
    flexDirection: "row",
  },
  achievementCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1C1C1E",
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#7DF9FF",
  },
  nowPlayingBanner: {
    backgroundColor: "#1C1C1E",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#2C2C2E",
  },
  nowPlayingImage: {
    fontSize: 40,
    marginRight: 15,
  },
  nowPlayingTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  nowPlayingTime: {
    color: "#8A8A8D",
    fontSize: 14,
  },
});
