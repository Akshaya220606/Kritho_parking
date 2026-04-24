import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import MapContainer from "../components/MapContainer";
import ZoneOverlay from "../components/ZoneOverlay";
import { useAppContext } from "../context/AppContext";
import VoiceButton from "../components/VoiceButton";

export default function ZoneMapScreen({ navigation }) {
  const { analysis } = useAppContext();
  const zoneType = analysis?.zoneType || "unstructured";

  return (
    <MapContainer>
      <ZoneOverlay
        title={`Strategy: ${zoneType === "structured" ? "Smart Garage Entry" : "Park at the Edge"}`}
        subtitle={zoneType === "structured" ? "High occupancy in primary lot." : "Unstructured zone detected around destination."}
        badge={zoneType === "structured" ? "Structured zone" : "Unstructured zone"}
      />
      <View style={styles.bottom}>
        <Pressable style={styles.primary} onPress={() => navigation.navigate("RecommendationScreen")}>
          <Text style={styles.primaryText}>View Recommendations</Text>
        </Pressable>
        <VoiceButton onPress={() => navigation.navigate("VoiceAssistantScreen")} />
      </View>
    </MapContainer>
  );
}

const styles = StyleSheet.create({
  bottom: { marginTop: "auto", padding: 16, gap: 12 },
  primary: { backgroundColor: "#1d4ed8", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  primaryText: { color: "#fff", fontWeight: "700", fontSize: 17 }
});
