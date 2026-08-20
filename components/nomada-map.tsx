/**
 * NomadaMap - Componente de mapa multiplataforma
 * - iOS/Android: react-native-maps (Apple Maps / Google Maps nativo)
 * - Web: iframe embebido con OpenStreetMap + marcadores SVG
 */

import { Platform, View, Text, StyleSheet, Dimensions } from "react-native";
import { useColors } from "@/hooks/use-colors";

export interface MapMarkerData {
  id: string;
  latitude: number;
  longitude: number;
  title: string;
  type: "destination" | "wifi";
  color: string;
  emoji: string;
}

interface NomadaMapProps {
  markers: MapMarkerData[];
  height?: number;
  initialLatitude?: number;
  initialLongitude?: number;
  initialZoom?: number;
}

// Web: Mapa con OpenStreetMap via iframe HTML
function WebMap({ markers, height = 260, initialLatitude = -9.19, initialLongitude = -75.0152, initialZoom = 5 }: NomadaMapProps) {
  const colors = useColors();

  // Generar marcadores como GeoJSON para Leaflet
  const markersJS = markers.map((m) => `
    L.marker([${m.latitude}, ${m.longitude}], {
      icon: L.divIcon({
        html: '<div style="background:${m.color};width:30px;height:30px;border-radius:50%;border:2.5px solid white;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.5)">${m.emoji}</div>',
        className: '',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -15]
      })
    })
    .addTo(map)
    .bindPopup('<div style="background:#1a1a2e;color:#fff;border-radius:10px;padding:10px;min-width:150px;border:1px solid rgba(200,168,75,0.4)"><b style="font-size:13px">${m.title}</b></div>');
  `).join("\n");

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body, #map { width: 100%; height: 100%; background: #0d1117; }
    .leaflet-container { background: #0d1117; }
    .leaflet-popup-content-wrapper { background: transparent; border: none; box-shadow: none; padding: 0; }
    .leaflet-popup-tip { display: none; }
    .leaflet-popup-content { margin: 0; }
    .leaflet-control-zoom { border: 1px solid rgba(255,255,255,0.15) !important; }
    .leaflet-control-zoom a { background: rgba(13,17,23,0.9) !important; color: #C8A84B !important; border-bottom: 1px solid rgba(255,255,255,0.1) !important; }
    .leaflet-control-attribution { background: rgba(0,0,0,0.5) !important; color: rgba(255,255,255,0.4) !important; font-size: 9px; }
    .leaflet-control-attribution a { color: rgba(255,255,255,0.5) !important; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map', {
      zoomControl: true,
      attributionControl: true,
    }).setView([${initialLatitude}, ${initialLongitude}], ${initialZoom});

    // Tile oscuro estilo similar a Google Maps dark
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    // Marcadores
    ${markersJS}
  </script>
</body>
</html>
  `.trim();

  // En web usamos un iframe con srcdoc
  if (Platform.OS === "web") {
    return (
      <View style={{ height, width: "100%", borderRadius: 20, overflow: "hidden" }}>
        <iframe
          srcDoc={htmlContent}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 20,
          }}
          title="Mapa Nómada"
          sandbox="allow-scripts allow-same-origin"
        />
      </View>
    );
  }

  // Fallback para plataformas no-web sin react-native-maps
  return (
    <View style={{
      height, width: "100%", borderRadius: 20, overflow: "hidden",
      backgroundColor: colors.surface, alignItems: "center", justifyContent: "center",
    }}>
      <Text style={{ color: colors.muted, fontSize: 13 }}>Mapa disponible en dispositivo móvil</Text>
    </View>
  );
}

export { WebMap };
export default WebMap;
