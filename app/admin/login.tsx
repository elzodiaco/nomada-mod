import React, { useState } from "react";
import {
  View, Text, TextInput, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator, Image,
} from "react-native";
import { router } from "expo-router";
import { useAdmin } from "@/lib/admin-context";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

export default function AdminLoginScreen() {
  const colors = useColors();
  const { login } = useAdmin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!password.trim()) {
      setError("Ingresa la contraseña de administrador");
      return;
    }
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 600));
    const ok = login(password);
    setLoading(false);
    if (ok) {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace("/admin/dashboard" as any);
    } else {
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setError("Contraseña incorrecta. Inténtalo de nuevo.");
      setPassword("");
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: "#0A0A0A" }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        {/* Logo */}
        <View style={styles.logoWrap}>
          <Image
            source={require("@/assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.appName}>NÓMADA</Text>
          <Text style={styles.subtitle}>Panel de Administrador</Text>
        </View>

        {/* Card */}
        <View style={[styles.card, { backgroundColor: "#1A1A1A", borderColor: "#D4A843" }]}>
          <Text style={[styles.cardTitle, { color: "#D4A843" }]}>Acceso Restringido</Text>
          <Text style={[styles.cardDesc, { color: "#9BA1A6" }]}>
            Ingresa la contraseña de administrador para gestionar destinos, WiFi y experiencias.
          </Text>

          <TextInput
            style={[styles.input, {
              backgroundColor: "#111",
              borderColor: error ? "#EF4444" : "#333",
              color: "#ECEDEE",
            }]}
            placeholder="Contraseña de administrador"
            placeholderTextColor="#555"
            secureTextEntry
            value={password}
            onChangeText={v => { setPassword(v); setError(""); }}
            onSubmitEditing={handleLogin}
            returnKeyType="done"
            autoCapitalize="none"
          />

          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.btn,
              { backgroundColor: "#D4A843", opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#0A0A0A" />
            ) : (
              <Text style={styles.btnText}>Ingresar al Panel</Text>
            )}
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}
            onPress={() => router.back()}
          >
            <Text style={[styles.backText, { color: "#9BA1A6" }]}>← Volver a la app</Text>
          </Pressable>
        </View>

        <Text style={[styles.hint, { color: "#444" }]}>
          Solo personal autorizado de Nómada
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  logoWrap: { alignItems: "center", marginBottom: 32 },
  logo: { width: 72, height: 72, marginBottom: 12 },
  appName: { fontSize: 28, fontWeight: "800", color: "#D4A843", letterSpacing: 4 },
  subtitle: { fontSize: 13, color: "#9BA1A6", marginTop: 4, letterSpacing: 2 },
  card: {
    width: "100%", maxWidth: 400,
    borderRadius: 16, borderWidth: 1,
    padding: 24, gap: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", textAlign: "center" },
  cardDesc: { fontSize: 13, lineHeight: 20, textAlign: "center" },
  input: {
    borderWidth: 1, borderRadius: 10,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15,
  },
  errorText: { color: "#EF4444", fontSize: 13, textAlign: "center" },
  btn: {
    borderRadius: 10, paddingVertical: 14,
    alignItems: "center", justifyContent: "center",
  },
  btnText: { color: "#0A0A0A", fontWeight: "700", fontSize: 15 },
  backBtn: { alignItems: "center", paddingVertical: 8 },
  backText: { fontSize: 13 },
  hint: { marginTop: 24, fontSize: 12 },
});
