import {
  Text, View, TouchableOpacity, ScrollView, Image, Platform,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState, useRef } from "react";
import { DESTINATIONS } from "@/lib/destinations-data";
import { WebMap, type MapMarkerData } from "@/components/nomada-map";

// react-native-maps solo en nativo
let MapView: any = null;
let Marker: any = null;
let Callout: any = null;
let PROVIDER_DEFAULT: any = null;
if (Platform.OS !== "web") {
  const rnMaps = require("react-native-maps");
  MapView = rnMaps.default;
  Marker = rnMaps.Marker;
  Callout = rnMaps.Callout;
  PROVIDER_DEFAULT = rnMaps.PROVIDER_DEFAULT;
}

type MapLayer = "destinations" | "wifi" | "offline";
type WifiStatus = "active" | "maintenance";
type VenueType = "kiosk" | "restaurant";

interface WifiPoint {
  id: string;
  name: string;
  venueType: VenueType;
  location: string;
  region: string;
  speed: string;
  hours: string;
  status: WifiStatus;
  provider: "Starlink" | "HughesNet" | "Viasat";
  freeMinutes: number;
  coordinates: { latitude: number; longitude: number };
  affiliation: string;
}

const WIFI_POINTS: WifiPoint[] = [
  {
    id: "w1", name: "Quiosco Nómada - Pisac", venueType: "kiosk",
    location: "Plaza Principal, Pisac", region: "Cusco",
    speed: "25 Mbps", hours: "7:00 - 21:00", status: "active",
    provider: "Starlink", freeMinutes: 60,
    coordinates: { latitude: -13.4258, longitude: -71.8454 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w2", name: "Rest. Pachamama", venueType: "restaurant",
    location: "Jr. Amazonas 245, Chachapoyas", region: "Amazonas",
    speed: "20 Mbps", hours: "8:00 - 22:00", status: "active",
    provider: "Starlink", freeMinutes: 90,
    coordinates: { latitude: -6.2317, longitude: -77.8711 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w3", name: "Quiosco Nómada - Kuélap", venueType: "kiosk",
    location: "Entrada Fortaleza Kuélap", region: "Amazonas",
    speed: "15 Mbps", hours: "8:00 - 17:00", status: "active",
    provider: "Starlink", freeMinutes: 45,
    coordinates: { latitude: -6.4183, longitude: -77.9264 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w4", name: "Rest. El Cóndor", venueType: "restaurant",
    location: "Mirador Cruz del Cóndor, Colca", region: "Arequipa",
    speed: "18 Mbps", hours: "6:00 - 18:00", status: "active",
    provider: "HughesNet", freeMinutes: 60,
    coordinates: { latitude: -15.6400, longitude: -71.8700 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w5", name: "Quiosco Nómada - Puno", venueType: "kiosk",
    location: "Malecón Bahía, Puno", region: "Puno",
    speed: "22 Mbps", hours: "7:00 - 22:00", status: "active",
    provider: "Starlink", freeMinutes: 60,
    coordinates: { latitude: -15.8402, longitude: -70.0219 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w6", name: "Rest. Titicaca View", venueType: "restaurant",
    location: "Isla Taquile, Puno", region: "Puno",
    speed: "12 Mbps", hours: "9:00 - 19:00", status: "active",
    provider: "Starlink", freeMinutes: 30,
    coordinates: { latitude: -15.7700, longitude: -69.6700 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w7", name: "Quiosco Nómada - Huaraz", venueType: "kiosk",
    location: "Plaza de Armas, Huaraz", region: "Áncash",
    speed: "20 Mbps", hours: "7:00 - 21:00", status: "active",
    provider: "Starlink", freeMinutes: 60,
    coordinates: { latitude: -9.5270, longitude: -77.5278 },
    affiliation: "Red Nómada Afiliado",
  },
  {
    id: "w8", name: "Rest. Sabores Andinos", venueType: "restaurant",
    location: "Av. Principal 120, Chinchero", region: "Cusco",
    speed: "16 Mbps", hours: "8:00 - 20:00", status: "maintenance",
    provider: "Viasat", freeMinutes: 45,
    coordinates: { latitude: -13.3900, longitude: -72.0440 },
    affiliation: "Red Nómada Afiliado",
  },
];

const OFFLINE_REGIONS = [
  { id: "r1", name: "Cusco y Valle Sagrado", size: "45 MB", destinations: 4, downloaded: true },
  { id: "r2", name: "Puno y Titicaca", size: "32 MB", destinations: 2, downloaded: false },
  { id: "r3", name: "Amazonas y Kuélap", size: "38 MB", destinations: 3, downloaded: false },
  { id: "r4", name: "Áncash y Cordillera Blanca", size: "29 MB", destinations: 2, downloaded: true },
  { id: "r5", name: "Ica y Nazca", size: "24 MB", destinations: 2, downloaded: false },
  { id: "r6", name: "Arequipa y Colca", size: "35 MB", destinations: 2, downloaded: false },
];

const CATEGORY_COLORS: Record<string, string> = {
  Cultura: "#C8A84B",
  Naturaleza: "#2D7A4A",
  Aventura: "#D97E5E",
  Gastronomía: "#E07B39",
};

const CATEGORY_EMOJI: Record<string, string> = {
  Cultura: "🏛️",
  Naturaleza: "🌿",
  Aventura: "⛰️",
  Gastronomía: "🍽️",
};

const PROVIDER_COLORS: Record<string, string> = {
  Starlink: "#7B2FBE",
  HughesNet: "#1A6FBF",
  Viasat: "#0F9D58",
};

const VENUE_EMOJI: Record<VenueType, string> = {
  kiosk: "📡",
  restaurant: "🍽️",
};

const PERU_CENTER = {
  latitude: -9.19,
  longitude: -75.0152,
  latitudeDelta: 14,
  longitudeDelta: 10,
};

export default function MapScreen() {
  const colors = useColors();
  const mapRef = useRef<any>(null);
  const [activeLayer, setActiveLayer] = useState<MapLayer>("destinations");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [downloadedRegions, setDownloadedRegions] = useState<Set<string>>(
    new Set(OFFLINE_REGIONS.filter((r) => r.downloaded).map((r) => r.id))
  );

  const toggleDownload = (id: string) => {
    setDownloadedRegions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const LAYERS: { id: MapLayer; label: string; icon: string }[] = [
    { id: "destinations", label: "Destinos", icon: "location.fill" },
    { id: "wifi", label: "WiFi Satelital", icon: "wifi" },
    { id: "offline", label: "Sin Internet", icon: "arrow.down.doc" },
  ];

  const CATEGORIES = ["Todos", "Cultura", "Naturaleza", "Aventura", "Gastronomía"];

  const filteredDestinations = selectedCategory === "Todos"
    ? DESTINATIONS
    : DESTINATIONS.filter((d) => d.category === selectedCategory);

  const activeWifi = WIFI_POINTS.filter((w) => w.status === "active").length;

  const focusDestination = (latitude: number, longitude: number) => {
    if (mapRef.current && Platform.OS !== "web") {
      mapRef.current.animateToRegion({ latitude, longitude, latitudeDelta: 1.8, longitudeDelta: 1.8 }, 800);
    }
  };

  const resetMap = () => {
    if (mapRef.current && Platform.OS !== "web") {
      mapRef.current.animateToRegion(PERU_CENTER, 800);
    }
  };

  // Preparar marcadores para el mapa web
  const webMarkers: MapMarkerData[] = activeLayer === "destinations"
    ? DESTINATIONS.map((d) => ({
        id: d.id,
        latitude: d.coordinates.latitude,
        longitude: d.coordinates.longitude,
        title: d.name,
        type: "destination" as const,
        color: CATEGORY_COLORS[d.category] || "#C8A84B",
        emoji: CATEGORY_EMOJI[d.category] || "📍",
      }))
    : activeLayer === "wifi"
    ? WIFI_POINTS.map((w) => ({
        id: w.id,
        latitude: w.coordinates.latitude,
        longitude: w.coordinates.longitude,
        title: w.name,
        type: "wifi" as const,
        color: w.status === "active" ? PROVIDER_COLORS[w.provider] : "#F59E0B",
        emoji: VENUE_EMOJI[w.venueType],
      }))
    : [];

  return (
    <ScreenContainer containerClassName="bg-background" edges={["top", "left", "right"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 10 }}>
          <Text style={{ fontSize: 26, fontWeight: "800", color: colors.foreground, marginBottom: 3 }}>
            Mapa
          </Text>
          <Text style={{ fontSize: 12, color: colors.muted, marginBottom: 14 }}>
            {DESTINATIONS.length} destinos · {activeWifi} puntos WiFi satelital activos
          </Text>

          {/* Selector de capa */}
          <View style={{
            flexDirection: "row", gap: 6,
            backgroundColor: colors.surface, borderRadius: 14, padding: 4,
            borderWidth: 1, borderColor: colors.border,
          }}>
            {LAYERS.map((layer) => (
              <TouchableOpacity
                key={layer.id}
                onPress={() => setActiveLayer(layer.id)}
                style={{
                  flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center",
                  gap: 4, paddingVertical: 9, borderRadius: 10,
                  backgroundColor: activeLayer === layer.id ? colors.primary : "transparent",
                }}
              >
                <IconSymbol
                  size={12}
                  name={layer.icon as any}
                  color={activeLayer === layer.id ? colors.background : colors.muted}
                />
                <Text style={{
                  fontSize: 10, fontWeight: "700",
                  color: activeLayer === layer.id ? colors.background : colors.muted,
                }}>
                  {layer.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── MAPA ── */}
        <View style={{
          marginHorizontal: 20, marginBottom: 14, borderRadius: 20, overflow: "hidden",
          height: 260, borderWidth: 1, borderColor: colors.border,
          position: "relative",
        }}>
          {/* Web: Leaflet/OpenStreetMap */}
          {Platform.OS === "web" && (
            <WebMap
              markers={webMarkers}
              height={260}
              initialLatitude={-9.19}
              initialLongitude={-75.0152}
              initialZoom={5}
            />
          )}

          {/* Nativo: react-native-maps */}
          {Platform.OS !== "web" && MapView && (
            <MapView
              ref={mapRef}
              style={{ width: "100%", height: "100%" }}
              provider={PROVIDER_DEFAULT}
              initialRegion={PERU_CENTER}
              mapType="standard"
              showsUserLocation={true}
              showsMyLocationButton={false}
              showsCompass={false}
              userInterfaceStyle="dark"
              onPress={() => setSelectedDestination(null)}
            >
              {/* Marcadores de destinos */}
              {activeLayer === "destinations" && DESTINATIONS.map((dest) => (
                <Marker
                  key={dest.id}
                  coordinate={dest.coordinates}
                  onPress={() => {
                    setSelectedDestination(dest.id);
                    focusDestination(dest.coordinates.latitude, dest.coordinates.longitude);
                  }}
                >
                  <View style={{ alignItems: "center" }}>
                    <View style={{
                      width: 32, height: 32, borderRadius: 16,
                      backgroundColor: CATEGORY_COLORS[dest.category] || colors.primary,
                      alignItems: "center", justifyContent: "center",
                      borderWidth: 2.5, borderColor: "#fff",
                      shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 4, elevation: 5,
                    }}>
                      <Text style={{ fontSize: 14 }}>{CATEGORY_EMOJI[dest.category] || "📍"}</Text>
                    </View>
                    <View style={{
                      marginTop: 2, paddingHorizontal: 6, paddingVertical: 2,
                      backgroundColor: "rgba(0,0,0,0.82)", borderRadius: 8,
                    }}>
                      <Text style={{ color: "#fff", fontSize: 9, fontWeight: "700" }}>{dest.name}</Text>
                    </View>
                  </View>
                  <Callout tooltip>
                    <View style={{
                      backgroundColor: "#1a1a2e", borderRadius: 12, padding: 12,
                      width: 180, borderWidth: 1, borderColor: "rgba(200,168,75,0.4)",
                    }}>
                      <Text style={{ color: "#fff", fontWeight: "800", fontSize: 13 }}>{dest.name}</Text>
                      <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 }}>
                        📍 {dest.region} · {dest.category}
                      </Text>
                      <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 4, lineHeight: 16 }}>
                        {dest.description.slice(0, 70)}...
                      </Text>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 }}>
                        <Text style={{ color: "#C8A84B", fontSize: 12 }}>★ {dest.rating}</Text>
                        <Text style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>· {dest.distance} km</Text>
                      </View>
                    </View>
                  </Callout>
                </Marker>
              ))}

              {/* Marcadores WiFi */}
              {activeLayer === "wifi" && WIFI_POINTS.map((wifi) => (
                <Marker key={wifi.id} coordinate={wifi.coordinates}>
                  <View style={{ alignItems: "center" }}>
                    <View style={{
                      width: 34, height: 34, borderRadius: 17,
                      backgroundColor: wifi.status === "active" ? PROVIDER_COLORS[wifi.provider] : "#F59E0B",
                      alignItems: "center", justifyContent: "center",
                      borderWidth: 2.5, borderColor: "#fff",
                      shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 4, elevation: 5,
                    }}>
                      <Text style={{ fontSize: 15 }}>{VENUE_EMOJI[wifi.venueType]}</Text>
                    </View>
                    <View style={{
                      marginTop: 2, paddingHorizontal: 6, paddingVertical: 2,
                      backgroundColor: "rgba(0,0,0,0.82)", borderRadius: 8,
                    }}>
                      <Text style={{ color: "#fff", fontSize: 8, fontWeight: "700" }}>{wifi.provider}</Text>
                    </View>
                  </View>
                  <Callout tooltip>
                    <View style={{
                      backgroundColor: "#1a1a2e", borderRadius: 12, padding: 12,
                      width: 190, borderWidth: 1, borderColor: "rgba(123,47,190,0.4)",
                    }}>
                      <Text style={{ color: "#fff", fontWeight: "800", fontSize: 12 }}>{wifi.name}</Text>
                      <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginTop: 2 }}>📍 {wifi.location}</Text>
                      <View style={{ flexDirection: "row", gap: 8, marginTop: 6 }}>
                        <Text style={{ color: PROVIDER_COLORS[wifi.provider], fontSize: 11, fontWeight: "700" }}>
                          📡 {wifi.provider}
                        </Text>
                        <Text style={{ color: "#4ADE80", fontSize: 11 }}>⚡ {wifi.speed}</Text>
                      </View>
                      <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginTop: 4 }}>
                        🎁 {wifi.freeMinutes} min gratis · {wifi.hours}
                      </Text>
                    </View>
                  </Callout>
                </Marker>
              ))}
            </MapView>
          )}

          {/* Botón de reset (solo nativo) */}
          {Platform.OS !== "web" && (
            <TouchableOpacity
              onPress={resetMap}
              style={{
                position: "absolute", bottom: 12, right: 12,
                width: 38, height: 38, borderRadius: 19,
                backgroundColor: "rgba(10,10,20,0.85)",
                alignItems: "center", justifyContent: "center",
                borderWidth: 1, borderColor: "rgba(255,255,255,0.2)",
              }}
            >
              <IconSymbol size={18} name="location.fill" color={colors.primary} />
            </TouchableOpacity>
          )}

          {/* Leyenda de categorías */}
          {activeLayer === "destinations" && Platform.OS !== "web" && (
            <View style={{
              position: "absolute", bottom: 12, left: 12,
              flexDirection: "row", gap: 6, flexWrap: "wrap",
            }}>
              {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
                <View key={cat} style={{
                  flexDirection: "row", alignItems: "center", gap: 4,
                  paddingHorizontal: 7, paddingVertical: 3,
                  backgroundColor: "rgba(0,0,0,0.78)", borderRadius: 10,
                }}>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
                  <Text style={{ color: "#fff", fontSize: 9, fontWeight: "600" }}>{cat}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* ── CONTENIDO INFERIOR ── */}

        {/* CAPA: DESTINOS */}
        {activeLayer === "destinations" && (
          <View style={{ paddingHorizontal: 20 }}>
            <ScrollView
              horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingBottom: 12 }}
            >
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={{
                    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
                    backgroundColor: selectedCategory === cat ? colors.primary : colors.surface,
                    borderWidth: 1,
                    borderColor: selectedCategory === cat ? colors.primary : colors.border,
                  }}
                >
                  <Text style={{
                    fontSize: 12, fontWeight: "700",
                    color: selectedCategory === cat ? colors.background : colors.muted,
                  }}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground, marginBottom: 12 }}>
              {filteredDestinations.length} destinos {selectedCategory !== "Todos" ? `· ${selectedCategory}` : ""}
            </Text>

            <View style={{ gap: 10, paddingBottom: 24 }}>
              {filteredDestinations.map((dest) => (
                <TouchableOpacity
                  key={dest.id}
                  onPress={() => focusDestination(dest.coordinates.latitude, dest.coordinates.longitude)}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 12,
                    padding: 12, backgroundColor: colors.surface,
                    borderRadius: 16, borderWidth: 1,
                    borderColor: selectedDestination === dest.id
                      ? (CATEGORY_COLORS[dest.category] || colors.primary)
                      : colors.border,
                  }}
                >
                  <Image
                    source={{ uri: dest.image }}
                    style={{ width: 60, height: 60, borderRadius: 12 }}
                    resizeMode="cover"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>
                      {dest.name}
                    </Text>
                    <Text style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>
                      📍 {dest.region} · {dest.category}
                    </Text>
                    {dest.offlineAvailable && (
                      <View style={{
                        marginTop: 5, flexDirection: "row", alignItems: "center", gap: 4,
                        alignSelf: "flex-start", paddingHorizontal: 7, paddingVertical: 2,
                        backgroundColor: `${colors.success}18`, borderRadius: 8,
                      }}>
                        <IconSymbol size={9} name="checkmark.circle.fill" color={colors.success} />
                        <Text style={{ fontSize: 9, color: colors.success, fontWeight: "700" }}>
                          Disponible offline
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={{ alignItems: "flex-end", gap: 4 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                      <IconSymbol size={12} name="star.fill" color={colors.primary} />
                      <Text style={{ fontSize: 13, fontWeight: "800", color: colors.foreground }}>
                        {dest.rating}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 11, color: colors.muted }}>{dest.distance} km</Text>
                    <View style={{
                      paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8,
                      backgroundColor: `${CATEGORY_COLORS[dest.category] || colors.primary}20`,
                    }}>
                      <Text style={{ fontSize: 9, fontWeight: "700", color: CATEGORY_COLORS[dest.category] || colors.primary }}>
                        {CATEGORY_EMOJI[dest.category]} {dest.category}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* CAPA: WIFI SATELITAL */}
        {activeLayer === "wifi" && (
          <View style={{ paddingHorizontal: 20 }}>
            <View style={{
              padding: 14, backgroundColor: `${colors.primary}15`,
              borderRadius: 16, marginBottom: 16,
              borderWidth: 1, borderColor: `${colors.primary}30`,
              flexDirection: "row", gap: 12, alignItems: "flex-start",
            }}>
              <Text style={{ fontSize: 22 }}>📡</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: "800", color: colors.foreground, marginBottom: 3 }}>
                  Red WiFi Satelital Nómada
                </Text>
                <Text style={{ fontSize: 12, color: colors.muted, lineHeight: 18 }}>
                  Quioscos y restaurantes afiliados con Starlink, HughesNet o Viasat en zonas rurales sin cobertura terrestre.
                </Text>
              </View>
            </View>

            <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground, marginBottom: 12 }}>
              {activeWifi} puntos activos · {WIFI_POINTS.length} en total
            </Text>

            <View style={{ gap: 12, paddingBottom: 24 }}>
              {WIFI_POINTS.map((wifi) => (
                <View
                  key={wifi.id}
                  style={{
                    backgroundColor: colors.surface,
                    borderRadius: 16, borderWidth: 1,
                    borderColor: wifi.status === "active" ? `${colors.success}35` : `${colors.warning}35`,
                    overflow: "hidden",
                  }}
                >
                  <View style={{
                    height: 4,
                    backgroundColor: wifi.status === "active" ? PROVIDER_COLORS[wifi.provider] : "#F59E0B",
                  }} />
                  <View style={{ padding: 14 }}>
                    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
                      <View style={{
                        width: 46, height: 46, borderRadius: 13,
                        backgroundColor: `${PROVIDER_COLORS[wifi.provider]}18`,
                        alignItems: "center", justifyContent: "center",
                      }}>
                        <Text style={{ fontSize: 22 }}>{VENUE_EMOJI[wifi.venueType]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <Text style={{ fontSize: 13, fontWeight: "800", color: colors.foreground, flex: 1, marginRight: 8 }}>
                            {wifi.name}
                          </Text>
                          <View style={{
                            paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10,
                            backgroundColor: wifi.status === "active" ? `${colors.success}20` : `${colors.warning}20`,
                          }}>
                            <Text style={{
                              fontSize: 10, fontWeight: "700",
                              color: wifi.status === "active" ? colors.success : colors.warning,
                            }}>
                              {wifi.status === "active" ? "● Activo" : "⚠ Mant."}
                            </Text>
                          </View>
                        </View>
                        <Text style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>
                          📍 {wifi.location} · {wifi.region}
                        </Text>
                        <View style={{
                          marginTop: 5, alignSelf: "flex-start",
                          paddingHorizontal: 8, paddingVertical: 3,
                          backgroundColor: `${colors.primary}18`, borderRadius: 8,
                        }}>
                          <Text style={{ fontSize: 10, fontWeight: "700", color: colors.primary }}>
                            ✓ {wifi.affiliation}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={{
                      marginTop: 10, padding: 10,
                      backgroundColor: colors.background, borderRadius: 10,
                      flexDirection: "row", flexWrap: "wrap", gap: 10,
                    }}>
                      {[
                        { icon: "📡", label: "Proveedor", value: wifi.provider, color: PROVIDER_COLORS[wifi.provider] },
                        { icon: "⚡", label: "Velocidad", value: wifi.speed, color: colors.foreground },
                        { icon: "🎁", label: "Gratis", value: `${wifi.freeMinutes} min`, color: colors.success },
                        { icon: "🕐", label: "Horario", value: wifi.hours, color: colors.foreground },
                      ].map((item, i) => (
                        <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                          {i > 0 && <View style={{ width: 1, height: 28, backgroundColor: colors.border }} />}
                          <Text style={{ fontSize: 12 }}>{item.icon}</Text>
                          <View>
                            <Text style={{ fontSize: 9, color: colors.muted }}>{item.label}</Text>
                            <Text style={{ fontSize: 11, fontWeight: "700", color: item.color }}>{item.value}</Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* CAPA: SIN INTERNET */}
        {activeLayer === "offline" && (
          <View style={{ paddingHorizontal: 20 }}>
            <View style={{
              padding: 14, backgroundColor: `${colors.primary}15`,
              borderRadius: 16, marginBottom: 16,
              borderWidth: 1, borderColor: `${colors.primary}30`,
              flexDirection: "row", gap: 10, alignItems: "flex-start",
            }}>
              <IconSymbol size={22} name="info.circle.fill" color={colors.primary} />
              <Text style={{ flex: 1, fontSize: 13, color: colors.foreground, lineHeight: 20 }}>
                Descarga regiones completas para acceder a mapas, destinos y guías sin conexión a internet.
              </Text>
            </View>

            <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
              {[
                { value: downloadedRegions.size, label: "Descargadas", color: colors.primary },
                { value: OFFLINE_REGIONS.length - downloadedRegions.size, label: "Disponibles", color: colors.foreground },
                { value: DESTINATIONS.filter((d) => d.offlineAvailable).length, label: "Destinos", color: colors.success },
              ].map((stat, i) => (
                <View key={i} style={{
                  flex: 1, padding: 12, backgroundColor: colors.surface,
                  borderRadius: 14, borderWidth: 1, borderColor: colors.border, alignItems: "center",
                }}>
                  <Text style={{ fontSize: 22, fontWeight: "800", color: stat.color }}>{stat.value}</Text>
                  <Text style={{ fontSize: 11, color: colors.muted }}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground, marginBottom: 12 }}>
              Regiones disponibles
            </Text>

            <View style={{ gap: 10, paddingBottom: 24 }}>
              {OFFLINE_REGIONS.map((region) => {
                const isDownloaded = downloadedRegions.has(region.id);
                return (
                  <View
                    key={region.id}
                    style={{
                      flexDirection: "row", alignItems: "center", gap: 12,
                      padding: 14, backgroundColor: colors.surface,
                      borderRadius: 16, borderWidth: 1,
                      borderColor: isDownloaded ? `${colors.success}40` : colors.border,
                    }}
                  >
                    <View style={{
                      width: 48, height: 48, borderRadius: 14,
                      backgroundColor: isDownloaded ? `${colors.success}20` : `${colors.primary}15`,
                      alignItems: "center", justifyContent: "center",
                    }}>
                      <IconSymbol
                        size={22}
                        name={isDownloaded ? "checkmark.circle.fill" : "arrow.down.circle"}
                        color={isDownloaded ? colors.success : colors.primary}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>
                        {region.name}
                      </Text>
                      <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>
                        {region.destinations} destinos · {region.size}
                      </Text>
                      {isDownloaded && (
                        <Text style={{ fontSize: 11, color: colors.success, marginTop: 3, fontWeight: "600" }}>
                          ✓ Disponible sin internet
                        </Text>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => toggleDownload(region.id)}
                      style={{
                        paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12,
                        backgroundColor: isDownloaded ? `${colors.error}15` : colors.primary,
                      }}
                    >
                      <Text style={{
                        fontSize: 12, fontWeight: "700",
                        color: isDownloaded ? colors.error : colors.background,
                      }}>
                        {isDownloaded ? "Eliminar" : "Descargar"}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
