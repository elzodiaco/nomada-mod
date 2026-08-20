import { Linking, Alert, Platform } from "react-native";

// Número oficial de NÓMADA en WhatsApp
const NOMADA_WHATSAPP = "+51974718064";

/**
 * Abre WhatsApp con el número oficial de Nómada y un mensaje predefinido.
 * @param message  Mensaje preescrito que aparecerá en el chat
 */
export async function openWhatsApp(message: string = "") {
  const phone = NOMADA_WHATSAPP.replace(/\D/g, ""); // solo dígitos: 51974718064
  const encodedMsg = encodeURIComponent(message);

  // wa.me funciona en iOS, Android y web
  const url = `https://wa.me/${phone}?text=${encodedMsg}`;

  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) {
    await Linking.openURL(url);
  } else {
    // Fallback: abrir en el navegador si WhatsApp no está instalado
    const webUrl = `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMsg}`;
    const canOpenWeb = await Linking.canOpenURL(webUrl);
    if (canOpenWeb) {
      await Linking.openURL(webUrl);
    } else {
      Alert.alert(
        "WhatsApp no disponible",
        `Puedes contactarnos directamente al número ${NOMADA_WHATSAPP}`,
        [{ text: "Entendido" }]
      );
    }
  }
}

/** Mensajes predefinidos por contexto */
export const WA_MESSAGES = {
  /** Consulta general */
  general: "¡Hola! Me interesa conocer más sobre los destinos y experiencias de NÓMADA 🌿",

  /** Desde una experiencia específica */
  experience: (name: string) =>
    `¡Hola! Vi la experiencia *${name}* en la app NÓMADA y me gustaría obtener más información y reservar. 🎒`,

  /** Desde un destino */
  destination: (name: string) =>
    `¡Hola! Estoy interesado/a en visitar *${name}* y me gustaría recibir información sobre tours y paquetes disponibles. 🗺️`,

  /** Desde un punto WiFi satelital */
  wifi: (place: string) =>
    `¡Hola! Vi que el punto *${place}* ofrece WiFi satelital Nómada. ¿Podría darme más información? 📶`,

  /** Desde el botón SOS */
  sos: (location?: string) =>
    `🆘 *EMERGENCIA* — Necesito asistencia urgente${location ? ` en: ${location}` : ""}. Soy usuario de la app NÓMADA.`,

  /** Afiliación de negocio */
  affiliate:
    "¡Hola! Tengo un negocio (restaurante/quiosco) y me gustaría afiliarme a la Red WiFi Satelital de NÓMADA. ¿Cómo puedo hacerlo? 🏪",

  /** Desde la IA */
  ai: "¡Hola! Usé NÓMADA AI y me recomendó contactarlos para planificar mi viaje. ¿Pueden ayudarme? 🤖",
};
