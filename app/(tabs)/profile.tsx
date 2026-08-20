import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { openWhatsApp, WA_MESSAGES } from "@/lib/whatsapp";

export default function ProfileScreen() {
  const colors = useColors();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  const handleResetOnboarding = async () => {
    await AsyncStorage.removeItem("onboarding_done");
    router.replace("/onboarding" as any);
  };

  return (
    <ScreenContainer containerClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 }}>
          <Text style={{ fontSize: 28, fontWeight: "800", color: colors.foreground }}>Perfil</Text>
        </View>

        {/* Avatar y datos */}
        <View style={{
          marginHorizontal: 24, marginVertical: 16,
          padding: 20, backgroundColor: colors.surface,
          borderRadius: 20, borderWidth: 1, borderColor: colors.border,
          flexDirection: "row", alignItems: "center", gap: 16,
        }}>
          <View style={{
            width: 72, height: 72, borderRadius: 36,
            backgroundColor: `${colors.primary}20`,
            alignItems: "center", justifyContent: "center",
            borderWidth: 2, borderColor: colors.primary,
          }}>
            <IconSymbol size={36} name="person.fill" color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: "800", color: colors.foreground }}>
              Viajero Nómada
            </Text>
            <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>
              viajero@nomada.pe
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 8 }}>
              <View style={{
                paddingHorizontal: 10, paddingVertical: 4,
                backgroundColor: `${colors.primary}20`, borderRadius: 20,
              }}>
                <Text style={{ fontSize: 11, color: colors.primary, fontWeight: "700" }}>
                  Explorador
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={{
            width: 36, height: 36, borderRadius: 18,
            backgroundColor: colors.border, alignItems: "center", justifyContent: "center",
          }}>
            <IconSymbol size={18} name="pencil" color={colors.foreground} />
          </TouchableOpacity>
        </View>

        {/* Estadísticas */}
        <View style={{ marginHorizontal: 24, marginBottom: 20, flexDirection: "row", gap: 12 }}>
          {[
            { label: "Destinos", value: "12" },
            { label: "Experiencias", value: "5" },
            { label: "Favoritos", value: "28" },
          ].map((stat, i) => (
            <View key={i} style={{
              flex: 1, alignItems: "center", paddingVertical: 14,
              backgroundColor: colors.surface, borderRadius: 14,
              borderWidth: 1, borderColor: colors.border,
            }}>
              <Text style={{ fontSize: 22, fontWeight: "900", color: colors.primary }}>
                {stat.value}
              </Text>
              <Text style={{ fontSize: 11, color: colors.muted, marginTop: 2 }}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Insignias y Explorador */}
        <TouchableOpacity
          style={{
            marginHorizontal: 24, marginBottom: 20,
            borderRadius: 20, overflow: "hidden",
            borderWidth: 1, borderColor: "#C8A84B44",
            backgroundColor: "#C8A84B11",
            padding: 16,
          }}
          onPress={() => router.push("/badges" as any)}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ fontSize: 32 }}>🏅</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground }}>Mis Insignias de Explorador</Text>
              <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>2 desbloqueadas · 175 XP · Nivel 1</Text>
            </View>
            <Text style={{ color: "#C8A84B", fontSize: 18 }}>›</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 6, marginTop: 12 }}>
            {["👣", "🏛️", "🎒", "🔒", "🔒"].map((icon, i) => (
              <View key={i} style={{
                width: 40, height: 40, borderRadius: 20,
                backgroundColor: i < 2 ? "#C8A84B22" : colors.border + "44",
                alignItems: "center", justifyContent: "center",
                borderWidth: 1, borderColor: i < 2 ? "#C8A84B66" : colors.border,
              }}>
                <Text style={{ fontSize: 18, opacity: i < 2 ? 1 : 0.3 }}>{icon}</Text>
              </View>
            ))}
            <View style={{
              flex: 1, alignItems: "flex-end", justifyContent: "center",
            }}>
              <Text style={{ color: "#C8A84B", fontSize: 12, fontWeight: "600" }}>Ver todas →</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Explorar Offline */}
        <TouchableOpacity
          style={{
            marginHorizontal: 24, marginBottom: 20,
            borderRadius: 20, overflow: "hidden",
            borderWidth: 1, borderColor: "#7C3AED44",
            backgroundColor: "#7C3AED11",
            padding: 16,
            flexDirection: "row", alignItems: "center", gap: 12,
          }}
          onPress={() => router.push("/offline" as any)}
        >
          <Text style={{ fontSize: 28 }}>📵</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground }}>Explorar sin Internet</Text>
            <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>Descarga regiones y Joyas Ocultas</Text>
          </View>
          <Text style={{ color: "#7C3AED", fontSize: 18 }}>›</Text>
        </TouchableOpacity>

        {/* Mi Cuenta */}
        <Text style={{
          fontSize: 12, fontWeight: "700", color: colors.muted,
          paddingHorizontal: 24, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8,
        }}>
          Mi Cuenta
        </Text>
        <View style={{
          marginHorizontal: 24, marginBottom: 20,
          backgroundColor: colors.surface, borderRadius: 16,
          borderWidth: 1, borderColor: colors.border, overflow: "hidden",
        }}>
          {[
            { icon: "person.circle.fill", label: "Información Personal" },
            { icon: "heart.fill", label: "Mis Favoritos" },
            { icon: "bookmark.fill", label: "Experiencias Guardadas" },
            { icon: "map.fill", label: "Mis Viajes" },
          ].map((item, i, arr) => (
            <TouchableOpacity
              key={i}
              style={{
                flexDirection: "row", alignItems: "center", gap: 14,
                paddingHorizontal: 16, paddingVertical: 14,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: colors.border,
              }}
            >
              <View style={{
                width: 36, height: 36, borderRadius: 10,
                backgroundColor: `${colors.primary}15`, alignItems: "center", justifyContent: "center",
              }}>
                <IconSymbol size={18} name={item.icon as any} color={colors.primary} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.foreground }}>
                {item.label}
              </Text>
              <IconSymbol size={16} name="chevron.right" color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Configuración */}
        <Text style={{
          fontSize: 12, fontWeight: "700", color: colors.muted,
          paddingHorizontal: 24, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8,
        }}>
          Configuración
        </Text>
        <View style={{
          marginHorizontal: 24, marginBottom: 20,
          backgroundColor: colors.surface, borderRadius: 16,
          borderWidth: 1, borderColor: colors.border, overflow: "hidden",
        }}>
          <View style={{
            flexDirection: "row", alignItems: "center", gap: 14,
            paddingHorizontal: 16, paddingVertical: 14,
            borderBottomWidth: 1, borderBottomColor: colors.border,
          }}>
            <View style={{
              width: 36, height: 36, borderRadius: 10,
              backgroundColor: `${colors.primary}15`, alignItems: "center", justifyContent: "center",
            }}>
              <IconSymbol size={18} name="bell.fill" color={colors.primary} />
            </View>
            <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.foreground }}>
              Notificaciones
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: `${colors.primary}60` }}
              thumbColor={notificationsEnabled ? colors.primary : colors.muted}
            />
          </View>
          <View style={{
            flexDirection: "row", alignItems: "center", gap: 14,
            paddingHorizontal: 16, paddingVertical: 14,
            borderBottomWidth: 1, borderBottomColor: colors.border,
          }}>
            <View style={{
              width: 36, height: 36, borderRadius: 10,
              backgroundColor: `${colors.primary}15`, alignItems: "center", justifyContent: "center",
            }}>
              <IconSymbol size={18} name="wifi.slash" color={colors.primary} />
            </View>
            <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.foreground }}>
              Modo Offline
            </Text>
            <Switch
              value={offlineMode}
              onValueChange={setOfflineMode}
              trackColor={{ false: colors.border, true: `${colors.primary}60` }}
              thumbColor={offlineMode ? colors.primary : colors.muted}
            />
          </View>
          <TouchableOpacity style={{
            flexDirection: "row", alignItems: "center", gap: 14,
            paddingHorizontal: 16, paddingVertical: 14,
          }}>
            <View style={{
              width: 36, height: 36, borderRadius: 10,
              backgroundColor: `${colors.primary}15`, alignItems: "center", justifyContent: "center",
            }}>
              <IconSymbol size={18} name="globe" color={colors.primary} />
            </View>
            <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.foreground }}>
              Idioma
            </Text>
            <Text style={{ fontSize: 13, color: colors.muted }}>Español</Text>
            <IconSymbol size={16} name="chevron.right" color={colors.muted} />
          </TouchableOpacity>
        </View>

        {/* Soporte */}
        <Text style={{
          fontSize: 12, fontWeight: "700", color: colors.muted,
          paddingHorizontal: 24, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8,
        }}>
          Soporte
        </Text>
        <View style={{
          marginHorizontal: 24, marginBottom: 20,
          backgroundColor: colors.surface, borderRadius: 16,
          borderWidth: 1, borderColor: colors.border, overflow: "hidden",
        }}>
          {[
            { icon: "info.circle.fill", label: "Acerca de NÓMADA", onPress: undefined },
            { icon: "envelope.fill", label: "Contactar Soporte", onPress: () => openWhatsApp(WA_MESSAGES.general) },
            { icon: "shield.fill", label: "Privacidad y Datos", onPress: undefined },
          ].map((item, i, arr) => (
            <TouchableOpacity
              key={i}
              onPress={item.onPress}
              style={{
                flexDirection: "row", alignItems: "center", gap: 14,
                paddingHorizontal: 16, paddingVertical: 14,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: colors.border,
              }}
            >
              <View style={{
                width: 36, height: 36, borderRadius: 10,
                backgroundColor: item.label === "Contactar Soporte" ? "#25D36620" : `${colors.primary}15`,
                alignItems: "center", justifyContent: "center",
              }}>
                <IconSymbol
                  size={18}
                  name={item.label === "Contactar Soporte" ? "message.fill" as any : item.icon as any}
                  color={item.label === "Contactar Soporte" ? "#25D366" : colors.primary}
                />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: colors.foreground }}>
                {item.label === "Contactar Soporte" ? "Contactar por WhatsApp" : item.label}
              </Text>
              {item.label === "Contactar Soporte" ? (
                <Text style={{ fontSize: 12, color: "#25D366", fontWeight: "700" }}>💬</Text>
              ) : (
                <IconSymbol size={16} name="chevron.right" color={colors.muted} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Ver onboarding */}
        <TouchableOpacity
          onPress={handleResetOnboarding}
          style={{
            marginHorizontal: 24, marginBottom: 12,
            paddingVertical: 14, borderRadius: 14,
            backgroundColor: `${colors.accent}20`,
            borderWidth: 1, borderColor: `${colors.accent}40`,
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "700", color: colors.primary }}>
            Ver Presentación de la App
          </Text>
        </TouchableOpacity>

        {/* Panel Admin */}
        <TouchableOpacity
          onPress={() => router.push("/admin/login" as any)}
          style={{
            marginHorizontal: 24, marginBottom: 12,
            paddingVertical: 14, borderRadius: 14,
            backgroundColor: "#D4A84315",
            borderWidth: 1, borderColor: "#D4A84340",
            alignItems: "center", flexDirection: "row",
            justifyContent: "center", gap: 8,
          }}
        >
          <IconSymbol size={18} name="gearshape.fill" color="#D4A843" />
          <Text style={{ fontSize: 14, fontWeight: "700", color: "#D4A843" }}>
            Panel de Administrador
          </Text>
        </TouchableOpacity>
        <Text style={{ textAlign: "center", fontSize: 12, color: colors.muted, marginTop: 8 }}>
          NÓMADA v1.0.0 · Turismo Rural Conectado
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}
