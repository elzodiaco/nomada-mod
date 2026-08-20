import React, { useState, useRef } from "react";
import {
  Text, View, TouchableOpacity, FlatList, TextInput,
  KeyboardAvoidingView, Platform, ScrollView, StyleSheet,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: Date;
}

// ─── Respuestas inteligentes ───────────────────────────────────────────────
const AI_RESPONSES: Record<string, string> = {
  welcome: "¡Hola! Soy NÓMADA AI 🌿\n\nTu asistente de turismo rural en Perú. Puedo ayudarte a:\n\n🗺 Planificar itinerarios personalizados\n💰 Encontrar destinos según tu presupuesto\n🏔 Recomendar tours Full Day y experiencias de aventura\n♿ Sugerir destinos accesibles\n🍽 Descubrir gastronomía local\n📵 Prepararte para zonas sin internet\n\n¿Qué aventura tienes en mente?",

  // Presupuesto
  economico: "¡Perú es increíble con presupuesto limitado! 💰\n\nDestinos económicos (menos de S/. 150/día):\n\n🏔 Huancaya (Lima) — Lagunas turquesas, hospedaje desde S/. 30\n🌿 Leymebamba (Amazonas) — Museo de momias + bosques nubosos\n🏛 Chavín de Huántar (Áncash) — Sitio arqueológico, entrada S/. 10\n🌊 Paracas (Ica) — Reserva natural, tour desde S/. 40\n\nTour Full Day recomendado: Huancaya desde Lima (S/. 120/persona)\nIncluye: transporte, guía, almuerzo y kayak en las lagunas.\n\nTip de ahorro: Los mercados locales ofrecen almuerzo completo por S/. 5-8. Siempre come donde comen los locales.",

  moderado: "Con presupuesto moderado (S/. 150-400/día) tienes opciones excelentes:\n\n⭐ Cusco + Valle Sagrado — Hoteles boutique desde S/. 120/noche\n🦅 Cañón del Colca — Avistamiento de cóndores + aguas termales\n🏝 Lago Titicaca — Estadía en isla Taquile con familia local\n🏔 Cordillera Blanca — Trekking con guía certificado\n\nTour Full Day recomendado: Valle Sagrado desde Cusco (S/. 180/persona)\nIncluye: Pisac, Ollantaytambo, almuerzo buffet y mercado artesanal.\n\nPresupuesto estimado 5 días:\nAlojamiento: S/. 600\nAlimentación: S/. 300\nTours: S/. 400\nTransporte: S/. 200\nTotal: S/. 1,500",

  premium: "Para una experiencia premium en Perú 🌟:\n\n👑 Machu Picchu Pueblo — Hotel Inkaterra desde $300/noche\n🦙 Hacienda La Caravedo (Ica) — Pisco tour de lujo\n🌊 Titilaka Lodge (Titicaca) — Único lodge flotante de lujo\n🏔 Explora Valle Sagrado — Todo incluido en los Andes\n\nTour Full Day premium: Machu Picchu en tren Vistadome ($220/persona)\nIncluye: tren panorámico, bus subida, entrada ciudadela, guía privado y almuerzo en Aguas Calientes.\n\nPaquete recomendado (7 días):\nLima → Cusco → Valle Sagrado → Machu Picchu → Puno → Lima\nCosto estimado: $2,500-4,000 por persona",

  // Tiempo disponible
  fin_semana: "¡Fin de semana perfecto desde Lima! 🚌\n\nOpción 1 — Tour Full Day Huancaya (6-7h desde Lima):\nSábado: Salida 6 AM, llegada al mediodía. Kayak en lagunas turquesas.\nDomingo: Senderismo, regreso 4 PM.\nCosto: S/. 200-300 por persona. Incluye transporte, guía y almuerzo.\n\nOpción 2 — Tour Full Day Paracas (3.5h desde Lima):\nSábado: Tour Islas Ballestas + Reserva Nacional.\nDomingo: Sandboard en Huacachina.\nCosto: S/. 250-350 por persona.\n\nOpción 3 — Tour Full Day Lunahuaná (3h desde Lima):\nCaotaje en el río Cañete (Clase III-IV) + degustación de vinos y piscos locales.\nCosto: S/. 150-200 por persona.",

  una_semana: "Una semana en Perú — Ruta recomendada con Tours Full Day:\n\nDía 1-2: Cusco\nAclimatación, Plaza de Armas, Sacsayhuamán. Tour City Tour (S/. 60/persona).\n\nDía 3: Valle Sagrado Full Day\nPisac, Ollantaytambo, mercados locales. Costo: S/. 180/persona. Incluye almuerzo buffet.\n\nDía 4-5: Machu Picchu\nCiudadela inca + Huayna Picchu. Tren Expedition (S/. 180 ida y vuelta).\n\nDía 6: Puno — Tour Lago Titicaca Full Day\nIslas Uros + Taquile. Costo: S/. 120/persona. Incluye bote y almuerzo en isla.\n\nDía 7: Regreso\nVuelo Juliaca-Lima.\n\nConsejo: Reserva el tren a Machu Picchu con 2 semanas de anticipación.",

  dos_semanas: "Dos semanas — La ruta completa del norte y sur con Tours Full Day:\n\nSemana 1 (Norte):\nLima (1d) → Trujillo/Chan Chan (2d) → Chachapoyas/Kuélap (2d) → Amazonas (2d)\nTour Full Day Kuélap: S/. 220/persona. Incluye teleférico, guía y almuerzo.\n\nSemana 2 (Sur):\nCusco/Valle Sagrado (3d) → Machu Picchu (1d) → Puno/Titicaca (2d) → Arequipa/Colca (2d)\nTour Full Day Cañón del Colca: S/. 160/persona. Incluye avistamiento de cóndores y aguas termales.\n\nVuelos internos recomendados:\nLima-Chiclayo + Cajamarca-Lima\nLima-Cusco + Juliaca-Lima",

  // Tipo de viajero
  aventura: "¡Perú es el paraíso de la aventura! ⛰️\n\nTrekking:\nSalkantay Trek (5 días) — Alternativa al Inca Trail. Tour Full Day desde Cusco: S/. 280/persona.\nSanta Cruz Trek (4 días) — Cordillera Blanca. Tour Full Day: S/. 180/persona.\nChoquequirao (4 días) — El Machu Picchu secreto, sin multitudes.\n\nCiclismo:\nRuta Cusco-Pisac (downhill). Tour Full Day: S/. 120/persona. Incluye bicicleta y guía.\nCircuito Colca en bicicleta. Tour Full Day: S/. 140/persona.\n\nAgua:\nCaotaje en Lunahuaná (Clase III-IV). Tour Full Day: S/. 150/persona.\nKayak en Titicaca. Tour Full Day: S/. 90/persona.\nSurf en Máncora y Huanchaco. Clases desde S/. 80.\n\nExtremo:\nParapente en Paracas. Vuelo tandem: S/. 200/persona.\nSandboard en Huacachina. Tour Full Day: S/. 130/persona.",

  accesible: "Perú tiene opciones accesibles para todos ♿\n\nDestinos con buena accesibilidad:\nLima — Miraflores y Barranco con rampas y veredas adaptadas.\nCusco centro — Plaza de Armas accesible, hoteles con ascensor.\nParacas — Tours en bote adaptados para personas con movilidad reducida.\nMachu Picchu — Silla de ruedas disponible (reservar con anticipación).\n\nTour Full Day accesible recomendado: Paracas Islas Ballestas (S/. 100/persona). Bote con acceso adaptado, sin caminatas largas.\n\nDestinos con limitaciones:\nMachu Picchu requiere reserva especial con anticipación.\nIslas Uros: embarcaciones con escalones, se recomienda asistencia.\nTrekking: no recomendado sin movilidad plena.\n\nContacto especial: PromPerú tiene programa de turismo accesible: 0800-11-1117",

  // Gastronomía
  gastronomia: "La gastronomía peruana es Patrimonio Cultural 🍽️\n\nPor región:\n\nLima: Ceviche, lomo saltado, causa rellena, anticuchos.\nCusco: Cuy al horno, chupe de camarones, chicha morada.\nPuno: Trucha del Titicaca, caldo de cabeza, chairo.\nAmazonas: Juane, cecina con tacacho, inchicapi.\nArequipa: Rocoto relleno, adobo, ocopa, queso helado.\n\nTour Full Day Gastronómico recomendado:\nRuta de sabores en Cusco (S/. 150/persona). Incluye visita al mercado de San Pedro, clase de cocina con chef local y almuerzo de 4 tiempos con productos orgánicos del Valle Sagrado.\n\nExperiencias gastronómicas rurales:\nCocina vivencial con familias en Taquile (S/. 80/persona).\nMercado de Pisac los domingos.\nFeria de Chinchero martes y domingos.",

  // Joyas ocultas
  joyas: "Las Joyas Ocultas del Perú que pocos conocen 💎\n\n🌊 Huancaya (Lima) — Lagunas turquesas a 6h de Lima. Tour Full Day desde Lima: S/. 120/persona.\n🏘 Chacas (Áncash) — Pueblo alpino con artesanía única. Tour Full Day: S/. 100/persona.\n🌿 Vilcabamba (Cusco) — Último refugio inca en la selva. Expedición 2 días: S/. 280/persona.\n🏛 Leymebamba (Amazonas) — 219 momias Chachapoya. Tour Full Day: S/. 140/persona.\n🪨 Pampachiri (Apurímac) — Bosque de piedras a 4,000 msnm. Tour Full Day: S/. 110/persona.\n\nImportante: Todos estos destinos tienen conectividad muy baja. Descarga sus mapas en la sección Sin Internet antes de viajar.\n\n¿Quieres información detallada de alguno?",

  // WiFi y conectividad
  wifi: "Conectividad en zonas rurales del Perú 📶\n\nRed Nómada WiFi Satelital:\nTenemos 8 puntos de internet satelital (Starlink/HughesNet) en quioscos y restaurantes afiliados y comunidades rurales estratégicas.\n\nPuntos activos:\nQuiosco Nómada Cusco (Plaza de Armas)\nRestaurante Sabores del Colca\nCentro Comunitario Taquile\nCafé Rural Chachapoyas\nY 4 más en el mapa.\n\nConsejo: Descarga los mapas de tu región antes de salir. La app funciona 100% offline con contenido descargado.",

  tours_full_day: "Tours Full Day disponibles con NÓMADA 🗺️\n\nCusco y alrededores:\nValle Sagrado Full Day — S/. 180/persona. Pisac, Ollantaytambo, almuerzo buffet.\nMachu Picchu Full Day — S/. 320/persona. Tren + entrada + guía + almuerzo.\nCity Tour Cusco — S/. 60/persona. Sacsayhuamán, Qorikancha, Plaza de Armas.\n\nPuno y Titicaca:\nIslas Uros y Taquile Full Day — S/. 120/persona. Bote, guía y almuerzo en isla.\nAmantaní 2 días — S/. 200/persona. Estadía con familia local.\n\nArequipa y Colca:\nCañón del Colca Full Day — S/. 160/persona. Avistamiento de cóndores y aguas termales.\nArequipa City Tour — S/. 70/persona. Monasterio Santa Catalina y centro histórico.\n\nAmazonas:\nKuélap Full Day — S/. 220/persona. Teleférico, ciudadela y Leymebamba.\nCataratas de Gocta — S/. 150/persona. Caminata guiada a la catarata más alta.\n\nPara reservar cualquier tour, escríbenos por WhatsApp y te confirmamos disponibilidad.",

  default: "Entiendo tu consulta sobre turismo en Perú 🌿\n\nPuedo ayudarte con:\n💰 Destinos por presupuesto (económico, moderado o premium)\n⏱ Itinerarios por tiempo (fin de semana, 1 semana o 2 semanas)\n🗺 Tours Full Day disponibles en todo el Perú\n🏔 Aventura, cultura y gastronomía\n♿ Turismo accesible\n💎 Joyas ocultas poco conocidas\n📵 Zonas sin internet y WiFi satelital\n\n¿Puedes contarme más sobre tu viaje ideal?",
};

function getAIResponse(query: string): string {
  const q = query.toLowerCase();
  // Presupuesto
  if (q.includes("económico") || q.includes("barato") || q.includes("poco dinero") || q.includes("bajo presupuesto")) return AI_RESPONSES.economico;
  if (q.includes("moderado") || q.includes("presupuesto medio")) return AI_RESPONSES.moderado;
  if (q.includes("lujo") || q.includes("premium") || q.includes("exclusivo")) return AI_RESPONSES.premium;
  // Tiempo
  if (q.includes("fin de semana") || q.includes("2 días") || q.includes("dos días")) return AI_RESPONSES.fin_semana;
  if (q.includes("una semana") || q.includes("1 semana") || q.includes("7 días")) return AI_RESPONSES.una_semana;
  if (q.includes("dos semanas") || q.includes("2 semanas") || q.includes("14 días")) return AI_RESPONSES.dos_semanas;
  // Tipo
  if (q.includes("aventura") || q.includes("trekking") || q.includes("senderismo") || q.includes("extremo")) return AI_RESPONSES.aventura;
  if (q.includes("accesible") || q.includes("discapacidad") || q.includes("silla de ruedas")) return AI_RESPONSES.accesible;
  if (q.includes("gastronom") || q.includes("comida") || q.includes("platos") || q.includes("comer")) return AI_RESPONSES.gastronomia;
  if (q.includes("joya") || q.includes("oculto") || q.includes("secreto") || q.includes("poco conocido")) return AI_RESPONSES.joyas;
  if (q.includes("wifi") || q.includes("internet") || q.includes("conectividad") || q.includes("señal")) return AI_RESPONSES.wifi;
  if (q.includes("tour") || q.includes("full day") || q.includes("excursión") || q.includes("excursion") || q.includes("paquete")) return AI_RESPONSES.tours_full_day;
  // Destinos
  if (q.includes("cusco") || q.includes("machu picchu")) return AI_RESPONSES.una_semana;
  if (q.includes("puno") || q.includes("titicaca")) return "El Lago Titicaca es uno de los destinos más especiales del Perú 🌊\n\nA 3,812 msnm, es el lago navegable más alto del mundo. Te recomiendo:\n\n🚢 Islas Flotantes de los Uros — Comunidad que vive sobre totora.\n🏝 Isla Taquile — Tejidos UNESCO, estadía con familia local.\n🏝 Isla Amantaní — La más auténtica y menos turística.\n🏛 Sillustani — Chullpas funerarias preincas.\n\nTour Full Day recomendado: Islas Uros y Taquile (S/. 120/persona). Incluye bote, guía y almuerzo en isla.\n\nTiempo recomendado: 2-3 días.\nPresupuesto: S/. 150-300/día.\nMejor época: Abril-Octubre.";
  if (q.includes("kuelap") || q.includes("kuélap") || q.includes("amazonas") || q.includes("chachapoya")) return "Kuélap es la fortaleza más impresionante del norte peruano 🏔\n\nDatos clave:\nConstruida por los Chachapoya (siglos VI-XVI)\n3,000 metros de altitud\nAcceso en teleférico (15 min) o caminata (1h)\n\nItinerario recomendado (3 días):\nDía 1: Lima → Chachapoyas (vuelo)\nDía 2: Kuélap (mañana) + Leymebamba (tarde)\nDía 3: Cataratas de Gocta + regreso\n\n💡 Tip: Combina con las Cataratas de Gocta (771m, la más alta del mundo)";
  return AI_RESPONSES.default;
}

// ─── Prompts rápidos por categoría ────────────────────────────────────────
const QUICK_PROMPTS_CATEGORIES = [
  {
    category: "💰 Presupuesto",
    prompts: [
      "Destinos económicos (menos de S/. 150/día)",
      "Viaje moderado (S/. 150-400/día)",
      "Experiencia premium en Perú",
    ],
  },
  {
    category: "⏱ Tiempo",
    prompts: [
      "Qué hacer en un fin de semana",
      "Itinerario de una semana",
      "Ruta de dos semanas completa",
    ],
  },
  {
    category: "🎯 Tipo de viaje",
    prompts: [
      "Aventura y trekking en Perú",
      "Turismo accesible y sin barreras",
      "Gastronomía típica por región",
    ],
  },
  {
    category: "💎 Descubrir",
    prompts: [
      "Joyas ocultas poco conocidas",
      "Zonas sin internet y WiFi satelital",
      "Kuélap y la cultura Chachapoya",
    ],
  },
];

export default function AIScreen() {
  const colors = useColors();
  const [messages, setMessages] = useState<Message[]>([
    { id: "0", role: "ai", text: AI_RESPONSES.welcome, timestamp: new Date() },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        text: getAIResponse(messageText),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1000);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === "user";
    return (
      <View style={[styles.messageRow, isUser && styles.messageRowUser]}>
        {!isUser && (
          <View style={styles.aiAvatar}>
            <Text style={styles.aiAvatarText}>🌿</Text>
          </View>
        )}
        <View style={[
          styles.messageBubble,
          isUser
            ? [styles.userBubble, { backgroundColor: "#C8A84B" }]
            : [styles.aiBubble, { backgroundColor: colors.surface, borderColor: colors.border }],
        ]}>
          <Text style={[
            styles.messageText,
            { color: isUser ? "#000" : colors.foreground },
          ]}>
            {item.text}
          </Text>
          <Text style={[styles.messageTime, { color: isUser ? "rgba(0,0,0,0.5)" : colors.muted }]}>
            {item.timestamp.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" })}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={90}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
          <View style={styles.headerLeft}>
            <View style={[styles.aiDot, { backgroundColor: "#22C55E" }]} />
            <View>
              <Text style={[styles.headerTitle, { color: colors.foreground }]}>NÓMADA AI</Text>
              <Text style={[styles.headerSubtitle, { color: colors.muted }]}>Asistente de turismo rural</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.clearButton, { borderColor: colors.border }]}
            onPress={() => setMessages([{ id: "0", role: "ai", text: AI_RESPONSES.welcome, timestamp: new Date() }])}
          >
            <Text style={[styles.clearButtonText, { color: colors.muted }]}>Limpiar</Text>
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListFooterComponent={
            isTyping ? (
              <View style={[styles.messageRow]}>
                <View style={styles.aiAvatar}>
                  <Text style={styles.aiAvatarText}>🌿</Text>
                </View>
                <View style={[styles.messageBubble, styles.aiBubble, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text style={[styles.messageText, { color: colors.muted }]}>Escribiendo...</Text>
                </View>
              </View>
            ) : null
          }
        />

        {/* Quick Prompts */}
        <View style={[styles.quickSection, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          {/* Category tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryTabs}>
            {QUICK_PROMPTS_CATEGORIES.map((cat, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.categoryTab,
                  {
                    backgroundColor: activeCategory === i ? "#C8A84B" : colors.surface,
                    borderColor: activeCategory === i ? "#C8A84B" : colors.border,
                  },
                ]}
                onPress={() => setActiveCategory(i)}
              >
                <Text style={[styles.categoryTabText, { color: activeCategory === i ? "#000" : colors.muted }]}>
                  {cat.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Prompts for selected category */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.promptChips}>
            {QUICK_PROMPTS_CATEGORIES[activeCategory].prompts.map((prompt, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.promptChip, { backgroundColor: "#C8A84B11", borderColor: "#C8A84B44" }]}
                onPress={() => sendMessage(prompt)}
              >
                <Text style={[styles.promptChipText, { color: "#C8A84B" }]}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Input */}
        <View style={[styles.inputRow, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, color: colors.foreground, borderColor: colors.border }]}
            placeholder="Pregunta sobre tu viaje..."
            placeholderTextColor={colors.muted}
            value={inputText}
            onChangeText={setInputText}
            multiline
            returnKeyType="send"
            onSubmitEditing={() => sendMessage()}
          />
          <TouchableOpacity
            style={[styles.sendButton, { backgroundColor: inputText.trim() ? "#C8A84B" : colors.border }]}
            onPress={() => sendMessage()}
            disabled={!inputText.trim()}
          >
            <Text style={styles.sendIcon}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  aiDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  headerSubtitle: {
    fontSize: 11,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  clearButtonText: {
    fontSize: 12,
  },
  messagesList: {
    padding: 16,
    gap: 12,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 8,
  },
  messageRowUser: {
    flexDirection: "row-reverse",
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#C8A84B22",
    alignItems: "center",
    justifyContent: "center",
  },
  aiAvatarText: {
    fontSize: 16,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 16,
    gap: 4,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 19,
  },
  messageTime: {
    fontSize: 10,
    alignSelf: "flex-end",
  },
  quickSection: {
    borderTopWidth: 0.5,
    paddingTop: 8,
  },
  categoryTabs: {
    paddingHorizontal: 12,
    gap: 6,
    paddingBottom: 6,
  },
  categoryTab: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryTabText: {
    fontSize: 11,
    fontWeight: "600",
  },
  promptChips: {
    paddingHorizontal: 12,
    gap: 6,
    paddingBottom: 8,
  },
  promptChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
  },
  promptChipText: {
    fontSize: 12,
    fontWeight: "500",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 0.5,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 80,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  sendIcon: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
