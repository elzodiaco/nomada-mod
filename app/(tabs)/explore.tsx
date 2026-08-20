import {
  Text, View, TouchableOpacity, FlatList, Image, TextInput, ScrollView,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { router } from "expo-router";
import { EXPERIENCES, EXPERIENCE_CATEGORIES } from "@/lib/experiences-data";
import { DESTINATIONS } from "@/lib/destinations-data";

type Tab = "experiences" | "destinations";

export default function ExploreScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<Tab>("experiences");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExperiences = EXPERIENCES.filter((e) => {
    const matchCat = selectedCategory === "all" || e.category === selectedCategory;
    const matchSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredDestinations = DESTINATIONS.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={{ fontSize: 28, fontWeight: "800", color: colors.foreground, marginBottom: 16 }}>
          Explorar
        </Text>

        {/* Búsqueda */}
        <View style={{
          flexDirection: "row", alignItems: "center", gap: 12,
          paddingHorizontal: 16, paddingVertical: 12,
          backgroundColor: colors.surface, borderRadius: 12,
          borderWidth: 1, borderColor: colors.border,
        }}>
          <IconSymbol size={18} name="magnifyingglass" color={colors.muted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar experiencias, destinos..."
            placeholderTextColor={colors.muted}
            style={{ flex: 1, fontSize: 14, color: colors.foreground }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <IconSymbol size={18} name="xmark.circle.fill" color={colors.muted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Tabs */}
        <View style={{
          flexDirection: "row", marginTop: 16, gap: 8,
          backgroundColor: colors.surface, borderRadius: 12, padding: 4,
        }}>
          {(["experiences", "destinations"] as Tab[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: "center",
                backgroundColor: activeTab === tab ? colors.primary : "transparent",
              }}
            >
              <Text style={{
                fontSize: 13, fontWeight: "700",
                color: activeTab === tab ? colors.background : colors.muted,
              }}>
                {tab === "experiences" ? "Experiencias" : "Destinos"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Filtros de categoría (solo en experiencias) */}
      {activeTab === "experiences" && (
        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 12, gap: 8 }}
        >
          {EXPERIENCE_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={{
                flexDirection: "row", alignItems: "center", gap: 6,
                paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
                backgroundColor: selectedCategory === cat.id ? colors.primary : colors.surface,
                borderWidth: 1,
                borderColor: selectedCategory === cat.id ? colors.primary : colors.border,
              }}
            >
              <Text style={{
                fontSize: 12, fontWeight: "600",
                color: selectedCategory === cat.id ? colors.background : colors.foreground,
              }}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Lista */}
      {activeTab === "experiences" ? (
        <FlatList
          data={filteredExperiences}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/experience/${item.id}` as any)}
              style={{
                marginBottom: 16, borderRadius: 16, overflow: "hidden",
                backgroundColor: colors.surface,
                borderWidth: 1, borderColor: colors.border,
              }}
            >
              {/* Imagen */}
              <View style={{ position: "relative" }}>
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", height: 180 }}
                  resizeMode="cover"
                />
                {/* Badge categoría */}
                <View style={{
                  position: "absolute", top: 12, left: 12,
                  paddingHorizontal: 10, paddingVertical: 4,
                  backgroundColor: "rgba(0,0,0,0.65)", borderRadius: 20,
                }}>
                  <Text style={{ color: "#fff", fontSize: 11, fontWeight: "600" }}>
                    {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  </Text>
                </View>
                {/* Favorito */}
                <TouchableOpacity style={{
                  position: "absolute", top: 12, right: 12,
                  width: 32, height: 32, borderRadius: 16,
                  backgroundColor: "rgba(0,0,0,0.5)", alignItems: "center", justifyContent: "center",
                }}>
                  <IconSymbol size={16} name="heart" color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Info */}
              <View style={{ padding: 14 }}>
                <Text style={{ fontSize: 16, fontWeight: "700", color: colors.foreground, marginBottom: 4 }}>
                  {item.title}
                </Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 }}>
                  <IconSymbol size={13} name="location.fill" color={colors.primary} />
                  <Text style={{ fontSize: 12, color: colors.muted }}>{item.location}</Text>
                </View>

                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                      <IconSymbol size={13} name="star.fill" color={colors.primary} />
                      <Text style={{ fontSize: 12, fontWeight: "700", color: colors.foreground }}>
                        {item.rating}
                      </Text>
                      <Text style={{ fontSize: 11, color: colors.muted }}>({item.reviews})</Text>
                    </View>
                    <Text style={{ fontSize: 12, color: colors.muted }}>{item.duration}</Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: "800", color: colors.primary }}>
                    S/ {item.price}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={filteredDestinations}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/destination/${item.id}` as any)}
              style={{
                marginBottom: 12, borderRadius: 14, overflow: "hidden",
                backgroundColor: colors.surface, flexDirection: "row",
                borderWidth: 1, borderColor: colors.border,
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: 100, height: 100 }}
                resizeMode="cover"
              />
              <View style={{ flex: 1, padding: 14, justifyContent: "space-between" }}>
                <View>
                  <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground }}>
                    {item.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.muted, marginTop: 2 }}>
                    {item.category}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <IconSymbol size={13} name="location.fill" color={colors.primary} />
                    <Text style={{ fontSize: 12, color: colors.muted }}>{item.distance} km</Text>
                  </View>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <IconSymbol size={13} name="star.fill" color={colors.primary} />
                    <Text style={{ fontSize: 12, fontWeight: "700", color: colors.foreground }}>
                      {item.rating}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </ScreenContainer>
  );
}
