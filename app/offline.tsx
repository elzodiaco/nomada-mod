import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, Image,
  StyleSheet, Dimensions, FlatList, Alert,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { REGIONS_DATA, HIDDEN_GEMS, type RegionData, type HiddenGemData } from "@/lib/regions-data";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const CONNECTIVITY_COLOR: Record<string, string> = {
  "Alta": "#22C55E",
  "Media": "#F59E0B",
  "Baja": "#EF4444",
  "Muy Baja": "#7C3AED",
};

const DIFFICULTY_COLOR: Record<string, string> = {
  "Fácil": "#22C55E",
  "Moderado": "#F59E0B",
  "Difícil": "#EF4444",
};

function RegionCard({ region, onExplore, onDownload }: {
  region: RegionData;
  onExplore: () => void;
  onDownload: () => void;
}) {
  const colors = useColors();
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      Alert.alert("✅ Descarga completa", `${region.name} está disponible sin conexión.`);
    }, 2000);
  };

  return (
    <View style={[styles.regionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Imagen panorámica */}
      <View style={styles.regionImageContainer}>
        <Image source={{ uri: region.image }} style={styles.regionImage} resizeMode="cover" />
        {/* Overlay gradient */}
        <View style={styles.regionImageOverlay} />
        {/* Badges sobre la imagen */}
        <View style={styles.regionBadges}>
          {region.tags.slice(0, 2).map((tag) => (
            <View key={tag} style={styles.regionTag}>
              <Text style={styles.regionTagText}>{tag}</Text>
            </View>
          ))}
        </View>
        {/* Popularidad */}
        <View style={styles.popularityBadge}>
          {"★".repeat(Math.round(region.popularity))}
          <Text style={styles.popularityText}> {region.popularity.toFixed(1)}</Text>
        </View>
        {/* Estado de descarga */}
        {downloaded && (
          <View style={styles.downloadedBadge}>
            <Text style={styles.downloadedText}>✓ Offline</Text>
          </View>
        )}
      </View>

      {/* Contenido */}
      <View style={styles.regionContent}>
        <Text style={[styles.regionName, { color: colors.foreground }]}>{region.name}</Text>
        <Text style={[styles.regionSubtitle, { color: colors.muted }]}>{region.subtitle}</Text>

        {/* Métricas */}
        <View style={styles.regionMetrics}>
          <View style={styles.metricItem}>
            <Text style={styles.metricIcon}>📍</Text>
            <Text style={[styles.metricText, { color: colors.muted }]}>{region.destinations} destinos</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricIcon}>💾</Text>
            <Text style={[styles.metricText, { color: colors.muted }]}>{region.sizeMB} MB</Text>
          </View>
          <View style={[styles.metricItem, styles.connectivityBadge, { backgroundColor: CONNECTIVITY_COLOR[region.connectivity] + "22" }]}>
            <View style={[styles.connectivityDot, { backgroundColor: CONNECTIVITY_COLOR[region.connectivity] }]} />
            <Text style={[styles.metricText, { color: CONNECTIVITY_COLOR[region.connectivity] }]}>
              {region.connectivity}
            </Text>
          </View>
          <View style={[styles.metricItem, styles.difficultyBadge, { backgroundColor: DIFFICULTY_COLOR[region.difficulty] + "22" }]}>
            <Text style={[styles.metricText, { color: DIFFICULTY_COLOR[region.difficulty] }]}>
              {region.difficulty}
            </Text>
          </View>
        </View>

        {/* Descripción corta */}
        <Text style={[styles.regionDescription, { color: colors.muted }]} numberOfLines={2}>
          {region.description}
        </Text>

        {/* Info rápida */}
        <View style={styles.quickInfo}>
          <View style={styles.quickInfoItem}>
            <Text style={[styles.quickInfoLabel, { color: colors.muted }]}>🌤 Clima</Text>
            <Text style={[styles.quickInfoValue, { color: colors.foreground }]} numberOfLines={1}>{region.climate.split(".")[0]}</Text>
          </View>
          <View style={styles.quickInfoItem}>
            <Text style={[styles.quickInfoLabel, { color: colors.muted }]}>📅 Mejor época</Text>
            <Text style={[styles.quickInfoValue, { color: colors.foreground }]} numberOfLines={1}>{region.bestSeason}</Text>
          </View>
        </View>

        {/* Highlights */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.highlightsScroll}>
          {region.highlights.map((h) => (
            <View key={h} style={[styles.highlightChip, { backgroundColor: "#C8A84B22", borderColor: "#C8A84B44" }]}>
              <Text style={[styles.highlightText, { color: "#C8A84B" }]}>{h}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Botones */}
        <View style={styles.regionButtons}>
          <TouchableOpacity
            style={[styles.exploreButton, { borderColor: "#C8A84B" }]}
            onPress={onExplore}
          >
            <Text style={[styles.exploreButtonText, { color: "#C8A84B" }]}>Explorar destinos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.downloadButton,
              { backgroundColor: downloaded ? "#22C55E" : downloading ? "#555" : "#C8A84B" },
            ]}
            onPress={handleDownload}
            disabled={downloaded || downloading}
          >
            <Text style={styles.downloadButtonText}>
              {downloaded ? "✓ Descargado" : downloading ? "Descargando..." : "⬇ Descargar"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function HiddenGemCard({ gem, onPress }: { gem: HiddenGemData; onPress: () => void }) {
  const colors = useColors();
  return (
    <TouchableOpacity
      style={[styles.gemCard, { backgroundColor: colors.surface, borderColor: "#7C3AED44" }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image source={{ uri: gem.image }} style={styles.gemImage} resizeMode="cover" />
      <View style={styles.gemOverlay} />
      <View style={styles.gemContent}>
        <View style={[styles.gemBadge, { backgroundColor: "#7C3AED" }]}>
          <Text style={styles.gemBadgeText}>💎 Joya Oculta</Text>
        </View>
        <Text style={styles.gemName}>{gem.name}</Text>
        <Text style={styles.gemRegion}>{gem.region}</Text>
        <Text style={styles.gemTagline} numberOfLines={2}>{gem.tagline}</Text>
        <View style={[styles.connectivityRow, { backgroundColor: CONNECTIVITY_COLOR[gem.connectivity] + "33" }]}>
          <View style={[styles.connectivityDot, { backgroundColor: CONNECTIVITY_COLOR[gem.connectivity] }]} />
          <Text style={[styles.connectivityLabel, { color: CONNECTIVITY_COLOR[gem.connectivity] }]}>
            Conectividad {gem.connectivity}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function OfflineScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<"regions" | "gems">("regions");

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <IconSymbol name="chevron.left.forwardslash.chevron.right" size={20} color={colors.muted} />
          </TouchableOpacity>
          <View style={styles.headerTitles}>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Explorar sin Internet</Text>
            <Text style={[styles.headerSubtitle, { color: colors.muted }]}>Descarga regiones y explora offline</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={[styles.tabs, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "regions" && styles.tabActive]}
            onPress={() => setActiveTab("regions")}
          >
            <Text style={[styles.tabText, { color: activeTab === "regions" ? "#C8A84B" : colors.muted }]}>
              🗺 Regiones
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "gems" && styles.tabActive]}
            onPress={() => setActiveTab("gems")}
          >
            <Text style={[styles.tabText, { color: activeTab === "gems" ? "#7C3AED" : colors.muted }]}>
              💎 Joyas Ocultas
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === "regions" ? (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Regiones disponibles</Text>
            <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
              Descarga una región para acceder a mapas, destinos y servicios sin conexión
            </Text>
            {REGIONS_DATA.map((region) => (
              <RegionCard
                key={region.id}
                region={region}
                onExplore={() => router.push("/(tabs)/explore" as any)}
                onDownload={() => {}}
              />
            ))}
          </View>
        ) : (
          <View style={styles.section}>
            <View style={[styles.gemsHeader, { backgroundColor: "#7C3AED11", borderColor: "#7C3AED33" }]}>
              <Text style={styles.gemsHeaderEmoji}>💎</Text>
              <View style={styles.gemsHeaderText}>
                <Text style={[styles.gemsHeaderTitle, { color: colors.foreground }]}>Joyas Ocultas del Perú</Text>
                <Text style={[styles.gemsHeaderSubtitle, { color: colors.muted }]}>
                  Destinos rurales poco conocidos con gran potencial turístico y baja conectividad
                </Text>
              </View>
            </View>
            {HIDDEN_GEMS.map((gem) => (
              <HiddenGemCard
                key={gem.id}
                gem={gem}
                onPress={() => router.push(`/hidden-gem/${gem.id}` as any)}
              />
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitles: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "rgba(200,168,75,0.1)",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  // Region Card
  regionCard: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 20,
    overflow: "hidden",
  },
  regionImageContainer: {
    height: 200,
    position: "relative",
  },
  regionImage: {
    width: "100%",
    height: "100%",
  },
  regionImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  regionBadges: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    gap: 6,
  },
  regionTag: {
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  regionTagText: {
    color: "#C8A84B",
    fontSize: 11,
    fontWeight: "600",
  },
  popularityBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  popularityText: {
    color: "#FFD700",
    fontSize: 12,
    fontWeight: "700",
  },
  downloadedBadge: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "#22C55E",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  downloadedText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  regionContent: {
    padding: 16,
  },
  regionName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 2,
  },
  regionSubtitle: {
    fontSize: 13,
    marginBottom: 12,
  },
  regionMetrics: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  metricItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metricIcon: {
    fontSize: 13,
  },
  metricText: {
    fontSize: 12,
  },
  connectivityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  connectivityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  regionDescription: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  quickInfo: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  quickInfoItem: {
    flex: 1,
  },
  quickInfoLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  quickInfoValue: {
    fontSize: 12,
    fontWeight: "600",
  },
  highlightsScroll: {
    marginBottom: 14,
  },
  highlightChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: "600",
  },
  regionButtons: {
    flexDirection: "row",
    gap: 10,
  },
  exploreButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
  },
  exploreButtonText: {
    fontSize: 13,
    fontWeight: "700",
  },
  downloadButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  downloadButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  // Hidden Gems
  gemsHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    gap: 12,
  },
  gemsHeaderEmoji: {
    fontSize: 32,
  },
  gemsHeaderText: {
    flex: 1,
  },
  gemsHeaderTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  gemsHeaderSubtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
  gemCard: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
    height: 240,
    position: "relative",
  },
  gemImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  gemOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  gemContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  gemBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  gemBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
  gemName: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 2,
  },
  gemRegion: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    marginBottom: 4,
  },
  gemTagline: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  connectivityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  connectivityLabel: {
    fontSize: 11,
    fontWeight: "600",
  },
});
