import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { openWhatsApp, WA_MESSAGES } from "@/lib/whatsapp";

interface LocalBusiness {
  id: string;
  name: string;
  category: string;
  description: string;
  phone: string;
  email: string;
  icon: string;
  rating: number;
}

const LOCAL_BUSINESSES: LocalBusiness[] = [
  {
    id: "1",
    name: "Restaurante Andino",
    category: "Gastronomía",
    description: "Comida tradicional peruana con ingredientes locales",
    phone: "+51 999 123 456",
    email: "info@andino.pe",
    icon: "🍽️",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Artesanías Puno",
    category: "Artesanía",
    description: "Tejidos y artesanías tradicionales de la región",
    phone: "+51 999 234 567",
    email: "ventas@artesanias.pe",
    icon: "🧵",
    rating: 4.6,
  },
  {
    id: "3",
    name: "Tours Titicaca",
    category: "Turismo",
    description: "Excursiones guiadas al lago Titicaca",
    phone: "+51 999 345 678",
    email: "tours@titicaca.pe",
    icon: "🚤",
    rating: 4.9,
  },
  {
    id: "4",
    name: "Hospedaje Rural",
    category: "Alojamiento",
    description: "Hospedaje familiar con experiencia auténtica",
    phone: "+51 999 456 789",
    email: "reservas@hospedaje.pe",
    icon: "🏠",
    rating: 4.7,
  },
  {
    id: "5",
    name: "Guía Local Experto",
    category: "Guías",
    description: "Guías turísticos especializados en historia local",
    phone: "+51 999 567 890",
    email: "contacto@guias.pe",
    icon: "👨‍🏫",
    rating: 4.9,
  },
];

const CATEGORIES = ["Todos", "Gastronomía", "Artesanía", "Turismo", "Alojamiento", "Guías"];

export default function CommunitiesScreen() {
  const colors = useColors();
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [expandedBusiness, setExpandedBusiness] = useState<string | null>(null);

  const filteredBusinesses =
    selectedCategory === "Todos"
      ? LOCAL_BUSINESSES
      : LOCAL_BUSINESSES.filter((b) => b.category === selectedCategory);

  const renderBusinessCard = ({ item }: { item: LocalBusiness }) => (
    <TouchableOpacity
      onPress={() =>
        setExpandedBusiness(expandedBusiness === item.id ? null : item.id)
      }
      className="mb-4 rounded-lg overflow-hidden"
      style={{ backgroundColor: colors.surface }}
    >
      {/* Header de tarjeta */}
      <View className="p-4">
        <View className="flex-row items-start gap-4">
          {/* Icono */}
          <View
            className="w-16 h-16 rounded-lg items-center justify-center"
            style={{ backgroundColor: colors.background }}
          >
            <Text className="text-4xl">{item.icon}</Text>
          </View>

          {/* Información básica */}
          <View className="flex-1">
            <Text className="text-base font-semibold text-foreground">{item.name}</Text>
            <Text className="text-xs text-muted mt-1">{item.category}</Text>
            <Text className="text-xs text-muted mt-2 leading-relaxed">
              {item.description}
            </Text>
            <View className="flex-row items-center gap-1 mt-2">
              <IconSymbol size={14} name="star.fill" color={colors.accent} />
              <Text className="text-xs font-semibold text-foreground">{item.rating}</Text>
            </View>
          </View>

          {/* Indicador de expansión */}
          <IconSymbol
            size={20}
            name={expandedBusiness === item.id ? "chevron.right" : "chevron.right"}
            color={colors.muted}
            style={{
              transform: [
                {
                  rotate:
                    expandedBusiness === item.id ? "90deg" : "0deg",
                },
              ],
            }}
          />
        </View>
      </View>

      {/* Detalles expandidos */}
      {expandedBusiness === item.id && (
        <View
          className="px-4 pb-4 border-t"
          style={{ borderTopColor: colors.border }}
        >
          {/* Contacto */}
          <View className="mt-4 gap-3">
            <Text className="text-sm font-semibold text-foreground">Contacto</Text>

            {/* Teléfono */}
            <TouchableOpacity className="flex-row items-center gap-3 p-3 rounded-lg bg-opacity-50"
              style={{ backgroundColor: colors.primary }}>
              <IconSymbol size={18} name="phone.fill" color={colors.background} />
              <Text className="text-sm font-medium text-background flex-1">
                {item.phone}
              </Text>
              <IconSymbol size={18} name="chevron.right" color={colors.background} />
            </TouchableOpacity>

            {/* Email */}
            <TouchableOpacity className="flex-row items-center gap-3 p-3 rounded-lg bg-opacity-50"
              style={{ backgroundColor: colors.primary }}>
              <IconSymbol size={18} name="envelope.fill" color={colors.background} />
              <Text className="text-sm font-medium text-background flex-1">
                {item.email}
              </Text>
              <IconSymbol size={18} name="chevron.right" color={colors.background} />
            </TouchableOpacity>

            {/* WhatsApp */}
            <TouchableOpacity
              className="flex-row items-center gap-3 p-3 rounded-lg"
              style={{ backgroundColor: "#25D366" }}
              onPress={() => openWhatsApp(WA_MESSAGES.destination(item.name))}
            >
              <Text style={{ fontSize: 18 }}>💬</Text>
              <Text className="text-sm font-medium flex-1" style={{ color: "#fff" }}>
                Contactar por WhatsApp
              </Text>
              <IconSymbol size={18} name="chevron.right" color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="bg-background">
      {/* Header */}
      <View className="px-6 pt-4 pb-4">
        <Text className="text-3xl font-bold text-foreground mb-4">Comunidades Locales</Text>
        <Text className="text-sm text-muted">
          Conecta directamente con emprendedores y proveedores locales
        </Text>
      </View>

      {/* Búsqueda */}
      <View className="px-6 mb-4">
        <View
          className="flex-row items-center gap-3 px-4 py-3 rounded-lg"
          style={{ backgroundColor: colors.surface }}
        >
          <IconSymbol size={20} name="magnifyingglass" color={colors.muted} />
          <Text className="text-base text-muted flex-1">Buscar negocios...</Text>
        </View>
      </View>

      {/* Filtros de categoría */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 12, gap: 8 }}
        className="border-b"
        style={{ borderBottomColor: colors.border }}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            className="px-4 py-2 rounded-full"
            style={{
              backgroundColor:
                selectedCategory === category ? colors.primary : colors.surface,
            }}
          >
            <Text
              className="text-sm font-semibold"
              style={{
                color:
                  selectedCategory === category ? colors.background : colors.foreground,
              }}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de negocios */}
      <FlatList
        data={filteredBusinesses}
        renderItem={renderBusinessCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16 }}
        scrollEnabled={false}
      />
    </ScreenContainer>
  );
}
