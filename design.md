# Diseño de Interfaz - Nómada: Turismo Rural Conectado

## Visión General

Nómada es una aplicación móvil diseñada para mejorar la experiencia turística en zonas rurales de Perú mediante funcionalidad offline, mapas interactivos descargables y conexión directa con comunidades locales. El diseño sigue las **Apple Human Interface Guidelines (HIG)** para garantizar una experiencia nativa y fluida en iOS.

---

## Pantallas Principales

### 1. **Onboarding / Bienvenida**
- Introducción a la app y sus beneficios
- Permisos de ubicación y almacenamiento
- Botón "Comenzar"

### 2. **Home / Inicio**
- Mapa interactivo principal (con indicador de conexión)
- Destinos destacados cercanos
- Búsqueda rápida de experiencias
- Acceso a descargas offline
- Indicador de estado de conectividad

### 3. **Explorar Destinos**
- Lista de destinos turísticos rurales
- Filtros por categoría (gastronomía, naturaleza, cultura, etc.)
- Búsqueda por nombre
- Información básica de cada destino

### 4. **Detalle de Destino**
- Nombre, descripción, ubicación
- Galería de imágenes
- Información de contacto (teléfono, email)
- Horarios de atención
- Reseñas y calificaciones
- Botón "Descargar para Offline"
- Botón "Contactar" o "Reservar"

### 5. **Experiencias Locales**
- Catálogo de experiencias (tours, talleres, comidas)
- Descripción detallada
- Precio y duración
- Disponibilidad
- Botón para contactar al proveedor

### 6. **Mapa Interactivo**
- Mapa con marcadores de destinos
- Zoom y desplazamiento
- Indicador de ubicación actual del usuario
- Modo offline (datos descargados)
- Búsqueda de puntos de WiFi comunitario

### 7. **Mis Descargas / Offline**
- Lista de mapas y contenido descargado
- Tamaño de almacenamiento usado
- Opción para eliminar descargas
- Indicador de sincronización

### 8. **Comunidades Locales**
- Directorio de emprendedores locales
- Información de contacto
- Descripción de servicios/productos
- Opción para enviar mensaje directo

### 9. **Puntos de WiFi**
- Mapa de puntos de WiFi comunitario
- Horarios de disponibilidad
- Velocidad aproximada
- Instrucciones de conexión

### 10. **Perfil de Usuario**
- Información personal
- Historial de viajes
- Favoritos guardados
- Configuración de privacidad
- Preferencias de idioma y tema

### 11. **Configuración**
- Notificaciones
- Tema (claro/oscuro)
- Idioma
- Privacidad y datos
- Acerca de la app

---

## Flujos de Usuario Principales

### Flujo 1: Descubrir Destino y Contactar
1. Usuario abre la app → **Home**
2. Busca destino o explora lista → **Explorar Destinos**
3. Selecciona destino → **Detalle de Destino**
4. Toca "Contactar" → Abre formulario o WhatsApp/teléfono
5. Envía consulta → Confirmación

### Flujo 2: Descargar Contenido para Offline
1. Usuario en **Detalle de Destino**
2. Toca "Descargar para Offline"
3. Selecciona qué descargar (mapa, imágenes, información)
4. Descarga se guarda localmente
5. Usuario puede acceder sin internet

### Flujo 3: Explorar Mapa Interactivo
1. Usuario toca pestaña "Mapa" → **Mapa Interactivo**
2. Visualiza destinos cercanos con marcadores
3. Toca marcador → **Detalle de Destino**
4. Regresa al mapa o explora otro destino

### Flujo 4: Conectar con Comunidad Local
1. Usuario en **Comunidades Locales**
2. Busca emprendedor o servicio
3. Toca para ver detalles → **Perfil de Emprendedor**
4. Toca "Enviar Mensaje" → Abre chat o contacto directo
5. Envía consulta o reserva

---

## Paleta de Colores

| Elemento | Color | Hex | Uso |
|----------|-------|-----|-----|
| **Primary** | Verde Rural | `#2D7A4A` | Botones principales, acentos |
| **Secondary** | Terracota | `#D97E5E` | Elementos secundarios |
| **Background** | Blanco | `#FFFFFF` | Fondo principal (light mode) |
| **Surface** | Gris Claro | `#F5F5F5` | Tarjetas, superficies elevadas |
| **Foreground** | Gris Oscuro | `#1F1F1F` | Texto principal |
| **Muted** | Gris Medio | `#8A8A8A` | Texto secundario |
| **Success** | Verde | `#34C759` | Estados exitosos |
| **Warning** | Naranja | `#FF9500` | Advertencias |
| **Error** | Rojo | `#FF3B30` | Errores |
| **Border** | Gris Claro | `#E0E0E0` | Bordes y divisores |

**Dark Mode:** Inversión automática de colores con tema oscuro

---

## Componentes Clave

### Tarjeta de Destino
- Imagen de portada
- Nombre del destino
- Categoría (etiqueta)
- Distancia o ubicación
- Calificación (estrellas)
- Botón de favorito

### Botón Primario
- Color verde rural
- Texto blanco
- Feedback táctil (escala 0.97)
- Haptic feedback en iOS

### Indicador de Conectividad
- Ícono de WiFi o señal
- Texto "Online" / "Offline"
- Color verde (online) o gris (offline)
- Ubicado en header

### Tarjeta de Experiencia
- Imagen
- Título
- Descripción breve
- Precio
- Duración
- Botón "Ver Detalles"

---

## Consideraciones de Diseño

### Orientación
- **Portrait (9:16)** - Orientación única para mejor UX en móvil
- Una mano: controles en zona inferior (tab bar)

### Accesibilidad
- Contraste suficiente en todos los textos
- Tamaño mínimo de texto: 14px
- Áreas táctiles mínimas: 44x44 pt
- Soporte para VoiceOver (iOS)

### Performance Offline
- Mapas precargados en baja resolución
- Imágenes comprimidas para almacenamiento local
- Indicador visual claro de modo offline

### Interacción con Comunidades
- Botones de contacto prominentes
- Integración con WhatsApp, teléfono, email
- Formulario de contacto integrado como fallback

---

## Prototipo de Flujo Visual

```
┌─────────────────────┐
│   Onboarding       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Home (Mapa)      │◄──┐
├─────────────────────┤   │
│ [Explorar] [Perfil]│   │
└──────────┬──────────┘   │
           │              │
    ┌──────┴──────┐       │
    ▼             ▼       │
┌──────────┐ ┌──────────┐ │
│Destinos  │ │Comunidad │ │
│Locales   │ │Locales   │ │
└────┬─────┘ └────┬─────┘ │
     │            │       │
     ▼            ▼       │
┌──────────────────────┐  │
│ Detalle Destino    │  │
│ [Descargar]        │  │
│ [Contactar]        │  │
└──────────┬─────────┘  │
           │            │
           └────────────┘
```

---

## Notas de Implementación

- **Mapas Offline:** Usar `expo-maps` o biblioteca similar con soporte offline
- **Almacenamiento Local:** `AsyncStorage` para preferencias, `expo-file-system` para mapas/imágenes
- **Contacto Directo:** Integración con `Linking` para WhatsApp, teléfono, email
- **Notificaciones:** `expo-notifications` para alertas de nuevas experiencias o mensajes
- **Geolocalización:** `expo-location` para mostrar ubicación actual en mapas
