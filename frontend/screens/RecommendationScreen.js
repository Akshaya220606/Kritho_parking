import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import MapContainer from "../components/MapContainer";
import ParkingOptionCard from "../components/ParkingOptionCard";
import { useAppContext } from "../context/AppContext";

export default function RecommendationScreen({ navigation }) {
  const { recommendations, destination } = useAppContext();

  return (
    <MapContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Destination Results</Text>
        <Text style={styles.subtitle}>{destination || "Financial District"}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {recommendations.map((option) => (
          <ParkingOptionCard key={option.type} option={option} />
        ))}
      </ScrollView>
      <Pressable style={styles.cta} onPress={() => navigation.navigate("NavigationScreen")}>
        <Text style={styles.ctaText}>Start Navigation</Text>
      </Pressable>
    </MapContainer>
  );
}

const styles = StyleSheet.create({
  header: { margin: 16, backgroundColor: "rgba(255,255,255,0.95)", borderRadius: 16, padding: 14 },
  title: { fontSize: 30, fontWeight: "700", color: "#111827" },
  subtitle: { color: "#4b5563", marginTop: 4, fontSize: 16 },
  content: { paddingHorizontal: 16, paddingBottom: 90 },
  cta: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: "#2563eb",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center"
  },
  ctaText: { color: "#fff", fontWeight: "700", fontSize: 17 }
});
