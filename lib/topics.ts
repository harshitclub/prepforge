import fs from "node:fs";
import path from "node:path";

export interface TopicMeta {
  id: string;
  file: string;
  title: string;
  badge: string;
  totalNum: number;
  icon: string;
  desc: string;
}

export interface QuestionBlock {
  type: "question";
  uid: string;
  titleHtml: string;
  concepts: string[];
  promptHtml: string;
  answerHtml: string;
  searchText: string;
}

export interface IntroBlock {
  type: "intro";
  html: string;
  searchText: string;
}

export type ContentBlock = QuestionBlock | IntroBlock;

export interface ParsedSubsection {
  title: string;
  titleHtml: string;
  blocks: ContentBlock[];
}

export interface ParsedSection {
  id: string;
  title: string;
  titleHtml: string;
  subsections: ParsedSubsection[];
}

export interface ParsedTopic {
  meta: TopicMeta;
  sections: ParsedSection[];
  totalQuestions: number;
}

export const TOPICS: TopicMeta[] = [
  { id: "javascript", file: "javascript-interview-questions.md", title: "JavaScript", badge: "350 Qs", totalNum: 350, icon: "⚡", desc: "Theory, Output Puzzles, Practical Coding & Production Scenarios" },
  { id: "typescript", file: "typescript-interview-questions.md", title: "TypeScript", badge: "150 Qs", totalNum: 150, icon: "🔷", desc: "JS-to-TS Basics, Type-Checks, Hands-On Exercises & Node Scenarios" },
  { id: "nodejs", file: "nodejs-express-interview-questions.md", title: "Node.js & Express", badge: "250 Qs", totalNum: 250, icon: "🟢", desc: "Event Loop, Streams, Express Middleware, Building Blocks & Scenarios" },
  { id: "databases", file: "databases-interview-questions.md", title: "Databases", badge: "250 Qs", totalNum: 250, icon: "🗄️", desc: "PostgreSQL (SQL), MongoDB & DynamoDB (NoSQL), Redis & Vector DBs" },
  { id: "backend", file: "backend-engineering-mastery.md", title: "Backend Mastery", badge: "230 Qs", totalNum: 230, icon: "🛡️", desc: "APIs, Security, Scaling, Cloud, Observability & Team Leadership" },
  { id: "system-design", file: "system-design-interview-questions.md", title: "System Design", badge: "120 Qs", totalNum: 120, icon: "🏗️", desc: "Step-by-Step Basics, Situations, 15 Case Studies & AI-Era Design" },
  { id: "cn-os", file: "cn-os-interview-questions.md", title: "CN & OS", badge: "200 Qs", totalNum: 200, icon: "🌐", desc: "100 Computer Networks + 100 Operating Systems for Backend Devs" },
  { id: "dsa", file: "dsa-python-syllabus.md", title: "DSA + Python", badge: "110 Drills", totalNum: 110, icon: "🧩", desc: "Python for JS/TS Devs + 95 Curated Basic-to-Intermediate Problems" }
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderInline(text: string): string {
  const codeTokens: string[] = [];
  let s = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code class="inline-code">${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" class="md-link">$1</a>');
  s = s.replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)] ?? "");
  return s;
}

export function renderMarkdownBlock(mdText: string, topicId: string, blockPrefix: string): string {
  const lines = mdText.split(/\r?\n/);
  let html = "";
  let i = 0;
  let checkCounter = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block (supports optional leading indentation, e.g. inside lists)
    const fenceMatch = line.match(/^(\s*)```(\w*)/);
    if (fenceMatch) {
      const indent = fenceMatch[1];
      const lang = fenceMatch[2] || "code";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])) {
        const rawLine = lines[i];
        codeLines.push(indent && rawLine.startsWith(indent) ? rawLine.slice(indent.length) : rawLine);
        i++;
      }
      i++;
      const codeText = escapeHtml(codeLines.join("\n"));
      html += `<div class="code-block"><div class="code-header"><span>${escapeHtml(lang)}</span><button class="copy-code-btn" type="button">Copy</button></div><pre><code>${codeText}</code></pre></div>`;
      continue;
    }

    if (!line.trim() || /^---+$/.test(line.trim())) {
      i++;
      continue;
    }

    // Table
    if (line.trim().startsWith("|") && i + 1 < lines.length && /^\s*\|[\s:|\-]+\|\s*$/.test(lines[i + 1])) {
      const headerCells = line.trim().slice(1, -1).split("|").map((c) => c.trim());
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim().slice(1, -1).split("|").map((c) => c.trim()));
        i++;
      }
      html += `<div class="table-wrap"><table><thead><tr>${headerCells.map((h) => `<th>${renderInline(h)}</th>`).join("")}</tr></thead><tbody>`;
      for (const r of rows) {
        html += `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`;
      }
      html += `</tbody></table></div>`;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }
      html += `<blockquote class="md-quote">${quoteLines.map(renderInline).join("<br>")}</blockquote>`;
      continue;
    }

    // Unordered list (including task checkboxes)
    if (/^\s*[-*]\s+/.test(line)) {
      html += `<ul class="md-ul">`;
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*[-*]\s+/, "");
        const taskMatch = itemText.match(/^\[([ xX])\]\s+(.*)$/);
        if (taskMatch) {
          const checkId = `${topicId}::${blockPrefix}::chk_${checkCounter++}`;
          html += `<li class="task-item"><input type="checkbox" data-check-id="${checkId}"><span>${renderInline(taskMatch[2])}</span></li>`;
        } else {
          html += `<li>${renderInline(itemText)}</li>`;
        }
        i++;
      }
      html += `</ul>`;
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const startNum = parseInt(line.trim().match(/^(\d+)\./)?.[1] || "1", 10);
      html += `<ol class="md-ol"${startNum > 1 ? ` start="${startNum}"` : ""}>`;
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*\d+\.\s+/, "");
        html += `<li>${renderInline(itemText)}</li>`;
        i++;
      }
      html += `</ol>`;
      continue;
    }

    // Paragraph (always consume at least 1 line so the loop can never stall on stray '|' lines)
    const pLines: string[] = [lines[i]];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*```/.test(lines[i]) &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i]);
      i++;
    }
    html += `<p class="md-p">${renderInline(pLines.join(" "))}</p>`;
  }

  return html;
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getParsedTopic(topicId: string): ParsedTopic | null {
  const meta = TOPICS.find((t) => t.id === topicId);
  if (!meta) return null;

  const localPrepDir = path.resolve(process.cwd(), "data", "int_prep");
  const parentPrepDir = path.resolve(process.cwd(), "..", "int_prep");
  const prepDir = fs.existsSync(localPrepDir) ? localPrepDir : parentPrepDir;
  const md = fs.readFileSync(path.join(prepDir, meta.file), "utf8");
  const lines = md.split(/\r?\n/);

  const sections: ParsedSection[] = [];
  let currentSection: ParsedSection = { id: "overview", title: "Overview", titleHtml: "Overview", subsections: [] };
  let currentSub: ParsedSubsection = { title: "", titleHtml: "", blocks: [] };
  let currentCardRaw: { uid: string; title: string; rawLines: string[] } | null = null;
  let buffer: string[] = [];
  let inFence = false;
  let skipToc = false;
  let qGlobalIdx = 0;

  const flushBuffer = () => {
    const text = buffer.join("\n").trim();
    buffer = [];
    if (!text) return;
    if (currentCardRaw) {
      currentCardRaw.rawLines.push(text);
    } else {
      const idx = currentSub.blocks.length;
      currentSub.blocks.push({
        type: "intro",
        html: renderMarkdownBlock(text, topicId, `${currentSection.id}_intro_${idx}`),
        searchText: text.toLowerCase()
      });
    }
  };

  const closeCard = () => {
    flushBuffer();
    if (!currentCardRaw) return;
    const raw = currentCardRaw.rawLines.join("\n");
    const conceptsMatch = raw.match(/^- \*\*Concepts Used:\*\*\s*(.+)$/m);
    const concepts = conceptsMatch
      ? conceptsMatch[1].split(/[,;]/).map((s) => s.trim().replace(/\.$/, "")).filter(Boolean)
      : [];

    let promptRaw = "";
    let answerRaw = raw;
    if (conceptsMatch) {
      const idx = raw.indexOf(conceptsMatch[0]);
      promptRaw = raw.slice(0, idx).trim();
      answerRaw = raw.slice(idx + conceptsMatch[0].length).trim();
    }

    currentSub.blocks.push({
      type: "question",
      uid: currentCardRaw.uid,
      titleHtml: renderInline(currentCardRaw.title),
      concepts,
      promptHtml: promptRaw ? renderMarkdownBlock(promptRaw, topicId, `${currentCardRaw.uid}_p`) : "",
      answerHtml: answerRaw ? renderMarkdownBlock(answerRaw, topicId, `${currentCardRaw.uid}_a`) : "",
      searchText: `${currentCardRaw.title} ${raw}`.toLowerCase()
    });
    currentCardRaw = null;
  };

  const closeSub = () => {
    closeCard();
    if (currentSub.title || currentSub.blocks.length > 0) {
      currentSection.subsections.push(currentSub);
    }
    currentSub = { title: "", titleHtml: "", blocks: [] };
  };

  const closeSection = () => {
    closeSub();
    if (currentSection.subsections.length > 0 || currentSection.id !== "overview") {
      sections.push(currentSection);
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      buffer.push(line);
      continue;
    }
    if (inFence) {
      buffer.push(line);
      continue;
    }

    if (line.startsWith("# ") && i < 5) {
      continue;
    }

    if (line.startsWith("## ")) {
      const heading = line.slice(3).trim();
      if (heading.toLowerCase() === "table of contents") {
        skipToc = true;
        continue;
      }
      skipToc = false;
      closeSection();
      currentSection = {
        id: slugify(heading),
        title: heading,
        titleHtml: renderInline(heading),
        subsections: []
      };
      continue;
    }

    if (skipToc) continue;

    if (line.startsWith("### ")) {
      closeSub();
      const subTitle = line.slice(4).trim();
      currentSub = { title: subTitle, titleHtml: renderInline(subTitle), blocks: [] };
      continue;
    }

    if (line.startsWith("#### ")) {
      closeCard();
      qGlobalIdx++;
      currentCardRaw = {
        uid: `${topicId}::q_${qGlobalIdx}`,
        title: line.slice(5).trim(),
        rawLines: []
      };
      continue;
    }

    buffer.push(line);
  }

  closeSection();

  return { meta, sections, totalQuestions: qGlobalIdx };
}
