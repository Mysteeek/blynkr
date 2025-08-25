import React, { useState } from "react";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// --- Helper Icon Components (for demo only) ---
const SearchIcon = () => <Text style={{ color: "white" }}>🔍</Text>;
const DownloadIcon = () => <Text style={{ color: "white" }}>⬇️</Text>;
const MoreIcon = () => <Text style={{ color: "white" }}>⋮</Text>;
const HeadphoneIcon = () => <Text style={{ color: "gray" }}>🎧</Text>;

// --- Types ---
type Book = {
  id: string;
  title: string;
  author: string;
  cover: string;
};

type BookCardProps = {
  book: Book;
};

type BookSectionProps = {
  title: string;
  count: number;
  books: Book[];
};

// --- Mock Data ---
const continueBooks: Book[] = [
  {
    id: "1",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman, P...",
    cover:
      "https://placehold.co/300x440/000000/7DF9FF?text=THINKING,\nFAST+AND+SLOW",
  },
  {
    id: "2",
    title: "The Autistic Brain",
    author: "Temple Grandin, Ric...",
    cover:
      "https://placehold.co/300x440/FFFFFF/000000?text=The\nAutistic\nBrain",
  },
  {
    id: "3",
    title: "Another Book",
    author: "Some Author",
    cover: "https://placehold.co/300x440/CCCCCC/000000?text=Another\nBook",
  },
];

const savedForLaterBooks: Book[] = [
  {
    id: "4",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    cover:
      "https://placehold.co/300x440/000000/7DF9FF?text=THINKING,\nFAST+AND+SLOW",
  },
  {
    id: "5",
    title: "Python Crash Course",
    author: "Eric Matthes",
    cover: "https://placehold.co/300x440/333333/FFFFFF?text=PYTHON",
  },
  {
    id: "6",
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://placehold.co/300x440/555555/FFFFFF?text=ATOMIC\nHABITS",
  },
];

// --- Reusable Components ---
const BookCard: React.FC<BookCardProps> = ({ book }) => (
  <View style={styles.bookCard}>
    <View style={styles.bookImageWrapper}>
      <Image source={{ uri: book.cover }} style={styles.bookImage} />
      <View style={styles.bookActions}>
        <TouchableOpacity style={styles.actionBtn}>
          <DownloadIcon />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <MoreIcon />
        </TouchableOpacity>
      </View>
    </View>
    <Text style={styles.bookTitle} numberOfLines={1}>
      {book.title}
    </Text>
    <Text style={styles.bookAuthor} numberOfLines={1}>
      {book.author}
    </Text>
  </View>
);

const BookSection: React.FC<BookSectionProps> = ({ title, count, books }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionCount}>{count}</Text>
    </View>
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.sectionScroll}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </ScrollView>
  </View>
);

const LibraryTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Summaries");
  const tabs = [
    { name: "Summaries", count: 37 },
    { name: "Repetition", count: 0 },
    { name: "Highlights", count: 0 },
  ];

  return (
    <View style={styles.tabsContainer}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => setActiveTab(tab.name)}
          style={styles.tabButton}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === tab.name
                ? styles.tabTextActive
                : styles.tabTextInactive,
            ]}
          >
            {tab.name} <Text>{tab.count}</Text>
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const PlayerOverlay: React.FC = () => (
  <View style={styles.playerOverlay}>
    <Image
      source={{
        uri: "https://placehold.co/80x80/000000/7DF9FF?text=TF",
      }}
      style={styles.playerImage}
    />
    <View style={{ flex: 1 }}>
      <Text style={styles.playerTitle}>Thinking, Fast and Slow</Text>
      <View style={styles.playerSubtitleRow}>
        <HeadphoneIcon />
        <Text style={styles.playerSubtitle}>6 mins left</Text>
      </View>
    </View>
    <TouchableOpacity>
      <Text style={styles.playerButton}>T</Text>
    </TouchableOpacity>
  </View>
);

// --- Main App ---
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Library</Text>
        <TouchableOpacity>
          <SearchIcon />
        </TouchableOpacity>
      </View>

      {/* Main */}
      <ScrollView style={{ flex: 1 }}>
        <LibraryTabs />
        <BookSection title="Continue" count={3} books={continueBooks} />
        <BookSection
          title="Saved for later"
          count={5}
          books={savedForLaterBooks}
        />
      </ScrollView>

      {/* Overlay (Now Playing) */}
      <PlayerOverlay />
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  headerTitle: { color: "white", fontSize: 28, fontWeight: "bold" },

  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#333",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tabButton: { paddingVertical: 12, marginRight: 20 },
  tabText: { fontSize: 16 },
  tabTextActive: {
    color: "white",
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderColor: "#7DF9FF",
  },
  tabTextInactive: { color: "gray" },

  section: { marginBottom: 20 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { color: "white", fontSize: 20, fontWeight: "bold" },
  sectionCount: { color: "gray", marginLeft: 8 },
  sectionScroll: { paddingHorizontal: 16 },

  bookCard: { width: 140, marginRight: 12 },
  bookImageWrapper: { position: "relative" },
  bookImage: { width: "100%", height: 200, borderRadius: 10 },
  bookActions: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionBtn: {
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  bookTitle: { color: "white", fontWeight: "bold" },
  bookAuthor: { color: "gray", fontSize: 12 },

  playerOverlay: {
    position: "absolute",
    bottom: 20,
    left: 12,
    right: 12,
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  playerImage: { width: 40, height: 40, borderRadius: 6, marginRight: 12 },
  playerTitle: { color: "white", fontWeight: "bold", fontSize: 14 },
  playerSubtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  playerSubtitle: { color: "gray", marginLeft: 6, fontSize: 12 },
  playerButton: { color: "#7DF9FF", fontWeight: "bold", fontSize: 18 },
});
