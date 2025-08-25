import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarStyle: {
          backgroundColor: "black",
          borderTopWidth: 0,
          height: 100,
        },
        tabBarActiveTintColor: "#7df9ff",
        tabBarInactiveTintColor: "white",
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === "Foryou") {
            iconName = "home-outline"; // Foryou = Home
          } else if (route.name === "Library") {
            iconName = "library-outline"; // Library
          } else if (route.name === "Profile") {
            iconName = "person-outline"; // Profile
          } else {
            iconName = "ellipse-outline"; // fallback
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen
        name="Foryou"
        options={{ title: "Foryou" }}
      />
      <Tabs.Screen
        name="Library"
        options={{ title: "Library" }}
      />
      <Tabs.Screen
        name="Profile"
        options={{ title: "Profile" }}
      />
    </Tabs>
  );
}
