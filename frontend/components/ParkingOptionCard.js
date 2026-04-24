import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ParkingOptionCard = ({ option }) => (
  <View style={[styles.card, { borderLeftColor: option.color }]}>
    <View style={styles.row}>
      <Text style={[styles.type, { color: option.color }]}>{option.type.toUpperCase()}</Text>
      <Text style={styles.match}>{Math.round(option.parkingProbability * 100)}% Match</Text>
    </View>
    <Text style={styles.title}>{option.title}</Text>
    <View style={styles.grid}>
      <Text style={styles.metric}>Arrival {option.travelTimeMins} min</Text>
      <Text style={styles.metric}>Cost ${option.costUsd}</Text>
      <Text style={styles.metric}>Safety {option.safety}</Text>
      <Text style={styles.metric}>Last Mile {option.lastMileMins} min</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.96)",
    borderRadius: 16,
    borderLeftWidth: 5,
    padding: 14,
    marginBottom: 12
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  type: { fontWeight: "700", fontSize: 22 },
  match: { color: "#374151", fontWeight: "600", fontSize: 16 },
  title: { color: "#1f2937", fontWeight: "700", fontSize: 18, marginBottom: 10 },
  grid: { gap: 6 },
  metric: { color: "#4b5563", fontSize: 15 }
});

export default ParkingOptionCard;
