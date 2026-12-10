import type { DiagramColor } from "./diagram-helpers";

export interface GuideMeta {
  slug: string;
  title: string;
  badge: string;
  color: DiagramColor;
  description: string;
}

export interface GuideCommand {
  cmd: string;
  desc: string;
  useCase?: string;
  flags?: string[];
  example?: string;
}

export interface GuideCodeBlock {
  title: string;
  lang: string;
  code: string;
}

export interface GuideQA {
  q: string;
  a: string;
  code?: string;
}

export interface GuideSection {
  id: string;
  number: number;
  title: string;
  color: DiagramColor;
  summary: string;
  explanation: string;
  keyTakeaway: string;
  diagram?: {
    title: string;
    svg: string;
  };
  codeBlocks?: GuideCodeBlock[];
  commands?: GuideCommand[];
  qa?: GuideQA[];
}

export interface FullGuide {
  meta: GuideMeta;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  sections: GuideSection[];
}

export const GUIDES: GuideMeta[] = [
  {
    slug: "docker",
    title: "Docker",
    badge: "Full + CLI",
    color: "blue",
    description:
      "Complete beginner-to-production Docker guide: containers, layers, BuildKit, Compose V2, networking, volumes, and every CLI command."
  },
  {
    slug: "git",
    title: "Git",
    badge: "Full + OSS",
    color: "orange",
    description:
      "Complete Git guide: origin story, internals, branching, rebasing, undoing mistakes, and open-source contributor workflows."
  }
];
