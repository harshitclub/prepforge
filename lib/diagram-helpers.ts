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

function decodeEntityLen(str: string): number {
  return str
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').length;
}

function splitTwoLines(text: string, maxChars: number): [string, string] | null {
  const plain = text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
  if (plain.length <= maxChars) return null;

  const mid = Math.floor(plain.length / 2);
  let splitIdx = -1;
  let bestDist = Infinity;

  for (let i = 3; i < plain.length - 3; i++) {
    const ch = plain[i];
    if (ch === " " || ch === "/" || ch === "," || ch === ";") {
      const dist = Math.abs(i - mid);
      if (dist < bestDist) {
        bestDist = dist;
        splitIdx = ch === " " ? i : i + 1;
      }
    }
  }

  if (splitIdx === -1) return null;

  const encode = (s: string) =>
    s
      .trim()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const left = encode(plain.slice(0, splitIdx));
  const right = encode(plain.slice(splitIdx));
  if (!left || !right) return null;
  return [left, right];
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
): string => {
  const innerW = Math.max(40, w - 16);
  const titleChars = decodeEntityLen(title);
  const titleSize = Math.min(12, Math.max(9.2, Number((innerW / Math.max(1, titleChars * 0.62)).toFixed(1))));

  let subHtml = "";
  let titleY = y + (sub ? h / 2 - 5 : h / 2 + 4);

  if (sub) {
    const maxSubChars = Math.floor(innerW / 5.7);
    const wrapped = h >= 58 ? splitTwoLines(sub, maxSubChars) : null;

    if (wrapped) {
      titleY = y + h / 2 - 10;
      const line1Len = decodeEntityLen(wrapped[0]);
      const line2Len = decodeEntityLen(wrapped[1]);
      const maxLineLen = Math.max(line1Len, line2Len);
      const subSize = Math.min(9.5, Math.max(7.8, Number((innerW / Math.max(1, maxLineLen * 0.6)).toFixed(1))));
      subHtml = `
        <text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" fill="var(--text-muted)" font-size="${subSize}" font-family="var(--font-mono), monospace">${wrapped[0]}</text>
        <text x="${x + w / 2}" y="${y + h / 2 + 17}" text-anchor="middle" fill="var(--text-muted)" font-size="${subSize}" font-family="var(--font-mono), monospace">${wrapped[1]}</text>
      `;
    } else {
      const subChars = decodeEntityLen(sub);
      const subSize = Math.min(9.5, Math.max(7.6, Number((innerW / Math.max(1, subChars * 0.6)).toFixed(1))));
      subHtml = `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" fill="var(--text-muted)" font-size="${subSize}" font-family="var(--font-mono), monospace">${sub}</text>`;
    }
  }

  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
    ${title ? `<text x="${x + w / 2}" y="${titleY}" text-anchor="middle" fill="${titleColor}" font-size="${titleSize}" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">${title}</text>` : ""}
    ${subHtml}
  `;
};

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
  const isDiagonal = Math.abs(x2 - x1) > 12 && Math.abs(y2 - y1) > 12;
  const my = isDiagonal ? (y1 + y2) / 2 : (y1 + y2) / 2 - 9;

  let labelHtml = "";
  if (label) {
    const chars = decodeEntityLen(label);
    const pillW = Math.max(28, chars * 5.7 + 12);
    const pillH = 15;
    labelHtml = `
      <rect x="${mx - pillW / 2}" y="${my - 10}" width="${pillW}" height="${pillH}" rx="4" fill="var(--bg-code)" fill-opacity="0.94" stroke="var(--border)" stroke-width="0.7"/>
      <text x="${mx}" y="${my + 1}" text-anchor="middle" fill="${color}" font-size="9.2" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">${label}</text>
    `;
  }

  return `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.6" marker-end="url(#darr)"/>
    ${labelHtml}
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
