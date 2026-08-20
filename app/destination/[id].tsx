import React, { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Share,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { DESTINATIONS } from "@/lib/destinations-data";
import { DESTINATIONS_DETAIL } from "@/lib/destinations-detail";
import { openWhatsApp } from "@/lib/whatsapp";

const TABS = ["Info", "Tours", "Consejos", "FAQ"] as const;
type Tab = typeof TABS[number];

export default function DestinationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("Info");
  const [expandedTour, setExpandedTour] = useState<number | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const destination = DESTINATIONS.find((d) => d.id === id);
  const detail = DESTINATIONS_DETAIL[id ?? ""];

  if (!destination || !detail) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text style={styles.errorText}>Destino no encontrado</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Volver</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  const categoryColor =
    destination.category === "Cultura"
      ? "#D4AF37"
      : destination.category === "Naturaleza"
      ? "#2D7A4A"
      : "#C0392B";

  const difficultyColor = (d: string) =>
    d === "Fácil" ? "#2D7A4A" : d === "Moderado" ? "#D4AF37" : "#C0392B";

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: destination.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay} />

          {/* Back Button */}
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Share Button */}
          <TouchableOpacity
            onPress={() =>
              Share.share({
                message: `Descubre ${destination.name} con NÓMADA. ${detail.description}`,
              })
            }
            style={styles.shareButton}
          >
            <Text style={styles.shareIcon}>⬆</Text>
          </TouchableOpacity>

          {/* Hero Content */}
          <View style={styles.heroContent}>
            <View style={[styles.categoryBadge, { backgroundColor: categoryColor + "33" }]}>
              <Text style={[styles.categoryText, { color: categoryColor }]}>
                {destination.category}
              </Text>
            </View>
            <Text style={styles.heroTitle}>{destination.name}</Text>
            <View style={styles.heroMeta}>
              <Text style={styles.heroMetaText}>📍 {destination.region}</Text>
              <Text style={styles.heroMetaText}>  ⭐ {destination.rating}</Text>
              <Text style={styles.heroMetaText}>  📏 {destination.distance}</Text>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🌡️</Text>
            <Text style={styles.statLabel}>Clima</Text>
            <Text style={styles.statValue} numberOfLines={2}>{detail.climate.split(".")[0]}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🗓️</Text>
            <Text style={styles.statLabel}>Mejor época</Text>
            <Text style={styles.statValue} numberOfLines={2}>{detail.bestSeason.split(".")[0]}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🎟️</Text>
            <Text style={styles.statLabel}>Entrada</Text>
            <Text style={styles.statValue} numberOfLines={2}>{detail.entryFee.split("/")[0]}</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {TABS.map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tab, activeTab === tab && styles.tabActive]}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {/* INFO TAB */}
          {activeTab === "Info" && (
            <View>
              {/* Description */}
              <Text style={styles.sectionTitle}>Descripción</Text>
              <Text style={styles.bodyText}>{detail.longDescription}</Text>

              {/* History */}
              <Text style={styles.sectionTitle}>Historia</Text>
              <Text style={styles.bodyText}>{detail.history}</Text>

              {/* Highlights */}
              <Text style={styles.sectionTitle}>Puntos Destacados</Text>
              <View style={styles.highlightsGrid}>
                {detail.highlights.map((h, i) => (
                  <View key={i} style={styles.highlightItem}>
                    <Text style={styles.highlightDot}>✦</Text>
                    <Text style={styles.highlightText}>{h}</Text>
                  </View>
                ))}
              </View>

              {/* Gastronomy */}
              <Text style={styles.sectionTitle}>Gastronomía Típica</Text>
              <View style={styles.gastroGrid}>
                {detail.gastronomy.map((g, i) => (
                  <View key={i} style={styles.gastroItem}>
                    <Text style={styles.gastroIcon}>🍽️</Text>
                    <Text style={styles.gastroText}>{g}</Text>
                  </View>
                ))}
              </View>

              {/* How to Get */}
              <Text style={styles.sectionTitle}>Cómo Llegar</Text>
              <View style={styles.infoCard}>
                <Text style={styles.infoCardText}>{detail.howToGet}</Text>
              </View>

              {/* Hours & Fees */}
              <View style={styles.twoColRow}>
                <View style={[styles.infoCard, { flex: 1, marginRight: 6 }]}>
                  <Text style={styles.infoCardLabel}>🕐 Horarios</Text>
                  <Text style={styles.infoCardText}>{detail.openHours}</Text>
                </View>
                <View style={[styles.infoCard, { flex: 1, marginLeft: 6 }]}>
                  <Text style={styles.infoCardLabel}>🎟️ Entrada</Text>
                  <Text style={styles.infoCardText}>{detail.entryFee}</Text>
                </View>
              </View>
            </View>
          )}

          {/* TOURS TAB */}
          {activeTab === "Tours" && (
            <View>
              <Text style={styles.sectionTitle}>Tours Full Day Disponibles</Text>
              <Text style={styles.subtitleText}>
                Reserva directamente a través de NÓMADA. Precios por persona.
              </Text>
              {detail.fullDayTours.map((tour, i) => (
                <View key={i} style={styles.tourCard}>
                  <TouchableOpacity
                    onPress={() => setExpandedTour(expandedTour === i ? null : i)}
                    style={styles.tourHeader}
                  >
                    <View style={styles.tourHeaderLeft}>
                      <Text style={styles.tourName}>{tour.name}</Text>
                      <View style={styles.tourMeta}>
                        <Text style={styles.tourMetaText}>⏱ {tour.duration}</Text>
                        <Text style={styles.tourMetaText}>  👥 {tour.groupSize}</Text>
                      </View>
                      <View style={styles.tourBadges}>
                        <View style={[styles.difficultyBadge, { backgroundColor: difficultyColor(tour.difficulty) + "22" }]}>
                          <Text style={[styles.difficultyText, { color: difficultyColor(tour.difficulty) }]}>
                            {tour.difficulty}
                          </Text>
                        </View>
                        <Text style={styles.tourPrice}>{tour.price}</Text>
                      </View>
                    </View>
                    <Text style={styles.expandIcon}>{expandedTour === i ? "▲" : "▼"}</Text>
                  </TouchableOpacity>

                  {expandedTour === i && (
                    <View style={styles.tourExpanded}>
                      <Text style={styles.tourSectionTitle}>Incluye:</Text>
                      {tour.includes.map((inc, j) => (
                        <Text key={j} style={styles.tourIncludeItem}>✓  {inc}</Text>
                      ))}

                      <Text style={styles.tourSectionTitle}>Itinerario:</Text>
                      {tour.itinerary.map((step, j) => (
                        <Text key={j} style={styles.tourItineraryItem}>{step}</Text>
                      ))}

                      <TouchableOpacity
                        onPress={() =>
                          openWhatsApp(
                            `Hola, me interesa reservar el tour "${tour.name}" a ${destination.name}. ¿Tienen disponibilidad?`
                          )
                        }
                        style={styles.reserveBtn}
                      >
                        <Text style={styles.reserveBtnText}>📱 Reservar por WhatsApp</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}

          {/* CONSEJOS TAB */}
          {activeTab === "Consejos" && (
            <View>
              <Text style={styles.sectionTitle}>Consejos del Viajero</Text>
              {detail.tips.map((tip, i) => (
                <View key={i} style={styles.tipItem}>
                  <View style={styles.tipNumber}>
                    <Text style={styles.tipNumberText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}

              <View style={styles.climateCard}>
                <Text style={styles.climateTitle}>🌤️ Clima Detallado</Text>
                <Text style={styles.climateText}>{detail.climate}</Text>
                <Text style={styles.climateSeasonTitle}>Mejor época para visitar:</Text>
                <Text style={styles.climateText}>{detail.bestSeason}</Text>
              </View>
            </View>
          )}

          {/* FAQ TAB */}
          {activeTab === "FAQ" && (
            <View>
              <Text style={styles.sectionTitle}>Preguntas Frecuentes</Text>
              {detail.faqs.map((faq, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  style={styles.faqItem}
                >
                  <View style={styles.faqHeader}>
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <Text style={styles.expandIcon}>{expandedFaq === i ? "▲" : "▼"}</Text>
                  </View>
                  {expandedFaq === i && (
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Bottom CTA */}
        <View style={styles.bottomCTA}>
          <TouchableOpacity
            onPress={() =>
              openWhatsApp(
                `Hola, me gustaría obtener más información sobre ${destination.name}. ¿Pueden ayudarme?`
              )
            }
            style={styles.whatsappBtn}
          >
            <Text style={styles.whatsappBtnText}>💬 Consultar por WhatsApp</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    height: 280,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  shareButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  shareIcon: {
    color: "#fff",
    fontSize: 16,
  },
  heroContent: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 6,
  },
  heroMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  heroMetaText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: "#111",
  },
  statCard: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  statLabel: {
    color: "#888",
    fontSize: 10,
    marginBottom: 2,
    textAlign: "center",
  },
  statValue: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  tabsContainer: {
    backgroundColor: "#111",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: "#1a1a1a",
  },
  tabActive: {
    backgroundColor: "#D4AF37",
  },
  tabText: {
    color: "#888",
    fontSize: 14,
    fontWeight: "600",
  },
  tabTextActive: {
    color: "#000",
  },
  tabContent: {
    backgroundColor: "#111",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    color: "#D4AF37",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 16,
  },
  subtitleText: {
    color: "#888",
    fontSize: 13,
    marginBottom: 12,
  },
  bodyText: {
    color: "#ccc",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
  highlightsGrid: {
    gap: 8,
    marginBottom: 8,
  },
  highlightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  highlightDot: {
    color: "#D4AF37",
    fontSize: 12,
    marginTop: 2,
  },
  highlightText: {
    color: "#ddd",
    fontSize: 14,
    flex: 1,
  },
  gastroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  gastroItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1a1a1a",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  gastroIcon: {
    fontSize: 14,
  },
  gastroText: {
    color: "#ccc",
    fontSize: 12,
  },
  infoCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  infoCardLabel: {
    color: "#D4AF37",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  infoCardText: {
    color: "#ccc",
    fontSize: 13,
    lineHeight: 20,
  },
  twoColRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  tourCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 14,
    marginBottom: 12,
    overflow: "hidden",
  },
  tourHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  tourHeaderLeft: {
    flex: 1,
  },
  tourName: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  tourMeta: {
    flexDirection: "row",
    marginBottom: 6,
  },
  tourMetaText: {
    color: "#888",
    fontSize: 12,
  },
  tourBadges: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: "600",
  },
  tourPrice: {
    color: "#D4AF37",
    fontSize: 14,
    fontWeight: "700",
  },
  expandIcon: {
    color: "#888",
    fontSize: 12,
    marginLeft: 8,
  },
  tourExpanded: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
  },
  tourSectionTitle: {
    color: "#D4AF37",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 6,
  },
  tourIncludeItem: {
    color: "#ccc",
    fontSize: 13,
    lineHeight: 22,
  },
  tourItineraryItem: {
    color: "#aaa",
    fontSize: 12,
    lineHeight: 20,
    paddingLeft: 8,
  },
  reserveBtn: {
    backgroundColor: "#25D366",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 14,
  },
  reserveBtnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 12,
  },
  tipNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#D4AF37",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  tipNumberText: {
    color: "#000",
    fontSize: 13,
    fontWeight: "700",
  },
  tipText: {
    color: "#ccc",
    fontSize: 14,
    lineHeight: 22,
    flex: 1,
  },
  climateCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
  },
  climateTitle: {
    color: "#D4AF37",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
  },
  climateText: {
    color: "#ccc",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8,
  },
  climateSeasonTitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
  },
  faqItem: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  faqHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  faqQuestion: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
    paddingRight: 8,
    lineHeight: 20,
  },
  faqAnswer: {
    color: "#bbb",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
    paddingTop: 10,
  },
  bottomCTA: {
    backgroundColor: "#111",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  whatsappBtn: {
    backgroundColor: "#25D366",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  whatsappBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 16,
  },
  backBtn: {
    backgroundColor: "#D4AF37",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
  },
  backBtnText: {
    color: "#000",
    fontWeight: "700",
  },
});
