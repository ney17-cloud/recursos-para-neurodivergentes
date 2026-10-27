/**
 * Fuente central de categorías y productos.
 * Edita aquí nombres, estados y precios. Ningún precio es definitivo
 * mientras `price` sea null (se muestra "Precio por definir").
 */
import {
  ListChecks,
  Headphones,
  BatteryMedium,
  Sunrise,
  Luggage,
  MessageCircleHeart,
  type LucideIcon,
} from "lucide-react";

export type ProductStatus = "available" | "coming_soon" | "waitlist";

export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Clase de fondo del icono (tokens de marca) */
  tone: string;
};

export const categories: Category[] = [
  { slug: "organizacion", name: "Organización y tareas", description: "Empezar, priorizar y terminar sin pelearte con tu cabeza.", icon: ListChecks, tone: "bg-brand-orange-dark text-primary-foreground" },
  { slug: "sensorial", name: "Sobrecarga sensorial", description: "Detectar señales y tener a mano qué hacer cuando todo es demasiado.", icon: Headphones, tone: "bg-brand-navy text-primary-foreground" },
  { slug: "energia-social", name: "Energía social y descanso", description: "Medir tu batería y planear pausas sin culpa.", icon: BatteryMedium, tone: "bg-brand-green-dark text-primary-foreground" },
  { slug: "rutinas", name: "Rutinas y autocuidado", description: "Rutinas que se adaptan a tus días buenos y no tan buenos.", icon: Sunrise, tone: "bg-brand-yellow text-brand-navy" },
  { slug: "viajes", name: "Viajes y experiencias accesibles", description: "Planear salidas y viajes con menos sorpresas.", icon: Luggage, tone: "bg-brand-red-dark text-primary-foreground" },
  { slug: "autoconocimiento", name: "Autoconocimiento y comunicación", description: "Entender cómo funcionas y explicarlo a otras personas.", icon: MessageCircleHeart, tone: "bg-brand-purple-dark text-primary-foreground" },
];

export type Product = {
  slug: string;
  name: string;
  category: string;
  problem: string;
  benefit: string;
  format: string;
  /** null = precio por definir */
  price: number | null;
  currency: string;
  status: ProductStatus;
  /** Propuesta preliminar de contenido (en validación) */
  proposedContents: string[];
  description: string;
  /** Clase de fondo de la tarjeta */
  tone: string;
};

export const products: Product[] = [
  {
    slug: "kit-antisobrecarga",
    name: "Kit Antisobrecarga",
    category: "sensorial",
    problem: "Cuando hay demasiado ruido, luz o gente y no sabes por dónde empezar a bajar la intensidad.",
    benefit: "Tener un plan visual a mano para reconocer señales y elegir qué hacer.",
    format: "PDF imprimible + versión para celular",
    price: null,
    currency: "USD",
    status: "waitlist",
    proposedContents: ["Mapa de señales tempranas", "Tarjetas de \u201cqué necesito ahora\u201d", "Checklist para salir preparada/o", "Plantilla de plan post-sobrecarga"],
    description: "Una idea de kit para preparar, reconocer y atravesar momentos de sobrecarga sensorial con herramientas simples.",
    tone: "bg-brand-navy",
  },
  {
    slug: "destraba-el-dia",
    name: "Destraba el Día",
    category: "organizacion",
    problem: "Tienes mil cosas pendientes y ninguna arranca.",
    benefit: "Partir tareas en pasos chiquitos y elegir una para empezar.",
    format: "PDF editable",
    price: null,
    currency: "USD",
    status: "waitlist",
    proposedContents: ["Tablero de tareas por energía", "Desarmador de tareas en micro-pasos", "Menú de arranque rápido", "Registro semanal sin culpa"],
    description: "Plantillas para desbloquear el día cuando la parálisis por tareas aparece.",
    tone: "bg-brand-orange-dark",
  },
  {
    slug: "viajar-a-mi-manera",
    name: "Viajar a Mi Manera",
    category: "viajes",
    problem: "Viajar emociona, pero la incertidumbre y los cambios agotan.",
    benefit: "Anticipar el viaje con guías visuales y planes de respaldo.",
    format: "PDF imprimible",
    price: null,
    currency: "USD",
    status: "coming_soon",
    proposedContents: ["Planificador de viaje paso a paso", "Lista de equipaje sensorial", "Guion visual para aeropuertos y terminales", "Plan B para imprevistos"],
    description: "Herramientas nacidas de Turismo para NDs para planear viajes y salidas con menos sorpresas.",
    tone: "bg-brand-red-dark",
  },
  {
    slug: "bateria-social",
    name: "Batería Social",
    category: "energia-social",
    problem: "Llegas sin energía a mitad de semana y no sabes en qué se fue.",
    benefit: "Ver cuánta energía te piden tus planes y reservar descanso.",
    format: "PDF imprimible + versión para celular",
    price: null,
    currency: "USD",
    status: "waitlist",
    proposedContents: ["Medidor de batería diario", "Calculadora de planes y eventos", "Menú de recarga", "Frases para salir de un plan"],
    description: "Una herramienta visual para cuidar tu energía social sin aislarte ni sobreexigirte.",
    tone: "bg-brand-green-dark",
  },
  {
    slug: "rutinas-sin-rigidez",
    name: "Rutinas Sin Rigidez",
    category: "rutinas",
    problem: "Las rutinas perfectas duran tres días y después te sientes peor.",
    benefit: "Rutinas con versiones mínimas para días de poca energía.",
    format: "PDF editable",
    price: null,
    currency: "USD",
    status: "waitlist",
    proposedContents: ["Rutinas en tres niveles de energía", "Tarjetas de autocuidado básico", "Rastreador flexible", "Guía para retomar sin culpa"],
    description: "Plantillas de rutinas que se adaptan a ti, y no al revés.",
    tone: "bg-brand-orange-dark",
  },
  {
    slug: "mi-manual-de-instrucciones",
    name: "Mi Manual de Instrucciones",
    category: "autoconocimiento",
    problem: "Te cuesta explicar qué necesitas en el trabajo, en casa o con amistades.",
    benefit: "Armar un documento propio para compartir cómo funcionas mejor.",
    format: "PDF editable",
    price: null,
    currency: "USD",
    status: "waitlist",
    proposedContents: ["Preguntas guía de autoconocimiento", "Plantilla de manual personal", "Versión corta para compartir", "Ideas de ajustes para pedir"],
    description: "Un cuaderno guiado para conocerte y comunicar tus necesidades con tus propias palabras.",
    tone: "bg-brand-purple-dark",
  },
];

export const statusLabel: Record<ProductStatus, string> = {
  available: "Disponible",
  coming_soon: "Próximo lanzamiento",
  waitlist: "En validación",
};

export function formatPrice(p: Product) {
  if (p.price === null) return "Precio por definir";
  return new Intl.NumberFormat("es", { style: "currency", currency: p.currency }).format(p.price);
}

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const INSTAGRAM_URL = "https://www.instagram.com/turismoparands/";
export const CONTACT_EMAIL = "turismoparands@gmail.com";
