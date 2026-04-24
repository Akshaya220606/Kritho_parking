import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import ZoneMapScreen from "../screens/ZoneMapScreen";
import RecommendationScreen from "../screens/RecommendationScreen";
import NavigationScreen from "../screens/NavigationScreen";
import FeedbackScreen from "../screens/FeedbackScreen";
import VoiceAssistantScreen from "../screens/VoiceAssistantScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const ExploreStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeScreen" component={HomeScreen} />
    <Stack.Screen name="ZoneMapScreen" component={ZoneMapScreen} />
    <Stack.Screen name="RecommendationScreen" component={RecommendationScreen} />
    <Stack.Screen name="NavigationScreen" component={NavigationScreen} />
    <Stack.Screen name="FeedbackScreen" component={FeedbackScreen} />
    <Stack.Screen name="VoiceAssistantScreen" component={VoiceAssistantScreen} />
  </Stack.Navigator>
);

const Placeholder = HomeScreen;

const icons = {
  Explore: "compass-outline",
  Saved: "bookmark-outline",
  Activity: "time-outline",
  Profile: "person-outline"
};

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#6b7280",
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={icons[route.name]} size={size} color={color} />
        )
      })}
    >
      <Tab.Screen name="Explore" component={ExploreStack} />
      <Tab.Screen name="Saved" component={Placeholder} />
      <Tab.Screen name="Activity" component={Placeholder} />
      <Tab.Screen name="Profile" component={Placeholder} />
    </Tab.Navigator>
  );
}
