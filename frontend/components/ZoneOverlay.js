import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ZoneOverlay = ({ title, subtitle, badge }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
    {badge ? <Text style={styles.badge}>{badge}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.92)",
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 20,
    padding: 16
  },
  title: { fontSize: 22, fontWeight: "700", color: "#111827" },
  subtitle: { fontSize: 16, color: "#4b5563", marginTop: 4 },
  badge: {
    marginTop: 10,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    color: "#1d4ed8",
    backgroundColor: "#dbeafe",
    fontWeight: "700"
  }
});

export default ZoneOverlay;
