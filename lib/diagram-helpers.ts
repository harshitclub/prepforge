export type DiagramColor =
  | "blue"
  | "green"
  | "orange"
  | "red"
  | "yellow"
  | "purple"
  | "cyan"
  | "indigo"
  | "pink"
  | "lime";

export type DiagramTopicSlug =
  | "javascript"
  | "typescript"
  | "nodejs"
  | "express"
  | "backend"
  | "database"
  | "system-design"
  | "ai";

export interface DiagramTopicMeta {
  slug: DiagramTopicSlug;
  title: string;
  color: DiagramColor;
  description: string;
}

export const DIAGRAM_TOPICS: DiagramTopicMeta[] = [
  {
    slug: "javascript",
    title: "JavaScript",
    color: "yellow",
    description: "Event loop, V8 JIT pipeline, closures, prototypes, GC, promises, and modules."
  },
  {
    slug: "typescript",
    title: "TypeScript",
    color: "blue",
    description: "Compiler pipeline, structural typing, type narrowing, generics, and type erasure."
  },
  {
    slug: "nodejs",
    title: "Node.js",
    color: "green",
    description: "libuv, thread pool, event loop phases, streams, clusters, buffers, and AsyncLocalStorage."
  },
  {
    slug: "express",
    title: "Express.js",
    color: "lime",
    description: "Middleware pipeline, router stack, error forwarding, CORS preflight, and graceful shutdown."
  },
  {
    slug: "backend",
    title: "Backend, Networking & OS",
    color: "indigo",
    description: "DNS/TCP/TLS/HTTP3, auth, rate limiting, webhooks, idempotency, syscalls, and virtual memory."
  },
  {
    slug: "database",
    title: "Databases & Caching",
    color: "orange",
    description: "SQL planner, B+Trees, LSM-Trees, MVCC, Redis, sharding, replication, and isolation levels."
  },
  {
    slug: "system-design",
    title: "System Design",
    color: "cyan",
    description: "Load balancers, consistent hashing, Kafka, Outbox+CDC, Sagas, CQRS, CDNs, and circuit breakers."
  },
  {
    slug: "ai",
    title: "AI & Machine Learning",
    color: "purple",
    description: "Neural networks, self-attention, LLM training (SFT/RLHF), KV cache, RAG, and AI agent loops."
  }
];

export interface ArchitectureDiagram {
  id: string;
  number: number;
  category: string;
  topicSlug?: DiagramTopicSlug;
  color: DiagramColor;
  title: string;
  subtitle: string;
  svg: string;
  steps: string[];
  explanation: string;
  keyTakeaway: string;
}

export const dBox = (
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  sub = "",
  stroke = "var(--border)",
  fill = "var(--bg-muted)",
  titleColor = "var(--text)"
): string => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
  <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 5 : h / 2 + 4)}" text-anchor="middle" fill="${titleColor}" font-size="12" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">${title}</text>
  ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-mono), monospace">${sub}</text>` : ""}
`;

export const dLabel = (
  x: number,
  y: number,
  text: string,
  color = "var(--text-muted)",
  size = 10.5,
  anchor: "start" | "middle" | "end" = "middle"
): string =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">${text}</text>`;

export const dArrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  label = "",
  color = "var(--text-muted)"
): string => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 6;
  return `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.6" marker-end="url(#darr)"/>
    ${label ? `<text x="${mx}" y="${my}" text-anchor="middle" fill="${color}" font-size="9.5" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">${label}</text>` : ""}
  `;
};

export const dWrapSvg = (w: number, h: number, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
      </marker>
    </defs>
    ${body}
  </svg>`;
