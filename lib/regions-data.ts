// Datos de regiones para descarga offline

export interface RegionData {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  destinations: number;
  sizeMB: number;
  connectivity: "Alta" | "Media" | "Baja" | "Muy Baja";
  difficulty: "Fácil" | "Moderado" | "Difícil";
  tags: string[];
  popularity: number; // 1-5
  description: string;
  history: string;
  climate: string;
  bestSeason: string;
  localCulture: string;
  gastronomy: string;
  highlights: string[];
  gallery: string[];
  isDownloaded?: boolean;
}

export const REGIONS_DATA: RegionData[] = [
  {
    id: "cusco-valle-sagrado",
    name: "Cusco y Valle Sagrado",
    subtitle: "El corazón del Imperio Inca",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/region-cusco-D7Kc8Q4HwEEwPhni94D4e4.webp",
    destinations: 4,
    sizeMB: 45,
    connectivity: "Media",
    difficulty: "Moderado",
    tags: ["Turismo Rural", "Cultura Inca", "Patrimonio UNESCO"],
    popularity: 5,
    description: "La región de Cusco alberga el corazón del antiguo Imperio Inca, con Machu Picchu como joya principal. El Valle Sagrado ofrece mercados tradicionales, comunidades quechuas y paisajes andinos incomparables.",
    history: "Cusco fue la capital del Imperio Inca (Tawantinsuyu) desde el siglo XIII hasta la conquista española en 1533. La ciudad conserva una arquitectura única que fusiona construcciones incas con edificios coloniales.",
    climate: "Templado y seco. Temperatura promedio: 12°C. Noches frías (0-5°C).",
    bestSeason: "Mayo a octubre (temporada seca). Evitar enero-marzo (lluvias intensas).",
    localCulture: "Comunidades quechuas mantienen tradiciones ancestrales: tejido a telar, agricultura en andenes, festividades como Inti Raymi y Corpus Christi.",
    gastronomy: "Cuy al horno, chupe de camarones, chicha morada, quinua, chuño, anticuchos y el famoso chocolate cusqueño.",
    highlights: ["Machu Picchu", "Valle Sagrado", "Mercado de Pisac", "Sacsayhuamán"],
    gallery: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-machupicchu-compressed.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-cusco-compressed.webp",
    ],
  },
  {
    id: "puno-titicaca",
    name: "Puno y Lago Titicaca",
    subtitle: "El lago navegable más alto del mundo",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/region-puno-5AgYGaFCgiwNtGTDhGxq2S.webp",
    destinations: 3,
    sizeMB: 32,
    connectivity: "Baja",
    difficulty: "Fácil",
    tags: ["Turismo Rural", "Cultura Aymara", "Naturaleza"],
    popularity: 4,
    description: "El Lago Titicaca, a 3,812 metros sobre el nivel del mar, es el lago navegable más alto del mundo. Las islas flotantes de los Uros y la isla Taquile ofrecen experiencias únicas de turismo comunitario.",
    history: "El Lago Titicaca es considerado sagrado por las culturas andinas. Según la mitología inca, Manco Cápac y Mama Ocllo emergieron de sus aguas para fundar el Imperio Inca.",
    climate: "Frío y seco. Temperatura promedio: 8°C. Noches muy frías (-5 a 0°C).",
    bestSeason: "Abril a octubre. Los meses de mayo y junio son ideales por el cielo despejado.",
    localCulture: "Comunidades aymaras en islas flotantes de totora. Artesanía textil de alta calidad, danzas tradicionales como la Diablada y el Carnaval de Puno.",
    gastronomy: "Trucha del lago, caldo de cabeza, quinua, chuño, sopa de moraya y el popular chairo puneño.",
    highlights: ["Islas Flotantes de los Uros", "Isla Taquile", "Isla Amantaní", "Chullpas de Sillustani"],
    gallery: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-titicaca-compressed.webp",
    ],
  },
  {
    id: "amazonas-kuelap",
    name: "Amazonas y Kuélap",
    subtitle: "La fortaleza de las nubes",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/region-amazonas-Em4yFopVfhTPqLrwYXvsQg.webp",
    destinations: 3,
    sizeMB: 38,
    connectivity: "Muy Baja",
    difficulty: "Moderado",
    tags: ["Turismo Rural", "Cultura Chachapoya", "Aventura"],
    popularity: 4,
    description: "La región de Amazonas alberga la misteriosa fortaleza de Kuélap, construida por la cultura Chachapoya. Rodeada de bosques nubosos y cascadas, es uno de los destinos más impresionantes del norte peruano.",
    history: "Kuélap fue construida por los Chachapoya entre los siglos VI y XVI d.C. Esta civilización, conocida como 'guerreros de las nubes', resistió la expansión inca durante décadas.",
    climate: "Templado y húmedo. Temperatura promedio: 16°C. Lluvia frecuente todo el año.",
    bestSeason: "Mayo a septiembre (temporada seca). Madrugadas con niebla todo el año.",
    localCulture: "Comunidades mestizas con influencia Chachapoya. Artesanía en madera y cerámica, música de arpa y violín, festividades religiosas sincréticas.",
    gastronomy: "Cecina con tacacho, juane de arroz, inchicapi, chicha de maíz morado y el delicioso cacao amazónico.",
    highlights: ["Fortaleza de Kuélap", "Cataratas de Gocta", "Leymebamba", "Laguna de los Cóndores"],
    gallery: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-leymebamba-MfLfKafLw68tPzZgUJvnLL.webp",
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-chacas-L3SWAh4QV6S62jFmy79NDe.webp",
    ],
  },
  {
    id: "arequipa-colca",
    name: "Arequipa y Cañón del Colca",
    subtitle: "El cañón más profundo del mundo",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/region-arequipa-8dBibmZaV7bv5dgSqC6NfL.webp",
    destinations: 3,
    sizeMB: 29,
    connectivity: "Baja",
    difficulty: "Difícil",
    tags: ["Turismo Rural", "Naturaleza", "Aventura"],
    popularity: 5,
    description: "El Cañón del Colca, con más de 3,400 metros de profundidad, es uno de los más profundos del mundo. Hogar del majestuoso cóndor andino y comunidades collaguas con tradiciones milenarias.",
    history: "El Cañón del Colca fue habitado por las culturas Collagua y Cabana desde hace más de 2,000 años. Sus andenes agrícolas prehispánicos siguen en uso hasta hoy.",
    climate: "Frío y seco. Temperatura promedio: 10°C. Heladas frecuentes en las noches.",
    bestSeason: "Abril a noviembre. Los cóndores se avistan mejor entre las 8-10 AM.",
    localCulture: "Comunidades collaguas con vestimenta tradicional única. Las mujeres usan sombreros bordados que distinguen su pueblo de origen.",
    gastronomy: "Rocoto relleno, adobo arequipeño, ocopa, cuy chactado, chicha de guiñapo y el popular queso helado.",
    highlights: ["Cruz del Cóndor", "Pueblo de Chivay", "Andenes de Yanque", "Baños termales de La Calera"],
    gallery: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-colca-compressed.webp",
    ],
  },
  {
    id: "ancash-cordillera",
    name: "Áncash y Cordillera Blanca",
    subtitle: "La cadena tropical más alta del mundo",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/region-ancash-nutwfzQYLEudUEzGFe8mEH.webp",
    destinations: 3,
    sizeMB: 41,
    connectivity: "Baja",
    difficulty: "Difícil",
    tags: ["Turismo Rural", "Aventura", "Naturaleza"],
    popularity: 4,
    description: "La Cordillera Blanca, con el Huascarán como punto más alto del Perú (6,768 m), ofrece trekking de clase mundial, lagunas turquesas y el Parque Nacional Huascarán, Patrimonio Natural de la UNESCO.",
    history: "La región de Áncash alberga Chavín de Huántar, uno de los centros ceremoniales más importantes de América precolombina (900-200 a.C.), Patrimonio de la Humanidad.",
    climate: "Frío de montaña. Temperatura promedio: 9°C. Nieve en cumbres todo el año.",
    bestSeason: "Mayo a septiembre (temporada seca). Ideal para trekking y escalada.",
    localCulture: "Comunidades quechuas con tradición de pastoreo y agricultura de altura. Artesanía en lana de alpaca y festividades como el Señor de la Soledad.",
    gastronomy: "Picante de cuy, pepián de pava, humitas, chicha de jora y el dulce de membrillo huaracino.",
    highlights: ["Laguna 69", "Huascarán", "Chavín de Huántar", "Santa Cruz Trek"],
    gallery: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/destination-salkantay-compressed.webp",
    ],
  },
];

// Joyas Ocultas del Perú
export interface HiddenGemData {
  id: string;
  name: string;
  region: string;
  tagline: string;
  image: string;
  connectivity: "Muy Baja" | "Baja";
  description: string;
  history: string;
  highlights: string[];
  gastronomy: string[];
  experiences: string[];
  accommodations: string[];
  tips: string[];
  bestSeason: string;
  howToGet: string;
  isHidden: true;
}

export const HIDDEN_GEMS: HiddenGemData[] = [
  {
    id: "huancaya",
    name: "Huancaya",
    region: "Yauyos, Lima",
    tagline: "Lagunas turquesas en los Andes de Lima",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-huancaya-MfLfKafLw68tPzZgUJvnLL.webp",
    connectivity: "Muy Baja",
    description: "Huancaya es un pequeño pueblo andino en la Reserva Paisajística Nor Yauyos-Cochas, famoso por sus impresionantes lagunas turquesas, cascadas escalonadas y ríos de aguas cristalinas que parecen sacados de un sueño.",
    history: "Huancaya forma parte de la Reserva Paisajística Nor Yauyos-Cochas, declarada Reserva de Biosfera por la UNESCO. La zona fue habitada por culturas preincas que construyeron sistemas de irrigación que aún funcionan.",
    highlights: ["Lagunas turquesas encadenadas", "Cascadas de Huancaya", "Río Cañete", "Puentes colgantes"],
    gastronomy: ["Trucha frita del río", "Caldo de cordero", "Papas nativas con queso", "Chicha de jora artesanal"],
    experiences: ["Kayak en lagunas", "Senderismo por cascadas", "Pesca artesanal", "Visita a comunidades locales"],
    accommodations: ["Hospedajes familiares (S/. 30-60/noche)", "Camping junto al río"],
    tips: ["Llevar efectivo (sin cajeros)", "Llevar abrigo (frío nocturno)", "Reservar hospedaje con anticipación en feriados"],
    bestSeason: "Mayo a noviembre",
    howToGet: "Bus Lima-Cañete (2h) + combi Cañete-Huancaya (4h). Total: 6-7 horas desde Lima.",
    isHidden: true,
  },
  {
    id: "chacas",
    name: "Chacas",
    region: "Áncash",
    tagline: "El pueblo andino de arquitectura alpina",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-chacas-L3SWAh4QV6S62jFmy79NDe.webp",
    connectivity: "Baja",
    description: "Chacas es un pintoresco pueblo andino en el Callejón de Conchucos, famoso por su arquitectura de influencia alpina italiana, artesanía en madera tallada y la impresionante vista de la Cordillera Blanca.",
    history: "Chacas fue fundada como misión franciscana en el siglo XVII. En los años 70, el sacerdote italiano Ugo de Censi transformó el pueblo con talleres de artesanía que hoy son reconocidos internacionalmente.",
    highlights: ["Iglesia de Nuestra Señora de Chacas", "Talleres de artesanía Don Bosco", "Vista al Nevado Chopicalqui", "Mercado artesanal"],
    gastronomy: ["Picante de cuy", "Chicharrón de cerdo", "Mazamorra de calabaza", "Queso fresco artesanal"],
    experiences: ["Taller de talla en madera", "Senderismo a nevados", "Visita a talleres artesanales", "Festival de la Virgen de Chacas (agosto)"],
    accommodations: ["Hostal Don Bosco (S/. 40-80/noche)", "Hospedajes familiares"],
    tips: ["Visitar en agosto para el festival", "Los talleres artesanales venden piezas únicas", "Llevar ropa abrigadora"],
    bestSeason: "Mayo a octubre",
    howToGet: "Bus Lima-Huaraz (8h) + combi Huaraz-Chacas (3h). Total: 11 horas desde Lima.",
    isHidden: true,
  },
  {
    id: "vilcabamba",
    name: "Vilcabamba",
    region: "Cusco",
    tagline: "El último refugio del Imperio Inca",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-vilcabamba-VfAZA6SQ5NmVtiUJLsXjU5.webp",
    connectivity: "Muy Baja",
    description: "Vilcabamba fue el último bastión del Imperio Inca, donde el inca Manco Cápac II resistió la conquista española durante 40 años. Sus ruinas, ocultas en la selva alta, son uno de los secretos mejor guardados del Perú.",
    history: "Tras la caída de Cusco en 1533, el inca Manco Cápac II estableció un estado inca en resistencia en Vilcabamba. El Imperio Inca de Vilcabamba duró hasta 1572, cuando el último inca Túpac Amaru fue capturado y ejecutado.",
    highlights: ["Ruinas de Espíritu Pampa", "Ruta del Inca rebelde", "Selva alta virgen", "Comunidades nativas"],
    gastronomy: ["Cecina de monte", "Juane de gallina", "Masato de yuca", "Cacao silvestre"],
    experiences: ["Trekking a Espíritu Pampa (3-4 días)", "Visita a comunidades nativas", "Observación de flora y fauna amazónica"],
    accommodations: ["Albergues básicos en Kiteni (S/. 25-50/noche)", "Camping en ruta"],
    tips: ["Contratar guía local obligatorio", "Llevar repelente de insectos", "Ruta solo para aventureros experimentados"],
    bestSeason: "Mayo a septiembre",
    howToGet: "Bus Cusco-Kiteni (8h) + caminata 3-4 días. Solo para aventureros.",
    isHidden: true,
  },
  {
    id: "leymebamba",
    name: "Leymebamba",
    region: "Amazonas",
    tagline: "El museo de las momias en la neblina",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-leymebamba-MfLfKafLw68tPzZgUJvnLL.webp",
    connectivity: "Muy Baja",
    description: "Leymebamba es un tranquilo pueblo de los bosques nubosos de Amazonas, famoso por su museo que alberga más de 200 momias Chachapoya recuperadas de la Laguna de los Cóndores. Un destino de turismo comunitario auténtico.",
    history: "En 1997 se descubrieron 219 momias Chachapoya en la Laguna de los Cóndores, a 3,200 metros de altitud. El Museo Leymebamba fue construido por la comunidad local para preservar y exhibir este patrimonio único.",
    highlights: ["Museo de las Momias Chachapoya", "Laguna de los Cóndores", "Bosques nubosos", "Cataratas cercanas"],
    gastronomy: ["Cecina con tacacho", "Caldo de gallina criolla", "Chicha de maíz morado", "Queso fresco de leche de vaca"],
    experiences: ["Visita al museo de momias", "Trekking a Laguna de los Cóndores (2 días)", "Turismo comunitario", "Observación de aves"],
    accommodations: ["La Casona de Leymebamba (S/. 60-100/noche)", "Hospedajes familiares (S/. 30-50/noche)"],
    tips: ["Reservar guía para la laguna con anticipación", "Llevar ropa impermeable (lluvia frecuente)", "El museo cierra los lunes"],
    bestSeason: "Mayo a septiembre",
    howToGet: "Bus Lima-Chachapoyas (22h) + combi Chachapoyas-Leymebamba (2h).",
    isHidden: true,
  },
  {
    id: "pampachiri",
    name: "Pampachiri",
    region: "Apurímac",
    tagline: "El bosque de piedras del fin del mundo",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663742271923/gxxaM3gB5ahDp5K26eEoQN/joya-pampachiri-c9XLkYXftoBAFNS5ykQsvX.webp",
    connectivity: "Muy Baja",
    description: "Pampachiri alberga uno de los bosques de piedras más impresionantes del Perú, con formaciones rocosas de hasta 10 metros que emergen de la meseta andina a 4,000 metros de altitud. Un destino de turismo emergente casi sin explorar.",
    history: "Las formaciones rocosas de Pampachiri son el resultado de millones de años de erosión eólica e hídrica sobre rocas volcánicas. La zona fue habitada por culturas preincas que dejaron petroglifos y chullpas funerarias.",
    highlights: ["Bosque de piedras de Pampachiri", "Petroglifos preincas", "Chullpas funerarias", "Paisajes altiplánicos únicos"],
    gastronomy: ["Caldo de cabeza de cordero", "Chicharrón de cerdo andino", "Papas nativas al horno", "Mazamorra de quinua"],
    experiences: ["Senderismo entre las rocas", "Fotografía de paisajes únicos", "Visita a comunidades pastoras", "Observación de cóndores"],
    accommodations: ["Hospedajes básicos en Andahuaylas (S/. 30-60/noche)", "Camping en el bosque"],
    tips: ["Llevar guía local (caminos no señalizados)", "Ropa de abrigo imprescindible", "Llevar suficiente agua y comida"],
    bestSeason: "Mayo a octubre",
    howToGet: "Bus Lima-Andahuaylas (12h) + combi Andahuaylas-Pampachiri (2h).",
    isHidden: true,
  },
];
