import React, { useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Dimensions,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { BADGES, TIER_COLORS, TIER_LABELS, CATEGORY_LABELS, type Badge } from "@/lib/badges-data";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

function BadgeCard({ badge }: { badge: Badge }) {
  const colors = useColors();
  const isUnlocked = badge.unlocked;

  return (
    <View style={[
      styles.badgeCard,
      {
        backgroundColor: isUnlocked ? colors.surface : colors.surface,
        borderColor: isUnlocked ? badge.color + "66" : colors.border,
        opacity: isUnlocked ? 1 : 0.7,
      }
    ]}>
      {/* Icon */}
      <View style={[
        styles.badgeIconContainer,
        { backgroundColor: isUnlocked ? badge.color + "22" : colors.border + "44" }
      ]}>
        <Text style={[styles.badgeIcon, { opacity: isUnlocked ? 1 : 0.4 }]}>{badge.icon}</Text>
        {!isUnlocked && (
          <View style={styles.lockOverlay}>
            <Text style={styles.lockIcon}>🔒</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View style={styles.badgeInfo}>
        <View style={styles.badgeNameRow}>
          <Text style={[styles.badgeName, { color: isUnlocked ? colors.foreground : colors.muted }]}>
            {badge.name}
          </Text>
          <View style={[styles.tierBadge, { backgroundColor: TIER_COLORS[badge.tier] + "22" }]}>
            <Text style={[styles.tierText, { color: TIER_COLORS[badge.tier] }]}>
              {TIER_LABELS[badge.tier]}
            </Text>
          </View>
        </View>
        <Text style={[styles.badgeDesc, { color: colors.muted }]} numberOfLines={2}>
          {badge.description}
        </Text>
        <Text style={[styles.badgeReq, { color: colors.muted }]}>
          📋 {badge.requirement}
        </Text>

        {/* Progress bar */}
        {!isUnlocked && badge.maxProgress && badge.currentProgress !== undefined && (
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[
                styles.progressFill,
                {
                  backgroundColor: badge.color,
                  width: `${(badge.currentProgress / badge.maxProgress) * 100}%` as any,
                }
              ]} />
            </View>
            <Text style={[styles.progressText, { color: colors.muted }]}>
              {badge.currentProgress}/{badge.maxProgress}
            </Text>
          </View>
        )}

        {/* XP */}
        <View style={styles.xpRow}>
          <Text style={[styles.xpText, { color: isUnlocked ? "#C8A84B" : colors.muted }]}>
            ⚡ {badge.xp} XP
          </Text>
          {isUnlocked && (
            <View style={[styles.unlockedBadge, { backgroundColor: "#22C55E22" }]}>
              <Text style={styles.unlockedText}>✓ Desbloqueada</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

export default function BadgesScreen() {
  const colors = useColors();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: "Todas" },
    { key: "explorador", label: "🎒 Explorador" },
    { key: "cultural", label: "🏛️ Cultural" },
    { key: "gastronomico", label: "🍽️ Gastronómico" },
    { key: "aventurero", label: "⛰️ Aventurero" },
    { key: "digital", label: "📵 Digital" },
  ];

  const filteredBadges = activeCategory === "all"
    ? BADGES
    : BADGES.filter((b) => b.category === activeCategory);

  const unlockedCount = BADGES.filter((b) => b.unlocked).length;
  const totalXP = BADGES.filter((b) => b.unlocked).reduce((sum, b) => sum + b.xp, 0);
  const level = Math.floor(totalXP / 200) + 1;

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={[styles.backText, { color: colors.muted }]}>← Volver</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Mis Insignias</Text>
        </View>

        {/* Stats Card */}
        <View style={[styles.statsCard, { backgroundColor: "#C8A84B11", borderColor: "#C8A84B33" }]}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statEmoji}>⚡</Text>
              <Text style={[styles.statValue, { color: "#C8A84B" }]}>{totalXP}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>XP Total</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: "#C8A84B33" }]} />
            <View style={styles.statItem}>
              <Text style={styles.statEmoji}>🏅</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>{unlockedCount}/{BADGES.length}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>Insignias</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: "#C8A84B33" }]} />
            <View style={styles.statItem}>
              <Text style={styles.statEmoji}>🌟</Text>
              <Text style={[styles.statValue, { color: colors.foreground }]}>Nivel {level}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>Explorador</Text>
            </View>
          </View>

          {/* Level progress */}
          <View style={styles.levelProgress}>
            <View style={styles.levelProgressHeader}>
              <Text style={[styles.levelProgressLabel, { color: colors.muted }]}>
                Progreso al nivel {level + 1}
              </Text>
              <Text style={[styles.levelProgressValue, { color: "#C8A84B" }]}>
                {totalXP % 200}/200 XP
              </Text>
            </View>
            <View style={[styles.levelProgressBar, { backgroundColor: colors.border }]}>
              <View style={[
                styles.levelProgressFill,
                { width: `${((totalXP % 200) / 200) * 100}%` as any }
              ]} />
            </View>
          </View>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: activeCategory === cat.key ? "#C8A84B" : colors.surface,
                  borderColor: activeCategory === cat.key ? "#C8A84B" : colors.border,
                }
              ]}
              onPress={() => setActiveCategory(cat.key)}
            >
              <Text style={[
                styles.categoryChipText,
                { color: activeCategory === cat.key ? "#000" : colors.muted }
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Badges List */}
        <View style={styles.badgesList}>
          {filteredBadges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    paddingTop: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  backText: {
    fontSize: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  statsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statEmoji: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    marginHorizontal: 8,
  },
  levelProgress: {
    gap: 6,
  },
  levelProgressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  levelProgressLabel: {
    fontSize: 12,
  },
  levelProgressValue: {
    fontSize: 12,
    fontWeight: "700",
  },
  levelProgressBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  levelProgressFill: {
    height: "100%",
    backgroundColor: "#C8A84B",
    borderRadius: 3,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: "600",
  },
  badgesList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  badgeCard: {
    flexDirection: "row",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 14,
    alignItems: "flex-start",
  },
  badgeIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badgeIcon: {
    fontSize: 28,
  },
  lockOverlay: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  lockIcon: {
    fontSize: 10,
  },
  badgeInfo: {
    flex: 1,
    gap: 4,
  },
  badgeNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  badgeName: {
    fontSize: 15,
    fontWeight: "700",
    flex: 1,
  },
  tierBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tierText: {
    fontSize: 10,
    fontWeight: "700",
  },
  badgeDesc: {
    fontSize: 12,
    lineHeight: 16,
  },
  badgeReq: {
    fontSize: 11,
    marginTop: 2,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    fontWeight: "600",
  },
  xpRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  xpText: {
    fontSize: 12,
    fontWeight: "700",
  },
  unlockedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  unlockedText: {
    color: "#22C55E",
    fontSize: 10,
    fontWeight: "700",
  },
});
