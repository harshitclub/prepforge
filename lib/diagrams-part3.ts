import { ArchitectureDiagram, dBox, dArrow, dLabel, dWrapSvg } from "./diagram-helpers";

export const DIAGRAMS_PART_3: ArchitectureDiagram[] = [
  {
    id: "load-balancer",
    number: 21,
    category: "System Design",
    color: "cyan",
    title: "Load Balancer (L4 vs L7) & Health Checks",
    subtitle: "Distributing traffic across healthy servers at transport vs application layers",
    svg: dWrapSvg(
      740,
      260,
      `
      ${dBox(20, 96, 95, 56, "Client", "HTTPS Request", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      ${dBox(175, 28, 155, 56, "L4 Load Balancer", "TCP/UDP (IP + Port)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(175, 154, 155, 56, "L7 Load Balancer", "HTTP (/api, TLS, Host)", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      ${dBox(480, 20, 160, 50, "App Server 1", "200 OK (Healthy)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(480, 96, 160, 50, "App Server 2", "200 OK (Healthy)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(480, 172, 160, 50, "App Server 3", "503 Timeout (Dead)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(115, 112, 175, 62, "Fast L4", "var(--c-blue)")}
      ${dArrow(115, 136, 175, 178, "Smart L7", "var(--c-cyan)")}

      ${dArrow(330, 52, 480, 44, "TCP Packet Forward", "var(--c-blue)")}
      ${dArrow(330, 174, 480, 122, "Route /api/v1", "var(--c-cyan)")}

      <line x1="330" y1="196" x2="480" y2="196" stroke="var(--c-red)" stroke-width="1.6" stroke-dasharray="5,4"/>
      ${dLabel(405, 188, "GET /health -> Skip", "var(--c-red)", 9.5)}

      ${dLabel(370, 246, "Active health checks evict failing nodes until consecutive 200 OK probes pass", "var(--text-muted)", 10)}
      `
    ),
    steps: [
      "1. Client sends an incoming network request toward the service's public VIP (Virtual IP).",
      "2. An L4 load balancer inspects only IP addresses and TCP/UDP ports, forwarding packets at line rate without decrypting TLS.",
      "3. An L7 load balancer terminates TLS, parses HTTP headers, cookies, and URL paths, and routes intelligently (e.g., /api vs /static).",
      "4. Periodic health checks probe each backend; any server failing consecutive checks is automatically removed from the active pool."
    ],
    explanation:
      "Think of an **L4 Load Balancer** as a highway tollbooth operator who only looks at license plates and directs cars to open lanes as fast as possible, never opening the trunk. An **L7 Load Balancer**, by contrast, is a hotel concierge who reads your reservation, checks what room type you booked, and escorts you to the exact wing you need.\n\nAt the transport layer (`L4`), routing decisions happen on the 5-tuple `(src_ip, src_port, dst_ip, dst_port, protocol)` with minimal CPU overhead. At the application layer (`L7`), the proxy terminates `TLS`, buffers HTTP requests, and supports path-based routing, rate limiting, and header injection—while continuous `GET /health` probes ensure traffic never hits a crashed instance.",
    keyTakeaway: "Choose L4 for raw packet throughput and L7 when you need TLS termination, path-based routing, and HTTP-aware resilience."
  },
  {
    id: "consistent-hashing",
    number: 22,
    category: "System Design",
    color: "blue",
    title: "Consistent Hashing Ring (With Virtual Nodes)",
    subtitle: "Minimizing key redistribution when cache or database nodes join or leave",
    svg: dWrapSvg(
      740,
      270,
      `
      <circle cx="195" cy="136" r="88" fill="none" stroke="var(--c-blue)" stroke-width="2.5"/>
      ${dLabel(195, 132, "Hash Ring", "var(--text)", 12)}
      ${dLabel(195, 148, "0 .. 2^32 - 1", "var(--text-muted)", 9.5)}

      <circle cx="195" cy="48" r="7" fill="var(--c-blue)"/>
      ${dLabel(195, 32, "Node A #1", "var(--c-blue)", 10)}

      <circle cx="271" cy="92" r="7" fill="var(--c-green)"/>
      ${dLabel(286, 95, "Node B #1", "var(--c-green)", 10, "start")}

      <circle cx="271" cy="180" r="7" fill="var(--c-orange)"/>
      ${dLabel(286, 184, "Node C #1", "var(--c-orange)", 10, "start")}

      <circle cx="195" cy="224" r="7" fill="var(--c-blue)"/>
      ${dLabel(195, 246, "Node A #2", "var(--c-blue)", 10)}

      <circle cx="119" cy="180" r="7" fill="var(--c-orange)"/>
      ${dLabel(104, 184, "Node C #2", "var(--c-orange)", 10, "end")}

      <circle cx="119" cy="92" r="7" fill="var(--c-green)"/>
      ${dLabel(104, 95, "Node B #2", "var(--c-green)", 10, "end")}

      <circle cx="239" cy="60" r="5" fill="var(--c-yellow)" stroke="var(--text)" stroke-width="1"/>
      ${dLabel(252, 50, "Key K1 -> B #1", "var(--c-yellow)", 9.5, "start")}

      ${dBox(395, 26, 320, 60, "1. Hash Keys &amp; Virtual Nodes", "hash(key) &amp; hash(node#v) map to ring", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(395, 104, 320, 60, "2. Clockwise Lookup", "Walk clockwise to first vNode (O(log V))", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(395, 182, 320, 60, "3. Minimal Key Movement", "Adding/removing 1 node moves ~1/N keys", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      `
    ),
    steps: [
      "1. Map the hash space (0 to 2^32 - 1) onto a circular ring.",
      "2. Place each physical server onto multiple positions on the ring using virtual nodes (e.g., Node A #1, Node A #2).",
      "3. Hash an incoming key onto the ring and walk clockwise until hitting the first virtual node.",
      "4. When a server is added or removed, only the keys between it and its counter-clockwise neighbor are reassigned."
    ],
    explanation:
      "Imagine a circular clock face where seats are reserved for different cashiers, and each customer walks in at a random minute mark and goes clockwise to the next available cashier. If one cashier goes on break, only the customers in their immediate slice shift to the next seat—everyone else stays put.\n\nUnlike naive `hash(key) % N`, which reshuffles nearly 100% of keys whenever `N` changes, **Consistent Hashing** bounds key movement to roughly `1/N`. Adding **virtual nodes** (`vNodes`) spreads each physical machine across dozens of ring points, preventing hot-spots and balancing uneven hardware capacities.",
    keyTakeaway: "Consistent hashing with virtual nodes keeps cache hit rates high and data migrations tiny when cluster size changes."
  },
  {
    id: "queue-vs-kafka",
    number: 23,
    category: "System Design",
    color: "orange",
    title: "Message Queue vs Pub/Sub Event Stream (Kafka)",
    subtitle: "Comparing destructive work-distribution queues against replayable append-only logs",
    svg: dWrapSvg(
      740,
      270,
      `
      ${dLabel(20, 24, "1. MESSAGE QUEUE (Competing Consumers - Delete on Ack)", "var(--c-orange)", 10.5, "start")}
      ${dBox(20, 38, 115, 54, "Producer", "Job Payload", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(190, 38, 200, 54, "Queue: [M3][M2][M1]", "FIFO / Delete on Ack", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(455, 26, 130, 34, "Worker A (M1)", "", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(455, 70, 130, 34, "Worker B (M2)", "", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(608, 38, 112, 54, "1x Delivery", "Gone after ack", "var(--border)", "var(--bg-muted)", "var(--text-secondary)")}

      ${dArrow(135, 65, 190, 65, "Push", "var(--c-orange)")}
      ${dArrow(390, 55, 455, 43, "", "var(--c-green)")}
      ${dArrow(390, 75, 455, 87, "", "var(--c-green)")}

      <line x1="20" y1="126" x2="720" y2="126" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="6,4"/>

      ${dLabel(20, 152, "2. KAFKA EVENT STREAM (Append-Only Log - Replayable Offsets)", "var(--c-blue)", 10.5, "start")}
      ${dBox(20, 166, 115, 54, "Producer", "Domain Event", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(190, 166, 200, 54, "Topic Log: [0][1][2][3]", "Retained on Disk", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(455, 154, 130, 34, "Billing (offset 3)", "", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(455, 198, 130, 34, "Analytics (offset 1)", "", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(608, 166, 112, 54, "N-Way Read", "Replay anytime", "var(--border)", "var(--bg-muted)", "var(--text-secondary)")}

      ${dArrow(135, 193, 190, 193, "Append", "var(--c-blue)")}
      ${dArrow(390, 183, 455, 171, "", "var(--c-cyan)")}
      ${dArrow(390, 203, 455, 215, "", "var(--c-indigo)")}

      ${dLabel(370, 254, "Queues scale task execution; event logs decouple independent downstream readers", "var(--text-muted)", 10)}
      `
    ),
    steps: [
      "1. In a traditional message queue, producers push tasks and competing workers pull them so each message is processed once.",
      "2. Once a worker acknowledges completion, the queue deletes the message permanently.",
      "3. In Kafka, producers append immutable events to a partitioned log retained on disk for days or forever.",
      "4. Multiple consumer groups track their own independent offsets, allowing parallel consumption and full historical replay."
    ],
    explanation:
      "A **Message Queue** works like a kitchen ticket rail: once a chef grabs a ticket and cooks the dish, the ticket is thrown in the trash. An **Event Stream (Kafka)** is like a public ledger book: every transaction is written in ink at the bottom, and Billing, Fraud, and Analytics can each read through the pages at their own pace.\n\nUse a queue (`SQS`, `RabbitMQ`) for asynchronous job execution where you want competing workers and per-message `ack/nack`. Use an event log (`Kafka`, `Redpanda`) when multiple services need the same stream of facts, strict partition ordering, or the ability to rewind `consumer_offset` and reprocess past events.",
    keyTakeaway: "Queues delete messages after one worker finishes them; Kafka retains an append-only log so many consumers can read and replay independently."
  },
  {
    id: "outbox-cdc",
    number: 24,
    category: "System Design",
    color: "green",
    title: "Transactional Outbox + CDC Pattern",
    subtitle: "Guaranteeing atomic database writes and reliable event publishing without dual-writes",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(20, 88, 120, 62, "Order Service", "POST /orders", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="195" y="24" width="185" height="194" rx="8" fill="none" stroke="var(--c-green)" stroke-width="1.6" stroke-dasharray="5,4"/>
      ${dLabel(287, 42, "Single ACID Transaction", "var(--c-green)", 10.5)}
      ${dBox(210, 56, 155, 56, "orders table", "INSERT order #42", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(210, 140, 155, 56, "outbox table", "INSERT event_id", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(435, 34, 285, 58, "Avoid Dual-Write Pitfall", "DB commit + Kafka publish can split-brain", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dBox(435, 140, 130, 56, "CDC (Debezium)", "Tails DB WAL Log", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(610, 140, 110, 56, "Kafka Topic", "At-least-once", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dArrow(140, 119, 195, 119, "BEGIN..COMMIT", "var(--c-green)")}
      ${dArrow(365, 168, 435, 168, "WAL", "var(--c-orange)")}
      ${dArrow(565, 168, 610, 168, "Publish", "var(--c-purple)")}

      ${dLabel(370, 246, "Consumers deduplicate using event_id (idempotency) for effectively-once processing", "var(--text-muted)", 10)}
      `
    ),
    steps: [
      "1. The service opens a single local ACID database transaction.",
      "2. It writes the business entity (e.g., orders) and the outbound event record (outbox) together, then commits.",
      "3. A Change Data Capture (CDC) connector tails the database's Write-Ahead Log (WAL) to stream new outbox rows.",
      "4. CDC publishes the events to Kafka with at-least-once delivery, while consumers deduplicate via event_id."
    ],
    explanation:
      "Writing to a database and publishing to Kafka in two separate network calls is a classic trap: if the server crashes right after the database commit, the event vanishes forever. The **Transactional Outbox** solves this like putting a stamped letter in your own mailbox inside your house—you either lock the door with the letter inside, or you don't.\n\nBecause both the `orders` row and the `outbox` row live in the same relational database, a single `COMMIT` guarantees all-or-nothing atomicity. A `CDC` tool like Debezium reads the database's binary `WAL` asynchronously and forwards every committed outbox entry to `Kafka`, eliminating distributed two-phase commits (`2PC`) while ensuring zero lost events.",
    keyTakeaway: "Write business state and outbox events in one ACID transaction, then let CDC tail the WAL to publish reliably."
  },
  {
    id: "circuit-breaker",
    number: 25,
    category: "System Design",
    color: "red",
    title: "Circuit Breaker State Machine (Closed, Open, Half-Open)",
    subtitle: "Stopping cascading failures by failing fast when a downstream dependency degrades",
    svg: dWrapSvg(
      740,
      270,
      `
      ${dBox(35, 42, 185, 66, "CLOSED (Normal)", "Requests pass; count errors", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(500, 42, 200, 66, "OPEN (Fail Fast)", "Reject immediately / fallback", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(265, 176, 210, 66, "HALF-OPEN (Probe)", "Allow limited test requests", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}

      ${dArrow(220, 75, 500, 75, "Error rate &gt; threshold (e.g. 50%)", "var(--c-red)")}

      ${dArrow(615, 108, 475, 204, "", "var(--c-yellow)")}
      ${dLabel(575, 172, "Cooldown timer expires", "var(--c-yellow)", 9.5, "start")}

      ${dArrow(435, 176, 535, 108, "", "var(--c-red)")}
      ${dLabel(468, 134, "Probe fails", "var(--c-red)", 9.5, "end")}

      ${dArrow(265, 204, 125, 108, "", "var(--c-green)")}
      ${dLabel(172, 174, "Probes succeed", "var(--c-green)", 9.5, "end")}
      `
    ),
    steps: [
      "1. In CLOSED state, traffic flows normally to the downstream service while a sliding window tracks error rates and timeouts.",
      "2. When failures cross a threshold, the breaker trips to OPEN, immediately returning fallbacks or 503 errors without calling the dependency.",
      "3. After a cooldown timeout, the breaker enters HALF-OPEN and permits a few canary probe requests through.",
      "4. If probes succeed, the breaker resets to CLOSED; if any probe fails, it snaps back to OPEN and restarts the cooldown."
    ],
    explanation:
      "An electrical circuit breaker in your home sacrifices power to one overloaded outlet so the wires behind your walls don't catch fire. In distributed systems, a **Circuit Breaker** protects upstream services from exhausting all their threads waiting on a stalled downstream API.\n\nInstead of letting thousands of callers hang for 30-second timeouts, the state machine monitors a rolling window in `CLOSED` mode. Once the failure ratio trips the threshold, `OPEN` mode sheds load instantly—giving the struggling database or service breathing room to recover before `HALF-OPEN` safely tests the waters.",
    keyTakeaway: "Failing fast in the OPEN state prevents thread-pool exhaustion and cascading outages across microservices."
  },
  {
    id: "user-kernel-space",
    number: 26,
    category: "OS & AI / ML",
    color: "indigo",
    title: "User Space vs Kernel Space & System Calls",
    subtitle: "How the CPU enforces privilege boundaries and transitions safely via syscalls",
    svg: dWrapSvg(
      740,
      270,
      `
      <rect x="20" y="16" width="700" height="96" rx="8" fill="var(--c-indigo-soft)" stroke="var(--c-indigo)" stroke-width="1.5"/>
      ${dLabel(34, 34, "USER SPACE (Ring 3 - Restricted Memory &amp; CPU)", "var(--c-indigo)", 10.5, "start")}

      ${dBox(40, 48, 165, 50, "Application Code", "read(fd, buf, 4096)", "var(--c-blue)", "var(--bg-card)", "var(--c-blue)")}
      ${dBox(285, 48, 165, 50, "libc / Runtime", "Sets syscall # &amp; regs", "var(--c-indigo)", "var(--bg-card)", "var(--c-indigo)")}
      ${dBox(530, 48, 165, 50, "App Resumes", "Bytes ready in buf", "var(--c-green)", "var(--bg-card)", "var(--c-green)")}

      <line x1="20" y1="132" x2="720" y2="132" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="6,4"/>
      ${dLabel(150, 127, "Hardware Privilege Boundary (Ring 3 &lt;-&gt; Ring 0)", "var(--text-muted)", 9.5)}

      <rect x="20" y="152" width="700" height="102" rx="8" fill="var(--c-purple-soft)" stroke="var(--c-purple)" stroke-width="1.5"/>
      ${dLabel(34, 170, "KERNEL SPACE (Ring 0 - Full Hardware &amp; Driver Access)", "var(--c-purple)", 10.5, "start")}

      ${dBox(40, 184, 165, 54, "MMU &amp; Trap Guard", "Blocks direct HW access", "var(--c-red)", "var(--bg-card)", "var(--c-red)")}
      ${dBox(285, 184, 165, 54, "Syscall Dispatcher", "sys_read() validation", "var(--c-purple)", "var(--bg-card)", "var(--c-purple)")}
      ${dBox(530, 184, 165, 54, "VFS &amp; Disk Driver", "Page cache / DMA I/O", "var(--c-orange)", "var(--bg-card)", "var(--c-orange)")}

      ${dArrow(205, 73, 285, 73, "Call", "var(--c-indigo)")}
      ${dArrow(367, 98, 367, 184, "", "var(--c-purple)")}
      ${dLabel(418, 146, "SYSCALL trap", "var(--c-purple)", 9.5)}
      ${dArrow(450, 211, 530, 211, "I/O", "var(--c-orange)")}
      ${dArrow(612, 184, 612, 98, "", "var(--c-green)")}
      ${dLabel(648, 146, "SYSRET", "var(--c-green)", 9.5)}
      `
    ),
    steps: [
      "1. Application code runs in unprivileged User Space (Ring 3) and cannot touch disk controllers or other processes' memory.",
      "2. Calling read() invokes a libc wrapper that loads the syscall number and arguments into CPU registers.",
      "3. The CPU executes a SYSCALL instruction, switching to Kernel Space (Ring 0) and jumping to the kernel's syscall table.",
      "4. The kernel validates permissions, fetches data via VFS/drivers, copies bytes back, and returns to Ring 3 via SYSRET."
    ],
    explanation:
      "User Space is like a bank lobby where customers fill out withdrawal slips, while Kernel Space is the armored vault behind bulletproof glass. No matter how buggy or malicious a customer app is, it cannot walk into the vault and grab hardware directly.\n\nWhen your program calls `read()` or `socket()`, `libc` places the syscall ID into a CPU register (`rax`) and triggers the `SYSCALL` instruction. That mode switch elevates privileges from unprivileged `Ring 3` (apps) to `Ring 0` (the OS kernel), lets the kernel validate pointers and perform fast `DMA` (direct memory-to-device) I/O, and then drops back to `Ring 3` via `SYSRET`—which is why excessive syscalls carry measurable context-switch overhead.",
    keyTakeaway: "System calls are the controlled hardware gate between unprivileged Ring 3 apps and privileged Ring 0 kernel drivers."
  },
  {
    id: "virtual-memory-tlb",
    number: 27,
    category: "OS & AI / ML",
    color: "pink",
    title: "Virtual Memory, Page Tables & TLB",
    subtitle: "How the MMU translates per-process virtual addresses into physical RAM frames",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(20, 86, 135, 64, "CPU Core", "VPN | Offset (64-bit)", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}

      ${dBox(235, 24, 175, 58, "TLB Cache", "VPN -&gt; PFN (1-2 cycles)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(235, 148, 175, 62, "Page Table (RAM)", "Multi-level walk (slow)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dBox(515, 36, 195, 66, "Physical RAM (PFN)", "PFN + Offset = Data", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(515, 148, 195, 62, "Page Fault -&gt; SSD/Swap", "OS loads page into RAM", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(155, 106, 235, 54, "1. Lookup", "var(--c-pink)")}
      ${dArrow(410, 53, 515, 62, "TLB Hit", "var(--c-green)")}
      ${dArrow(322, 82, 322, 148, "TLB Miss", "var(--c-orange)")}
      ${dArrow(410, 166, 515, 88, "PTE Valid", "var(--c-blue)")}
      ${dArrow(410, 182, 515, 182, "Not Present", "var(--c-red)")}

      ${dLabel(370, 244, "Every process gets an isolated virtual address space backed by shared physical RAM", "var(--text-muted)", 10)}
      `
    ),
    steps: [
      "1. The CPU emits a Virtual Address split into a Virtual Page Number (VPN) and a byte Offset.",
      "2. The MMU checks the Translation Lookaside Buffer (TLB) first; a TLB Hit resolves the Physical Frame Number (PFN) in ~1 cycle.",
      "3. On a TLB Miss, hardware walks the multi-level Page Table in RAM and caches the resulting mapping in the TLB.",
      "4. If the Page Table Entry is marked invalid, a Page Fault traps to the OS to load the page from disk or terminate on segfault."
    ],
    explanation:
      "Virtual memory gives every process its own private, contiguous address book—even though its actual pages are scattered across physical RAM like hotel rooms across different floors. The **TLB** is the front desk's sticky note of the most recent room lookups.\n\nOn every memory read, the `MMU` extracts the Virtual Page Number (`VPN`) and checks the `TLB` cache first. A `TLB Miss` forces a multi-level `Page Table` walk in main memory (`CR3` page-table base register on x86) to find the Physical Frame (`PFN`). An unmapped page triggers a `Page Fault` so the OS kernel can load it on demand (enabling **memory overcommit**—promising more virtual RAM than physically free until actually touched) or raise a `SIGSEGV` crash if the address is illegal.",
    keyTakeaway: "Virtual memory isolates processes and enables overcommit, while the TLB keeps address translation fast."
  },
  {
    id: "llm-transformers",
    number: 28,
    category: "OS & AI / ML",
    color: "purple",
    title: "How Modern LLMs & Transformers Work",
    subtitle: "Autoregressive next-token prediction via self-attention and feed-forward layers",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(18, 72, 112, 66, "1. Tokenizer", "\"Hi\" -&gt; [15496]", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(156, 72, 122, 66, "2. Embeddings", "Vectors + RoPE", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

      <rect x="304" y="26" width="168" height="152" rx="8" fill="var(--c-purple-soft)" stroke="var(--c-purple)" stroke-width="1.6"/>
      ${dLabel(388, 46, "3. N x Transformer", "var(--c-purple)", 10.5)}
      ${dBox(318, 58, 140, 46, "Self-Attention", "Q, K, V context mix", "var(--c-indigo)", "var(--bg-card)", "var(--c-indigo)")}
      ${dBox(318, 116, 140, 46, "Feed-Forward MLP", "Nonlinear transform", "var(--c-cyan)", "var(--bg-card)", "var(--c-cyan)")}

      ${dBox(498, 72, 110, 66, "4. Softmax", "Next-token probs", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(632, 72, 92, 66, "5. Sample", "Append token", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(130, 105, 156, 105, "", "var(--c-blue)")}
      ${dArrow(278, 105, 304, 105, "", "var(--c-purple)")}
      ${dArrow(472, 105, 498, 105, "", "var(--c-orange)")}
      ${dArrow(608, 105, 632, 105, "", "var(--c-green)")}

      <polyline points="678,138 678,214 217,214 217,144" fill="none" stroke="var(--c-purple)" stroke-width="1.6" marker-end="url(#darr)"/>
      ${dLabel(447, 234, "Autoregressive Loop: feed predicted token ID into Embeddings &amp; reuse KV cache", "var(--c-purple)", 10)}
      `
    ),
    steps: [
      "1. The tokenizer splits input text into subword integer IDs (tokens).",
      "2. Each token ID maps to a dense embedding vector combined with positional encoding (such as RoPE).",
      "3. Stacked Transformer blocks alternate Multi-Head Self-Attention (relating all prior tokens) and Feed-Forward MLPs.",
      "4. A final linear head + Softmax outputs a probability distribution over the vocabulary, samples one token, and loops."
    ],
    explanation:
      "A Transformer predicts the next word the way a sharp reader finishes someone's sentence—by weighing every earlier clue in the paragraph simultaneously rather than reading one word in isolation. **Self-Attention** lets each token ask, 'Which earlier words matter most to my meaning right now?'\n\nInside each layer, tokens project into Query (`Q`), Key (`K`), and Value (`V`) vectors so `softmax(QK^T / sqrt(d)) * V` mixes context across the sequence, followed by an `MLP` block. During generation, models cache past `K` and `V` tensors (`KV cache`) so each new token only computes attention against the cached history instead of re-processing the entire prompt.",
    keyTakeaway: "LLMs generate text one token at a time by stacking Self-Attention for context mixing and MLPs for learned knowledge."
  },
  {
    id: "rag-architecture",
    number: 29,
    category: "OS & AI / ML",
    color: "lime",
    title: "How RAG (Retrieval-Augmented Generation) Works",
    subtitle: "Grounding LLM answers in up-to-date private documents via vector similarity search",
    svg: dWrapSvg(
      740,
      268,
      `
      ${dLabel(20, 22, "OFFLINE INDEXING PIPELINE", "var(--c-lime)", 10, "start")}
      ${dBox(20, 32, 125, 52, "Private Docs", "PDFs, Wikis, DBs", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dBox(195, 32, 155, 52, "Chunk &amp; Embed", "512-tok -&gt; Vectors", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(410, 32, 155, 52, "Vector Database", "HNSW Cosine Index", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

      ${dArrow(145, 58, 195, 58, "Split", "var(--c-lime)")}
      ${dArrow(350, 58, 410, 58, "Upsert", "var(--c-green)")}

      <line x1="20" y1="112" x2="720" y2="112" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="6,4"/>

      ${dLabel(20, 136, "ONLINE QUERY PIPELINE", "var(--c-cyan)", 10, "start")}
      ${dBox(20, 152, 125, 56, "User Query", "\"Q3 refund policy?\"", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(195, 152, 155, 56, "Embed Query", "Same Embedding Model", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(410, 152, 155, 56, "Augmented Prompt", "Query + Top-K Chunks", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(605, 152, 115, 56, "LLM", "Grounded Answer", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dArrow(145, 180, 195, 180, "", "var(--c-cyan)")}
      ${dArrow(350, 166, 410, 72, "k-NN", "var(--c-blue)")}
      ${dArrow(487, 84, 487, 152, "Top-K", "var(--c-blue)")}
      ${dArrow(565, 180, 605, 180, "Generate", "var(--c-purple)")}

      ${dLabel(370, 244, "Keeps private data out of model weights while cutting hallucinations with citations", "var(--text-muted)", 10)}
      `
    ),
    steps: [
      "1. Offline, private documents are split into overlapping chunks, converted into embedding vectors, and stored in a Vector DB.",
      "2. At query time, the user's question is encoded using the exact same embedding model.",
      "3. The Vector DB runs approximate nearest-neighbor (k-NN / HNSW) search to retrieve the Top-K most relevant chunks.",
      "4. Those retrieved chunks are injected into the LLM's prompt context so it generates an accurate, cited answer."
    ],
    explanation:
      "Asking a base LLM about your company's internal policies is like asking a brilliant professor to take an exam on your private notes without letting them read the binder. **RAG** turns that closed-book exam into an open-book exam by handing the model the exact relevant pages right before it answers.\n\nBy indexing document chunks into an `HNSW` (fast approximate vector index) database alongside optional `BM25` (keyword search) hybrid retrieval, the system finds `Top-K` passages in milliseconds. Injecting those passages into the system prompt grounds generation in fresh, permission-checked facts without expensive model fine-tuning.",
    keyTakeaway: "RAG pairs fast vector retrieval with LLM reasoning to deliver up-to-date, verifiable answers without retraining weights."
  }
];
