import { ScrollView, Text, View, Image, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { router } from "expo-router";
import { SOSButton } from "@/components/sos-button";
import { EXPERIENCES } from "@/lib/experiences-data";
import { DESTINATIONS } from "@/lib/destinations-data";

const FEATURED_DESTINATIONS = DESTINATIONS.slice(0, 6);
const FEATURED_EXPERIENCES = EXPERIENCES.slice(0, 3);

export default function HomeScreen() {
  const colors = useColors();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <View style={{ position: "relative", height: 280 }}>
          <Image
            source={{ uri: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-machupicchu-E9aBojaT8dk8aGLS859RCg.webp" }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
          {/* Overlay gradiente */}
          <View style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(10,10,15,0.55)",
          }} />

          {/* Contenido hero */}
          <View style={{
            position: "absolute", bottom: 0, left: 0, right: 0, padding: 24,
          }}>
            <View style={{
              flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8,
            }}>
              <View style={{
                width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success,
              }} />
              <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, fontWeight: "600" }}>
                Conectado
              </Text>
            </View>
            <Text style={{ fontSize: 28, fontWeight: "900", color: "#fff", lineHeight: 34 }}>
              Descubre el{"\n"}Perú Auténtico
            </Text>
            <Text style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", marginTop: 6 }}>
              Experiencias rurales únicas
            </Text>
          </View>

          {/* Logo / Nombre app */}
          <View style={{
            position: "absolute", top: 56, left: 24,
            flexDirection: "row", alignItems: "center", gap: 8,
          }}>
            <View style={{
              width: 36, height: 36, borderRadius: 10,
              backgroundColor: colors.primary, alignItems: "center", justifyContent: "center",
            }}>
              <IconSymbol size={20} name="mountain.2.fill" color="#0A0A0F" />
            </View>
            <Text style={{ fontSize: 20, fontWeight: "900", color: "#fff", letterSpacing: 1 }}>
              NÓMADA
            </Text>
          </View>

          {/* Botón notificaciones */}
          <TouchableOpacity style={{
            position: "absolute", top: 56, right: 24,
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center",
          }}>
            <IconSymbol size={20} name="bell.fill" color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Accesos rápidos */}
        <View style={{ paddingHorizontal: 24, paddingTop: 24 }}>
          <View style={{ flexDirection: "row", gap: 12 }}>
            {[
              { icon: "magnifyingglass", label: "Explorar", color: colors.primary, onPress: () => router.push("/(tabs)/explore") },
              { icon: "map.fill", label: "Mapa", color: colors.accent, onPress: () => router.push("/(tabs)/map") },
              { icon: "wifi", label: "WiFi", color: colors.success, onPress: () => router.push("/(tabs)/map") },
              { icon: "sparkles", label: "IA", color: "#8B5CF6", onPress: () => router.push("/(tabs)/ai") },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                onPress={item.onPress}
                style={{
                  flex: 1, alignItems: "center", gap: 8,
                  paddingVertical: 16, borderRadius: 14,
                  backgroundColor: colors.surface,
                  borderWidth: 1, borderColor: colors.border,
                }}
              >
                <View style={{
                  width: 40, height: 40, borderRadius: 20,
                  backgroundColor: `${item.color}20`, alignItems: "center", justifyContent: "center",
                }}>
                  <IconSymbol size={20} name={item.icon as any} color={item.color} />
                </View>
                <Text style={{ fontSize: 11, fontWeight: "600", color: colors.foreground }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Destinos Destacados */}
        <View style={{ paddingTop: 28 }}>
          <View style={{
            flexDirection: "row", justifyContent: "space-between", alignItems: "center",
            paddingHorizontal: 24, marginBottom: 16,
          }}>
            <Text style={{ fontSize: 18, fontWeight: "800", color: colors.foreground }}>
              Destinos Destacados
            </Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/explore")}>
              <Text style={{ fontSize: 13, color: colors.primary, fontWeight: "600" }}>Ver todos</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            data={FEATURED_DESTINATIONS}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 14 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => router.push(`/destination/${item.id}` as any)}
                style={{
                  width: 200, borderRadius: 16, overflow: "hidden",
                  backgroundColor: colors.surface,
                  borderWidth: 1, borderColor: colors.border,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", height: 130 }}
                  resizeMode="cover"
                />
                <View style={{ padding: 12 }}>
                  <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>
                    {item.name}
                  </Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 }}>
                    <IconSymbol size={12} name="location.fill" color={colors.primary} />
                    <Text style={{ fontSize: 11, color: colors.muted }}>{item.category}</Text>
                    <Text style={{ fontSize: 11, color: colors.muted }}>  •  </Text>
                    <IconSymbol size={12} name="star.fill" color={colors.primary} />
                    <Text style={{ fontSize: 11, fontWeight: "700", color: colors.foreground }}>
                      {item.rating}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Experiencias Populares */}
        <View style={{ paddingTop: 28, paddingBottom: 100 }}>
          <View style={{
            flexDirection: "row", justifyContent: "space-between", alignItems: "center",
            paddingHorizontal: 24, marginBottom: 16,
          }}>
            <Text style={{ fontSize: 18, fontWeight: "800", color: colors.foreground }}>
              Experiencias Populares
            </Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/explore")}>
              <Text style={{ fontSize: 13, color: colors.primary, fontWeight: "600" }}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          <View style={{ paddingHorizontal: 24, gap: 14 }}>
            {FEATURED_EXPERIENCES.map((exp) => (
              <TouchableOpacity
                key={exp.id}
                onPress={() => router.push(`/experience/${exp.id}` as any)}
                style={{
                  flexDirection: "row", borderRadius: 14, overflow: "hidden",
                  backgroundColor: colors.surface,
                  borderWidth: 1, borderColor: colors.border,
                }}
              >
                <Image
                  source={{ uri: exp.image }}
                  style={{ width: 100, height: 100 }}
                  resizeMode="cover"
                />
                <View style={{ flex: 1, padding: 12, justifyContent: "space-between" }}>
                  <View>
                    <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>
                      {exp.title}
                    </Text>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 }}>
                      <IconSymbol size={11} name="location.fill" color={colors.primary} />
                      <Text style={{ fontSize: 11, color: colors.muted }}>{exp.region}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                      <IconSymbol size={12} name="star.fill" color={colors.primary} />
                      <Text style={{ fontSize: 12, fontWeight: "700", color: colors.foreground }}>
                        {exp.rating}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: "800", color: colors.primary }}>
                      S/ {exp.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Botón SOS flotante */}
      <SOSButton />
    </View>
  );
}
