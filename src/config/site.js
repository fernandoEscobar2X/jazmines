// ===========================================
// SITE CONFIG HUB
// ===========================================
export const SITE = {
  name: "jazmines y gardenias",
  tagline: "perfumeria",
  whatsapp: "522921234567", // <- CAMBIAR POR NUMERO REAL
  heritage: "20 Anos de Experiencia",
  location: "Acayucan, Veracruz",
  year: 2026,
};

// ===========================================
// DESIGN TOKENS
// ===========================================
export const T = {
  pearl: "#FCFCFA",
  parchment: "#F5F0E8",
  charcoal: "#121212",
  charcoalSoft: "#2A2826",
  muted: "#8A8580",
  faint: "#B8B2AA",
  gold: "#C5A059",
  goldDark: "#9A7B3F",
  green: "#1B4332",
  greenLight: "#2D6A4F",
  whatsapp: "#25D366",
  glass: "rgba(252,252,250,0.82)",
};

// ===========================================
// SPRING CONFIGS
// ===========================================
export const springSnappy = { type: "spring", stiffness: 400, damping: 35 };
export const springHeavy = { type: "spring", stiffness: 200, damping: 30, mass: 1.2 };
export const springBouncy = { type: "spring", stiffness: 300, damping: 25, mass: 0.8 };

// ===========================================
// PRODUCT CATALOG
// ===========================================
const VISUAL_PALETTES = [
  ["#20140F", "#4A2A20", "#9B6B40"],
  ["#141B2C", "#26334F", "#58739B"],
  ["#1D1D1D", "#3A3A3A", "#707070"],
  ["#2A131E", "#512640", "#9C5E87"],
  ["#13231F", "#285247", "#5D9A84"],
  ["#2A1D12", "#5B3B26", "#A07448"],
  ["#1B1730", "#352C64", "#7B67C6"],
  ["#22261A", "#4A5132", "#8E9A63"],
  ["#2C1111", "#5E2626", "#A45959"],
  ["#171F28", "#2F4256", "#6187AA"],
  ["#1C1A2B", "#3D3560", "#7668B0"],
  ["#2B1C0E", "#5A3A1B", "#AB7944"],
];

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const xmlEscape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&apos;");

const hashString = (value) =>
  value.split("").reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) | 0, 0);

const pickPalette = (seed) => VISUAL_PALETTES[Math.abs(hashString(seed)) % VISUAL_PALETTES.length];

const makeBottleImage = (brand, name, palette) => {
  const [from, mid, to] = palette;
  const safeBrand = xmlEscape(brand);
  const safeName = xmlEscape(name);
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 1200'>
      <defs>
        <linearGradient id='bg' x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0%' stop-color='${from}'/>
          <stop offset='55%' stop-color='${mid}'/>
          <stop offset='100%' stop-color='${to}'/>
        </linearGradient>
        <radialGradient id='glow' cx='50%' cy='35%' r='55%'>
          <stop offset='0%' stop-color='rgba(255,255,255,0.28)'/>
          <stop offset='100%' stop-color='rgba(255,255,255,0)'/>
        </radialGradient>
      </defs>
      <rect width='900' height='1200' fill='url(#bg)'/>
      <rect width='900' height='1200' fill='url(#glow)'/>
      <g transform='translate(300 220)'>
        <rect x='90' y='0' width='120' height='95' rx='18' fill='rgba(10,10,10,0.58)'/>
        <rect x='0' y='85' width='300' height='560' rx='48' fill='rgba(255,255,255,0.16)' stroke='rgba(255,255,255,0.34)' stroke-width='4'/>
        <rect x='24' y='136' width='252' height='360' rx='30' fill='rgba(0,0,0,0.14)'/>
      </g>
      <text x='50%' y='930' text-anchor='middle' fill='rgba(255,255,255,0.95)' font-size='38' font-family='Georgia, serif'>${safeName}</text>
      <text x='50%' y='985' text-anchor='middle' fill='rgba(255,255,255,0.72)' font-size='22' letter-spacing='3' font-family='Arial, sans-serif'>${safeBrand}</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const createProduct = ({
  brand,
  name,
  gender,
  family,
  price,
  notes,
  description,
  tag = null,
}) => {
  const id = slugify(`${brand}-${name}`);
  const palette = pickPalette(`${brand}-${name}`);
  return {
    id,
    brand,
    name,
    notes,
    family,
    price,
    tag,
    gender,
    description,
    gradient: `linear-gradient(165deg, ${palette[0]} 0%, ${palette[1]} 50%, ${palette[2]} 100%)`,
    image: `/perfumes/${id}.webp`,
    fallbackImage: makeBottleImage(brand, name, palette),
  };
};

export const PRODUCTS = [
  createProduct({
    brand: "Givenchy",
    name: "Gentleman",
    gender: "Hombre",
    family: "Amaderado Floral",
    price: 1390,
    tag: "Premium",
    notes: ["Iris", "Lavanda", "Pachuli", "Vainilla"],
    description: "Elegancia masculina moderna con presencia y estela refinada.",
  }),
  createProduct({
    brand: "Azzaro",
    name: "Chrome Intense",
    gender: "Hombre",
    family: "Aromatico Acuatico",
    price: 1090,
    tag: "Fresco",
    notes: ["Bergamota", "Musk", "Madera", "Acordes marinos"],
    description: "Fresco metalico para clima calido y uso diario.",
  }),
  createProduct({
    brand: "Nautica",
    name: "Voyage",
    gender: "Hombre",
    family: "Acuatico Verde",
    price: 790,
    notes: ["Manzana verde", "Loto", "Musk", "Cedro"],
    description: "Limpio y versatil, ideal para oficina y dia a dia.",
  }),
  createProduct({
    brand: "Ted Lapidus",
    name: "Lapidus Pour Homme",
    gender: "Hombre",
    family: "Oriental Fougere",
    price: 980,
    tag: "Clasico",
    notes: ["Pina", "Lavanda", "Tabaco", "Patchouli"],
    description: "Perfil intenso y clasico con firma noventera.",
  }),
  createProduct({
    brand: "Perry Ellis",
    name: "360 Red",
    gender: "Hombre",
    family: "Citrico Especiado",
    price: 920,
    notes: ["Lima", "Nuez moscada", "Canela", "Madera roja"],
    description: "Energetico y especiado para noche casual.",
  }),
  createProduct({
    brand: "Chilton",
    name: "Pasion Men",
    gender: "Hombre",
    family: "Amaderado Aromatico",
    price: 680,
    notes: ["Lavanda", "Citrus", "Cuero", "Ambar"],
    description: "Salida citrica y fondo calido de caracter masculino.",
  }),
  createProduct({
    brand: "Antonio Banderas",
    name: "The Icon Elixir",
    gender: "Hombre",
    family: "Amaderado Oriental",
    price: 970,
    tag: "Nuevo",
    notes: ["Cardamomo", "Lavanda", "Tonka", "Ambar"],
    description: "Sensual y moderno, con buen rendimiento nocturno.",
  }),
  createProduct({
    brand: "Versace",
    name: "Man Eau Fraiche",
    gender: "Hombre",
    family: "Fresco Amaderado",
    price: 1290,
    tag: "Popular",
    notes: ["Limon", "Estragon", "Ambar", "Cedro"],
    description: "Mediterraneo limpio y sofisticado para todos los dias.",
  }),
  createProduct({
    brand: "Montblanc",
    name: "Legend Spirit",
    gender: "Hombre",
    family: "Aromatico Amaderado",
    price: 1290,
    notes: ["Pomelo", "Lavanda", "Cardamomo", "Maderas blancas"],
    description: "Pulcro y elegante, facil de usar en cualquier temporada.",
  }),
  createProduct({
    brand: "Burberry",
    name: "London for Men",
    gender: "Hombre",
    family: "Ambar Especiado",
    price: 1220,
    tag: "Otono",
    notes: ["Canela", "Cuero", "Tabaco", "Madera de guaiaco"],
    description: "Calido y envolvente para noches frias.",
  }),
  createProduct({
    brand: "Guess",
    name: "Seductive Homme Blue",
    gender: "Hombre",
    family: "Aromatico Acuatico",
    price: 850,
    notes: ["Citrus", "Pimienta", "Caviar", "Cashmeran"],
    description: "Fresco especiado con vibra juvenil y nocturna.",
  }),
  createProduct({
    brand: "Ferrari",
    name: "Scuderia Red",
    gender: "Hombre",
    family: "Aromatico Frutal",
    price: 900,
    notes: ["Bergamota", "Menta", "Geranio", "Maderas secas"],
    description: "Deportivo y dinamico con salida vibrante.",
  }),
  createProduct({
    brand: "Ungaro",
    name: "Pour Homme III Gold & Bold",
    gender: "Hombre",
    family: "Fougere Ambarado",
    price: 930,
    notes: ["Naranja", "Lavanda", "Violeta", "Ambar"],
    description: "Clasico renovado con acento dorado mas intenso.",
  }),
  createProduct({
    brand: "Calvin Klein",
    name: "Eternity for Men",
    gender: "Hombre",
    family: "Aromatico Fresco",
    price: 1190,
    tag: "Clasico",
    notes: ["Lavanda", "Salvia", "Sandalwood", "Ambar"],
    description: "Atemporal y limpio, favorito para uso diario.",
  }),
  createProduct({
    brand: "Antonio Banderas",
    name: "The Icon Attitude",
    gender: "Hombre",
    family: "Amaderado Aromatico",
    price: 940,
    notes: ["Bergamota", "Pimienta", "Lavanda", "Vetiver"],
    description: "Perfil versatil con punto elegante y urbano.",
  }),
  createProduct({
    brand: "Paco Rabanne",
    name: "1 Million",
    gender: "Hombre",
    family: "Especiado Oriental",
    price: 1550,
    tag: "Iconico",
    notes: ["Canela", "Cuero", "Ambar", "Menta"],
    description: "Dorado, intenso y magnetico para destacar.",
  }),
  createProduct({
    brand: "Cuba Paris",
    name: "Cuba Royal",
    gender: "Hombre",
    family: "Ambar Tabaco",
    price: 620,
    notes: ["Vainilla", "Tabaco", "Incienso", "Madera"],
    description: "Calido y dulce con vibra de noche.",
  }),
  createProduct({
    brand: "Cuba Paris",
    name: "Cuba Winner",
    gender: "Hombre",
    family: "Aromatico Amaderado",
    price: 620,
    notes: ["Citrus", "Lavanda", "Nuez moscada", "Ambar"],
    description: "Fresco especiado con excelente relacion precio rendimiento.",
  }),
  createProduct({
    brand: "Lacoste",
    name: "Eau de Lacoste L.12.12",
    gender: "Hombre",
    family: "Aromatico Verde",
    price: 1200,
    notes: ["Toronja", "Romero", "Nardo", "Cedro"],
    description: "Acorde limpio de camiseta blanca, casual premium.",
  }),

  createProduct({
    brand: "Adolfo Dominguez",
    name: "Jazmin Tonka",
    gender: "Unisex",
    family: "Floral Gourmand",
    price: 1380,
    tag: "Nicho",
    notes: ["Jazmin", "Tonka", "Vainilla", "Musk"],
    description: "Floral cremoso con dulzor elegante de larga duracion.",
  }),
  createProduct({
    brand: "Adolfo Dominguez",
    name: "Gardenia",
    gender: "Unisex",
    family: "Floral Blanco",
    price: 1340,
    notes: ["Gardenia", "Neroli", "Musk", "Sandalwood"],
    description: "Blanca luminosa y sofisticada para dia y tarde.",
  }),
  createProduct({
    brand: "VURV",
    name: "La Bellezza",
    gender: "Unisex",
    family: "Floral Frutal",
    price: 890,
    notes: ["Pera", "Flor de azahar", "Vainilla", "Patchouli"],
    description: "Perfil sensual y dulce en formato accesible.",
  }),
  createProduct({
    brand: "Al Haramain",
    name: "Amber Oud",
    gender: "Unisex",
    family: "Oriental Amaderado",
    price: 1690,
    tag: "Premium",
    notes: ["Oud", "Ambar", "Rosa", "Sandalwood"],
    description: "Opulento y profundo con estela tipo nicho arabe.",
  }),
  createProduct({
    brand: "Maison Alhambra",
    name: "Rose Petals",
    gender: "Unisex",
    family: "Floral Rosado",
    price: 980,
    notes: ["Rosa", "Lichi", "Musk", "Ambar"],
    description: "Rosa moderna, limpia y de estilo envolvente.",
  }),
  createProduct({
    brand: "Afnan",
    name: "9 AM",
    gender: "Unisex",
    family: "Amaderado Especiado",
    price: 990,
    tag: "Trending",
    notes: ["Canela", "Ambar gris", "Cedro", "Vainilla"],
    description: "Fenomeno viral con gran proyeccion y fijacion.",
  }),
  createProduct({
    brand: "Maison Alhambra",
    name: "Versencia Crystal",
    gender: "Unisex",
    family: "Floral Citrico",
    price: 960,
    notes: ["Yuzu", "Peonia", "Lotus", "Musk"],
    description: "Brillante y limpio con estetica fresca de lujo.",
  }),

  createProduct({
    brand: "Sabrina Carpenter",
    name: "Sweet Tooth",
    gender: "Mujer",
    family: "Gourmand Floral",
    price: 1190,
    tag: "Viral",
    notes: ["Caramelo", "Vainilla", "Flores blancas", "Almizcle"],
    description: "Dulce, cremoso y adictivo para publico joven.",
  }),
  createProduct({
    brand: "Lancome",
    name: "La Vie Est Belle",
    gender: "Mujer",
    family: "Floral Gourmand",
    price: 1790,
    tag: "Bestseller",
    notes: ["Iris", "Praline", "Vainilla", "Patchouli"],
    description: "Femenino elegante con estela reconocible al instante.",
  }),
  createProduct({
    brand: "Lancome",
    name: "Miracle",
    gender: "Mujer",
    family: "Floral Especiado",
    price: 1590,
    notes: ["Litchi", "Magnolia", "Jengibre", "Musk"],
    description: "Luminoso y femenino con tono limpio y optimista.",
  }),
  createProduct({
    brand: "Cuba Paris",
    name: "Cuba Beauty",
    gender: "Mujer",
    family: "Floral Frutal",
    price: 620,
    notes: ["Frutas rojas", "Jazmin", "Vainilla", "Musk"],
    description: "Opcion dulce y juvenil para uso diario.",
  }),
  createProduct({
    brand: "Cuba Paris",
    name: "Cuba My Love",
    gender: "Mujer",
    family: "Floral Dulce",
    price: 620,
    notes: ["Mandarina", "Flor blanca", "Caramelo", "Musk"],
    description: "Romantico y accesible, ideal para regalo.",
  }),
  createProduct({
    brand: "Cuba Paris",
    name: "Cuba La Vida",
    gender: "Mujer",
    family: "Floral Gourmand",
    price: 620,
    notes: ["Pera", "Iris", "Praline", "Patchouli"],
    description: "Interpretacion dulce con gran salida frutal.",
  }),
  createProduct({
    brand: "Paris Hilton",
    name: "Just Me",
    gender: "Mujer",
    family: "Floral Acuatico",
    price: 880,
    notes: ["Frambuesa", "Violeta", "Lirio", "Sandalwood"],
    description: "Suave y femenino con toque brillante.",
  }),
  createProduct({
    brand: "Paris Hilton",
    name: "Paris Hilton",
    gender: "Mujer",
    family: "Floral Frutal",
    price: 920,
    notes: ["Manzana", "Melon", "Mimosa", "Musk"],
    description: "Clasico juvenil de la linea Paris Hilton.",
  }),
  createProduct({
    brand: "Paris Hilton",
    name: "Heiress",
    gender: "Mujer",
    family: "Frutal Dulce",
    price: 940,
    notes: ["Durazno", "Champagne", "Granadina", "Violeta"],
    description: "Dulce chispeante para looks de noche.",
  }),
  createProduct({
    brand: "Perry Ellis",
    name: "360 Purple",
    gender: "Mujer",
    family: "Floral Frutal",
    price: 930,
    notes: ["Mora", "Muguet", "Mimosa", "Sandalwood"],
    description: "Frutal suave con fondo confortable.",
  }),
  createProduct({
    brand: "Perry Ellis",
    name: "Perry Woman",
    gender: "Mujer",
    family: "Floral Verde",
    price: 890,
    notes: ["Mandarina", "Gardenia", "Peonia", "Musk"],
    description: "Perfil limpio y femenino para diario.",
  }),
  createProduct({
    brand: "Elizabeth Taylor",
    name: "White Diamonds",
    gender: "Mujer",
    family: "Floral Aldehidico",
    price: 990,
    tag: "Clasico",
    notes: ["Neroli", "Tuberosa", "Jazmin", "Ambar"],
    description: "Icono vintage elegante con gran presencia.",
  }),
  createProduct({
    brand: "Britney Spears",
    name: "Fantasy",
    gender: "Mujer",
    family: "Floral Gourmand",
    price: 980,
    notes: ["Kiwi", "Chocolate blanco", "Jazmin", "Musk"],
    description: "Dulce playful con ADN pop inconfundible.",
  }),
  createProduct({
    brand: "Samba",
    name: "Red Woman",
    gender: "Mujer",
    family: "Floral Frutal",
    price: 720,
    notes: ["Bergamota", "Rosa", "Musk", "Vainilla"],
    description: "Salida frutal y fondo suave para todo el dia.",
  }),
  createProduct({
    brand: "Samba",
    name: "Red Sport Woman",
    gender: "Mujer",
    family: "Citrico Floral",
    price: 730,
    notes: ["Limon", "Peonia", "Jazmin", "Musk"],
    description: "Version mas energica y fresca de Samba Red.",
  }),
  createProduct({
    brand: "Samba",
    name: "Ice Woman",
    gender: "Mujer",
    family: "Acuatico Floral",
    price: 730,
    notes: ["Citrus", "Flor blanca", "Musk", "Maderas claras"],
    description: "Sensacion limpia y fria para clima calido.",
  }),
  createProduct({
    brand: "Kate Spade",
    name: "Cherie",
    gender: "Mujer",
    family: "Frutal Floral",
    price: 1290,
    notes: ["Frambuesa", "Magnolia", "Ambar", "Almizcle"],
    description: "Femenina y moderna con frambuesa jugosa.",
  }),
  createProduct({
    brand: "Armaf",
    name: "Club de Nuit Woman",
    gender: "Mujer",
    family: "Frutal Amaderado",
    price: 990,
    tag: "Nicho",
    notes: ["Frutas negras", "Rosa", "Pachuli", "Vainilla"],
    description: "Nocturna y sofisticada con gran rendimiento.",
  }),
];
