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

export interface ArchitectureDiagram {
  id: string;
  number: number;
  category: string;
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
