export interface Experience {
  id: string;
  title: string;
  category: string;
  categoryIcon: string;
  image: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  location: string;
  region: string;
  rating: number;
  reviews: number;
  available: boolean;
  schedule: string;
  contact: string;
  tags: string[];
  includes: string[];
}

export const EXPERIENCE_CATEGORIES = [
  { id: "all", label: "Todos", icon: "square.grid.2x2.fill" },
  { id: "gastronomia", label: "Gastronomía", icon: "fork.knife" },
  { id: "artesania", label: "Artesanía", icon: "bag.fill" },
  { id: "cultura", label: "Cultura", icon: "ticket.fill" },
  { id: "ecoturismo", label: "Ecoturismo", icon: "mountain.2.fill" },
  { id: "aventura", label: "Aventura", icon: "figure.walk" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    title: "Taller de Cocina Peruana",
    category: "gastronomia",
    categoryIcon: "fork.knife",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/exp-gastronomia-2CRbo6qgyrTqCroWnaRoRv.webp",
    description: "Aprende a preparar platos tradicionales peruanos como ceviche, lomo saltado y causa rellena con ingredientes frescos del mercado local. Una experiencia gastronómica auténtica guiada por cocineras de la comunidad.",
    price: 85,
    currency: "PEN",
    duration: "3 horas",
    location: "Mercado Central, Cusco",
    region: "Cusco",
    rating: 4.9,
    reviews: 128,
    available: true,
    schedule: "Lun-Sáb 9:00 - 12:00",
    contact: "+51 984 123 456",
    tags: ["Gastronomía", "Cultural", "Familiar"],
    includes: ["Ingredientes", "Recetario", "Degustación", "Certificado"],
  },
  {
    id: "exp-2",
    title: "Tejido Andino Tradicional",
    category: "artesania",
    categoryIcon: "bag.fill",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/exp-artesania-kY5JYAoHdsE7xzwanePKJL.webp",
    description: "Aprende las técnicas ancestrales de tejido andino con artesanas de la comunidad de Chinchero. Descubre los significados detrás de los patrones y colores tradicionales que han pasado de generación en generación.",
    price: 60,
    currency: "PEN",
    duration: "4 horas",
    location: "Comunidad de Chinchero, Cusco",
    region: "Cusco",
    rating: 4.8,
    reviews: 94,
    available: true,
    schedule: "Mar-Dom 8:00 - 12:00",
    contact: "+51 984 234 567",
    tags: ["Artesanía", "Cultural", "Tradicional"],
    includes: ["Materiales", "Guía bilingüe", "Producto terminado", "Foto"],
  },
  {
    id: "exp-3",
    title: "Ceremonia Inti Raymi",
    category: "cultura",
    categoryIcon: "ticket.fill",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/exp-cultura-DygC6mZHEqgNCo99YWLpZE.webp",
    description: "Participa en la recreación de la antigua ceremonia inca del Sol. Vive la magia de los rituales andinos, la música y danzas tradicionales en la Plaza de Armas de Cusco con actores de la comunidad local.",
    price: 120,
    currency: "PEN",
    duration: "6 horas",
    location: "Plaza de Armas, Cusco",
    region: "Cusco",
    rating: 4.7,
    reviews: 215,
    available: true,
    schedule: "Junio (Festival anual)",
    contact: "+51 984 345 678",
    tags: ["Cultural", "Festival", "Historia"],
    includes: ["Entrada preferencial", "Guía", "Traje tradicional", "Almuerzo"],
  },
  {
    id: "exp-4",
    title: "Expedición Amazónica",
    category: "ecoturismo",
    categoryIcon: "mountain.2.fill",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/exp-ecoturismo-4oJgzdsV6M6noTRWFpYfUB.webp",
    description: "Adéntrate en la selva amazónica peruana con guías nativos. Observa flora y fauna exótica, visita comunidades indígenas y aprende sobre medicina tradicional. Una experiencia de ecoturismo responsable e inolvidable.",
    price: 350,
    currency: "PEN",
    duration: "2 días",
    location: "Puerto Maldonado, Madre de Dios",
    region: "Madre de Dios",
    rating: 4.9,
    reviews: 67,
    available: true,
    schedule: "Todo el año (grupos de 4-8)",
    contact: "+51 984 456 789",
    tags: ["Naturaleza", "Aventura", "Ecoturismo"],
    includes: ["Alojamiento", "Alimentación", "Guía nativo", "Transporte", "Equipo"],
  },
  {
    id: "exp-5",
    title: "Rafting en el Urubamba",
    category: "aventura",
    categoryIcon: "figure.walk",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/exp-aventura-GZpaeCH6x5RDZbc2aR8knc.webp",
    description: "Desafía las aguas del río Urubamba en una emocionante aventura de rafting. Rápidos de clase III y IV entre paisajes andinos espectaculares. Apto para principiantes con guías certificados de seguridad.",
    price: 140,
    currency: "PEN",
    duration: "5 horas",
    location: "Río Urubamba, Valle Sagrado",
    region: "Cusco",
    rating: 4.8,
    reviews: 183,
    available: true,
    schedule: "Lun-Dom 7:00 - 12:00",
    contact: "+51 984 567 890",
    tags: ["Aventura", "Deportes", "Naturaleza"],
    includes: ["Equipo completo", "Guía certificado", "Seguro", "Almuerzo", "Fotos"],
  },
  {
    id: "exp-6",
    title: "Vivencial en Comunidad Aimara",
    category: "cultura",
    categoryIcon: "ticket.fill",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-titicaca-Sweg2xw4RfXuoqHoycNazq.webp",
    description: "Convive con una familia aimara en las orillas del Titicaca. Aprende sobre su cosmovisión, participa en actividades agrícolas, pesca tradicional y comparte sus comidas. Una inmersión cultural auténtica y transformadora.",
    price: 200,
    currency: "PEN",
    duration: "1 día",
    location: "Isla Taquile, Puno",
    region: "Puno",
    rating: 4.9,
    reviews: 112,
    available: true,
    schedule: "Todo el año",
    contact: "+51 984 678 901",
    tags: ["Cultural", "Vivencial", "Comunidad"],
    includes: ["Transporte lacustre", "Alojamiento familiar", "Comidas", "Guía local"],
  },
];
