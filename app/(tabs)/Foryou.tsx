import React from "react";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import Svg, { Path } from "react-native-svg";

// SVG Icon Components (kept in case you want to reuse them later)
const HomeIcon = ({ color = "#7DF9FF", size = 24 }) => (
  <Svg
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke={color}
    width={size}
    height={size}
  >
    <Path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 
      1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 
      1.125.504 1.125 1.125V21h4.125c.621 0 
      1.125-.504 1.125-1.125V9.75M8.25 21h7.5"
    />
  </Svg>
);

// Mock data
const todayForYouData = [
  {
    title: "EINSTEIN",
    author: "Walter Isaacson",
    imageUrl: "https://placehold.co/300x450/1e1b4b/ffffff?text=EINSTEIN",
  },
  {
    title: "THE REPUBLIC",
    author: "Plato",
    imageUrl: "https://placehold.co/300x450/374151/ffffff?text=THE+REPUBLIC",
  },
  {
    title: "SAPIENS",
    author: "Yuval Noah Harari",
    imageUrl: "https://placehold.co/300x450/3b0764/ffffff?text=SAPIENS",
  },
];

const microlearningData = [
  { title: "WHO", imageUrl: "https://placehold.co/150x150/f59e0b/000000?text=WHO" },
  { title: "SCRUM", imageUrl: "https://placehold.co/150x150/ef4444/ffffff?text=SCRUM" },
  { title: "Becoming Nic...", imageUrl: "https://placehold.co/150x150/8b5cf6/ffffff?text=Becoming" },
  { title: "THE ART OF POWER", imageUrl: "https://placehold.co/150x150/3b82f6/ffffff?text=POWER" },
  { title: "Thinking, Fast...", imageUrl: "https://placehold.co/150x150/10b981/ffffff?text=Thinking" },
];

const ForYouScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.menuIcon}>
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={[styles.menuLine, { width: 10 }]} />
        </View>
        <Text style={styles.headerTitle}>Blynkr</Text>
      </View>

      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        {/* Today for you */}
        <Text style={styles.sectionTitle}>Today for you</Text>
        <Text style={styles.sectionSubtitle}>
          Similar summaries to the ones you liked
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {todayForYouData.map((item, index) => (
            <View key={index} style={styles.card}>
              <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardAuthor}>{item.author}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Microlearning */}
        <Text style={styles.sectionTitle}>Daily microlearning session</Text>
        <Text style={styles.sectionSubtitle}>
          Tap through 10 bits of knowledge in 3 min
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {microlearningData.map((item, index) => (
            <View key={index} style={styles.microCard}>
              <Image source={{ uri: item.imageUrl }} style={styles.microImage} />
              <Text style={styles.microTitle}>{item.title}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Now Playing */}
        <View style={styles.nowPlaying}>
          <Image
            source={{
              uri: "https://placehold.co/100x100/22c55e/ffffff?text=Slow",
            }}
            style={styles.nowPlayingImage}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.nowPlayingTitle}>Thinking, Fast and Slow</Text>
            <Text style={styles.nowPlayingSubtitle}>🎧 6 mins left</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  menuIcon: {
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 6,
    marginRight: 12,
  },
  menuLine: { height: 2, width: 16, backgroundColor: "#000", marginBottom: 3 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#fff" },

  main: { flex: 1, paddingHorizontal: 16 },

  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#fff", marginTop: 16 },
  sectionSubtitle: { fontSize: 14, color: "gray", marginBottom: 8 },

  card: { width: 140, marginRight: 12 },
  cardImage: { width: "100%", height: 180, borderRadius: 10, marginBottom: 6 },
  cardTitle: { fontWeight: "bold", color: "#fff" },
  cardAuthor: { fontSize: 12, color: "gray" },

  microCard: { width: 100, marginRight: 12, alignItems: "center" },
  microImage: { width: 100, height: 100, borderRadius: 10, marginBottom: 6 },
  microTitle: { fontSize: 12, color: "#fff", textAlign: "center" },

  nowPlaying: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f2937",
    borderRadius: 10,
    padding: 12,
    marginTop: 20,
  },
  nowPlayingImage: { width: 50, height: 50, borderRadius: 6, marginRight: 12 },
  nowPlayingTitle: { fontWeight: "bold", color: "#fff" },
  nowPlayingSubtitle: { fontSize: 12, color: "gray" },
});

export default ForYouScreen;
