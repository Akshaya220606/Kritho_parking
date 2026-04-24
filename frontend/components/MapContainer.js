import React from "react";
import { StyleSheet, View } from "react-native";

const MapContainer = ({ children }) => (
  <View style={styles.map}>
    <View style={styles.overlay}>{children}</View>
  </View>
);

const styles = StyleSheet.create({
  map: { flex: 1, backgroundColor: "#dbeafe" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.35)"
  }
});

export default MapContainer;
