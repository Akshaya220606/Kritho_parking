import React from "react";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const HeaderSearchBar = ({ value, onChangeText, placeholder, title }) => (
  <View style={styles.wrapper}>
    <View style={styles.headerRow}>
      <Ionicons name="search-outline" size={22} color="#1f2937" />
      <Text style={styles.title}>{title}</Text>
    </View>
    <View style={styles.searchContainer}>
      <Ionicons name="search-outline" size={20} color="#6b7280" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  wrapper: { padding: 16, gap: 12 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  title: { fontSize: 30, fontWeight: "700", color: "#111827" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  input: { marginLeft: 8, flex: 1, fontSize: 18, color: "#111827" }
});

export default HeaderSearchBar;
