import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from "react-native";
import MapContainer from "../components/MapContainer";
import { useAppContext } from "../context/AppContext";

export default function NavigationScreen({ navigation }) {
  const { navigationData, loadNavigationData, loading } = useAppContext();

  useEffect(() => {
    loadNavigationData();
  }, []);

  return (
    <MapContainer>
      <View style={styles.panel}>
        <Text style={styles.title}>Green Zone A (Recommended)</Text>
        {loading && !navigationData ? (
          <ActivityIndicator size="large" color="#1d4ed8" />
        ) : (
          <>
            <Text style={styles.meta}>ETA: {navigationData?.etaMins} min</Text>
            <Text style={styles.meta}>Distance: {navigationData?.distanceKm} km</Text>
            <Text style={styles.meta}>Mode: {navigationData?.mode}</Text>
            {navigationData?.route?.map((step) => (
              <Text key={step} style={styles.step}>
                • {step}
              </Text>
            ))}
          </>
        )}
        <Pressable style={styles.btn} onPress={() => navigation.navigate("FeedbackScreen")}>
          <Text style={styles.btnText}>Reached Parking</Text>
        </Pressable>
      </View>
    </MapContainer>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginTop: "auto",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16
  },
  title: { fontSize: 27, fontWeight: "700", color: "#111827", marginBottom: 8 },
  meta: { color: "#374151", fontSize: 16, marginBottom: 4 },
  step: { color: "#1f2937", fontSize: 15, marginTop: 5 },
  btn: { marginTop: 14, backgroundColor: "#2563eb", borderRadius: 12, paddingVertical: 14, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 }
});
