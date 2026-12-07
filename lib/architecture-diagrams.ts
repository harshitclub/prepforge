import type { ArchitectureDiagram } from "./diagram-helpers";
import { DIAGRAMS_PART_1 } from "./diagrams-part1";
import { DIAGRAMS_PART_2 } from "./diagrams-part2";
import { DIAGRAMS_PART_3 } from "./diagrams-part3";

export type { ArchitectureDiagram, DiagramColor } from "./diagram-helpers";

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagram[] = [
  ...DIAGRAMS_PART_1,
  ...DIAGRAMS_PART_2,
  ...DIAGRAMS_PART_3
];

export const DIAGRAM_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(ARCHITECTURE_DIAGRAMS.map((d) => d.category)))
];
