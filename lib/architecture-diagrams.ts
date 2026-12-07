import {
  DIAGRAM_TOPICS,
  type ArchitectureDiagram,
  type DiagramTopicMeta,
  type DiagramTopicSlug
} from "./diagram-helpers";
import { DIAGRAMS_PART_1 } from "./diagrams-part1";
import { DIAGRAMS_PART_2 } from "./diagrams-part2";
import { DIAGRAMS_PART_3 } from "./diagrams-part3";
import { DIAGRAMS_LIST2_A } from "./diagrams-list2-a";
import { DIAGRAMS_LIST2_B } from "./diagrams-list2-b";
import { DIAGRAMS_LIST2_C } from "./diagrams-list2-c";

export { DIAGRAM_TOPICS };
export type { ArchitectureDiagram, DiagramColor, DiagramTopicMeta, DiagramTopicSlug } from "./diagram-helpers";

function resolveTopicSlug(d: ArchitectureDiagram): DiagramTopicSlug {
  if (d.topicSlug) return d.topicSlug;
  if (d.id === "ts-compiler") return "typescript";
  if (d.category === "JavaScript & TypeScript") return "javascript";
  if (d.id === "express-pipeline") return "express";
  if (d.category === "Node.js & Express") return "nodejs";
  if (d.category === "Databases & Caching") return "database";
  if (d.category === "System Design") return "system-design";
  if (d.id === "llm-transformers" || d.id === "rag-architecture") return "ai";
  return "backend";
}

const RAW_ALL: ArchitectureDiagram[] = [
  ...DIAGRAMS_PART_1,
  ...DIAGRAMS_PART_2,
  ...DIAGRAMS_PART_3,
  ...DIAGRAMS_LIST2_A,
  ...DIAGRAMS_LIST2_B,
  ...DIAGRAMS_LIST2_C
];

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagram[] = RAW_ALL.map((d) => ({
  ...d,
  topicSlug: resolveTopicSlug(d)
}));

export function getDiagramTopicMeta(slug: string): DiagramTopicMeta | null {
  return DIAGRAM_TOPICS.find((t) => t.slug === slug) ?? null;
}

export function getDiagramsByTopic(slug: string): ArchitectureDiagram[] {
  return ARCHITECTURE_DIAGRAMS.filter((d) => d.topicSlug === slug);
}
