import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const VoiceButton = ({ onPress, label = "Ask voice assistant" }) => (
  <Pressable style={styles.button} onPress={onPress}>
    <Ionicons name="mic" size={18} color="#fff" />
    <Text style={styles.text}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#1d4ed8",
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8
  },
  text: { color: "#fff", fontWeight: "700", fontSize: 16 }
});

export default VoiceButton;
