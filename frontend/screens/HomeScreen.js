import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import HeaderSearchBar from "../components/HeaderSearchBar";
import BottomSheetModal from "../components/BottomSheetModal";
import MapContainer from "../components/MapContainer";
import { useAppContext } from "../context/AppContext";

export default function HomeScreen({ navigation }) {
  const [value, setValue] = useState("");
  const { analyzeAndLoadRecommendations, loading, error } = useAppContext();

  const handleAnalyze = async () => {
    await analyzeAndLoadRecommendations(value || "Citywalk Mall");
    navigation.navigate("ZoneMapScreen");
  };

  return (
    <MapContainer>
      <HeaderSearchBar
        title="ParkSmart AI"
        value={value}
        onChangeText={setValue}
        placeholder="Search for parking, EV charging..."
      />
      <BottomSheetModal title="Where to today?">
        <View style={styles.card}>
          <Text style={styles.place}>Office - 555 Market St</Text>
          <Text style={styles.meta}>24 mins • Best parking found</Text>
        </View>
        <Pressable style={styles.button} onPress={handleAnalyze}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Analyze Destination</Text>}
        </Pressable>
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </BottomSheetModal>
    </MapContainer>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#eef2ff", borderRadius: 12, padding: 12, marginBottom: 12 },
  place: { fontSize: 18, fontWeight: "700", color: "#111827" },
  meta: { marginTop: 4, fontSize: 14, color: "#4b5563" },
  button: { backgroundColor: "#2563eb", borderRadius: 12, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  error: { marginTop: 10, color: "#ef4444", fontWeight: "600" }
});
