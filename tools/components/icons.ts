import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Search,
  MapPin,
  ShoppingCart,
  LineChart,
  BellRing,
  Sparkles,
  Camera,
  Database,
  Briefcase,
  Home,
  Star,
  Newspaper,
  Shuffle,
  Bot,
  TerminalSquare,
  Braces,
  ShieldCheck,
} from "lucide-react";

/**
 * String-keyed icon registry. Icons are referenced by key in serializable
 * data (lib/tools.ts, lib/datasets.ts) so tool objects can cross the
 * Server → Client Component boundary; each component resolves the key to a
 * component locally at render time.
 */
export const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  search: Search,
  mapPin: MapPin,
  shoppingCart: ShoppingCart,
  lineChart: LineChart,
  bellRing: BellRing,
  sparkles: Sparkles,
  camera: Camera,
  database: Database,
  briefcase: Briefcase,
  home: Home,
  star: Star,
  newspaper: Newspaper,
  shuffle: Shuffle,
  bot: Bot,
  terminal: TerminalSquare,
  braces: Braces,
  shield: ShieldCheck,
};

export type IconKey = keyof typeof iconMap;

/** Resolve an icon key to a component, falling back to a safe default. */
export function resolveIcon(key: string): LucideIcon {
  return iconMap[key] ?? Globe;
}
