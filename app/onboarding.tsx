import { View, Text, Image, TouchableOpacity, Dimensions, ScrollView } from "react-native";
import { useRef, useState } from "react";
import { router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: 1,
    title: "Descubre el Perú Rural",
    subtitle: "Explora destinos auténticos, comunidades locales y experiencias únicas que no encontrarás en ninguna guía convencional.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-machupicchu-E9aBojaT8dk8aGLS859RCg.webp",
    accent: "#C9A84C",
  },
  {
    id: 2,
    title: "Sin Internet, sin límites",
    subtitle: "Descarga mapas, guías y contenido para acceder a toda la información aunque no tengas conexión en zonas remotas.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-salkantay-ZJ3bm5TASdnWDAswXcQwbM.webp",
    accent: "#2A3D6E",
  },
  {
    id: 3,
    title: "Conecta con Comunidades",
    subtitle: "Apoya la economía local, reserva experiencias auténticas y contribuye al turismo sostenible en el Perú.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-titicaca-Sweg2xw4RfXuoqHoycNazq.webp",
    accent: "#2D7A4A",
  },
];

export default function OnboardingScreen() {
  const colors = useColors();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleNext = async () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollRef.current?.scrollTo({ x: nextIndex * width, animated: true });
    } else {
      await AsyncStorage.setItem("onboarding_done", "true");
      router.replace("/(tabs)");
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem("onboarding_done", "true");
    router.replace("/(tabs)");
  };

  const slide = SLIDES[currentIndex];

  return (
    <View style={{ flex: 1, backgroundColor: "#0A0A0F" }}>
      {/* Imagen de fondo */}
      <Image
        source={{ uri: slide.image }}
        style={{ position: "absolute", width: "100%", height: "65%", top: 0 }}
        resizeMode="cover"
      />

      {/* Gradiente oscuro sobre imagen */}
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "70%",
          top: 0,
          backgroundColor: "transparent",
        }}
      >
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 200,
            backgroundColor: "#0A0A0F",
            opacity: 0.9,
          }}
        />
      </View>

      {/* Botón Skip */}
      <TouchableOpacity
        onPress={handleSkip}
        style={{ position: "absolute", top: 56, right: 24, zIndex: 10 }}
      >
        <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, fontWeight: "600" }}>
          Omitir
        </Text>
      </TouchableOpacity>

      {/* Contenido inferior */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          paddingHorizontal: 32,
          paddingBottom: 48,
          backgroundColor: "#0A0A0F",
          paddingTop: 32,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
        }}
      >
        {/* Indicadores */}
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 24, justifyContent: "center" }}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={{
                height: 4,
                width: i === currentIndex ? 32 : 8,
                borderRadius: 2,
                backgroundColor: i === currentIndex ? slide.accent : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </View>

        {/* Texto */}
        <Text
          style={{
            fontSize: 28,
            fontWeight: "800",
            color: "#F0EDE4",
            marginBottom: 12,
            lineHeight: 36,
          }}
        >
          {slide.title}
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: "rgba(240,237,228,0.65)",
            lineHeight: 24,
            marginBottom: 36,
          }}
        >
          {slide.subtitle}
        </Text>

        {/* Botón */}
        <TouchableOpacity
          onPress={handleNext}
          style={{
            backgroundColor: slide.accent,
            paddingVertical: 16,
            borderRadius: 16,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#0A0A0F", fontSize: 16, fontWeight: "700" }}>
            {currentIndex < SLIDES.length - 1 ? "Continuar" : "Comenzar"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
