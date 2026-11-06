import { Bug, ShieldCheck, Rat, BedDouble, SprayCan, Sparkles, Turtle } from "lucide-react";
import { services } from "./data";

/** Keyed by `icon` on each service in data.js. */
export const iconMap = {
  general: Bug,
  termite: ShieldCheck,
  rodent: Rat,
  bedBug: BedDouble,
  fumigation: SprayCan,
  cleaning: Sparkles,
  reptile: Turtle,
};

/** Icon for a service id, falling back to a generic bug. */
export const iconForService = (serviceId) =>
  iconMap[services.find((s) => s.id === serviceId)?.icon] || Bug;
