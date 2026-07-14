import { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    slug: "cnc-machining",
    name: "CNC & Machine Tools",
    description: "Precision engineering, multi-axis milling, turning, tooling tech, and workshop optimization."
  },
  {
    slug: "pcb-electronics",
    name: "PCB & Electronics",
    description: "SMT assembly lines, semiconductor packaging (OSAT), PCB fabrication, and electronics design."
  },
  {
    slug: "automation",
    name: "Industrial Automation",
    description: "Robotics, PLCs, industrial IoT, SCADA, machine vision, and smart factory engineering."
  },
  {
    slug: "made-in-india",
    name: "Made in India",
    description: "Pioneering manufacturers, industrial clusters, indigenization stories, and policy updates."
  }
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
