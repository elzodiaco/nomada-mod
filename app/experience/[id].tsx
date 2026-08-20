import { ScrollView, Text, View, Image, TouchableOpacity, Linking } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { EXPERIENCES } from "@/lib/experiences-data";
import { useState } from "react";
import { openWhatsApp, WA_MESSAGES } from "@/lib/whatsapp";

export default function ExperienceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const [isFavorite, setIsFavorite] = useState(false);

  const experience = EXPERIENCES.find((e) => e.id === id);

  if (!experience) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text style={{ color: colors.muted }}>Experiencia no encontrada</Text>
      </ScreenContainer>
    );
  }

  const handleCall = () => Linking.openURL(`tel:${experience.contact}`);
  const handleWhatsApp = () => openWhatsApp(WA_MESSAGES.experience(experience.title));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagen hero */}
        <View style={{ position: "relative" }}>
          <Image
            source={{ uri: experience.image }}
            style={{ width: "100%", height: 300 }}
            resizeMode="cover"
          />
          {/* Overlay oscuro */}
          <View style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
            backgroundColor: "rgba(0,0,0,0.4)",
          }} />

          {/* Botón volver */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              position: "absolute", top: 56, left: 20,
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: "rgba(0,0,0,0.5)", alignItems: "center", justifyContent: "center",
            }}
          >
            <IconSymbol size={20} name="chevron.left" color="#fff" />
          </TouchableOpacity>

          {/* Botón favorito */}
          <TouchableOpacity
            onPress={() => setIsFavorite(!isFavorite)}
            style={{
              position: "absolute", top: 56, right: 20,
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: "rgba(0,0,0,0.5)", alignItems: "center", justifyContent: "center",
            }}
          >
            <IconSymbol
              size={20}
              name={isFavorite ? "heart.fill" : "heart"}
              color={isFavorite ? "#E74C3C" : "#fff"}
            />
          </TouchableOpacity>

          {/* Badge disponibilidad */}
          <View style={{
            position: "absolute", bottom: 20, left: 20,
            paddingHorizontal: 12, paddingVertical: 6,
            backgroundColor: experience.available ? colors.success : colors.error,
            borderRadius: 20,
          }}>
            <Text style={{ color: "#fff", fontSize: 12, fontWeight: "700" }}>
              {experience.available ? "Disponible" : "No disponible"}
            </Text>
          </View>
        </View>

        {/* Contenido */}
        <View style={{ padding: 24 }}>
          {/* Título y rating */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: "800", color: colors.foreground, marginBottom: 8 }}>
              {experience.title}
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <IconSymbol size={16} name="star.fill" color={colors.primary} />
                <Text style={{ fontSize: 14, fontWeight: "700", color: colors.foreground }}>
                  {experience.rating}
                </Text>
                <Text style={{ fontSize: 13, color: colors.muted }}>
                  ({experience.reviews} reseñas)
                </Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <IconSymbol size={14} name="location.fill" color={colors.primary} />
                <Text style={{ fontSize: 13, color: colors.muted }}>{experience.region}</Text>
              </View>
            </View>
          </View>

          {/* Info rápida */}
          <View style={{
            flexDirection: "row", gap: 12, marginBottom: 20,
            padding: 16, backgroundColor: colors.surface,
            borderRadius: 14, borderWidth: 1, borderColor: colors.border,
          }}>
            {[
              { icon: "ticket.fill", label: "Precio", value: `S/ ${experience.price}` },
              { icon: "gear", label: "Duración", value: experience.duration },
              { icon: "bell", label: "Horario", value: experience.schedule.split(" ")[0] },
            ].map((info, i) => (
              <View key={i} style={{ flex: 1, alignItems: "center" }}>
                <IconSymbol size={20} name={info.icon as any} color={colors.primary} />
                <Text style={{ fontSize: 11, color: colors.muted, marginTop: 4 }}>{info.label}</Text>
                <Text style={{ fontSize: 13, fontWeight: "700", color: colors.foreground, marginTop: 2, textAlign: "center" }}>
                  {info.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Descripción */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: colors.foreground, marginBottom: 8 }}>
              Descripción
            </Text>
            <Text style={{ fontSize: 14, color: colors.muted, lineHeight: 22 }}>
              {experience.description}
            </Text>
          </View>

          {/* Incluye */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: colors.foreground, marginBottom: 12 }}>
              Incluye
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {experience.includes.map((item, i) => (
                <View key={i} style={{
                  flexDirection: "row", alignItems: "center", gap: 6,
                  paddingHorizontal: 12, paddingVertical: 6,
                  backgroundColor: colors.surface, borderRadius: 20,
                  borderWidth: 1, borderColor: colors.border,
                }}>
                  <IconSymbol size={12} name="checkmark.circle.fill" color={colors.success} />
                  <Text style={{ fontSize: 12, color: colors.foreground }}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Tags */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: colors.foreground, marginBottom: 12 }}>
              Categorías
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
              {experience.tags.map((tag, i) => (
                <View key={i} style={{
                  paddingHorizontal: 12, paddingVertical: 6,
                  backgroundColor: `${colors.primary}20`, borderRadius: 20,
                }}>
                  <Text style={{ fontSize: 12, color: colors.primary, fontWeight: "600" }}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Ubicación */}
          <View style={{
            flexDirection: "row", alignItems: "center", gap: 12,
            padding: 16, backgroundColor: colors.surface,
            borderRadius: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 24,
          }}>
            <View style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: `${colors.primary}20`, alignItems: "center", justifyContent: "center",
            }}>
              <IconSymbol size={20} name="location.fill" color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontWeight: "700", color: colors.foreground }}>
                {experience.location}
              </Text>
              <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>
                {experience.schedule}
              </Text>
            </View>
          </View>

          {/* Botones de contacto */}
          <View style={{ gap: 12 }}>
            <TouchableOpacity
              onPress={handleWhatsApp}
              style={{
                flexDirection: "row", alignItems: "center", justifyContent: "center",
                gap: 10, paddingVertical: 16, borderRadius: 14,
                backgroundColor: "#25D366",
              }}
            >
              <IconSymbol size={20} name="message.fill" color="#fff" />
              <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                Contactar por WhatsApp
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCall}
              style={{
                flexDirection: "row", alignItems: "center", justifyContent: "center",
                gap: 10, paddingVertical: 16, borderRadius: 14,
                backgroundColor: colors.surface,
                borderWidth: 1, borderColor: colors.border,
              }}
            >
              <IconSymbol size={20} name="phone.fill" color={colors.primary} />
              <Text style={{ color: colors.primary, fontSize: 16, fontWeight: "700" }}>
                Llamar: {experience.contact}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
