export interface DiagramEntry {
  title: string;
  svg: string;
}

const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  sub = "",
  stroke = "var(--border)",
  fill = "var(--bg-muted)",
  titleColor = "var(--text)"
) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
  <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 4 : h / 2 + 4)}" text-anchor="middle" fill="${titleColor}" font-size="11.5" font-weight="600" font-family="var(--font-geist-sans), Inter, sans-serif">${title}</text>
  ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-geist-mono), monospace">${sub}</text>` : ""}
`;

const arrow = (x1: number, y1: number, x2: number, y2: number, label = "", color = "var(--text-muted)") => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - 5;
  return `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.4" marker-end="url(#arr)"/>
    ${label ? `<text x="${mx}" y="${my}" text-anchor="middle" fill="${color}" font-size="9" font-family="var(--font-geist-sans), Inter, sans-serif">${label}</text>` : ""}
  `;
};

const wrapSvg = (title: string, w: number, h: number, body: string): DiagramEntry => ({
  title,
  svg: `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
      </marker>
    </defs>
    ${body}
  </svg>`
});

export const DIAGRAMS: Record<string, DiagramEntry> = {
  js_memory: wrapSvg("JavaScript Stack (Primitives & Refs) vs Heap (Objects)", 680, 150, `
    ${box(20, 18, 250, 114, "", "", "var(--border)", "var(--bg-card)")}
    <text x="145" y="36" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">CALL STACK (LIFO)</text>
    ${box(40, 48, 210, 30, "let age = 25 (Primitive)", "Stored directly by value", "var(--border)")}
    ${box(40, 86, 210, 34, "const user = 0x004A", "Reference pointer", "var(--accent)")}
    ${arrow(250, 103, 390, 78, "points to", "var(--accent)")}
    ${box(390, 18, 270, 114, "", "", "var(--border)", "var(--bg-card)")}
    <text x="525" y="36" text-anchor="middle" fill="var(--purple)" font-size="11" font-weight="700">MEMORY HEAP</text>
    ${box(410, 50, 230, 66, "0x004A: { name: 'Harsh', role: 'dev' }", "Dynamic objects & closures", "var(--purple)")}
  `),
  js_event_loop: wrapSvg("JavaScript Event Loop: Microtasks Drain Before Macrotasks", 700, 175, `
    ${box(16, 22, 145, 130, "Call Stack", "Sync JS Frames", "var(--accent)")}
    ${arrow(161, 60, 225, 60, "async", "var(--text-muted)")}
    ${box(225, 22, 155, 68, "Web APIs / libuv", "fetch, timers, fs", "var(--border)")}
    ${arrow(380, 56, 445, 44, "Promise", "var(--success)")}
    ${arrow(380, 72, 445, 124, "Timer/IO", "var(--warning)")}
    ${box(445, 18, 235, 52, "Microtask Queue (Priority 1)", "Promise.then, queueMicrotask", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${box(445, 98, 235, 52, "Macrotask Queue (Priority 2)", "setTimeout, setInterval, I/O", "var(--warning)", "var(--warning-soft)", "var(--warning)")}
    ${arrow(445, 124, 161, 124, "1 per turn when Stack & Microtasks empty")}
  `),
  js_prototype: wrapSvg("JavaScript Prototype Chain Lookup", 680, 110, `
    ${box(15, 25, 145, 58, "dog (Instance)", "{ name: 'Rex' }", "var(--accent)")}
    ${arrow(160, 54, 200, 54, "[[Proto]]")}
    ${box(200, 25, 160, 58, "Animal.prototype", "{ speak() }", "var(--purple)")}
    ${arrow(360, 54, 400, 54, "[[Proto]]")}
    ${box(400, 25, 160, 58, "Object.prototype", "{ toString(), hasOwn }", "var(--border)")}
    ${arrow(560, 54, 600, 54)}
    ${box(600, 34, 65, 40, "null", "End", "var(--border)")}
  `),
  ts_pipeline: wrapSvg("TypeScript: Compile-Time Checks → Type Erasure → Runtime JS", 680, 120, `
    ${box(15, 24, 150, 72, "source.ts", "Interfaces, Generics, Types", "var(--accent)")}
    ${arrow(165, 60, 215, 60, "tsc")}
    ${box(215, 24, 170, 72, "Type Checker", "strictNullChecks & Narrowing", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${arrow(385, 60, 435, 60, "erase")}
    ${box(435, 24, 225, 72, "dist/source.js", "Clean JS (Zero runtime type overhead)", "var(--border)")}
  `),
  ts_narrowing: wrapSvg("TypeScript Control-Flow Narrowing (unknown → Safe Type)", 680, 120, `
    ${box(15, 30, 130, 58, "input: unknown", "Cannot access props", "var(--warning)")}
    ${arrow(145, 59, 195, 59, "Guard")}
    ${box(195, 24, 185, 70, "typeof / instanceof / zod", "Runtime validation check", "var(--accent)")}
    ${arrow(380, 59, 435, 40, "true")}
    ${arrow(380, 59, 435, 86, "false")}
    ${box(435, 14, 225, 42, "Narrowed: User", "Full autocomplete & safety", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${box(435, 66, 225, 42, "throw / return 400", "Safe early exit (never)", "var(--border)")}
  `),
  node_libuv: wrapSvg("Node.js libuv Event Loop Phases (nextTick & Microtasks Between Every Phase)", 700, 145, `
    ${box(10, 20, 102, 52, "1. Timers", "setTimeout", "var(--accent)")}
    ${arrow(112, 46, 126, 46)}
    ${box(126, 20, 102, 52, "2. Pending", "Deferred I/O", "var(--border)")}
    ${arrow(228, 46, 242, 46)}
    ${box(242, 20, 96, 52, "3. Idle", "Internal", "var(--border)")}
    ${arrow(338, 46, 352, 46)}
    ${box(352, 20, 110, 52, "4. Poll", "Network / fs I/O", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${arrow(462, 46, 476, 46)}
    ${box(476, 20, 104, 52, "5. Check", "setImmediate", "var(--purple)")}
    ${arrow(580, 46, 594, 46)}
    ${box(594, 20, 96, 52, "6. Close", "socket.close", "var(--border)")}
    ${box(140, 90, 420, 40, "Between EVERY phase: process.nextTick() → Promise Microtasks", "Drains completely before moving to next phase", "var(--warning)", "var(--warning-soft)", "var(--warning)")}
  `),
  node_streams: wrapSvg("Node.js Streams & stream.pipeline() With Backpressure", 680, 115, `
    ${box(15, 25, 165, 64, "Readable Stream", "fs.createReadStream (64KB)", "var(--accent)")}
    ${arrow(180, 57, 245, 57, "chunks")}
    ${box(245, 25, 175, 64, "Transform Stream", "zlib.createGzip()", "var(--purple)")}
    ${arrow(420, 57, 485, 57, "drain")}
    ${box(485, 25, 180, 64, "Writable Stream", "HTTP res / S3 / disk", "var(--success)")}
  `),
  express_mw: wrapSvg("Express Request Lifecycle & Error Middleware Flow", 700, 130, `
    ${box(10, 20, 95, 50, "Client req", "HTTP JSON", "var(--border)")}
    ${arrow(105, 45, 125, 45)}
    ${box(125, 20, 115, 50, "helmet / cors", "express.json()", "var(--accent)")}
    ${arrow(240, 45, 260, 45)}
    ${box(260, 20, 115, 50, "Auth & Zod", "requireAuth", "var(--purple)")}
    ${arrow(375, 45, 395, 45)}
    ${box(395, 20, 130, 50, "Controller", "Service → DB", "var(--success)")}
    ${arrow(525, 45, 550, 45)}
    ${box(550, 20, 135, 50, "res.json(200)", "Clean Response", "var(--border)")}
    ${arrow(317, 70, 317, 92, "next(err)", "var(--warning)")}
    ${box(210, 92, 330, 32, "Error Middleware: (err, req, res, next) → 4xx/5xx JSON", "", "var(--warning)", "var(--warning-soft)", "var(--warning)")}
  `),
  db_btree: wrapSvg("SQL B-Tree Index Lookup O(log N) vs Sequential Scan O(N)", 680, 145, `
    ${box(240, 12, 200, 34, "Root Node [ 1000 | 5000 ]", "", "var(--accent)")}
    ${arrow(290, 46, 150, 66)}
    ${arrow(390, 46, 530, 66)}
    ${box(55, 66, 190, 32, "Branch [ 100 | 500 ]", "", "var(--border)")}
    ${box(435, 66, 190, 32, "Branch [ 6000 | 9000 ]", "", "var(--border)")}
    ${arrow(150, 98, 150, 112)}
    ${box(25, 112, 250, 26, "Leaf Pages → Direct Row Pointer (1ms)", "", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${box(360, 112, 290, 26, "Without Index: Seq Scan reads ALL pages (2000ms)", "", "var(--warning)", "var(--warning-soft)", "var(--warning)")}
  `),
  db_scaling: wrapSvg("Database Connection Pooling (PgBouncer) + Primary / Read Replicas", 680, 145, `
    ${box(15, 22, 135, 100, "20 App Pods", "200 total conns", "var(--accent)")}
    ${arrow(150, 72, 200, 72, "pool")}
    ${box(200, 32, 145, 80, "PgBouncer", "Multiplexes to 30", "var(--purple)")}
    ${arrow(345, 55, 425, 40, "Writes")}
    ${arrow(345, 88, 425, 104, "Reads")}
    ${box(425, 16, 235, 48, "Primary DB (Leader)", "INSERT / UPDATE / DELETE", "var(--success)")}
    ${box(425, 82, 235, 48, "Read Replicas (x3)", "SELECT dashboards & feeds", "var(--border)")}
    ${arrow(542, 64, 542, 82, "WAL Sync")}
  `),
  db_deadlock: wrapSvg("Deadlock Prevention via Canonical Lock Ordering", 680, 125, `
    ${box(15, 16, 305, 92, "", "", "var(--warning)")}
    <text x="167" y="34" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="700">BAD: Unordered Locks (Deadlock!)</text>
    ${box(30, 44, 275, 24, "Tx1: Lock Acc B → Wait for Acc A", "", "var(--border)")}
    ${box(30, 74, 275, 24, "Tx2: Lock Acc A → Wait for Acc B", "", "var(--border)")}
    ${box(360, 16, 305, 92, "", "", "var(--success)")}
    <text x="512" y="34" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">GOOD: Sorted ID Order (Zero Deadlocks)</text>
    ${box(375, 44, 275, 24, "Tx1: Lock min(A,B) → Lock max(A,B)", "", "var(--border)")}
    ${box(375, 74, 275, 24, "Tx2: Lock min(A,B) → Waits cleanly", "", "var(--border)")}
  `),
  nosql_models: wrapSvg("NoSQL Models: MongoDB Document vs DynamoDB Partition/Sort Key", 680, 130, `
    ${box(15, 16, 310, 98, "", "", "var(--success)")}
    <text x="170" y="34" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">MongoDB (Document / BSON)</text>
    ${box(30, 44, 280, 58, "{ _id: 'ord_1', items: [ { sku, qty } ] }", "Embed bounded data; Reference unbounded (16MB cap)", "var(--border)")}
    ${box(355, 16, 310, 98, "", "", "var(--accent)")}
    <text x="510" y="34" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">DynamoDB (PK Hash + SK Sort)</text>
    ${box(370, 44, 280, 58, "PK: 'USER#123' | SK: 'ORDER#2026-12'", "Query(PK) in <10ms; NEVER Scan() in APIs", "var(--border)")}
  `),
  redis_cache: wrapSvg("Redis Cache-Aside Pattern (Hit vs Miss + Jitter TTL)", 680, 135, `
    ${box(15, 40, 115, 52, "Backend API", "GET /user/42", "var(--accent)")}
    ${arrow(130, 55, 200, 38, "1. GET")}
    ${box(200, 14, 175, 48, "Redis (RAM ~0.5ms)", "Hit → return immediately", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${arrow(130, 76, 200, 95, "2. Miss")}
    ${box(200, 74, 175, 48, "PostgreSQL (Disk ~10ms)", "Query source of truth", "var(--border)")}
    ${arrow(375, 98, 455, 66, "3. SET EX + jitter")}
    ${box(455, 36, 210, 56, "Write Path: Update DB → DEL key", "Never leave stale data forever", "var(--purple)")}
  `),
  vector_rag: wrapSvg("Vector DB Hybrid RAG Pipeline (BM25 + HNSW + Pre-Filter ACL + Rerank)", 700, 135, `
    ${box(10, 32, 105, 66, "User Query", "+ org_id / ACL", "var(--accent)")}
    ${arrow(115, 65, 145, 65)}
    ${box(145, 16, 155, 44, "Vector HNSW", "Cosine Similarity", "var(--purple)")}
    ${box(145, 72, 155, 44, "Keyword BM25", "Exact IDs / SKUs", "var(--border)")}
    ${arrow(300, 38, 345, 58)}
    ${arrow(300, 94, 345, 72)}
    ${box(345, 32, 115, 66, "RRF + Rerank", "Top 40 → Top 5", "var(--success)")}
    ${arrow(460, 65, 495, 65)}
    ${box(495, 32, 190, 66, "LLM + SSE Stream", "Grounded Answer + Citations", "var(--warning)")}
  `),
  sd_evolution: wrapSvg("Production Architecture: CDN → L7 LB → Stateless API → Cache + DB + Queue", 700, 150, `
    ${box(10, 48, 85, 52, "Client", "Web / App", "var(--border)")}
    ${arrow(95, 74, 120, 74)}
    ${box(120, 48, 95, 52, "CDN + WAF", "Edge Cache", "var(--accent)")}
    ${arrow(215, 74, 240, 74)}
    ${box(240, 48, 95, 52, "L7 LB", "TLS + Route", "var(--purple)")}
    ${arrow(335, 74, 365, 74)}
    ${box(365, 40, 125, 68, "Stateless APIs", "Auto-scaling Pods", "var(--success)")}
    ${arrow(490, 52, 535, 32)}
    ${arrow(490, 74, 535, 74)}
    ${arrow(490, 96, 535, 118)}
    ${box(535, 12, 155, 36, "Redis (Cache + RL)", "", "var(--warning)")}
    ${box(535, 56, 155, 36, "Primary + Replicas", "", "var(--accent)")}
    ${box(535, 100, 155, 36, "Queue → Workers", "", "var(--purple)")}
  `),
  sd_consistent_hash: wrapSvg("Consistent Hashing Ring (Only 1/N Keys Move When a Node Changes)", 680, 145, `
    <circle cx="170" cy="74" r="56" fill="none" stroke="var(--border)" stroke-width="2"/>
    <circle cx="170" cy="18" r="7" fill="var(--accent)"/>
    <text x="170" y="10" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="600">Node A</text>
    <circle cx="226" cy="74" r="7" fill="var(--success)"/>
    <text x="255" y="77" text-anchor="middle" fill="var(--success)" font-size="9.5" font-weight="600">Node B</text>
    <circle cx="130" cy="116" r="7" fill="var(--purple)"/>
    <text x="102" y="132" text-anchor="middle" fill="var(--purple)" font-size="9.5" font-weight="600">Node C</text>
    ${box(310, 22, 350, 104, "Why Virtual Nodes Matter", "Each server gets 100+ points on the ring → even load & minimal key movement", "var(--border)")}
  `),
  sd_outbox: wrapSvg("Transactional Outbox Pattern (Solving Dual-Write Drift)", 680, 125, `
    ${box(15, 22, 230, 80, "1. Single ACID DB Transaction", "INSERT order + INSERT outbox_event", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${arrow(245, 62, 305, 62, "Poll / CDC")}
    ${box(305, 28, 145, 68, "2. Outbox Relay", "Retries until ACKed", "var(--accent)")}
    ${arrow(450, 62, 505, 62, "Publish")}
    ${box(505, 28, 160, 68, "3. Kafka / Queue", "Email, Billing, Analytics", "var(--purple)")}
  `),
  sd_ai_security: wrapSvg("AI Backend Guardrails: Auth in Code, PII Scrubbing, Token Budgets", 700, 125, `
    ${box(10, 28, 120, 68, "User Prompt", "Untrusted Input", "var(--warning)")}
    ${arrow(130, 62, 160, 62)}
    ${box(160, 28, 155, 68, "Gateway Guards", "TPM Limit + PII Redact", "var(--accent)")}
    ${arrow(315, 62, 345, 62)}
    ${box(345, 28, 160, 68, "LLM + ACL RAG", "No auth logic in prompt!", "var(--purple)")}
    ${arrow(505, 62, 535, 62)}
    ${box(535, 28, 155, 68, "Zod + HITL Check", "Safe Output / Tool Call", "var(--success)")}
  `),
  cn_handshake: wrapSvg("Network Connection Setup: DNS → TCP 3-Way Handshake → TLS 1.3", 700, 130, `
    ${box(10, 24, 150, 80, "1. DNS Lookup", "Browser → Resolver → Auth NS", "var(--border)")}
    ${arrow(160, 64, 190, 64)}
    ${box(190, 24, 170, 80, "2. TCP 3-Way (1 RTT)", "SYN → SYN-ACK → ACK", "var(--accent)")}
    ${arrow(360, 64, 390, 64)}
    ${box(390, 24, 175, 80, "3. TLS 1.3 (1 RTT)", "Cert Verify + Session Key", "var(--success)")}
    ${arrow(565, 64, 595, 64)}
    ${box(595, 24, 95, 80, "4. HTTPS", "Encrypted", "var(--purple)")}
  `),
  cn_vpc: wrapSvg("Cloud VPC Network Isolation: Public vs Private Subnets", 680, 145, `
    ${box(15, 16, 195, 112, "Public Subnet", "ALB + NAT Gateway (Public IP)", "var(--accent)")}
    ${arrow(210, 56, 250, 56, "443→3000")}
    ${box(250, 16, 200, 112, "Private App Subnet", "Node/API Containers (No Public IP)", "var(--success)")}
    ${arrow(450, 72, 490, 72, "5432/6379")}
    ${box(490, 16, 175, 112, "Private DB Subnet", "Postgres + Redis (Zero Internet)", "var(--purple)")}
  `),
  os_memory: wrapSvg("OS Process Virtual Memory Layout (Text, Data, Heap ↑, Stack ↓)", 680, 135, `
    ${box(20, 25, 140, 82, "Text (Code)", "Read-only machine code", "var(--border)")}
    ${arrow(160, 66, 180, 66)}
    ${box(180, 25, 135, 82, "Data / BSS", "Globals & Statics", "var(--border)")}
    ${arrow(315, 66, 335, 66)}
    ${box(335, 25, 155, 82, "Heap (grows →)", "Objects, Closures, GC", "var(--purple)")}
    ${box(515, 25, 150, 82, "Stack (← grows)", "Call Frames & Locals", "var(--accent)")}
  `),
  os_epoll: wrapSvg("OS I/O Multiplexing: How epoll / kqueue Powers Node.js & Nginx", 680, 130, `
    ${box(15, 16, 150, 28, "Socket fd 4 (Idle)", "", "var(--border)")}
    ${box(15, 50, 150, 28, "Socket fd 5 (Ready!)", "", "var(--success)", "var(--success-soft)", "var(--success)")}
    ${box(15, 84, 150, 28, "Socket fd 9000 (Idle)", "", "var(--border)")}
    ${arrow(165, 64, 240, 64, "watches 10k FDs")}
    ${box(240, 24, 195, 80, "Kernel epoll / kqueue", "O(1) returns ONLY ready FDs", "var(--accent)")}
    ${arrow(435, 64, 485, 64, "wake")}
    ${box(485, 24, 180, 80, "1 Event Loop Thread", "Handles 10k+ connections", "var(--purple)")}
  `),
  be_security: wrapSvg("Defense-in-Depth Backend Security Layers", 700, 120, `
    ${box(10, 25, 120, 70, "1. Edge WAF", "DDoS & Rate Limit", "var(--warning)")}
    ${arrow(130, 60, 155, 60)}
    ${box(155, 25, 125, 70, "2. AuthN / AuthZ", "JWT/Cookie + IDOR", "var(--accent)")}
    ${arrow(280, 60, 305, 60)}
    ${box(305, 25, 125, 70, "3. Input Validation", "Zod + Size Caps", "var(--purple)")}
    ${arrow(430, 60, 455, 60)}
    ${box(455, 25, 115, 70, "4. Parameterized", "SQL $1 + RLS", "var(--success)")}
    ${arrow(570, 60, 595, 60)}
    ${box(595, 25, 95, 70, "5. Audit Log", "PII Redacted", "var(--border)")}
  `),
  dsa_patterns: wrapSvg("DSA Pattern Recognition Map (Input Clue → Pattern)", 700, 145, `
    ${box(10, 16, 160, 52, "Sorted Array?", "Binary Search / Two Ptrs", "var(--accent)")}
    ${box(185, 16, 165, 52, "Subarray / Substring?", "Sliding Window / Prefix", "var(--success)")}
    ${box(365, 16, 155, 52, "Next Greater / Pairs?", "Stack / Monotonic Stack", "var(--purple)")}
    ${box(535, 16, 155, 52, "Top K / Streaming Min?", "Heap (heapq)", "var(--warning)")}
    ${box(10, 80, 215, 52, "Fast O(1) Lookup / Freq?", "dict / set / Counter", "var(--border)")}
    ${box(240, 80, 220, 52, "Grid / Dependencies / Tree?", "DFS (Rec) / BFS (deque)", "var(--accent)")}
    ${box(475, 80, 215, 52, "All Combos / Choices?", "Backtracking / 1D DP", "var(--success)")}
  `)
};

export function getSectionDiagram(topicId: string, secId: string, secTitle: string): DiagramEntry | null {
  const t = `${secId} ${secTitle}`.toLowerCase();
  if (topicId === "javascript") {
    if (t.includes("1.1") || t.includes("foundation")) return DIAGRAMS.js_memory;
    if (t.includes("1.5") || t.includes("event loop") || t.includes("2.4")) return DIAGRAMS.js_event_loop;
    if (t.includes("1.4") || t.includes("prototype")) return DIAGRAMS.js_prototype;
  }
  if (topicId === "typescript") {
    if (t.includes("1.1") || t.includes("mental model")) return DIAGRAMS.ts_pipeline;
    if (t.includes("1.2") || t.includes("narrowing")) return DIAGRAMS.ts_narrowing;
  }
  if (topicId === "nodejs") {
    if (t.includes("1.2") || t.includes("internals")) return DIAGRAMS.node_libuv;
    if (t.includes("3.1") || t.includes("core building")) return DIAGRAMS.node_streams;
    if (t.includes("1.3") || t.includes("express.js core")) return DIAGRAMS.express_mw;
  }
  if (topicId === "databases") {
    if (t.includes("part 1") || t.includes("sql")) return DIAGRAMS.db_btree;
    if (t.includes("part 2") || t.includes("nosql")) return DIAGRAMS.nosql_models;
    if (t.includes("part 3") || t.includes("redis")) return DIAGRAMS.redis_cache;
    if (t.includes("part 4") || t.includes("vector")) return DIAGRAMS.vector_rag;
  }
  if (topicId === "system-design") {
    if (t.includes("level 1")) return DIAGRAMS.sd_evolution;
    if (t.includes("level 2")) return DIAGRAMS.sd_consistent_hash;
    if (t.includes("level 3")) return DIAGRAMS.sd_outbox;
    if (t.includes("level 5") || t.includes("ai-era")) return DIAGRAMS.sd_ai_security;
  }
  if (topicId === "backend") {
    if (t.includes("part 2") || t.includes("database")) return DIAGRAMS.db_scaling;
    if (t.includes("part 3") || t.includes("caching")) return DIAGRAMS.redis_cache;
    if (t.includes("part 4") || t.includes("security")) return DIAGRAMS.be_security;
    if (t.includes("part 5") || t.includes("cloud")) return DIAGRAMS.cn_vpc;
  }
  if (topicId === "cn-os") {
    if (t.includes("part 1") || t.includes("networks")) return DIAGRAMS.cn_handshake;
    if (t.includes("part 2") || t.includes("operating")) return DIAGRAMS.os_memory;
  }
  if (topicId === "dsa") {
    if (t.includes("phase 1") || t.includes("linear")) return DIAGRAMS.dsa_patterns;
  }
  return null;
}

export function getSubsectionDiagram(topicId: string, subTitle: string): DiagramEntry | null {
  const s = subTitle.toLowerCase();
  if (topicId === "databases") {
    if (s.includes("1.4") || s.includes("sql & postgresql real-world")) return DIAGRAMS.db_deadlock;
    if (s.includes("1.2") || s.includes("practical sql")) return DIAGRAMS.db_scaling;
  }
  if (topicId === "cn-os") {
    if (s.includes("step 6") && s.includes("file systems")) return DIAGRAMS.os_epoll;
    if (s.includes("step 6") && s.includes("proxies")) return DIAGRAMS.cn_vpc;
  }
  if (topicId === "system-design") {
    if (s.includes("5.1") || s.includes("ai building")) return DIAGRAMS.vector_rag;
  }
  return null;
}
