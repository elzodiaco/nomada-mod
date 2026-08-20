import { TouchableOpacity, View, Text, Modal, Linking, Alert } from "react-native";
import { useState } from "react";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { openWhatsApp, WA_MESSAGES } from "@/lib/whatsapp";

const EMERGENCY_CONTACTS = [
  { name: "Policía Nacional", number: "105", icon: "shield.fill" as const },
  { name: "Bomberos", number: "116", icon: "exclamationmark.triangle.fill" as const },
  { name: "SAMU / Emergencias", number: "106", icon: "cross.circle.fill" as const },
  { name: "iPerú Turismo", number: "01 574 8000", icon: "info.circle.fill" as const },
];

export function SOSButton() {
  const colors = useColors();
  const [modalVisible, setModalVisible] = useState(false);

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`).catch(() =>
      Alert.alert("Error", "No se puede realizar la llamada en este dispositivo.")
    );
  };

  return (
    <>
      {/* Botón flotante SOS */}
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={{
          position: "absolute",
          bottom: 100,
          right: 20,
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: colors.error,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: colors.error,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.5,
          shadowRadius: 8,
          elevation: 8,
          zIndex: 999,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 13, fontWeight: "900" }}>SOS</Text>
      </TouchableOpacity>

      {/* Modal de emergencias */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{
          flex: 1, backgroundColor: "rgba(0,0,0,0.7)",
          justifyContent: "flex-end",
        }}>
          <View style={{
            backgroundColor: colors.background,
            borderTopLeftRadius: 24, borderTopRightRadius: 24,
            padding: 24, paddingBottom: 40,
          }}>
            {/* Header */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <View style={{
                  width: 40, height: 40, borderRadius: 20,
                  backgroundColor: `${colors.error}20`, alignItems: "center", justifyContent: "center",
                }}>
                  <IconSymbol size={20} name="exclamationmark.triangle.fill" color={colors.error} />
                </View>
                <View>
                  <Text style={{ fontSize: 18, fontWeight: "800", color: colors.foreground }}>
                    Emergencias
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.muted }}>
                    Contactos de emergencia en Perú
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <IconSymbol size={24} name="xmark.circle.fill" color={colors.muted} />
              </TouchableOpacity>
            </View>

            {/* Alerta */}
            <View style={{
              padding: 12, backgroundColor: `${colors.error}15`,
              borderRadius: 12, marginBottom: 20,
              borderWidth: 1, borderColor: `${colors.error}30`,
            }}>
              <Text style={{ fontSize: 13, color: colors.error, textAlign: "center" }}>
                En caso de emergencia grave, llama al 105 (Policía) o 106 (SAMU)
              </Text>
            </View>

            {/* Contactos */}
            <View style={{ gap: 10 }}>
              {EMERGENCY_CONTACTS.map((contact, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => handleCall(contact.number)}
                  style={{
                    flexDirection: "row", alignItems: "center", gap: 14,
                    padding: 16, backgroundColor: colors.surface,
                    borderRadius: 14, borderWidth: 1, borderColor: colors.border,
                  }}
                >
                  <View style={{
                    width: 44, height: 44, borderRadius: 22,
                    backgroundColor: `${colors.error}15`, alignItems: "center", justifyContent: "center",
                  }}>
                    <IconSymbol size={22} name={contact.icon} color={colors.error} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: "700", color: colors.foreground }}>
                      {contact.name}
                    </Text>
                    <Text style={{ fontSize: 13, color: colors.muted, marginTop: 2 }}>
                      {contact.number}
                    </Text>
                  </View>
                  <View style={{
                    paddingHorizontal: 14, paddingVertical: 8,
                    backgroundColor: colors.error, borderRadius: 20,
                  }}>
                    <Text style={{ color: "#fff", fontSize: 13, fontWeight: "700" }}>Llamar</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {/* Botón WhatsApp Nómada */}
            <TouchableOpacity
              onPress={() => openWhatsApp(WA_MESSAGES.sos())}
              style={{
                marginTop: 16, flexDirection: "row", alignItems: "center",
                justifyContent: "center", gap: 10, paddingVertical: 14,
                borderRadius: 14, backgroundColor: "#25D366",
              }}
            >
              <Text style={{ fontSize: 20 }}>💬</Text>
              <View>
                <Text style={{ color: "#fff", fontSize: 15, fontWeight: "800" }}>Asistencia Nómada</Text>
                <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>Soporte de turismo por WhatsApp</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}
