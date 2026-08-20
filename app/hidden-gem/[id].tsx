import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, Dimensions, FlatList,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { HIDDEN_GEMS } from "@/lib/regions-data";
import { router, useLocalSearchParams } from "expo-router";

const { width } = Dimensions.get("window");

const CONNECTIVITY_COLOR: Record<string, string> = {
  "Alta": "#22C55E",
  "Media": "#F59E0B",
  "Baja": "#EF4444",
  "Muy Baja": "#7C3AED",
};

export default function HiddenGemDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const gem = HIDDEN_GEMS.find((g) => g.id === id);
  const [activeSection, setActiveSection] = useState<"info" | "gastronomy" | "experiences" | "tips">("info");

  if (!gem) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text style={{ color: colors.muted }}>Destino no encontrado</Text>
      </ScreenContainer>
    );
  }

  const sections = [
    { key: "info", label: "📖 Historia" },
    { key: "gastronomy", label: "🍽 Gastronomía" },
    { key: "experiences", label: "🎒 Experiencias" },
    { key: "tips", label: "💡 Consejos" },
  ];

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: gem.image }} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.heroOverlay} />

          {/* Back button */}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Hero content */}
          <View style={styles.heroContent}>
            <View style={styles.gemBadge}>
              <Text style={styles.gemBadgeText}>💎 Joya Oculta del Perú</Text>
            </View>
            <Text style={styles.heroName}>{gem.name}</Text>
            <Text style={styles.heroRegion}>📍 {gem.region}</Text>
            <Text style={styles.heroTagline}>{gem.tagline}</Text>

            {/* Connectivity */}
            <View style={[styles.connectivityBadge, { backgroundColor: CONNECTIVITY_COLOR[gem.connectivity] + "33" }]}>
              <View style={[styles.connectivityDot, { backgroundColor: CONNECTIVITY_COLOR[gem.connectivity] }]} />
              <Text style={[styles.connectivityText, { color: CONNECTIVITY_COLOR[gem.connectivity] }]}>
                Conectividad {gem.connectivity}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>📅</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>Mejor época</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]}>{gem.bestSeason}</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>🚌</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>Cómo llegar</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]} numberOfLines={2}>{gem.howToGet.split("+")[0]}</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
          <View style={styles.statItem}>
            <Text style={styles.statEmoji}>🏠</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>Hospedaje</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]} numberOfLines={2}>{gem.accommodations[0]}</Text>
          </View>
        </View>

        {/* Highlights */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>✨ Atractivos principales</Text>
          <View style={styles.highlightsGrid}>
            {gem.highlights.map((h, i) => (
              <View key={i} style={[styles.highlightItem, { backgroundColor: "#C8A84B11", borderColor: "#C8A84B33" }]}>
                <Text style={[styles.highlightText, { color: "#C8A84B" }]}>{h}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Section Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sectionTabs} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
          {sections.map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[
                styles.sectionTab,
                { backgroundColor: activeSection === s.key ? "#C8A84B" : colors.surface, borderColor: colors.border },
              ]}
              onPress={() => setActiveSection(s.key as any)}
            >
              <Text style={[styles.sectionTabText, { color: activeSection === s.key ? "#000" : colors.muted }]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Section Content */}
        <View style={[styles.sectionContent, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {activeSection === "info" && (
            <View>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Historia y cultura</Text>
              <Text style={[styles.contentText, { color: colors.muted }]}>{gem.history}</Text>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Descripción</Text>
              <Text style={[styles.contentText, { color: colors.muted }]}>{gem.description}</Text>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Cómo llegar</Text>
              <Text style={[styles.contentText, { color: colors.muted }]}>{gem.howToGet}</Text>
            </View>
          )}
          {activeSection === "gastronomy" && (
            <View>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Gastronomía típica</Text>
              {gem.gastronomy.map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={styles.listBullet}>🍽</Text>
                  <Text style={[styles.listText, { color: colors.muted }]}>{item}</Text>
                </View>
              ))}
            </View>
          )}
          {activeSection === "experiences" && (
            <View>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Experiencias disponibles</Text>
              {gem.experiences.map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={styles.listBullet}>🎒</Text>
                  <Text style={[styles.listText, { color: colors.muted }]}>{item}</Text>
                </View>
              ))}
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Hospedajes</Text>
              {gem.accommodations.map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <Text style={styles.listBullet}>🏠</Text>
                  <Text style={[styles.listText, { color: colors.muted }]}>{item}</Text>
                </View>
              ))}
            </View>
          )}
          {activeSection === "tips" && (
            <View>
              <Text style={[styles.contentTitle, { color: colors.foreground }]}>Consejos del viajero</Text>
              {gem.tips.map((tip, i) => (
                <View key={i} style={[styles.tipItem, { backgroundColor: "#F59E0B11", borderColor: "#F59E0B33" }]}>
                  <Text style={styles.tipIcon}>💡</Text>
                  <Text style={[styles.tipText, { color: colors.foreground }]}>{tip}</Text>
                </View>
              ))}
              <View style={[styles.offlineNote, { backgroundColor: "#7C3AED11", borderColor: "#7C3AED33" }]}>
                <Text style={styles.offlineNoteIcon}>📵</Text>
                <View style={styles.offlineNoteText}>
                  <Text style={[styles.offlineNoteTitle, { color: "#7C3AED" }]}>Zona de baja conectividad</Text>
                  <Text style={[styles.offlineNoteDesc, { color: colors.muted }]}>
                    Descarga el mapa de esta región antes de tu visita para acceder sin internet.
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Download Button */}
        <View style={styles.downloadSection}>
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => router.push("/offline" as any)}
          >
            <Text style={styles.downloadButtonText}>⬇ Descargar región para offline</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    height: 320,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  heroContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  gemBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#7C3AED",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  gemBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  heroName: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 4,
  },
  heroRegion: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 6,
  },
  heroTagline: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  connectivityBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  connectivityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  connectivityText: {
    fontSize: 12,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    margin: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statEmoji: {
    fontSize: 20,
  },
  statLabel: {
    fontSize: 10,
    textAlign: "center",
  },
  statValue: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    marginHorizontal: 8,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },
  highlightsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  highlightItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  highlightText: {
    fontSize: 13,
    fontWeight: "600",
  },
  sectionTabs: {
    marginBottom: 12,
  },
  sectionTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  sectionTabText: {
    fontSize: 13,
    fontWeight: "600",
  },
  sectionContent: {
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  contentTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 4,
  },
  contentText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },
  listItem: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
    alignItems: "flex-start",
  },
  listBullet: {
    fontSize: 16,
    marginTop: 1,
  },
  listText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  tipItem: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    alignItems: "flex-start",
  },
  tipIcon: {
    fontSize: 16,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  offlineNote: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 8,
    alignItems: "flex-start",
  },
  offlineNoteIcon: {
    fontSize: 24,
  },
  offlineNoteText: {
    flex: 1,
  },
  offlineNoteTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },
  offlineNoteDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  downloadSection: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  downloadButton: {
    backgroundColor: "#C8A84B",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  downloadButtonText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "700",
  },
});
