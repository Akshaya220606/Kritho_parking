import React from "react";
import { View, Text, StyleSheet } from "react-native";

const BottomSheetModal = ({ title, children }) => (
  <View style={styles.sheet}>
    <View style={styles.handle} />
    <Text style={styles.title}>{title}</Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  sheet: {
    marginTop: "auto",
    backgroundColor: "#f8fafc",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 16,
    minHeight: 240
  },
  handle: {
    width: 64,
    height: 6,
    borderRadius: 5,
    backgroundColor: "#d1d5db",
    alignSelf: "center",
    marginBottom: 16
  },
  title: { fontSize: 22, fontWeight: "700", color: "#111827", marginBottom: 14 }
});

export default BottomSheetModal;
