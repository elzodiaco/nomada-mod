// Sistema de gamificación - Insignias del Explorador Nómada

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: string;
  xp: number;
  tier: "bronce" | "plata" | "oro" | "platino";
  category: "explorador" | "cultural" | "gastronomico" | "aventurero" | "digital";
  unlocked?: boolean;
  progress?: number; // 0-100
  maxProgress?: number;
  currentProgress?: number;
}

export const BADGES: Badge[] = [
  // Explorador
  {
    id: "primer-paso",
    name: "Primer Paso",
    description: "Visitaste tu primer destino rural con Nómada",
    icon: "👣",
    color: "#CD7F32",
    requirement: "Visitar 1 destino",
    xp: 50,
    tier: "bronce",
    category: "explorador",
    unlocked: true,
    progress: 100,
    maxProgress: 1,
    currentProgress: 1,
  },
  {
    id: "nomada-junior",
    name: "Nómada Junior",
    description: "Exploraste 5 destinos rurales diferentes",
    icon: "🎒",
    color: "#C0C0C0",
    requirement: "Visitar 5 destinos",
    xp: 150,
    tier: "plata",
    category: "explorador",
    unlocked: false,
    maxProgress: 5,
    currentProgress: 2,
    progress: 40,
  },
  {
    id: "explorador-andino",
    name: "Explorador Andino",
    description: "Descubriste 10 destinos en la sierra peruana",
    icon: "🏔️",
    color: "#FFD700",
    requirement: "Visitar 10 destinos en la sierra",
    xp: 300,
    tier: "oro",
    category: "explorador",
    unlocked: false,
    maxProgress: 10,
    currentProgress: 3,
    progress: 30,
  },
  {
    id: "gran-nomada",
    name: "Gran Nómada",
    description: "Completaste las 5 regiones principales del Perú",
    icon: "🌟",
    color: "#E5E4E2",
    requirement: "Visitar todas las regiones",
    xp: 1000,
    tier: "platino",
    category: "explorador",
    unlocked: false,
    maxProgress: 5,
    currentProgress: 1,
    progress: 20,
  },

  // Cultural
  {
    id: "amante-cultura",
    name: "Amante de la Cultura",
    description: "Visitaste 3 sitios arqueológicos o museos",
    icon: "🏛️",
    color: "#CD7F32",
    requirement: "Visitar 3 sitios culturales",
    xp: 100,
    tier: "bronce",
    category: "cultural",
    unlocked: true,
    progress: 100,
    maxProgress: 3,
    currentProgress: 3,
  },
  {
    id: "guardian-patrimonio",
    name: "Guardián del Patrimonio",
    description: "Visitaste 5 sitios Patrimonio de la Humanidad en Perú",
    icon: "🏺",
    color: "#FFD700",
    requirement: "Visitar 5 Patrimonios UNESCO",
    xp: 500,
    tier: "oro",
    category: "cultural",
    unlocked: false,
    maxProgress: 5,
    currentProgress: 1,
    progress: 20,
  },

  // Gastronómico
  {
    id: "comensal-rural",
    name: "Comensal Rural",
    description: "Probaste 5 platos típicos de comunidades rurales",
    icon: "🍽️",
    color: "#CD7F32",
    requirement: "Probar 5 platos típicos",
    xp: 75,
    tier: "bronce",
    category: "gastronomico",
    unlocked: false,
    maxProgress: 5,
    currentProgress: 2,
    progress: 40,
  },
  {
    id: "gourmet-andino",
    name: "Gourmet Andino",
    description: "Completaste la ruta gastronómica de 3 regiones",
    icon: "👨‍🍳",
    color: "#C0C0C0",
    requirement: "Ruta gastronómica de 3 regiones",
    xp: 200,
    tier: "plata",
    category: "gastronomico",
    unlocked: false,
    maxProgress: 3,
    currentProgress: 0,
    progress: 0,
  },

  // Aventurero
  {
    id: "trekker-novato",
    name: "Trekker Novato",
    description: "Completaste tu primera ruta de senderismo",
    icon: "🥾",
    color: "#CD7F32",
    requirement: "Completar 1 ruta de trekking",
    xp: 100,
    tier: "bronce",
    category: "aventurero",
    unlocked: false,
    maxProgress: 1,
    currentProgress: 0,
    progress: 0,
  },
  {
    id: "conquistador-cimas",
    name: "Conquistador de Cimas",
    description: "Llegaste a un punto de más de 4,000 metros de altitud",
    icon: "⛰️",
    color: "#FFD700",
    requirement: "Alcanzar 4,000+ msnm",
    xp: 400,
    tier: "oro",
    category: "aventurero",
    unlocked: false,
    maxProgress: 1,
    currentProgress: 0,
    progress: 0,
  },

  // Digital (uso de la app)
  {
    id: "pionero-digital",
    name: "Pionero Digital",
    description: "Usaste Nómada en una zona sin internet",
    icon: "📵",
    color: "#7C3AED",
    requirement: "Usar el modo offline",
    xp: 125,
    tier: "plata",
    category: "digital",
    unlocked: false,
    maxProgress: 1,
    currentProgress: 0,
    progress: 0,
  },
  {
    id: "descubridor-joyas",
    name: "Descubridor de Joyas",
    description: "Visitaste una Joya Oculta del Perú",
    icon: "💎",
    color: "#7C3AED",
    requirement: "Visitar 1 Joya Oculta",
    xp: 250,
    tier: "plata",
    category: "digital",
    unlocked: false,
    maxProgress: 1,
    currentProgress: 0,
    progress: 0,
  },
];

export const TIER_COLORS = {
  bronce: "#CD7F32",
  plata: "#C0C0C0",
  oro: "#FFD700",
  platino: "#E5E4E2",
};

export const TIER_LABELS = {
  bronce: "Bronce",
  plata: "Plata",
  oro: "Oro",
  platino: "Platino",
};

export const CATEGORY_LABELS = {
  explorador: "Explorador",
  cultural: "Cultural",
  gastronomico: "Gastronómico",
  aventurero: "Aventurero",
  digital: "Digital",
};
