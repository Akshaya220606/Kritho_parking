import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator } from "react-native";
import { voiceService } from "../services/voiceService";

export default function VoiceAssistantScreen() {
  const [query, setQuery] = useState("Find parking near mall");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    setLoading(true);
    try {
      const message = await voiceService.ask(query);
      setResponse(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Assistant</Text>
      <Text style={styles.subtitle}>Simulated voice query for future speech integration</Text>
      <TextInput value={query} onChangeText={setQuery} style={styles.input} />
      <Pressable style={styles.button} onPress={handleAsk}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send Voice Query</Text>}
      </Pressable>
      {response ? (
        <View style={styles.responseBox}>
          <Text style={styles.response}>{response}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8fafc" },
  title: { fontSize: 30, fontWeight: "700", color: "#111827", marginTop: 30 },
  subtitle: { marginTop: 8, color: "#6b7280", fontSize: 15 },
  input: { marginTop: 16, backgroundColor: "#fff", borderRadius: 12, padding: 14, fontSize: 16 },
  button: { marginTop: 12, backgroundColor: "#2563eb", borderRadius: 12, paddingVertical: 14, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  responseBox: { marginTop: 16, backgroundColor: "#e0f2fe", borderRadius: 12, padding: 12 },
  response: { color: "#0c4a6e", fontSize: 16, fontWeight: "600" }
});
