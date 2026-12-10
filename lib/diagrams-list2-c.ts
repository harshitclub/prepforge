import { ArchitectureDiagram, dBox, dArrow, dLabel, dWrapSvg } from "./diagram-helpers";

export const DIAGRAMS_LIST2_C: ArchitectureDiagram[] = [
  {
    id: "sd-cdn-origin-shield",
    number: 54,
    category: "System Design",
    topicSlug: "system-design",
    color: "cyan",
    title: "CDN Edge Caching & Origin Shielding",
    subtitle: "Anycast Edge PoPs, Cache-Control headers, and Origin Shield collapsing",
    svg: dWrapSvg(760, 280, `
      ${dLabel(85, 22, "1. Global Users (Anycast)", "var(--text-secondary)", 10.5)}
      ${dLabel(295, 22, "2. Edge PoPs (300+ Cities)", "var(--c-cyan)", 10.5)}
      ${dLabel(505, 22, "3. Origin Shield", "var(--c-purple)", 10.5)}
      ${dLabel(680, 22, "4. Origin", "var(--c-orange)", 10.5)}

      ${dBox(20, 38, 130, 46, "Tokyo User", "GET /hero.webp", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(20, 108, 130, 46, "London User", "GET /hero.webp", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(20, 178, 130, 46, "NYC User", "GET /hero.webp", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

      ${dBox(225, 38, 140, 46, "Edge PoP (NRT)", "CACHE HIT (2ms)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(225, 108, 140, 46, "Edge PoP (LHR)", "CACHE MISS", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(225, 178, 140, 46, "Edge PoP (JFK)", "CACHE MISS", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(150, 61, 223, 61, "Anycast", "var(--c-green)")}
      ${dArrow(150, 131, 223, 131, "Anycast", "var(--text-muted)")}
      ${dArrow(150, 201, 223, 201, "Anycast", "var(--text-muted)")}

      ${dBox(435, 112, 145, 96, "Origin Shield", "us-east-1 Mid-Tier", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      <text x="507" y="188" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-family="var(--font-mono), monospace">Collapses N misses -&gt; 1</text>

      ${dArrow(365, 131, 433, 148, "Miss", "var(--c-red)")}
      ${dArrow(365, 201, 433, 174, "Miss", "var(--c-red)")}

      ${dBox(625, 122, 120, 76, "Origin / S3", "1x Fetch + ETag", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(580, 160, 623, 160, "1 Req", "var(--c-orange)")}

      <rect x="20" y="242" width="725" height="28" rx="5" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1"/>
      <text x="382" y="260" text-anchor="middle" fill="var(--text-secondary)" font-size="10" font-family="var(--font-mono), monospace">Cache-Control: public, max-age=60, s-maxage=86400, stale-while-revalidate=300  |  Purge via Surrogate-Key</text>
    `),
    steps: [
      "1. Anycast BGP routes each user's request to the geographically nearest CDN Edge Point of Presence (PoP) using the same IP address.",
      "2. On a Cache HIT (like Tokyo NRT), the edge serves the asset directly from NVMe/RAM in ~2ms without touching upstream servers.",
      "3. On multiple Cache MISSes (London LHR and NYC JFK), requests do not hit the origin directly; they converge at a designated Origin Shield PoP.",
      "4. The Origin Shield collapses concurrent misses into a single origin fetch, caches the response using s-maxage, and fans it back out to edge PoPs."
    ],
    explanation:
      "Imagine a chain of neighborhood coffee shops running out of a rare pastry at the exact same time. Without a central regional bakery, all 300 shops would call the master chef in Paris simultaneously, overwhelming the kitchen. An **Origin Shield** acts as that regional distribution hub: even if 50 edge locations experience a cold cache miss at once, only one request reaches your origin server.\n\nTechnically, **Anycast DNS/BGP** advertises the same IP from hundreds of edge PoPs so packets land at the closest node. HTTP headers separate browser caching (`max-age`) from shared CDN caching (`s-maxage`), while `stale-while-revalidate` lets the edge serve slightly expired content instantly while refreshing asynchronously in the background. When content changes, `Surrogate-Key` tags allow instant, surgical invalidation across all PoPs.",
    keyTakeaway: "Edge PoPs slash user latency via Anycast caching, while an Origin Shield protects your origin by collapsing global cache misses into a single upstream fetch."
  },

  {
    id: "sd-cqrs-event-sourcing",
    number: 55,
    category: "System Design",
    topicSlug: "system-design",
    color: "cyan",
    title: "CQRS & Event Sourcing Architecture",
    subtitle: "Separating write commands & immutable event logs from denormalized read projections",
    svg: dWrapSvg(760, 285, `
      <rect x="14" y="12" width="732" height="108" rx="8" fill="var(--c-blue-soft)" stroke="var(--c-blue)" stroke-width="1.2" stroke-dasharray="4 3"/>
      ${dLabel(28, 30, "WRITE SIDE (Commands &amp; Immutable Facts)", "var(--c-blue)", 10, "start")}

      ${dBox(28, 44, 105, 56, "Client", "POST /orders", "var(--c-blue)", "var(--bg-card)", "var(--c-blue)")}
      ${dBox(178, 44, 130, 56, "Command Handler", "Validate Business Rules", "var(--c-cyan)", "var(--bg-card)", "var(--c-cyan)")}
      ${dBox(358, 44, 155, 56, "Aggregate", "OrderState.apply()", "var(--c-indigo)", "var(--bg-card)", "var(--c-indigo)")}
      ${dBox(563, 44, 168, 56, "Event Store", "Append-Only Log", "var(--c-purple)", "var(--bg-card)", "var(--c-purple)")}

      ${dArrow(133, 72, 176, 72, "Cmd", "var(--c-blue)")}
      ${dArrow(308, 72, 356, 72, "Exec", "var(--c-cyan)")}
      ${dArrow(513, 72, 561, 72, "Append", "var(--c-purple)")}

      ${dArrow(647, 100, 647, 158, "Async CDC / Event Bus", "var(--c-orange)")}
      <text x="530" y="138" text-anchor="end" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-mono), monospace">Events: OrderCreated -&gt; Paid -&gt; Shipped</text>

      <rect x="14" y="160" width="732" height="112" rx="8" fill="var(--c-green-soft)" stroke="var(--c-green)" stroke-width="1.2" stroke-dasharray="4 3"/>
      ${dLabel(28, 178, "READ SIDE (Projections &amp; Fast Queries — Eventually Consistent)", "var(--c-green)", 10, "start")}

      ${dBox(563, 192, 168, 56, "Projector Worker", "Build Materialized View", "var(--c-orange)", "var(--bg-card)", "var(--c-orange)")}
      ${dBox(358, 192, 155, 56, "Read DB (Denorm)", "Postgres / Elastic", "var(--c-green)", "var(--bg-card)", "var(--c-green)")}
      ${dBox(178, 192, 130, 56, "Query Handler", "GET /orders/:id", "var(--c-lime)", "var(--bg-card)", "var(--c-lime)")}
      ${dBox(28, 192, 105, 56, "Client", "Fast UI Read", "var(--c-green)", "var(--bg-card)", "var(--c-green)")}

      ${dArrow(563, 220, 515, 220, "Upsert", "var(--c-orange)")}
      ${dArrow(358, 220, 310, 220, "Select", "var(--c-green)")}
      ${dArrow(178, 220, 135, 220, "JSON", "var(--c-lime)")}
    `),
    steps: [
      "1. A write request arrives as a Command (e.g., PlaceOrder); the Command Handler loads the Aggregate by replaying its past events.",
      "2. If business invariants pass, the Aggregate emits new immutable domain events (OrderCreated, ItemReserved) appended to the Event Store.",
      "3. An asynchronous Event Bus or CDC stream delivers those events to Projector Workers, which update denormalized Read DB tables.",
      "4. Query Handlers read directly from the optimized Read DB with zero complex joins, trading strict immediacy for eventual consistency."
    ],
    explanation:
      "Think of a bank ledger versus your mobile banking screen. The ledger never erases a line; it only appends new transactions (`+$100`, `-$20`). Your app's balance screen is just a pre-calculated summary built from that ledger so it loads in milliseconds without summing ten years of history on every tap.\n\n**Event Sourcing** stores state changes as an append-only sequence of immutable facts in an `Event Store`, giving you a complete audit log and time-travel replay. **CQRS (Command Query Responsibility Segregation)** pairs naturally with it by splitting the write model (optimized for validation and throughput) from one or more read models (denormalized views in Postgres, Redis, or Elasticsearch) updated asynchronously via `Projector` workers.",
    keyTakeaway: "Event Sourcing preserves every state transition as an immutable log, while CQRS lets you scale and shape read views independently from write validation."
  },

  {
    id: "sd-saga-pattern",
    number: 56,
    category: "System Design",
    topicSlug: "system-design",
    color: "cyan",
    title: "Saga Pattern (Choreography vs Orchestration)",
    subtitle: "Distributed transactions via local ACID steps and compensating rollbacks",
    svg: dWrapSvg(760, 295, `
      <rect x="14" y="10" width="732" height="122" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(28, 28, "APPROACH A: CHOREOGRAPHY (Event-Driven, No Central Coordinator)", "var(--c-cyan)", 10, "start")}

      ${dBox(28, 42, 130, 50, "Order Service", "Create Pending", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(228, 42, 140, 50, "Payment Service", "Charge Card", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(438, 42, 140, 50, "Inventory Service", "Reserve Stock (FAIL)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(625, 42, 108, 50, "Event Broker", "Kafka / SNS", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dArrow(158, 58, 226, 58, "OrderCreated", "var(--c-blue)")}
      ${dArrow(368, 58, 436, 58, "PaymentDone", "var(--c-green)")}
      <line x1="438" y1="82" x2="158" y2="82" stroke="var(--c-red)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#darr)"/>
      <text x="298" y="114" text-anchor="middle" fill="var(--c-red)" font-size="9.5" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">Compensate: StockFailed -&gt; RefundPayment -&gt; CancelOrder</text>

      <rect x="14" y="146" width="732" height="138" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(28, 164, "APPROACH B: ORCHESTRATION (Central State Machine / Temporal / Step Functions)", "var(--c-indigo)", 10, "start")}

      ${dBox(28, 184, 155, 78, "Saga Orchestrator", "State Machine + Log", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}

      ${dBox(255, 174, 135, 44, "1. Reserve Stock", "Cmd + Compensate", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(425, 174, 135, 44, "2. Charge Card", "Cmd + Compensate", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(595, 174, 135, 44, "3. Ship Order", "FAILS (Timeout)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(183, 200, 253, 196, "Do 1", "var(--c-blue)")}
      ${dArrow(183, 222, 423, 218, "Do 2", "var(--c-green)")}
      ${dArrow(183, 244, 593, 218, "Do 3", "var(--c-red)")}

      <rect x="255" y="232" width="475" height="36" rx="5" fill="var(--c-red-soft)" stroke="var(--c-red)" stroke-width="1"/>
      <text x="492" y="254" text-anchor="middle" fill="var(--c-red)" font-size="10" font-weight="600" font-family="var(--font-mono), monospace">Step 3 fails -&gt; Orchestrator runs Undo(2: Refund) then Undo(1: Release) in reverse</text>
    `),
    steps: [
      "1. Instead of a blocking 2-Phase Commit lock across microservices, a Saga breaks a business flow into a sequence of local ACID transactions.",
      "2. In Choreography, each service listens to domain events and emits the next event, which is simple for 2-3 services but hard to trace as flows grow.",
      "3. In Orchestration, a durable Saga Orchestrator (e.g., Temporal or AWS Step Functions) explicitly commands each step and tracks state.",
      "4. When any step fails, the Saga executes compensating transactions (e.g., RefundCard, ReleaseInventory) in reverse order to restore consistency."
    ],
    explanation:
      "Booking a vacation involves a flight, a hotel, and a rental car from three separate companies—there is no single 'undo all' button if the car agency is sold out. Instead, you book them one by one, and if the last one fails, you call the hotel and airline to cancel your earlier reservations.\n\nBecause microservices own private databases, distributed `2PC` locks hurt availability. A **Saga** replaces distributed locks with **local ACID transactions** plus **compensating actions** (semantic rollbacks, since committed rows are already visible). **Choreography** avoids a single point of control using pub/sub events, whereas **Orchestration** centralizes workflow logic in a state machine, preventing cyclic dependencies and making retries and timeouts explicit.",
    keyTakeaway: "Sagas achieve eventual consistency across microservices without distributed locks by pairing every local transaction with an idempotent compensating rollback."
  },

  {
    id: "sd-distributed-tracing",
    number: 57,
    category: "System Design",
    topicSlug: "system-design",
    color: "cyan",
    title: "Distributed Tracing (OpenTelemetry traceparent Across Services)",
    subtitle: "W3C traceparent context propagation, spans, and waterfall assembly",
    svg: dWrapSvg(760, 285, `
      <rect x="14" y="10" width="732" height="28" rx="5" fill="var(--c-purple-soft)" stroke="var(--c-purple)" stroke-width="1.2"/>
      <text x="380" y="28" text-anchor="middle" fill="var(--c-purple)" font-size="10" font-weight="600" font-family="var(--font-mono), monospace">W3C Header: traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01  (ver-traceId-parentSpanId-flags)</text>

      ${dBox(20, 56, 140, 58, "API Gateway", "span: a1 | parent: -", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(210, 56, 140, 58, "Auth Service", "span: b2 | parent: a1", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(400, 56, 145, 58, "Order Service", "span: c3 | parent: a1", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(595, 56, 145, 58, "Postgres DB", "span: d4 | parent: c3", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(160, 85, 208, 85, "traceId", "var(--c-cyan)")}
      ${dArrow(350, 85, 398, 85, "traceId", "var(--c-blue)")}
      ${dArrow(545, 85, 593, 85, "SQL", "var(--c-indigo)")}

      <rect x="20" y="138" width="720" height="132" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(34, 156, "OTel Collector -&gt; Trace Backend (Jaeger / Tempo Waterfall for traceId 4bf9...)", "var(--text)", 10, "start")}

      ${dLabel(34, 180, "API Gateway (a1)", "var(--text-secondary)", 9.5, "start")}
      <rect x="160" y="169" width="540" height="14" rx="3" fill="var(--c-cyan)"/>
      ${dLabel(708, 180, "120ms", "var(--c-cyan)", 9.5, "start")}

      ${dLabel(34, 204, "Auth Service (b2)", "var(--text-secondary)", 9.5, "start")}
      <rect x="180" y="193" width="95" height="14" rx="3" fill="var(--c-blue)"/>
      ${dLabel(282, 204, "20ms", "var(--c-blue)", 9.5, "start")}

      ${dLabel(34, 228, "Order Service (c3)", "var(--text-secondary)", 9.5, "start")}
      <rect x="285" y="217" width="390" height="14" rx="3" fill="var(--c-indigo)"/>
      ${dLabel(682, 228, "88ms", "var(--c-indigo)", 9.5, "start")}

      ${dLabel(34, 252, "Postgres Query (d4)", "var(--text-secondary)", 9.5, "start")}
      <rect x="320" y="241" width="290" height="14" rx="3" fill="var(--c-orange)"/>
      ${dLabel(618, 252, "62ms (Bottleneck!)", "var(--c-orange)", 9.5, "start")}
    `),
    steps: [
      "1. At the edge (API Gateway), OpenTelemetry generates a globally unique 128-bit traceId and a root spanId (a1).",
      "2. On every outbound HTTP/gRPC/Kafka call, the W3C traceparent header propagates the traceId and current spanId as the parentSpanId.",
      "3. Each downstream service creates its own child span (b2, c3, d4), records start/end timestamps and tags, and emits spans asynchronously to an OTel Collector.",
      "4. The trace backend stitches all spans sharing the same traceId into a causal waterfall, instantly exposing which hop caused the latency spike."
    ],
    explanation:
      "When a package crosses four shipping hubs and arrives three days late, a single tracking number printed on the box lets you see the exact warehouse where it sat idle. In microservices, a `traceId` is that tracking number, and each hub's timestamped scan is a **span**.\n\nUsing the W3C **traceparent** header (`version-traceId-parentId-flags`), **OpenTelemetry** propagates context across process and async queue boundaries. Each service records its own `span_id` and `parent_span_id` without blocking the request, shipping batches out-of-band to an `OTel Collector`. Because high-traffic systems generate millions of spans, **tail-based sampling** waits until a trace finishes so it can keep 100% of error or slow traces while sampling healthy ones.",
    keyTakeaway: "Propagating a shared traceId and parentSpanId via traceparent lets OpenTelemetry reconstruct exact cross-service causality and pinpoint latency bottlenecks."
  },

  {
    id: "sd-thundering-herd",
    number: 58,
    category: "System Design",
    topicSlug: "system-design",
    color: "cyan",
    title: "Thundering Herd & Request Coalescing (Singleflight)",
    subtitle: "Preventing cache-stampede DB collapse via Singleflight, jittered TTL, and probabilistic early refresh",
    svg: dWrapSvg(760, 285, `
      <rect x="14" y="10" width="732" height="32" rx="5" fill="var(--c-red-soft)" stroke="var(--c-red)" stroke-width="1.2"/>
      <text x="380" y="30" text-anchor="middle" fill="var(--c-red)" font-size="10" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">WITHOUT PROTECTION: 10,000 cache misses simultaneously hit Primary DB -&gt; CPU 100% -&gt; Cascading Outage</text>

      ${dBox(20, 62, 135, 110, "10,000 Callers", "GET hot_key:99", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(195, 62, 130, 110, "Redis Cache", "KEY EXPIRED!", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(155, 117, 193, 117, "10k Miss", "var(--c-red)")}

      ${dBox(375, 62, 180, 110, "Singleflight Group", "In-Flight Map[key]", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      <text x="465" y="148" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-family="var(--font-mono), monospace">1 Leader + 9,999 Waiters</text>

      ${dArrow(325, 117, 373, 117, "Coalesce", "var(--c-cyan)")}

      ${dBox(610, 62, 130, 110, "Primary DB", "1 Single Query!", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(555, 100, 608, 100, "1 Req", "var(--c-green)")}
      ${dArrow(608, 136, 555, 136, "1 Resp", "var(--c-green)")}

      <rect x="20" y="196" width="720" height="74" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(34, 216, "Three Layers of Cache-Stampede Defense:", "var(--text)", 10.5, "start")}
      <text x="34" y="236" fill="var(--c-cyan)" font-size="9.5" font-weight="600" font-family="var(--font-mono), monospace">1. Singleflight: Deduplicate concurrent in-process misses into 1 DB call and broadcast result to all waiters.</text>
      <text x="34" y="254" fill="var(--c-purple)" font-size="9.5" font-weight="600" font-family="var(--font-mono), monospace">2. Jittered TTL: ttl = base + rand(0, 60s)  |  3. XFetch: Refresh early probabilistically before expiry.</text>
    `),
    steps: [
      "1. A popular hot key expires in Redis while 10,000 concurrent requests arrive for that exact key at the same millisecond.",
      "2. Instead of forwarding 10,000 identical queries to the database, an in-memory Singleflight coordinator checks an in-flight map by key.",
      "3. Only the first request (the leader) queries the Primary DB; the other 9,999 callers block on a shared promise/channel.",
      "4. When the leader gets the row, it writes it back to Redis with a jittered TTL and broadcasts the single result to all 9,999 waiters."
    ],
    explanation:
      "If 500 students in an auditorium all realize they need the same textbook page at once, sending all 500 to crowd the librarian's desk crashes the library. Instead, one person walks up, takes a photo of the page, and shares it in the group chat.\n\nThat is **Request Coalescing (Singleflight)**. By tracking in-flight keys in a local map (`singleflight.Group` in Go or promise deduplication in Node.js), concurrent cache misses collapse into a single upstream database query. To prevent stampedes across multiple app instances, pair Singleflight with **Jittered TTLs** (spreading expirations) and **Probabilistic Early Expiration (XFetch)** so a single worker refreshes hot keys in the background before they ever expire.",
    keyTakeaway: "Singleflight collapses thousands of concurrent cache misses into one database query, while jittered TTLs prevent synchronized expirations."
  },

  {
    id: "ai-neural-net-backprop",
    number: 59,
    category: "AI & Machine Learning",
    topicSlug: "ai",
    color: "purple",
    title: "How Neural Networks Learn (Forward Pass, Loss & Backpropagation)",
    subtitle: "Weights, activations, loss gradients via chain rule, and optimizer updates",
    svg: dWrapSvg(760, 285, `
      ${dLabel(380, 20, "FORWARD PASS (Compute Prediction &amp; Error)", "var(--c-blue)", 10.5)}

      ${dBox(20, 36, 100, 66, "Input x", "[x1, x2, ...]", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(162, 36, 145, 66, "Layer 1 (W1, b1)", "ReLU(W1*x + b1)", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(349, 36, 145, 66, "Layer 2 (W2, b2)", "Softmax(W2*h + b2)", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(536, 36, 92, 66, "Pred y_hat", "0.24 vs y=1", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(660, 36, 85, 66, "Loss L", "CrossEntropy", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(120, 69, 160, 69, "", "var(--c-blue)")}
      ${dArrow(307, 69, 347, 69, "h", "var(--c-purple)")}
      ${dArrow(494, 69, 534, 69, "", "var(--c-indigo)")}
      ${dArrow(628, 69, 658, 69, "", "var(--c-orange)")}

      <line x1="702" y1="102" x2="702" y2="178" stroke="var(--c-red)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#darr)"/>

      ${dBox(525, 180, 215, 58, "Chain Rule Gradients", "dL/dW2, dL/dW1 = dL/dy * dy/dh * dh/dW", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(250, 180, 225, 58, "Optimizer (AdamW)", "W_new = W - lr * grad", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(525, 209, 477, 209, "Grads", "var(--c-red)")}
      <path d="M 250 209 L 234 209 L 234 104" fill="none" stroke="var(--c-green)" stroke-width="1.6" marker-end="url(#darr)"/>
      <path d="M 362 180 L 362 140 L 421 140 L 421 104" fill="none" stroke="var(--c-green)" stroke-width="1.6" marker-end="url(#darr)"/>

      ${dLabel(380, 264, "BACKPROPAGATION: Blame assignment from Loss back to every weight, repeated over millions of steps", "var(--c-red)", 10)}
    `),
    steps: [
      "1. Forward Pass: Input vectors flow through linear matrix multiplications (W*x + b) and non-linear activations (ReLU/GELU) to produce a prediction y_hat.",
      "2. Loss Computation: A loss function (e.g., Cross-Entropy or MSE) measures how far y_hat is from the ground-truth label y as a single scalar.",
      "3. Backpropagation: Using the calculus chain rule, gradients (dL/dW) flow backward from the Loss to quantify each weight's exact contribution to the error.",
      "4. Optimizer Step: AdamW nudges every weight slightly in the opposite direction of its gradient (W_new = W - lr * grad), shrinking the error on future examples."
    ],
    explanation:
      "Imagine throwing darts blindfolded while a coach calls out 'two inches too high, one inch left.' You do not overhaul your entire throw; you make a tiny adjustment to your wrist and shoulder angles based on that feedback, and after thousands of throws you hit the bullseye.\n\nIn a neural network, the **Forward Pass** makes a guess, and the **Loss** scores how wrong it was. **Backpropagation** applies the chain rule of calculus in reverse to compute `dL/dW`—the exact slope telling every weight whether increasing it would raise or lower the error. An optimizer like `AdamW` then scales those gradients by a learning rate `lr` and momentum estimates to update billions of parameters stably.",
    keyTakeaway: "Neural networks learn by pairing a forward prediction pass with chain-rule backpropagation to nudge every weight in the direction that minimizes loss."
  },

  {
    id: "ai-self-attention",
    number: 60,
    category: "AI & Machine Learning",
    topicSlug: "ai",
    color: "purple",
    title: "Self-Attention & Multi-Head Attention (Q, K, V Intuition)",
    subtitle: "Query-Key dot-product similarity, Softmax weights, and Value aggregation across heads",
    svg: dWrapSvg(760, 290, `
      ${dBox(18, 42, 118, 126, "Input Tokens", "\"The bank river\"", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      <text x="77" y="138" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-family="var(--font-mono), monospace">Embeddings X</text>

      ${dBox(176, 26, 96, 44, "Query (Q)", "X * W_q", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(176, 84, 96, 44, "Key (K)", "X * W_k", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(176, 142, 96, 44, "Value (V)", "X * W_v", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(136, 76, 174, 48, "", "var(--c-purple)")}
      ${dArrow(136, 105, 174, 106, "", "var(--c-cyan)")}
      ${dArrow(136, 134, 174, 164, "", "var(--c-green)")}

      ${dBox(314, 34, 155, 76, "Similarity &amp; Softmax", "Softmax(Q*K^T / sqrt(d))", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(272, 48, 312, 60, "", "var(--c-purple)")}
      ${dArrow(272, 106, 312, 84, "", "var(--c-cyan)")}

      ${dBox(314, 130, 155, 56, "Weighted Sum", "AttnWeights * V", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dArrow(391, 110, 391, 128, "", "var(--c-orange)")}
      ${dArrow(272, 164, 312, 160, "", "var(--c-green)")}

      ${dBox(515, 42, 110, 144, "Multi-Head", "h1 .. h8 Parallel", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}
      <text x="570" y="142" text-anchor="middle" fill="var(--text-secondary)" font-size="9" font-family="var(--font-mono), monospace">Concat(h1..h8)</text>
      ${dArrow(469, 158, 513, 114, "", "var(--c-indigo)")}

      ${dBox(656, 74, 88, 80, "Output", "Linear W_o", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(625, 114, 654, 114, "", "var(--c-pink)")}

      <rect x="18" y="206" width="726" height="68" rx="7" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(32, 226, "Attention Example for token \"bank\":", "var(--text)", 10, "start")}
      <text x="32" y="246" fill="var(--c-orange)" font-size="9.5" font-weight="600" font-family="var(--font-mono), monospace">Weights:  \"The\" = 0.08  |  \"bank\" = 0.20  |  \"river\" = 0.72  --&gt; Resolves \"bank\" as riverbank, not finance!</text>
      <text x="32" y="264" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans), Inter, sans-serif">Multi-Head lets Head 1 track syntax, Head 2 track pronouns, and Head 3 track semantic context simultaneously.</text>
    `),
    steps: [
      "1. Each token embedding X is projected by learned weight matrices into three vectors: Query (what I look for), Key (what I advertise), and Value (what I carry).",
      "2. Computing Q * K^T / sqrt(d_k) measures pairwise relevance between every token and every other token in the sequence.",
      "3. Applying a causal mask (for decoders) and Softmax turns raw scores into probability weights summing to 1, which then blend the Value vectors.",
      "4. Multi-Head Attention runs 8-96 independent attention heads in parallel, concatenates them, and projects through W_o for rich contextual embeddings."
    ],
    explanation:
      "Think of a research library where every word holds up a label (**Key**) describing what it is about, and simultaneously broadcasts a search request (**Query**). When the word 'bank' searches for context, it strongly matches the Key of 'river' and borrows 72% of 'river's meaning (**Value**) so the model knows it is a muddy shoreline, not a vault.\n\nMathematically, `Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V`. Dividing by `sqrt(d_k)` prevents dot products from growing too large and saturating softmax gradients. **Multi-Head Attention** splits the embedding dimension into multiple heads so one head can link verbs to subjects while another links pronouns to nouns in a single parallel matrix operation.",
    keyTakeaway: "Self-Attention dynamically routes information between all tokens via Query-Key similarity scores, letting every word absorb context from the entire sequence."
  },

  {
    id: "ai-llm-training-pipeline",
    number: 61,
    category: "AI & Machine Learning",
    topicSlug: "ai",
    color: "purple",
    title: "LLM Training Pipeline (Pre-training, SFT & RLHF / DPO)",
    subtitle: "From raw internet next-token prediction to instruction following and human preference alignment",
    svg: dWrapSvg(760, 275, `
      <rect x="14" y="14" width="228" height="204" rx="8" fill="var(--c-blue-soft)" stroke="var(--c-blue)" stroke-width="1.3"/>
      ${dLabel(128, 34, "STAGE 1: PRE-TRAINING", "var(--c-blue)", 10.5)}
      ${dBox(30, 48, 196, 46, "15T+ Tokens Corpus", "Web, Books, Code, Papers", "var(--c-blue)", "var(--bg-card)", "var(--c-blue)")}
      ${dBox(30, 108, 196, 42, "Next-Token Objective", "Predict token t+1 (Self-Sup)", "var(--c-cyan)", "var(--bg-card)", "var(--c-cyan)")}
      ${dBox(30, 162, 196, 42, "Base Model", "World Knowledge, Raw Text", "var(--c-indigo)", "var(--bg-card)", "var(--c-indigo)")}

      <rect x="266" y="14" width="228" height="204" rx="8" fill="var(--c-purple-soft)" stroke="var(--c-purple)" stroke-width="1.3"/>
      ${dLabel(380, 34, "STAGE 2: SFT (FINE-TUNING)", "var(--c-purple)", 10.5)}
      ${dBox(282, 48, 196, 46, "100K Curated Demos", "(Prompt, Ideal Answer)", "var(--c-purple)", "var(--bg-card)", "var(--c-purple)")}
      ${dBox(282, 108, 196, 42, "Supervised Loss", "Imitate Assistant Format", "var(--c-pink)", "var(--bg-card)", "var(--c-pink)")}
      ${dBox(282, 162, 196, 42, "Instruct Model", "Follows Chat &amp; Format", "var(--c-purple)", "var(--bg-card)", "var(--c-purple)")}

      <rect x="518" y="14" width="228" height="204" rx="8" fill="var(--c-green-soft)" stroke="var(--c-green)" stroke-width="1.3"/>
      ${dLabel(632, 34, "STAGE 3: RLHF / DPO", "var(--c-green)", 10.5)}
      ${dBox(534, 48, 196, 46, "Preference Pairs", "Chosen (y_w) vs Rejected (y_l)", "var(--c-orange)", "var(--bg-card)", "var(--c-orange)")}
      ${dBox(534, 108, 196, 42, "PPO + Reward / DPO", "Maximize Chosen Probability", "var(--c-green)", "var(--bg-card)", "var(--c-green)")}
      ${dBox(534, 162, 196, 42, "Aligned Assistant", "Helpful, Honest, Safe", "var(--c-lime)", "var(--bg-card)", "var(--c-lime)")}

      ${dArrow(242, 183, 264, 183, "", "var(--c-blue)")}
      ${dArrow(494, 183, 516, 183, "", "var(--c-purple)")}

      <rect x="14" y="232" width="732" height="32" rx="5" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1"/>
      <text x="380" y="252" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-family="var(--font-mono), monospace">Compute Split:  99% GPU-hours in Pre-training  |  &lt;1% in SFT &amp; Post-training Alignment (KL-penalty keeps base skills intact)</text>
    `),
    steps: [
      "1. Pre-training consumes ~99% of total compute, training a transformer to predict the next token across trillions of web, book, and code tokens.",
      "2. The resulting Base Model knows facts and syntax but only completes documents—it does not naturally answer questions as an assistant.",
      "3. Supervised Fine-Tuning (SFT) trains on 10K-1M high-quality (Prompt, Ideal Response) pairs to teach chat turn-taking and instruction following.",
      "4. Alignment (RLHF via PPO, or Direct Preference Optimization / DPO) uses Chosen vs Rejected response pairs to steer tone, accuracy, and safety."
    ],
    explanation:
      "Pre-training is like reading an entire library to master language and facts, but if someone asks you a question, you might just recite another question from a trivia book. **SFT** is like role-playing as a helpful tutor with a small set of model answers, and **RLHF/DPO** is the coaching phase where humans rank two answers side by side so you learn nuance and judgment.\n\nIn **Pre-training**, self-supervised cross-entropy loss builds world knowledge. **SFT** shifts the model's distribution into assistant-style responses. Finally, **RLHF** trains a Reward Model on `(chosen, rejected)` pairs and optimizes the policy with `PPO` (plus a `KL-divergence` penalty so it doesn't forget language), while **DPO** skips the separate reward model and optimizes preference margins directly.",
    keyTakeaway: "Pre-training builds raw knowledge, SFT teaches instruction-following format, and RLHF/DPO aligns behavior with human preferences."
  },

  {
    id: "ai-kv-cache-speculative",
    number: 62,
    category: "AI & Machine Learning",
    topicSlug: "ai",
    color: "purple",
    title: "KV Cache, Prefill vs Decode & Speculative Decoding",
    subtitle: "Eliminating O(N^2) recomputation with cached Keys/Values and draft-model verification",
    svg: dWrapSvg(760, 290, `
      <rect x="14" y="10" width="732" height="122" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(28, 28, "1. PREFILL (Compute-Bound, Parallel) vs DECODE (Memory-Bandwidth-Bound, Sequential)", "var(--c-purple)", 10, "start")}

      ${dBox(28, 42, 165, 72, "Prefill Phase", "All Prompt Tokens at Once", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(245, 42, 225, 72, "KV Cache (GPU VRAM)", "Store K_1..K_n, V_1..V_n", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(525, 42, 205, 72, "Decode Step (t_n+1)", "Compute 1 q,k,v -&gt; Append KV", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}

      ${dArrow(193, 78, 243, 78, "Write KV", "var(--c-blue)")}
      ${dArrow(470, 66, 523, 66, "Read KV", "var(--c-purple)")}
      ${dArrow(523, 94, 470, 94, "Append", "var(--c-cyan)")}

      <rect x="14" y="146" width="732" height="132" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(28, 164, "2. SPECULATIVE DECODING (2-3x Faster Autoregressive Generation, Exact Same Output Distribution)", "var(--c-green)", 10, "start")}

      ${dBox(28, 182, 160, 62, "Draft Model (Small)", "Fast: guesses 4 tokens", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(235, 182, 175, 62, "4 Draft Tokens", "[t1] [t2] [t3] [t4?]", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(455, 182, 165, 62, "Target Model (70B)", "Verifies ALL 4 in 1 Pass", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(648, 182, 86, 62, "Accept 3+", "1x Latency!", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}

      ${dArrow(188, 213, 233, 213, "", "var(--c-orange)")}
      ${dArrow(410, 213, 453, 213, "Batch", "var(--c-green)")}
      ${dArrow(620, 213, 646, 213, "Verify", "var(--c-lime)")}

      <text x="380" y="266" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-family="var(--font-mono), monospace">Why it works: Reading 70B weights once for 4 tokens costs nearly the same VRAM bandwidth as reading them for 1 token.</text>
    `),
    steps: [
      "1. During Prefill, the entire user prompt is processed in parallel (compute-bound), populating the GPU VRAM KV Cache with Keys and Values for all prompt tokens.",
      "2. During Decode, generating each new token only computes Q, K, and V for that single token, reads prior K/V from cache, and appends the new K/V.",
      "3. Because Decode is memory-bandwidth bound, loading 70B weights from HBM to generate 1 token wastes GPU compute; Speculative Decoding fixes this.",
      "4. A tiny Draft Model rapidly guesses K tokens, and the large Target Model verifies all K tokens in one parallel forward pass, yielding 2-3x speedup with zero quality loss."
    ],
    explanation:
      "Reading a 500-page book just to write the next single word is exhausting; keeping sticky notes on the key facts (**KV Cache**) lets you write each new word by glancing only at your notes. **Speculative Decoding** goes a step further: an intern drafts the next four words, and the senior editor checks all four in one glance.\n\nWithout a **KV Cache**, generating `N` tokens repeats `O(t^2)` attention work at each step (`O(N^3)` total across `N` tokens). Caching previous `K` and `V` tensors drops each decode step to `O(t)` (`O(N^2)` total), shifting the bottleneck from FLOPs to **GPU HBM memory bandwidth**. **Speculative Decoding** exploits that idle compute by having a small draft model propose `K` tokens and using rejection sampling in one parallel target-model pass—guaranteeing mathematically identical output probabilities.",
    keyTakeaway: "KV caching cuts total generation attention work from O(N^3) to O(N^2), while Speculative Decoding turns memory-bound sequential decoding into parallel batch verification."
  },

  {
    id: "ai-agents-react-loop",
    number: 63,
    category: "AI & Machine Learning",
    topicSlug: "ai",
    color: "purple",
    title: "AI Agents Loop (ReAct: Thought, Tool Call, Observation, Answer)",
    subtitle: "Iterative reasoning-acting cycle with JSON tool schemas, sandboxed execution, and context memory",
    svg: dWrapSvg(760, 290, `
      ${dBox(16, 48, 128, 128, "User Goal", "\"Check order #42 &amp; refund if late\"", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      <text x="80" y="156" text-anchor="middle" fill="var(--text-secondary)" font-size="8.5" font-family="var(--font-mono), monospace">+ Tool Schemas</text>

      ${dArrow(144, 96, 206, 62, "Prompt", "var(--c-blue)")}

      ${dBox(208, 22, 165, 62, "1. Thought (LLM)", "Reason: \"Need status first\"", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(422, 22, 165, 62, "2. Action / Tool Call", "get_order({id: 42})", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(422, 134, 165, 62, "3. Tool Runtime", "Sandboxed API / DB / Code", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(208, 134, 165, 62, "4. Observation", "{status: \"delayed_5d\"}", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(373, 53, 420, 53, "JSON", "var(--c-orange)")}
      ${dArrow(504, 84, 504, 132, "Execute", "var(--c-cyan)")}
      ${dArrow(422, 165, 375, 165, "Result", "var(--c-green)")}
      ${dArrow(290, 134, 290, 86, "Append Context", "var(--c-purple)")}

      ${dBox(624, 78, 120, 72, "Final Answer", "end_turn -&gt; User", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dArrow(373, 66, 622, 108, "Done (No Tool)", "var(--c-lime)")}

      <rect x="16" y="220" width="728" height="54" rx="7" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(30, 240, "Production Guardrails &amp; Memory:", "var(--text)", 10, "start")}
      <text x="30" y="258" fill="var(--text-secondary)" font-size="9.5" font-family="var(--font-mono), monospace">Max Iterations (e.g. 10)  |  Token/Cost Budget  |  Human-in-the-Loop Approval for Destructive Tools (refund/delete)</text>
    `),
    steps: [
      "1. The agent receives the user goal along with a system prompt and JSON Schema definitions of available tools (APIs, SQL, code sandboxes).",
      "2. In the Thought & Action step, the LLM decides it lacks live data and emits a structured tool_call (e.g., get_order({id: 42})) instead of guessing.",
      "3. The host runtime executes the tool safely outside the LLM and appends the JSON Observation back into the conversation message history.",
      "4. The loop repeats (Thought -> Action -> Observation) until the LLM has enough evidence to stop calling tools and return a Final Answer."
    ],
    explanation:
      "A standard chatbot is like an expert locked in a room with only their memory; an **AI Agent** is that same expert given a phone, a calculator, and a browser. When asked a question, they pause, make a call, read the result, and decide the next step.\n\nUnder the **ReAct (Reason + Act)** loop, the LLM is not executing code itself—it emits structured JSON `tool_call` payloads that your application runtime validates and executes. Each **Observation** is appended to the context window, allowing multi-step planning and error recovery. Production agents enforce `max_steps`, token budgets, and human-in-the-loop confirmation before running irreversible side-effect tools.",
    keyTakeaway: "An AI agent is a while-loop around an LLM that alternates between reasoning, structured tool execution, and context-appended observations until the goal is solved."
  }
];
