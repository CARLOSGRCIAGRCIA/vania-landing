export const WHATSAPP_NUMBER = "529516526675";
export const WHATSAPP_MESSAGE = "Hola! Me interesa el bot Premium de VaniaBot";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const PLANS = [
  {
    name: "Mensual",
    price: 6,
    period: "mes",
    features: ["Todo Premium", "Prime para tu grupo", "Soporte incluido"],
  },
  {
    name: "Permanente",
    price: 15,
    period: "único",
    badge: "Mejor valor",
    features: [
      "Todo Premium",
      "Prime para tu grupo",
      "Soporte incluido",
      "Acceso para siempre",
    ],
  },
];

export const FEATURE_CATEGORIES = [
  {
    title: "Descargas",
    icon: "Download",
    color: "#E1306C",
    items: [
      "YouTube (video + audio)",
      "TikTok (sin marca de agua)",
      "Instagram (reels + posts)",
      "Facebook Videos",
      "Twitter/X Videos",
      "Spotify Music",
    ],
  },
  {
    title: "AI Chat",
    icon: "Bot",
    color: "#833AB4",
    items: [
      "Chat con LLaMA 3",
      "Transcripción de audio",
      "Respuestas inteligentes",
      "Conversación contextual",
    ],
  },
  {
    title: "Economía",
    icon: "Coins",
    color: "#FFD700",
    items: [
      "Sistema de banco completo",
      "Trabajos y oficios",
      "Casino con 6 juegos",
      "Slots, blackjack, ruleta",
      "Heists y lotería",
      "Mercado de items",
    ],
  },
  {
    title: "RPG",
    icon: "Sword",
    color: "#00D4AA",
    items: [
      "10 clases disponibles",
      "Sistema de niveles XP",
      "14 estadísticas",
      "Mascotas companions",
      "Crafting de items",
      "Combate contra mobs",
    ],
  },
  {
    title: "Creatividad",
    icon: "Wand2",
    color: "#FF6B6B",
    items: [
      "Stickers personalizados",
      "Poemas y haikus",
      "Dedicatorias",
      "Historias cortas",
      "Cartas de amor",
      "Piropos y frases",
    ],
  },
  {
    title: "Moderación",
    icon: "Shield",
    color: "#4ECDC4",
    items: [
      "Anti-spam automático",
      "Ban, kick, mute",
      "Sistema de advertencias",
      "Bienvenidas personalizadas",
      "Listas interactivas",
      "Encuestas",
    ],
  },
];

export const FEATURES = [
  {
    icon: "Download",
    title: "Descargas Premium",
    description: "YouTube, TikTok, Instagram, Facebook, Twitter y más",
  },
  {
    icon: "Bot",
    title: "AI Chat",
    description: "Chat inteligente con LLaMA 3",
  },
  {
    icon: "Coins",
    title: "Economía Completa",
    description: "Casino, trabajos, banco y más",
  },
  {
    icon: "Sword",
    title: "RPG",
    description: "Clases, items, mascotas y combate",
  },
  {
    icon: "Wand2",
    title: "Creatividad",
    description: "Stickers, poemas, dedicatorias",
  },
  {
    icon: "Shield",
    title: "Moderación",
    description: "Anti-spam, bienvenidas,ban,kick",
  },
];

export const FAQS = [
  {
    question: "¿Qué incluye el bot?",
    answer:
      "Acceso completo a todas las funcionalidades Premium: descargas (YouTube, TikTok, Instagram, etc.), AI Chat con LLaMA 3, sistema de economía completo con casino, RPG completo con clases y mascotas, stickers, poemas, moderación de grupo y mucho más.",
  },
  {
    question: "¿Qué es Prime?",
    answer:
      "Prime es una función especial que muestra el nombre de tu grupo en el footer del bot, dándole un toque personalizado y profesional.",
  },
  {
    question: "¿Qué pasa si no renuevo el plan mensual?",
    answer:
      "Pierdes el acceso al bot. El número es mío y lo administro yo, tú solo compras acceso como owner de tu propio bot.",
  },
  {
    question: "¿El número es tuyo o mío?",
    answer:
      "El número es mío (Carlos G, el desarrollador). Tú compras acceso como owner, yo me encargo del hosting y mantenimiento.",
  },
];
