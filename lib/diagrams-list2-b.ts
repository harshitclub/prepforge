import { ArchitectureDiagram, dBox, dArrow, dLabel, dWrapSvg } from "./diagram-helpers";

export const DIAGRAMS_LIST2_B: ArchitectureDiagram[] = [
  {
    id: "api-rest-graphql-grpc",
    number: 43,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "REST vs GraphQL vs gRPC Request Lifecycle",
    subtitle: "Resource endpoints vs query AST resolvers vs HTTP/2 binary protobuf streams",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.3"/>
      ${dLabel(26, 30, "REST (HTTP/1.1+ JSON)", "var(--c-blue)", 11, "start")}
      ${dBox(26, 40, 115, 42, "Client App", "2 round-trips", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(141, 61, 215, 61, "GET /users/42", "var(--c-blue)")}
      ${dBox(215, 40, 155, 42, "Resource Routes", "/users + /orders", "var(--border)", "var(--bg-muted)")}
      ${dArrow(370, 61, 445, 61, "Fixed Schema", "var(--text-muted)")}
      ${dBox(445, 40, 145, 42, "JSON Serialize", "All fields included", "var(--border)", "var(--bg-muted)")}
      ${dArrow(590, 61, 635, 61, "200 OK", "var(--c-blue)")}
      ${dBox(635, 40, 100, 42, "Over-fetch", "Verbose text", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      <rect x="12" y="102" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-pink)" stroke-width="1.3"/>
      ${dLabel(26, 120, "GraphQL (Single Endpoint Query)", "var(--c-pink)", 11, "start")}
      ${dBox(26, 130, 115, 42, "Client Query", "{ user { name } }", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}
      ${dArrow(141, 151, 215, 151, "POST /graphql", "var(--c-pink)")}
      ${dBox(215, 130, 155, 42, "Parse &amp; Validate", "AST vs Schema", "var(--border)", "var(--bg-muted)")}
      ${dArrow(370, 151, 445, 151, "Field Tree", "var(--text-muted)")}
      ${dBox(445, 130, 145, 42, "Resolvers", "Batch w/ DataLoader", "var(--border)", "var(--bg-muted)")}
      ${dArrow(590, 151, 635, 151, "200 OK", "var(--c-pink)")}
      ${dBox(635, 130, 100, 42, "Exact JSON", "Zero over-fetch", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="12" y="192" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.3"/>
      ${dLabel(26, 210, "gRPC (HTTP/2 + Protobuf Binary)", "var(--c-indigo)", 11, "start")}
      ${dBox(26, 220, 115, 42, "gRPC Stub", ".proto contract", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(141, 241, 215, 241, "HTTP/2 Frame", "var(--c-indigo)")}
      ${dBox(215, 220, 155, 42, "Multiplex Stream", "Header HPACK", "var(--border)", "var(--bg-muted)")}
      ${dArrow(370, 241, 445, 241, "Binary Bytes", "var(--text-muted)")}
      ${dBox(445, 220, 145, 42, "Protobuf Decode", "Field tags (1, 2...)", "var(--border)", "var(--bg-muted)")}
      ${dArrow(590, 241, 635, 241, "Stream", "var(--c-indigo)")}
      ${dBox(635, 220, 100, 42, "Low Latency", "Tiny payload", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
    `),
    steps: [
      "1. REST maps resources to URLs (GET /users/42), returning server-defined JSON shapes that often require multiple round-trips.",
      "2. GraphQL sends a single POST /graphql query document, which the server parses into an AST and fulfills via per-field resolvers.",
      "3. gRPC serializes typed messages into compact binary Protobuf frames multiplexed over a single persistent HTTP/2 connection.",
      "4. Choose REST for cacheable public APIs, GraphQL for flexible UI data fetching, and gRPC for fast service-to-service RPCs."
    ],
    explanation: "Think of ordering food in three ways: REST is a fixed combo menu where you might get fries you did not want or have to place two separate orders for a drink and dessert. GraphQL is a custom salad bar slip where you check off the exact ingredients you want in one trip. gRPC is a pneumatic tube sending compressed shorthand tickets straight to the kitchen over a dedicated high-speed line.\n\nUnder the hood, **REST** relies on HTTP verbs and status codes (`GET`, `POST`, `404`), making CDN caching trivial via URLs, at the cost of over-fetching or under-fetching. **GraphQL** parses the incoming query into an **Abstract Syntax Tree (AST)**, validates it against a strongly typed schema, and executes field **resolvers** (often using `DataLoader` to avoid N+1 database queries). **gRPC** skips human-readable JSON entirely, encoding `.proto` structs into tag-length-value binary bytes over **HTTP/2** multiplexed streams with built-in bidirectional streaming.",
    keyTakeaway: "REST optimizes for HTTP caching and simplicity, GraphQL optimizes for client-driven shapes, and gRPC optimizes for binary speed and strict contracts."
  },
  {
    id: "auth-refresh-rotation",
    number: 44,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "Refresh Token Rotation & Reuse Detection",
    subtitle: "Single-use refresh tokens that revoke the entire token family if replayed",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="736" height="110" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.3"/>
      ${dLabel(26, 30, "Normal Rotation Flow (Legitimate Client)", "var(--c-green)", 11, "start")}
      ${dBox(26, 44, 120, 56, "Client App", "Holds AT1 + RT1", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(146, 72, 240, 72, "POST /refresh (RT1)", "var(--c-green)")}
      ${dBox(240, 44, 185, 56, "Auth Server", "Verify RT1 == active", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(425, 72, 515, 72, "Rotate", "var(--c-green)")}
      ${dBox(515, 44, 215, 56, "Token Store Update", "Mark RT1=used, Issue AT2+RT2", "var(--border)", "var(--bg-muted)")}

      <rect x="12" y="136" width="736" height="136" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.3"/>
      ${dLabel(26, 155, "Theft &amp; Reuse Detection (Replay Attack Mitigation)", "var(--c-red)", 11, "start")}
      ${dBox(26, 172, 130, 56, "Attacker Replays", "Sends stolen RT1", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dArrow(156, 200, 235, 200, "POST /refresh", "var(--c-red)")}
      ${dBox(235, 172, 165, 56, "Reuse Detected!", "RT1 already marked used", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(400, 200, 480, 200, "Breach!", "var(--c-red)")}
      ${dBox(480, 172, 145, 56, "Revoke Family", "Kill RT1, RT2...RTn", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dArrow(625, 200, 668, 200, "401", "var(--c-red)")}
      ${dBox(668, 172, 66, 56, "Re-Auth", "Login", "var(--border)", "var(--bg-muted)")}
      ${dLabel(380, 254, "Both attacker and legitimate user are locked out immediately; stolen session cannot persist.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. When the short-lived access token expires, the client sends its current refresh token (RT1) to POST /refresh.",
      "2. The auth server verifies RT1 is active, marks RT1 as consumed, and issues a brand-new pair (AT2 + RT2) in the same token family.",
      "3. If an attacker steals RT1 and replays it after the legitimate client already rotated to RT2, the server sees RT1 is marked used.",
      "4. Reuse triggers an immediate security lockdown: the entire token family (including RT2) is revoked, forcing a fresh login."
    ],
    explanation: "Imagine a hotel keycard system where every time you tap into your room, the lock issues a brand-new keycard and permanently deactivates the old one. If a thief steals yesterday's card and tries to open the door, the lock realizes an already-retired card was just attempted—so it deadbolts the room and cancels every card tied to that reservation.\n\nIn OAuth 2.0 / OIDC, **Refresh Token Rotation** limits the blast radius of a leaked refresh token by making each token **single-use**. The auth server tracks a `family_id` and `used` flag in its token store (or Redis). On a valid `/refresh`, `RT1` is atomically flipped to `used=true` and `RT2` is returned. If `RT1` is ever presented again—whether by the attacker replaying a stolen token or by the victim after an attacker rotated first—**reuse detection** revokes the entire `family_id`, returning `401 Unauthorized`.",
    keyTakeaway: "Single-use refresh tokens turn silent token theft into a loud, detectable event that automatically revokes the entire session family."
  },
  {
    id: "backend-webhooks-hmac",
    number: 45,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "Webhook HMAC Signature Verification & Exponential Backoff",
    subtitle: "Constant-time cryptographic payload checks plus jittered retry queues",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="736" height="122" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.3"/>
      ${dLabel(26, 30, "1. Webhook Ingestion &amp; Constant-Time HMAC Verification", "var(--c-indigo)", 11, "start")}
      ${dBox(26, 44, 125, 68, "Webhook Sender", "Stripe / GitHub", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(151, 78, 245, 78, "X-Sig: HMAC(ts.body)", "var(--c-indigo)")}
      ${dBox(245, 44, 145, 68, "Raw Body Buffer", "No JSON re-stringify", "var(--border)", "var(--bg-muted)")}
      ${dArrow(390, 78, 450, 78, "Compute", "var(--text-muted)")}
      ${dBox(450, 44, 150, 68, "timingSafeEqual()", "Check ts &lt; 5m + sig", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(600, 78, 645, 78, "200", "var(--c-green)")}
      ${dBox(645, 44, 90, 68, "Queue Job", "Fast ACK", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      <rect x="12" y="146" width="736" height="126" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(26, 165, "2. Delivery Failure (5xx / Timeout) -&gt; Exponential Backoff + Jitter", "var(--c-orange)", 11, "start")}
      ${dBox(26, 182, 110, 56, "Attempt 1", "t = 0s (503)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dArrow(136, 210, 190, 210, "+2s+jit", "var(--c-orange)")}
      ${dBox(190, 182, 110, 56, "Attempt 2", "t = ~2s (503)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(300, 210, 354, 210, "+4s+jit", "var(--c-orange)")}
      ${dBox(354, 182, 110, 56, "Attempt 3", "t = ~6s (503)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(464, 210, 518, 210, "+8s+jit", "var(--c-orange)")}
      ${dBox(518, 182, 105, 56, "Attempt 4", "Max Retries", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(623, 210, 655, 210, "Fail", "var(--c-red)")}
      ${dBox(655, 182, 80, 56, "DLQ", "Alert Ops", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(380, 256, "Fast 200 OK before heavy work prevents sender timeouts; jitter prevents thundering-herd retry spikes.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. The webhook sender signs the timestamp and raw request body with a shared secret using HMAC-SHA256 in a header.",
      "2. Your server reads the exact raw byte buffer, rejects stale timestamps (replay protection), and verifies the signature with timingSafeEqual().",
      "3. Once verified, the receiver immediately pushes the event onto an internal queue and returns 200 OK before doing slow database work.",
      "4. If the receiver returns 5xx or times out, the sender retries with exponentially increasing delays plus random jitter until success or DLQ."
    ],
    explanation: "A webhook is like a sealed courier letter with a wax stamp: you do not trust the return address on the envelope—you verify the wax seal (`HMAC-SHA256`) against the exact unbroken contents (`rawBody`) before opening it. And if your mailroom is temporarily locked, the courier does not bang on the door every millisecond; they wait 2 seconds, then 4, then 8, adding a few random jitter seconds so ten couriers do not arrive at the exact same instant.\n\nTechnically, you must compute the **HMAC** over the **raw byte buffer** rather than a re-serialized `JSON.parse()` object (which can alter whitespace or key order), and compare digests using `crypto.timingSafeEqual` to defeat timing side-channel attacks. Including a signed **timestamp** blocks replay attacks older than a few minutes. Returning `200 OK` immediately after enqueuing prevents the sender's short HTTP timeout from triggering duplicate **exponential backoff** retries.",
    keyTakeaway: "Always verify webhooks against the raw body with constant-time HMAC comparison, acknowledge fast with 200 OK, and rely on jittered exponential backoff for resilience."
  },
  {
    id: "backend-idempotency-keys",
    number: 46,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "Idempotency Keys (Preventing Duplicate Payments)",
    subtitle: "Turning unsafe network retries into safe, exactly-once side effects",
    svg: dWrapSvg(760, 285, `
      ${dBox(20, 102, 130, 66, "Client / Mobile", "Key: uuid-9f2a", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(150, 135, 225, 135, "POST /pay", "var(--c-blue)")}
      ${dBox(225, 102, 150, 66, "Idempotency Layer", "Check Redis / DB Key", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}

      <path d="M 375 118 L 430 62" stroke="var(--c-green)" stroke-width="1.6" fill="none" marker-end="url(#darr)"/>
      ${dLabel(392, 76, "Miss", "var(--c-green)", 10, "end")}
      <rect x="430" y="16" width="314" height="104" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.3"/>
      ${dLabel(444, 34, "First Request (Key Not Seen)", "var(--c-green)", 10.5, "start")}
      ${dBox(444, 46, 92, 58, "1. Lock Key", "IN_PROGRESS", "var(--border)", "var(--bg-muted)")}
      ${dArrow(536, 75, 560, 75, "", "var(--c-green)")}
      ${dBox(560, 46, 86, 58, "2. Charge", "Stripe $50", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(646, 75, 670, 75, "", "var(--c-green)")}
      ${dBox(670, 46, 62, 58, "Save", "201 OK", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      <path d="M 375 152 L 430 208" stroke="var(--c-orange)" stroke-width="1.6" fill="none" marker-end="url(#darr)"/>
      ${dLabel(392, 198, "Hit!", "var(--c-orange)", 10, "end")}
      <rect x="430" y="156" width="314" height="104" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(444, 174, "Network Retry (Same Key Sent Again)", "var(--c-orange)", 10.5, "start")}
      ${dBox(444, 186, 128, 58, "Skip Payment!", "No 2nd Stripe call", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(572, 215, 610, 215, "Replay", "var(--c-orange)")}
      ${dBox(610, 186, 122, 58, "Return Cached", "Exact 201 JSON", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

      ${dLabel(380, 276, "Concurrent duplicate while IN_PROGRESS returns 409 Conflict (or waits) instead of double-charging.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. Before sending a payment request, the client generates a unique UUID and attaches it as an Idempotency-Key header.",
      "2. On the first attempt, the server atomically inserts the key as IN_PROGRESS, charges the card once, and saves the 201 response.",
      "3. If the response is lost on a flaky mobile network and the client retries with the same key, the server finds the stored record.",
      "4. Instead of charging the customer again, the server skips the payment processor and replays the exact cached 201 response."
    ],
    explanation: "Imagine handing a barista a numbered ticket for a coffee. If you step outside, lose cell service, and walk back in waving the exact same ticket number, the barista checks their log: 'Ticket #42 was already brewed and paid for—here is your receipt,' rather than charging your card a second time.\n\nIn distributed systems, **at-least-once delivery** means retries are inevitable whenever a `POST` response times out. By requiring a client-generated `Idempotency-Key` (stored in **Redis** or a unique-indexed **SQL** table with a 24-hour TTL), the server turns a non-idempotent mutation into an **idempotent** one. An atomic `SET NX` or `INSERT ... ON CONFLICT` lock ensures even two simultaneous retries cannot race past the check, returning `409 Conflict` while `IN_PROGRESS` or replaying the saved status and body once complete.",
    keyTakeaway: "Idempotency keys decouple network retries from business side effects by caching and replaying the first request's outcome."
  },
  {
    id: "net-ws-sse-polling",
    number: 47,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "WebSockets vs Server-Sent Events (SSE) vs Long Polling",
    subtitle: "Comparing real-time push models across HTTP requests, 1-way streams, and full-duplex frames",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(26, 30, "Long Polling (Repeated HTTP Requests)", "var(--c-orange)", 11, "start")}
      ${dBox(26, 40, 110, 42, "Client", "GET /events", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(136, 61, 235, 61, "Hold Open...", "var(--c-orange)")}
      ${dBox(235, 40, 150, 42, "Server Waits", "Blocks until data", "var(--border)", "var(--bg-muted)")}
      ${dArrow(385, 61, 475, 61, "200 + Event", "var(--c-orange)")}
      ${dBox(475, 40, 125, 42, "Conn Closes", "Header overhead", "var(--border)", "var(--bg-muted)")}
      ${dArrow(600, 61, 645, 61, "Loop", "var(--text-muted)")}
      ${dBox(645, 40, 90, 42, "Reconnect", "New GET", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      <rect x="12" y="102" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.3"/>
      ${dLabel(26, 120, "Server-Sent Events / SSE (1-Way HTTP Stream)", "var(--c-green)", 11, "start")}
      ${dBox(26, 130, 110, 42, "EventSource", "GET /stream", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(136, 151, 235, 151, "Keep-Alive", "var(--c-green)")}
      ${dBox(235, 130, 150, 42, "text/event-stream", "1-Way Server -&gt; Client", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(385, 151, 475, 151, "data: msg1\\n\\n", "var(--c-green)")}
      ${dBox(475, 130, 125, 42, "Auto-Reconnect", "Last-Event-ID", "var(--border)", "var(--bg-muted)")}
      ${dArrow(600, 151, 645, 151, "Ideal", "var(--c-green)")}
      ${dBox(645, 130, 90, 42, "AI / Feeds", "HTTP/2 friendly", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      <rect x="12" y="192" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.3"/>
      ${dLabel(26, 210, "WebSockets (Full-Duplex Persistent Socket)", "var(--c-indigo)", 11, "start")}
      ${dBox(26, 220, 110, 42, "WS Client", "Upgrade: ws", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(136, 241, 235, 241, "101 Switching", "var(--c-indigo)")}
      ${dBox(235, 220, 150, 42, "Open TCP Pipe", "2-Way Binary / Text", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      <line x1="388" y1="234" x2="472" y2="234" stroke="var(--c-indigo)" stroke-width="1.6" marker-end="url(#darr)"/>
      <line x1="472" y1="248" x2="388" y2="248" stroke="var(--c-blue)" stroke-width="1.6" marker-end="url(#darr)"/>
      ${dBox(475, 220, 125, 42, "Low Overhead", "2-14B frame hdr", "var(--border)", "var(--bg-muted)")}
      ${dArrow(600, 241, 645, 241, "Ideal", "var(--c-indigo)")}
      ${dBox(645, 220, 90, 42, "Chat / Games", "Bidirectional", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
    `),
    steps: [
      "1. Long Polling opens a standard HTTP GET request that the server holds until data arrives, then closes and immediately re-polls.",
      "2. SSE keeps a single HTTP response open with Content-Type: text/event-stream, pushing UTF-8 events from server to client with built-in Last-Event-ID recovery.",
      "3. WebSockets start with an HTTP 101 Switching Protocols handshake, upgrading the TCP socket into a persistent, full-duplex binary/text channel.",
      "4. Use SSE for one-way feeds and LLM token streaming, and WebSockets when both client and server must push frames continuously."
    ],
    explanation: "Long Polling is like calling a friend every five minutes and staying on hold until they have news, hanging up, and immediately dialing again. Server-Sent Events (SSE) is a one-way radio broadcast: you tune in once and the station streams updates as they happen. WebSockets is a live phone call where both people can talk and listen at the exact same time.\n\n**Long Polling** works through any legacy proxy but wastes HTTP headers on every reconnect. **SSE** runs over plain HTTP (multiplexing cleanly over **HTTP/2**), automatically reconnects via the browser's `EventSource` API, and replays missed events using `Last-Event-ID`—making it ideal for **LLM streaming** and live dashboards. **WebSockets** (`ws://` / `wss://`) use an `HTTP 101` upgrade to strip away HTTP framing overhead, leaving tiny 2-to-14-byte frames for **chat, multiplayer games, and collaborative editors**.",
    keyTakeaway: "Choose SSE for simple, HTTP-native server-to-client streams, and WebSockets when you need low-overhead bidirectional messaging."
  },
  {
    id: "os-zerocopy-epoll",
    number: 48,
    category: "Backend, Networking & OS",
    topicSlug: "backend",
    color: "indigo",
    title: "Zero-Copy (sendfile) & epoll Event Notification",
    subtitle: "Bypassing user-space memory copies and O(N) socket scans in the Linux kernel",
    svg: dWrapSvg(760, 295, `
      <rect x="12" y="12" width="736" height="128" rx="8" fill="var(--bg-card)" stroke="var(--c-cyan)" stroke-width="1.3"/>
      ${dLabel(26, 30, "1. Zero-Copy sendfile() (Kernel-Only Data Path, 0 CPU Copies)", "var(--c-cyan)", 11, "start")}
      ${dBox(26, 44, 110, 56, "Disk File", "Static asset", "var(--border)", "var(--bg-muted)")}
      ${dArrow(136, 72, 200, 72, "DMA", "var(--c-cyan)")}
      ${dBox(200, 44, 135, 56, "Page Cache", "Kernel RAM", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dArrow(335, 72, 420, 72, "Desc Only", "var(--c-green)")}
      ${dBox(420, 44, 135, 56, "Socket Buffer", "Ptr + Length", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(555, 72, 620, 72, "DMA", "var(--c-cyan)")}
      ${dBox(620, 44, 114, 56, "NIC Hardware", "Network out", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dLabel(380, 124, "Skipped: User-Space Buffer! (Traditional read()+write() does 4 copies &amp; 4 context switches)", "var(--text-muted)", 10)}

      <rect x="12" y="152" width="736" height="130" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.3"/>
      ${dLabel(26, 170, "2. epoll Event Notification (O(1) Ready-List vs O(N) select/poll)", "var(--c-indigo)", 11, "start")}
      ${dBox(26, 186, 130, 56, "10,000 Sockets", "Mostly idle fds", "var(--border)", "var(--bg-muted)")}
      ${dArrow(156, 214, 225, 214, "epoll_ctl", "var(--c-indigo)")}
      ${dBox(225, 186, 145, 56, "Kernel RB-Tree", "Registered fds", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(370, 214, 445, 214, "NIC IRQ", "var(--c-green)")}
      ${dBox(445, 186, 135, 56, "Ready List", "Only active fds", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(580, 214, 635, 214, "O(1)", "var(--c-green)")}
      ${dBox(635, 186, 100, 56, "epoll_wait()", "App handles", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dLabel(380, 266, "Kernel callbacks push ready sockets into rdlist; Nginx/Node/Netty never scan idle sockets.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. With sendfile(), the disk controller uses DMA to load file pages into the kernel Page Cache without touching the CPU.",
      "2. Instead of copying bytes into user-space and back, the kernel passes only a buffer descriptor (pointer + length) to the socket.",
      "3. For networking I/O, epoll_ctl registers thousands of file descriptors once inside a kernel Red-Black tree.",
      "4. When packets arrive, hardware interrupts append only active sockets to a Ready List so epoll_wait() returns in O(1) per event."
    ],
    explanation: "Traditional file serving is like unloading boxes from a delivery truck into your living room, carrying them back out to a moving van, and driving away—wasting energy on pointless middle steps. **Zero-copy** (`sendfile()`) backs the moving van right up to the delivery truck's ramp inside the kernel. Meanwhile, `epoll` is like a restaurant pager: instead of walking around to 10,000 tables asking 'Are you ready yet?' (`select`/`poll`), the kitchen only buzzes the tables whose food just came up.\n\nIn Linux, `read()` + `write()` requires **4 context switches** and **4 data copies** (2 DMA, 2 CPU). `sendfile()` (used by Nginx and Kafka) uses **DMA gather** to stream directly from the kernel **Page Cache** to the **NIC** with zero CPU copies. Similarly, **epoll** replaces `O(N)` per-call descriptor scanning with an in-kernel **Red-Black tree** and an **O(1) ready list** (`rdlist`) populated by interrupt callbacks—powering `libuv` (Node.js), Nginx, and Redis.",
    keyTakeaway: "Zero-copy eliminates redundant user-space memory copies, while epoll eliminates O(N) socket scanning so a single thread can handle tens of thousands of connections."
  },
  {
    id: "db-pgbouncer-pooling",
    number: 49,
    category: "Databases & Caching",
    topicSlug: "database",
    color: "orange",
    title: "PostgreSQL Connection Pooling (Transaction vs Session Mode)",
    subtitle: "Multiplexing hundreds of app workers onto a small, fast pool of Postgres backend processes",
    svg: dWrapSvg(760, 280, `
      ${dBox(16, 44, 130, 190, "App Workers", "500 Serverless / Pods", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(146, 100, 215, 100, "TCP", "var(--c-blue)")}
      ${dArrow(146, 178, 215, 178, "TCP", "var(--c-blue)")}

      <rect x="215" y="16" width="330" height="114" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.3"/>
      ${dLabel(228, 34, "Session Pooling Mode (1:1 for Full TCP Lifetime)", "var(--c-purple)", 10.5, "start")}
      ${dBox(228, 46, 140, 68, "Client Pinned", "Holds PG backend", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(368, 80, 412, 80, "Pinned", "var(--c-purple)")}
      ${dBox(412, 46, 120, 68, "Supports All", "SET, LISTEN, Prep", "var(--border)", "var(--bg-muted)")}

      <rect x="215" y="142" width="330" height="122" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(228, 160, "Transaction Pooling Mode (High Multiplexing)", "var(--c-orange)", 10.5, "start")}
      ${dBox(228, 172, 140, 74, "Tx1 -&gt; Backend A", "Returned on COMMIT", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(368, 209, 412, 209, "Reuse", "var(--c-green)")}
      ${dBox(412, 172, 120, 74, "Tx2 -&gt; Backend A", "No session state!", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(545, 80, 608, 118, "Conn", "var(--c-purple)")}
      ${dArrow(545, 209, 608, 162, "20 Procs", "var(--c-orange)")}
      ${dBox(608, 66, 136, 148, "PostgreSQL", "20 Backend Procs\n(~10MB RAM each)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
    `),
    steps: [
      "1. PostgreSQL forks a dedicated OS process (~10 MB RAM + context-switch cost) for every direct client connection.",
      "2. PgBouncer sits in front of Postgres, accepting hundreds of lightweight client connections while keeping only ~20–50 backend connections open.",
      "3. In Session Mode, a client holds one backend process until it disconnects—supporting SET, temp tables, and LISTEN/NOTIFY.",
      "4. In Transaction Mode, the backend returns to the pool immediately on COMMIT/ROLLBACK, allowing massive multiplexing for stateless queries."
    ],
    explanation: "Think of PostgreSQL backend processes like private chefs: hiring 500 chefs for 500 diners who spend 95% of their time reading the menu wastes the entire kitchen. PgBouncer is a sharp maître d' who keeps 20 chefs cooking nonstop—in **Session Mode** a diner keeps the same chef for their whole meal, whereas in **Transaction Mode** a chef cooks one course (`BEGIN ... COMMIT`) and immediately moves to the next table.\n\nBecause PostgreSQL uses a **process-per-connection** architecture, opening 1,000+ direct connections causes severe memory pressure and CPU lock contention. **PgBouncer** terminates client TCP sockets in user space and routes work to a small, pre-warmed backend pool. **Transaction Mode** delivers 10x–50x connection multiplexing, but because backends are shared between transactions, session-scoped features (`SET LOCAL` is fine, `SET` is not; `LISTEN/NOTIFY` and session temp tables) require **Session Mode**.",
    keyTakeaway: "PgBouncer protects PostgreSQL from connection exhaustion; use Transaction Mode for maximum scale and Session Mode only when session-level state is required."
  },
  {
    id: "db-sharding-strategies",
    number: 50,
    category: "Databases & Caching",
    topicSlug: "database",
    color: "orange",
    title: "Database Sharding (Range vs Hash) & Cross-Shard Queries",
    subtitle: "Partitioning writes horizontally and the cost of scatter-gather reads",
    svg: dWrapSvg(760, 290, `
      <rect x="12" y="12" width="360" height="128" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.3"/>
      ${dLabel(26, 30, "Range Sharding (Ordered Key Bands)", "var(--c-blue)", 11, "start")}
      ${dBox(26, 42, 100, 56, "Shard 1", "id: 1..1M", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(140, 42, 100, 56, "Shard 2", "id: 1M..2M", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(254, 42, 104, 56, "Shard 3", "id: 2M..3M (Hot!)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(192, 122, "+ Fast range scans   - Write hotspots on latest band", "var(--text-muted)", 10)}

      <rect x="388" y="12" width="360" height="128" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.3"/>
      ${dLabel(402, 30, "Hash Sharding (hash(key) % N)", "var(--c-green)", 11, "start")}
      ${dBox(402, 42, 100, 56, "Shard 1", "Even spread", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(516, 42, 100, 56, "Shard 2", "Even spread", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(630, 42, 104, 56, "Shard 3", "Even spread", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dLabel(568, 122, "+ Balanced writes   - Range queries hit all shards", "var(--text-muted)", 10)}

      <rect x="12" y="152" width="736" height="126" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(26, 170, "Cross-Shard Query (Scatter-Gather when Shard Key is Missing)", "var(--c-orange)", 11, "start")}
      ${dBox(26, 186, 145, 56, "Query Router", "WHERE city = 'NYC'", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(171, 200, 260, 186, "Fan-out", "var(--c-orange)")}
      ${dArrow(171, 214, 260, 214, "Fan-out", "var(--c-orange)")}
      ${dArrow(171, 228, 260, 242, "Fan-out", "var(--c-orange)")}
      ${dBox(260, 174, 120, 24, "Shard 1", "", "var(--border)", "var(--bg-muted)")}
      ${dBox(260, 202, 120, 24, "Shard 2", "", "var(--border)", "var(--bg-muted)")}
      ${dBox(260, 230, 120, 24, "Shard 3", "", "var(--border)", "var(--bg-muted)")}
      ${dArrow(380, 214, 465, 214, "Gather", "var(--c-orange)")}
      ${dBox(465, 186, 130, 56, "Merge &amp; Sort", "Limit / Offset", "var(--border)", "var(--bg-muted)")}
      ${dArrow(595, 214, 635, 214, "Result", "var(--c-green)")}
      ${dBox(635, 186, 98, 56, "Client", "Tail latency", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dLabel(380, 268, "Single-shard queries (with shard key) stay O(1); scatter-gather is bounded by the slowest shard.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. Range Sharding assigns contiguous key intervals (e.g., user_id 1..1M) to each shard, making range scans fast but risking hot shards.",
      "2. Hash Sharding hashes the shard key (hash(user_id) % N or consistent hashing) to spread writes evenly across all shards.",
      "3. Queries that include the shard key route directly to one shard in a single hop.",
      "4. Queries missing the shard key trigger Scatter-Gather: the router fans out to every shard, then merges and sorts the partial results."
    ],
    explanation: "Imagine splitting a library across three buildings. **Range Sharding** puts A–H in Building 1, I–P in Building 2, and Q–Z in Building 3: finding all authors from 'Ma' to 'Mo' is one quick trip, but if everyone only reads books starting with 'S', Building 3 gets slammed. **Hash Sharding** assigns books by a random-looking checksum: every building stays equally busy, but asking for 'all authors from Ma to Mo' forces you to search all three buildings.\n\nIn production databases (Vitess, Citus, MongoDB), **Hash Sharding** prevents write hotspots on monotonic keys like timestamps or auto-increment IDs. However, any query filtering on a non-shard column (`WHERE city = 'NYC'` when sharded by `user_id`) triggers a **scatter-gather** operation: the coordinator queries all `N` shards in parallel, waits for the slowest tail shard, and performs an in-memory merge-sort—making shard-key selection the most critical schema decision.",
    keyTakeaway: "Range sharding favors range scans, hash sharding favors write balance, and avoiding scatter-gather requires designing queries around your shard key."
  },
  {
    id: "db-replication-quorum",
    number: 51,
    category: "Databases & Caching",
    topicSlug: "database",
    color: "orange",
    title: "Single-Leader vs Multi-Leader vs Leaderless Quorum (W+R>N)",
    subtitle: "How replication topologies trade write coordination, conflict resolution, and consistency",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="232" height="260" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.3"/>
      ${dLabel(128, 32, "Single-Leader", "var(--c-blue)", 11.5)}
      ${dBox(56, 48, 144, 44, "Leader (Primary)", "All Writes Here", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(95, 92, 72, 144, "WAL", "var(--c-blue)")}
      ${dArrow(161, 92, 184, 144, "WAL", "var(--c-blue)")}
      ${dBox(24, 144, 96, 44, "Follower 1", "Read-only", "var(--border)", "var(--bg-muted)")}
      ${dBox(136, 144, 96, 44, "Follower 2", "Read-only", "var(--border)", "var(--bg-muted)")}
      ${dLabel(128, 222, "Zero write conflicts", "var(--c-green)", 10)}
      ${dLabel(128, 240, "Async lag = stale reads", "var(--text-muted)", 9.5)}
      ${dLabel(128, 256, "Single write bottleneck", "var(--text-muted)", 9.5)}

      <rect x="260" y="12" width="240" height="260" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.3"/>
      ${dLabel(380, 32, "Multi-Leader (Geo-Distributed)", "var(--c-purple)", 11.5)}
      ${dBox(274, 52, 94, 48, "Leader US", "Local Writes", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(392, 52, 94, 48, "Leader EU", "Local Writes", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      <line x1="368" y1="70" x2="392" y2="70" stroke="var(--c-purple)" stroke-width="1.5" marker-end="url(#darr)"/>
      <line x1="392" y1="84" x2="368" y2="84" stroke="var(--c-purple)" stroke-width="1.5" marker-end="url(#darr)"/>
      ${dBox(284, 134, 192, 52, "Conflict Resolution", "LWW / CRDT / App Merge", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dLabel(380, 222, "Low local write latency", "var(--c-green)", 10)}
      ${dLabel(380, 240, "Offline / multi-region", "var(--text-muted)", 9.5)}
      ${dLabel(380, 256, "Must resolve conflicts", "var(--c-red)", 9.5)}

      <rect x="516" y="12" width="232" height="260" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(632, 32, "Leaderless Quorum (N=3)", "var(--c-orange)", 11.5)}
      ${dBox(562, 46, 140, 38, "Coordinator", "W=2, R=2 (W+R &gt; N)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(592, 84, 560, 122, "W", "var(--c-green)")}
      ${dArrow(632, 84, 632, 122, "W+R", "var(--c-orange)")}
      ${dArrow(672, 84, 704, 122, "R", "var(--c-blue)")}
      ${dBox(528, 122, 64, 46, "Node 1", "v2", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(600, 122, 64, 46, "Node 2", "v2", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(672, 122, 64, 46, "Node 3", "v1", "var(--border)", "var(--bg-muted)")}
      ${dLabel(632, 204, "Overlap at Node 2!", "var(--c-orange)", 10)}
      ${dLabel(632, 224, "Read Repair fixes Node 3", "var(--text-muted)", 9.5)}
      ${dLabel(632, 242, "High availability (Dynamo)", "var(--c-green)", 9.5)}
      ${dLabel(632, 258, "Eventual / Tunable", "var(--text-muted)", 9.5)}
    `),
    steps: [
      "1. Single-Leader routes all writes through one primary node, which streams a WAL to read-only followers—avoiding write conflicts.",
      "2. Multi-Leader accepts writes in multiple regions simultaneously and syncs asynchronously, requiring LWW timestamps or CRDTs to merge conflicts.",
      "3. Leaderless systems (Cassandra, Dynamo) send writes to N replicas and succeed once W nodes acknowledge.",
      "4. Setting W + R > N guarantees the read set and write set overlap on at least one node holding the newest version."
    ],
    explanation: "Single-Leader is one editor-in-chief who approves every change before printing copies; Multi-Leader is two regional editors writing concurrently and reconciling edits later; Leaderless Quorum is a voting committee of three (`N=3`): if at least two members record a new rule (`W=2`) and you ask at least two members (`R=2`), at least one person you ask was in the room when the rule passed.\n\nIn **Single-Leader** databases (Postgres, MySQL), strong write consistency is natural, though async followers can serve stale reads. **Multi-Leader** reduces cross-ocean write latency but introduces concurrent write anomalies solved via **Last-Write-Wins (LWW)** or **CRDTs** (conflict-free data structures that merge concurrent edits automatically). **Leaderless** stores use the quorum formula `W + R > N` for tunable consistency, pairing it with **read repair** and **anti-entropy** (background sync using Merkle hash trees to quickly spot mismatched data) to bring lagging replicas up to date.",
    keyTakeaway: "Single-leader prevents conflicts, multi-leader optimizes multi-region writes, and leaderless quorums use W + R > N to guarantee fresh reads without a leader."
  },
  {
    id: "db-join-algorithms",
    number: 52,
    category: "Databases & Caching",
    topicSlug: "database",
    color: "orange",
    title: "SQL Join Algorithms (Nested Loop vs Hash Join vs Sort-Merge)",
    subtitle: "How the query planner chooses the fastest physical join strategy for your tables",
    svg: dWrapSvg(760, 285, `
      <rect x="12" y="12" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.3"/>
      ${dLabel(26, 30, "1. Nested Loop Join — O(N * log M) with Index", "var(--c-blue)", 11, "start")}
      ${dBox(26, 40, 130, 42, "Outer Table (N)", "Small filtered set", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(156, 61, 240, 61, "For each row", "var(--c-blue)")}
      ${dBox(240, 40, 155, 42, "Index Lookup (M)", "B+Tree probe", "var(--border)", "var(--bg-muted)")}
      ${dArrow(395, 61, 475, 61, "Emit match", "var(--c-blue)")}
      ${dBox(475, 40, 255, 42, "Best for: Small Outer + Indexed Inner", "Low memory, fast first-row latency", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="12" y="102" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(26, 120, "2. Hash Join — O(N + M) Linear Time", "var(--c-orange)", 11, "start")}
      ${dBox(26, 130, 130, 42, "Build Phase", "Smaller table -&gt; RAM", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(156, 151, 240, 151, "Hash(key)", "var(--c-orange)")}
      ${dBox(240, 130, 155, 42, "Probe Phase", "Stream larger table", "var(--border)", "var(--bg-muted)")}
      ${dArrow(395, 151, 475, 151, "O(1) bucket", "var(--c-orange)")}
      ${dBox(475, 130, 255, 42, "Best for: Large Unsorted Equi-Joins", "Equality (=) only; spills to disk if huge", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      <rect x="12" y="192" width="736" height="80" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.3"/>
      ${dLabel(26, 210, "3. Sort-Merge Join — O(N log N + M log M) or O(N + M) if Pre-Sorted", "var(--c-purple)", 11, "start")}
      ${dBox(26, 220, 130, 42, "Sort Both Inputs", "Skip if B+Tree order", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(156, 241, 240, 241, "2 Pointers", "var(--c-purple)")}
      ${dBox(240, 220, 155, 42, "Zipper Scan", "Advance lower key", "var(--border)", "var(--bg-muted)")}
      ${dArrow(395, 241, 475, 241, "Sorted out", "var(--c-purple)")}
      ${dBox(475, 220, 255, 42, "Best for: Pre-Sorted / Huge Tables", "Supports &lt;, &gt;, = and ORDER BY output", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
    `),
    steps: [
      "1. Nested Loop Join iterates over each row of the small outer table and probes an index on the inner table for matches.",
      "2. Hash Join loads the smaller table into an in-memory hash table (Build) and streams the larger table through it (Probe) in O(N + M).",
      "3. Sort-Merge Join sorts both inputs by the join key (or reads them already sorted from indexes) and scans them with two pointers like a zipper.",
      "4. The SQL optimizer picks based on table cardinality, available work_mem, index presence, and whether the join predicate uses = or ranges."
    ],
    explanation: "Imagine matching 10 VIP guests against a 10,000-person guestbook: looking up each VIP one by one in an alphabetical index (**Nested Loop**) takes seconds. If you instead have two giant unsorted piles of 50,000 receipts, you sort the smaller pile into labeled buckets (**Hash Join**) and drop each receipt from the larger pile into its matching bucket. If both piles are already alphabetized, you just slide one finger down each list side-by-side (**Sort-Merge**).\n\nQuery planners (PostgreSQL, MySQL, DuckDB) estimate row counts from table statistics to pick the cheapest plan. **Hash Join** is the workhorse for large unindexed `=` joins, though exceeding `work_mem` forces it to spill partitions to disk. **Sort-Merge Join** shines when inputs are already ordered by a **B+Tree index** or when the query also needs `ORDER BY` or inequality joins (`&lt;`, `&gt;`).",
    keyTakeaway: "Nested Loop wins for small-to-indexed joins, Hash Join wins for large unsorted equality joins, and Sort-Merge wins for pre-sorted or huge datasets."
  },
  {
    id: "db-isolation-anomalies",
    number: 53,
    category: "Databases & Caching",
    topicSlug: "database",
    color: "orange",
    title: "Isolation Anomalies (Dirty, Non-Repeatable, Phantom, Write Skew)",
    subtitle: "Four concurrency bugs and the SQL isolation levels that eliminate them",
    svg: dWrapSvg(760, 295, `
      <rect x="12" y="12" width="362" height="130" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.3"/>
      ${dLabel(26, 30, "1. Dirty Read (Fixed by Read Committed)", "var(--c-red)", 11, "start")}
      ${dBox(26, 42, 145, 52, "Tx1: UPDATE x=99", "Uncommitted! Rollback", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dArrow(171, 68, 220, 68, "Reads", "var(--c-red)")}
      ${dBox(220, 42, 140, 52, "Tx2: Sees x=99", "Ghost data!", "var(--border)", "var(--bg-muted)")}
      ${dLabel(193, 122, "Tx2 acts on data that never existed in committed history.", "var(--text-muted)", 10)}

      <rect x="386" y="12" width="362" height="130" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.3"/>
      ${dLabel(400, 30, "2. Non-Repeatable Read (Fixed by Repeatable Read)", "var(--c-orange)", 11, "start")}
      ${dBox(400, 42, 102, 52, "Tx1: Read 1", "x = 10", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(502, 68, 534, 68, "", "var(--c-orange)")}
      ${dBox(534, 42, 92, 52, "Tx2: Commit", "x = 20", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(626, 68, 656, 68, "", "var(--c-orange)")}
      ${dBox(656, 42, 80, 52, "Tx1: Read 2", "x = 20!", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(567, 122, "Same SELECT returns two different values inside one Tx.", "var(--text-muted)", 10)}

      <rect x="12" y="154" width="362" height="130" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.3"/>
      ${dLabel(26, 172, "3. Phantom Read (Fixed by MVCC / Serializable)", "var(--c-purple)", 11, "start")}
      ${dBox(26, 184, 100, 52, "Tx1: COUNT", "5 rows", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(126, 210, 158, 210, "", "var(--c-purple)")}
      ${dBox(158, 184, 96, 52, "Tx2: INSERT", "+1 new row", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(254, 210, 282, 210, "", "var(--c-purple)")}
      ${dBox(282, 184, 78, 52, "Tx1: COUNT", "6 rows!", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(193, 264, "New rows appear in range query mid-transaction.", "var(--text-muted)", 10)}

      <rect x="386" y="154" width="362" height="130" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.3"/>
      ${dLabel(400, 172, "4. Write Skew (Fixed ONLY by Serializable)", "var(--c-indigo)", 11, "start")}
      ${dBox(400, 184, 108, 52, "Snapshot", "2 doctors on-call", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(508, 210, 540, 210, "Both", "var(--c-indigo)")}
      ${dBox(540, 184, 104, 52, "Tx1 &amp; Tx2", "Edit diff rows", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(644, 210, 672, 210, "Err", "var(--c-red)")}
      ${dBox(672, 184, 64, 52, "0 left!", "Broken", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(567, 264, "Disjoint writes violate shared invariant; SSI aborts one.", "var(--text-muted)", 10)}
    `),
    steps: [
      "1. Dirty Read: Tx2 reads uncommitted changes from Tx1 that are later rolled back; prevented by Read Committed.",
      "2. Non-Repeatable Read: Tx1 reads a row twice and sees different values after Tx2 commits an update in between; prevented by Repeatable Read.",
      "3. Phantom Read: Tx1 re-runs a range query and sees newly inserted rows committed by Tx2; prevented by MVCC snapshots or Serializable.",
      "4. Write Skew: Two transactions read the same snapshot (e.g., 2 doctors on call) and update different rows, breaking a constraint; only Serializable prevents it."
    ],
    explanation: "Think of isolation anomalies as four ways concurrent editors can corrupt a shared spreadsheet: reading someone's unsaved draft before they hit Undo (**Dirty Read**), seeing a cell change while you are still reading the page (**Non-Repeatable Read**), seeing new rows pop into a sum range mid-calculation (**Phantom Read**), and two doctors both checking 'at least one other doctor is on call' on the same schedule and both signing off (**Write Skew**).\n\nMost databases default to `READ COMMITTED` (Postgres) or `REPEATABLE READ` (MySQL/InnoDB). Under **MVCC Snapshot Isolation** (Postgres `REPEATABLE READ`), Dirty, Non-Repeatable, and even Phantom reads are eliminated because each transaction reads a frozen snapshot—yet **Write Skew** still slips through because the two transactions modify disjoint rows without a write-write conflict. Only `SERIALIZABLE` (via **SSI — Serializable Snapshot Isolation** or **2PL**) detects read-write dependency cycles and aborts one transaction.",
    keyTakeaway: "MVCC snapshots stop Dirty, Non-Repeatable, and Phantom reads, but only Serializable isolation prevents Write Skew across disjoint rows."
  }
];
