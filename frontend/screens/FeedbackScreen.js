import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useAppContext } from "../context/AppContext";

export default function FeedbackScreen({ navigation }) {
  const [message, setMessage] = useState("");
  const { submitFeedback } = useAppContext();

  const handleSubmit = async (success) => {
    const result = await submitFeedback(success);
    setMessage(result?.message || "Feedback sent");
    if (success) navigation.navigate("HomeScreen");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How was your parking experience?</Text>
      <Pressable style={[styles.btn, { backgroundColor: "#22c55e" }]} onPress={() => handleSubmit(true)}>
        <Text style={styles.btnText}>Smooth & Successful</Text>
      </Pressable>
      <Pressable style={[styles.btn, { backgroundColor: "#ef4444" }]} onPress={() => handleSubmit(false)}>
        <Text style={styles.btnText}>Could be Better</Text>
      </Pressable>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 20, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700", color: "#111827", marginBottom: 18 },
  btn: { paddingVertical: 15, borderRadius: 12, alignItems: "center", marginBottom: 12 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  message: { marginTop: 14, color: "#1d4ed8", fontWeight: "700", fontSize: 16 }
});
