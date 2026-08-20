import React, { useState } from "react";
import {
  View, Text, ScrollView, Pressable, StyleSheet,
  FlatList, TextInput, Alert, Platform, Modal, Image,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
// expo-image-picker only works on native; guard all calls with Platform.OS
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let ImagePicker: any = null;
if (Platform.OS !== "web") {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  ImagePicker = require("expo-image-picker");
}
import { useAdmin } from "@/lib/admin-context";
import { ScreenContainer } from "@/components/screen-container";
import { trpc } from "@/lib/trpc";
import * as Haptics from "expo-haptics";

type Tab = "destinations" | "wifi" | "experiences";

const C = {
  bg: "#0A0A0A", surface: "#1A1A1A", gold: "#D4A843",
  green: "#2D7A4A", red: "#EF4444", text: "#ECEDEE",
  muted: "#9BA1A6", border: "#2A2A2A",
};

// ─── Image Picker Button ───────────────────────────────────────────────────────
function ImagePickerField({
  value, onChange, uploading,
}: { value: string; onChange: (url: string) => void; uploading: boolean }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[styles.fieldLabel, { color: C.muted }]}>Imagen</Text>
      <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
        <TextInput
          style={[styles.fieldInput, { flex: 1, backgroundColor: "#111", borderColor: C.border, color: C.text }]}
          value={value}
          onChangeText={onChange}
          placeholder="URL o selecciona desde galería"
          placeholderTextColor="#555"
          autoCapitalize="none"
        />
        <Pressable
          style={[styles.galleryBtn, { backgroundColor: C.gold }]}
          onPress={async () => {
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              quality: 0.8,
              base64: true,
            });
            if (!result.canceled && result.assets[0].base64) {
              onChange("__uploading__");
              try {
                const res = await fetch("/api/trpc/upload.image", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    json: {
                      base64: result.assets[0].base64,
                      mimeType: result.assets[0].mimeType || "image/jpeg",
                      folder: "nomada-content",
                    },
                  }),
                });
                const json = await res.json();
                const url = json?.result?.data?.json?.url;
                onChange(url || "");
              } catch {
                onChange("");
                Alert.alert("Error", "No se pudo subir la imagen");
              }
            }
          }}
          disabled={uploading}
        >
          {uploading ? (
            <ActivityIndicator size="small" color="#0A0A0A" />
          ) : (
            <Text style={{ color: "#0A0A0A", fontWeight: "700", fontSize: 12 }}>📷</Text>
          )}
        </Pressable>
      </View>
      {value && value !== "__uploading__" && (
        <Image
          source={{ uri: value }}
          style={{ width: "100%", height: 100, borderRadius: 8, marginTop: 8 }}
          resizeMode="cover"
        />
      )}
    </View>
  );
}

// ─── Form Field ────────────────────────────────────────────────────────────────
function Field({ label, value, onChangeText, placeholder, keyboardType, multiline, numberOfLines }: {
  label: string; value: string; onChangeText: (v: string) => void;
  placeholder?: string; keyboardType?: any; multiline?: boolean; numberOfLines?: number;
}) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[styles.fieldLabel, { color: C.muted }]}>{label}</Text>
      <TextInput
        style={[styles.fieldInput, {
          backgroundColor: "#111", borderColor: C.border, color: C.text,
          height: multiline ? (numberOfLines || 3) * 22 : undefined,
          textAlignVertical: multiline ? "top" : "center",
        }]}
        value={value} onChangeText={onChangeText}
        placeholder={placeholder || label} placeholderTextColor="#555"
        keyboardType={keyboardType || "default"} multiline={multiline}
        numberOfLines={numberOfLines} autoCapitalize="none"
      />
    </View>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function FormModal({ visible, title, onClose, onSave, saving, children }: {
  visible: boolean; title: string; onClose: () => void; onSave: () => void;
  saving?: boolean; children: React.ReactNode;
}) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, { backgroundColor: C.surface, borderColor: C.gold }]}>
          <Text style={[styles.modalTitle, { color: C.gold }]}>{title}</Text>
          <ScrollView style={{ maxHeight: 460 }} showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
          <View style={styles.modalActions}>
            <Pressable style={[styles.modalBtn, { backgroundColor: C.border }]} onPress={onClose}>
              <Text style={{ color: C.muted, fontWeight: "600" }}>Cancelar</Text>
            </Pressable>
            <Pressable style={[styles.modalBtn, { backgroundColor: C.gold }]} onPress={onSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#0A0A0A" /> : <Text style={{ color: C.bg, fontWeight: "700" }}>Guardar</Text>}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const { isAdmin, logout, useDestinations, useWifi, useExperiences } = useAdmin();
  const [tab, setTab] = useState<Tab>("destinations");
  const [saving, setSaving] = useState(false);

  const destHook = useDestinations();
  const wifiHook = useWifi();
  const expHook = useExperiences();

  // ── Destination form ───────────────────────────────────────────────────────
  const [showDestForm, setShowDestForm] = useState(false);
  const [editingDestId, setEditingDestId] = useState<string | null>(null);
  const [destForm, setDestForm] = useState({ name: "", region: "", category: "Cultura", description: "", rating: "4.5", distance: "100", image: "", offlineAvailable: true });

  // ── WiFi form ──────────────────────────────────────────────────────────────
  const [showWifiForm, setShowWifiForm] = useState(false);
  const [editingWifiId, setEditingWifiId] = useState<string | null>(null);
  const [wifiForm, setWifiForm] = useState({ name: "", location: "", region: "", speed: "20 Mbps", hours: "8:00 - 20:00", provider: "Starlink" as "Starlink" | "HughesNet" | "Viasat", freeMinutes: "30", venueType: "kiosk", affiliation: "Red Nómada Afiliado", lat: "", lng: "" });

  // ── Experience form ────────────────────────────────────────────────────────
  const [showExpForm, setShowExpForm] = useState(false);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expForm, setExpForm] = useState({ title: "", category: "gastronomia", description: "", price: "80", duration: "3 horas", location: "", region: "", schedule: "Lun-Sáb 9:00 - 12:00", contact: "", image: "" });

  if (!isAdmin) { router.replace("/admin/login" as any); return null; }

  const haptic = () => { if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); };
  const confirmDelete = (name: string, onConfirm: () => void) => {
    if (Platform.OS === "web") { if (window.confirm(`¿Eliminar "${name}"?`)) onConfirm(); }
    else Alert.alert("Eliminar", `¿Eliminar "${name}"?`, [{ text: "Cancelar", style: "cancel" }, { text: "Eliminar", style: "destructive", onPress: onConfirm }]);
  };

  // ── Dest handlers ──────────────────────────────────────────────────────────
  const openAddDest = () => { setEditingDestId(null); setDestForm({ name: "", region: "", category: "Cultura", description: "", rating: "4.5", distance: "100", image: "", offlineAvailable: true }); setShowDestForm(true); };
  const openEditDest = (id: string) => {
    const d = destHook.data.find(x => x.id === id); if (!d) return;
    setEditingDestId(id);
    setDestForm({ name: d.name, region: d.region, category: d.category, description: d.description, rating: String(d.rating), distance: String(d.distance), image: d.image, offlineAvailable: d.offlineAvailable ?? true });
    setShowDestForm(true);
  };
  const saveDest = async () => {
    if (!destForm.name.trim() || !destForm.region.trim()) { Alert.alert("Error", "Nombre y región son obligatorios"); return; }
    setSaving(true);
    try {
      const data = { name: destForm.name.trim(), region: destForm.region.trim(), category: destForm.category as any, description: destForm.description.trim(), rating: parseFloat(destForm.rating) || 4.5, distance: parseInt(destForm.distance) || 100, image: destForm.image.trim() || "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400", offlineAvailable: destForm.offlineAvailable, highlights: [], coordinates: { latitude: -13.5, longitude: -72.0 } };
      if (editingDestId) await destHook.update(editingDestId, data);
      else await destHook.add(data);
      setShowDestForm(false); haptic();
    } catch (e) { Alert.alert("Error", "No se pudo guardar"); }
    setSaving(false);
  };

  // ── WiFi handlers ──────────────────────────────────────────────────────────
  const openAddWifi = () => { setEditingWifiId(null); setWifiForm({ name: "", location: "", region: "", speed: "20 Mbps", hours: "8:00 - 20:00", provider: "Starlink", freeMinutes: "30", venueType: "kiosk", affiliation: "Red Nómada Afiliado", lat: "", lng: "" }); setShowWifiForm(true); };
  const openEditWifi = (id: string) => {
    const w = wifiHook.data.find(x => x.id === id); if (!w) return;
    setEditingWifiId(id);
    setWifiForm({ name: w.name, location: w.location, region: w.region, speed: w.speed, hours: w.hours, provider: w.provider, freeMinutes: String(w.freeMinutes), venueType: w.venueType, affiliation: w.affiliation, lat: String(w.coordinates.latitude), lng: String(w.coordinates.longitude) });
    setShowWifiForm(true);
  };
  const saveWifi = async () => {
    if (!wifiForm.name.trim() || !wifiForm.location.trim()) { Alert.alert("Error", "Nombre y ubicación son obligatorios"); return; }
    setSaving(true);
    try {
      const data = { name: wifiForm.name.trim(), location: wifiForm.location.trim(), region: wifiForm.region.trim(), speed: wifiForm.speed.trim(), hours: wifiForm.hours.trim(), provider: wifiForm.provider, freeMinutes: parseInt(wifiForm.freeMinutes) || 30, venueType: wifiForm.venueType, affiliation: wifiForm.affiliation.trim(), status: "active" as const, coordinates: { latitude: parseFloat(wifiForm.lat) || -13.5, longitude: parseFloat(wifiForm.lng) || -72.0 } };
      if (editingWifiId) await wifiHook.update(editingWifiId, data);
      else await wifiHook.add(data);
      setShowWifiForm(false); haptic();
    } catch (e) { Alert.alert("Error", "No se pudo guardar"); }
    setSaving(false);
  };

  // ── Exp handlers ───────────────────────────────────────────────────────────
  const openAddExp = () => { setEditingExpId(null); setExpForm({ title: "", category: "gastronomia", description: "", price: "80", duration: "3 horas", location: "", region: "", schedule: "Lun-Sáb 9:00 - 12:00", contact: "", image: "" }); setShowExpForm(true); };
  const openEditExp = (id: string) => {
    const e = expHook.data.find(x => x.id === id); if (!e) return;
    setEditingExpId(id);
    setExpForm({ title: e.title, category: e.category, description: e.description, price: String(e.price), duration: e.duration, location: e.location, region: e.region, schedule: e.schedule, contact: e.contact, image: e.image });
    setShowExpForm(true);
  };
  const saveExp = async () => {
    if (!expForm.title.trim() || !expForm.location.trim()) { Alert.alert("Error", "Título y ubicación son obligatorios"); return; }
    setSaving(true);
    try {
      const data = { title: expForm.title.trim(), category: expForm.category, categoryIcon: "fork.knife", description: expForm.description.trim(), price: parseFloat(expForm.price) || 80, currency: "PEN", duration: expForm.duration.trim(), location: expForm.location.trim(), region: expForm.region.trim(), schedule: expForm.schedule.trim(), contact: expForm.contact.trim(), image: expForm.image.trim() || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", rating: 4.5, reviews: 0, available: true, tags: [], includes: [] };
      if (editingExpId) await expHook.update(editingExpId, data);
      else await expHook.add(data);
      setShowExpForm(false); haptic();
    } catch (e) { Alert.alert("Error", "No se pudo guardar"); }
    setSaving(false);
  };

  return (
    <ScreenContainer containerClassName="bg-[#0A0A0A]" safeAreaClassName="bg-[#0A0A0A]">
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: C.border }]}>
        <View>
          <Text style={[styles.headerTitle, { color: C.gold }]}>Panel Admin</Text>
          <Text style={[styles.headerSub, { color: C.muted }]}>Nómada · Gestión de Contenido</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.logoutBtn, { opacity: pressed ? 0.7 : 1, borderColor: C.border }]} onPress={() => { logout(); router.replace("/" as any); }}>
          <Text style={{ color: C.muted, fontSize: 12 }}>Salir</Text>
        </Pressable>
      </View>

      {/* Stats */}
      <View style={[styles.statsRow, { backgroundColor: C.surface }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: C.gold }]}>{destHook.data.length}</Text>
          <Text style={[styles.statLabel, { color: C.muted }]}>Destinos</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: C.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: C.green }]}>{wifiHook.data.length}</Text>
          <Text style={[styles.statLabel, { color: C.muted }]}>Puntos WiFi</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: C.border }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statNum, { color: "#A78BFA" }]}>{expHook.data.length}</Text>
          <Text style={[styles.statLabel, { color: C.muted }]}>Experiencias</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabs, { backgroundColor: C.surface, borderBottomColor: C.border }]}>
        {(["destinations", "wifi", "experiences"] as Tab[]).map(t => (
          <Pressable key={t} style={[styles.tab, tab === t && { borderBottomColor: C.gold, borderBottomWidth: 2 }]} onPress={() => { setTab(t); haptic(); }}>
            <Text style={[styles.tabText, { color: tab === t ? C.gold : C.muted }]}>
              {t === "destinations" ? "Destinos" : t === "wifi" ? "WiFi" : "Experiencias"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {/* ── DESTINATIONS ── */}
        {tab === "destinations" && (
          <View>
            <Pressable style={({ pressed }) => [styles.addBtn, { backgroundColor: C.gold, opacity: pressed ? 0.85 : 1 }]} onPress={openAddDest}>
              <Text style={styles.addBtnText}>+ Agregar Destino</Text>
            </Pressable>
            {destHook.isLoading ? <ActivityIndicator color={C.gold} style={{ marginTop: 20 }} /> : (
              <FlatList data={destHook.data} keyExtractor={i => i.id} scrollEnabled={false} renderItem={({ item }) => (
                <View style={[styles.itemCard, { backgroundColor: C.surface, borderColor: C.border }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.itemName, { color: C.text }]}>{item.name}</Text>
                    <Text style={[styles.itemMeta, { color: C.muted }]}>{item.region} · {item.category} · ★ {item.rating}</Text>
                    <Text style={[styles.itemDesc, { color: "#666" }]} numberOfLines={2}>{item.description}</Text>
                  </View>
                  <View style={styles.itemActions}>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#1E3A2A" }]} onPress={() => openEditDest(item.id)}>
                      <Text style={{ color: C.green, fontSize: 12, fontWeight: "600" }}>Editar</Text>
                    </Pressable>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#2A1A1A" }]} onPress={() => confirmDelete(item.name, () => destHook.remove(item.id))}>
                      <Text style={{ color: C.red, fontSize: 12, fontWeight: "600" }}>Eliminar</Text>
                    </Pressable>
                  </View>
                </View>
              )} />
            )}
          </View>
        )}

        {/* ── WIFI ── */}
        {tab === "wifi" && (
          <View>
            <Pressable style={({ pressed }) => [styles.addBtn, { backgroundColor: C.green, opacity: pressed ? 0.85 : 1 }]} onPress={openAddWifi}>
              <Text style={styles.addBtnText}>+ Agregar Punto WiFi</Text>
            </Pressable>
            {wifiHook.isLoading ? <ActivityIndicator color={C.green} style={{ marginTop: 20 }} /> : (
              <FlatList data={wifiHook.data} keyExtractor={i => i.id} scrollEnabled={false} renderItem={({ item }) => (
                <View style={[styles.itemCard, { backgroundColor: C.surface, borderColor: C.border }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.itemName, { color: C.text }]}>{item.name}</Text>
                    <Text style={[styles.itemMeta, { color: C.muted }]}>{item.region} · {item.provider} · {item.freeMinutes} min gratis</Text>
                    <Text style={[styles.itemDesc, { color: "#666" }]}>{item.location} · {item.hours}</Text>
                  </View>
                  <View style={styles.itemActions}>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#1E3A2A" }]} onPress={() => openEditWifi(item.id)}>
                      <Text style={{ color: C.green, fontSize: 12, fontWeight: "600" }}>Editar</Text>
                    </Pressable>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#2A1A1A" }]} onPress={() => confirmDelete(item.name, () => wifiHook.remove(item.id))}>
                      <Text style={{ color: C.red, fontSize: 12, fontWeight: "600" }}>Eliminar</Text>
                    </Pressable>
                  </View>
                </View>
              )} />
            )}
          </View>
        )}

        {/* ── EXPERIENCES ── */}
        {tab === "experiences" && (
          <View>
            <Pressable style={({ pressed }) => [styles.addBtn, { backgroundColor: "#7C3AED", opacity: pressed ? 0.85 : 1 }]} onPress={openAddExp}>
              <Text style={styles.addBtnText}>+ Agregar Experiencia</Text>
            </Pressable>
            {expHook.isLoading ? <ActivityIndicator color="#A78BFA" style={{ marginTop: 20 }} /> : (
              <FlatList data={expHook.data} keyExtractor={i => i.id} scrollEnabled={false} renderItem={({ item }) => (
                <View style={[styles.itemCard, { backgroundColor: C.surface, borderColor: C.border }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.itemName, { color: C.text }]}>{item.title}</Text>
                    <Text style={[styles.itemMeta, { color: C.muted }]}>{item.region} · S/. {item.price} · {item.duration}</Text>
                    <Text style={[styles.itemDesc, { color: "#666" }]} numberOfLines={2}>{item.description}</Text>
                  </View>
                  <View style={styles.itemActions}>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#1E3A2A" }]} onPress={() => openEditExp(item.id)}>
                      <Text style={{ color: C.green, fontSize: 12, fontWeight: "600" }}>Editar</Text>
                    </Pressable>
                    <Pressable style={[styles.iconBtn, { backgroundColor: "#2A1A1A" }]} onPress={() => confirmDelete(item.title, () => expHook.remove(item.id))}>
                      <Text style={{ color: C.red, fontSize: 12, fontWeight: "600" }}>Eliminar</Text>
                    </Pressable>
                  </View>
                </View>
              )} />
            )}
          </View>
        )}
      </ScrollView>

      {/* ── DESTINATION MODAL ── */}
      <FormModal visible={showDestForm} title={editingDestId ? "Editar Destino" : "Nuevo Destino"} onClose={() => setShowDestForm(false)} onSave={saveDest} saving={saving}>
        <Field label="Nombre *" value={destForm.name} onChangeText={v => setDestForm(p => ({ ...p, name: v }))} />
        <Field label="Región *" value={destForm.region} onChangeText={v => setDestForm(p => ({ ...p, region: v }))} placeholder="Ej: Cusco, Puno, Amazonas" />
        <Field label="Categoría" value={destForm.category} onChangeText={v => setDestForm(p => ({ ...p, category: v }))} placeholder="Cultura / Naturaleza / Aventura" />
        <Field label="Descripción" value={destForm.description} onChangeText={v => setDestForm(p => ({ ...p, description: v }))} multiline numberOfLines={3} />
        <Field label="Calificación (0-5)" value={destForm.rating} onChangeText={v => setDestForm(p => ({ ...p, rating: v }))} keyboardType="decimal-pad" />
        <Field label="Distancia (km)" value={destForm.distance} onChangeText={v => setDestForm(p => ({ ...p, distance: v }))} keyboardType="numeric" />
        <ImagePickerField value={destForm.image} onChange={v => setDestForm(p => ({ ...p, image: v }))} uploading={destForm.image === "__uploading__"} />
      </FormModal>

      {/* ── WIFI MODAL ── */}
      <FormModal visible={showWifiForm} title={editingWifiId ? "Editar Punto WiFi" : "Nuevo Punto WiFi"} onClose={() => setShowWifiForm(false)} onSave={saveWifi} saving={saving}>
        <Field label="Nombre del punto *" value={wifiForm.name} onChangeText={v => setWifiForm(p => ({ ...p, name: v }))} />
        <Field label="Ubicación *" value={wifiForm.location} onChangeText={v => setWifiForm(p => ({ ...p, location: v }))} placeholder="Ej: Plaza Principal, Pisac" />
        <Field label="Región" value={wifiForm.region} onChangeText={v => setWifiForm(p => ({ ...p, region: v }))} />
        <Field label="Proveedor (Starlink / HughesNet / Viasat)" value={wifiForm.provider} onChangeText={v => setWifiForm(p => ({ ...p, provider: v as any }))} />
        <Field label="Velocidad" value={wifiForm.speed} onChangeText={v => setWifiForm(p => ({ ...p, speed: v }))} placeholder="Ej: 25 Mbps" />
        <Field label="Horario" value={wifiForm.hours} onChangeText={v => setWifiForm(p => ({ ...p, hours: v }))} placeholder="Ej: 8:00 - 20:00" />
        <Field label="Minutos gratuitos" value={wifiForm.freeMinutes} onChangeText={v => setWifiForm(p => ({ ...p, freeMinutes: v }))} keyboardType="numeric" />
        <Field label="Tipo de local" value={wifiForm.venueType} onChangeText={v => setWifiForm(p => ({ ...p, venueType: v }))} placeholder="kiosk / restaurant / hotel / community_center" />
        <Field label="Afiliación" value={wifiForm.affiliation} onChangeText={v => setWifiForm(p => ({ ...p, affiliation: v }))} />
        <Field label="Latitud" value={wifiForm.lat} onChangeText={v => setWifiForm(p => ({ ...p, lat: v }))} keyboardType="decimal-pad" placeholder="-13.4258" />
        <Field label="Longitud" value={wifiForm.lng} onChangeText={v => setWifiForm(p => ({ ...p, lng: v }))} keyboardType="decimal-pad" placeholder="-71.8454" />
      </FormModal>

      {/* ── EXPERIENCE MODAL ── */}
      <FormModal visible={showExpForm} title={editingExpId ? "Editar Experiencia" : "Nueva Experiencia"} onClose={() => setShowExpForm(false)} onSave={saveExp} saving={saving}>
        <Field label="Título *" value={expForm.title} onChangeText={v => setExpForm(p => ({ ...p, title: v }))} />
        <Field label="Categoría" value={expForm.category} onChangeText={v => setExpForm(p => ({ ...p, category: v }))} placeholder="gastronomia / cultura / aventura / artesania / ecoturismo" />
        <Field label="Descripción" value={expForm.description} onChangeText={v => setExpForm(p => ({ ...p, description: v }))} multiline numberOfLines={4} />
        <Field label="Precio (S/.)" value={expForm.price} onChangeText={v => setExpForm(p => ({ ...p, price: v }))} keyboardType="decimal-pad" />
        <Field label="Duración" value={expForm.duration} onChangeText={v => setExpForm(p => ({ ...p, duration: v }))} placeholder="Ej: 3 horas" />
        <Field label="Ubicación *" value={expForm.location} onChangeText={v => setExpForm(p => ({ ...p, location: v }))} />
        <Field label="Región" value={expForm.region} onChangeText={v => setExpForm(p => ({ ...p, region: v }))} />
        <Field label="Horario" value={expForm.schedule} onChangeText={v => setExpForm(p => ({ ...p, schedule: v }))} placeholder="Ej: Lun-Sáb 9:00 - 12:00" />
        <Field label="Contacto (teléfono)" value={expForm.contact} onChangeText={v => setExpForm(p => ({ ...p, contact: v }))} keyboardType="phone-pad" />
        <ImagePickerField value={expForm.image} onChange={v => setExpForm(p => ({ ...p, image: v }))} uploading={expForm.image === "__uploading__"} />
      </FormModal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  headerTitle: { fontSize: 20, fontWeight: "800", letterSpacing: 1 },
  headerSub: { fontSize: 11, marginTop: 2 },
  logoutBtn: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  statsRow: { flexDirection: "row", alignItems: "center", paddingVertical: 12, paddingHorizontal: 16 },
  statItem: { flex: 1, alignItems: "center" },
  statNum: { fontSize: 22, fontWeight: "800" },
  statLabel: { fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, height: 32 },
  tabs: { flexDirection: "row", borderBottomWidth: 1 },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center" },
  tabText: { fontSize: 13, fontWeight: "600" },
  addBtn: { borderRadius: 10, paddingVertical: 13, alignItems: "center", marginBottom: 16 },
  addBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  itemCard: { borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 10, flexDirection: "row", gap: 10 },
  itemName: { fontSize: 14, fontWeight: "700", marginBottom: 2 },
  itemMeta: { fontSize: 12, marginBottom: 4 },
  itemDesc: { fontSize: 12, lineHeight: 17 },
  itemActions: { gap: 6, justifyContent: "center" },
  iconBtn: { borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6, alignItems: "center" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.85)", justifyContent: "flex-end" },
  modalCard: { borderTopLeftRadius: 20, borderTopRightRadius: 20, borderWidth: 1, padding: 20, paddingBottom: 32 },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16, textAlign: "center" },
  modalActions: { flexDirection: "row", gap: 12, marginTop: 16 },
  modalBtn: { flex: 1, borderRadius: 10, paddingVertical: 13, alignItems: "center" },
  fieldLabel: { fontSize: 12, marginBottom: 4, fontWeight: "600" },
  fieldInput: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
  galleryBtn: { width: 44, height: 44, borderRadius: 8, alignItems: "center", justifyContent: "center" },
});
