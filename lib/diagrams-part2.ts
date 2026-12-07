import {
  ArchitectureDiagram,
  dBox,
  dArrow,
  dLabel,
  dWrapSvg,
} from "./diagram-helpers";

export const DIAGRAMS_PART_2: ArchitectureDiagram[] = [
  // ── 11. LSM-Tree & Write-Ahead Log (WAL) Writes ──
  {
    id: "lsm-wal",
    number: 11,
    category: "Databases & Caching",
    color: "red",
    title: "LSM-Tree & Write-Ahead Log (WAL) Writes",
    subtitle: "Sequential append-only writes that turn random disk I/O into fast memory & sorted file merges",
    svg: dWrapSvg(
      740,
      255,
      `
      ${dBox(15, 100, 105, 54, "Client Write", "PUT key = val", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(180, 34, 145, 56, "MemTable (RAM)", "Sorted skip-list", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(180, 176, 145, 56, "WAL (Disk)", "Append-only fsync", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(385, 34, 135, 56, "L0 SSTables", "Immutable sorted", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(580, 34, 145, 56, "L1 / L2 SSTables", "Compacted &amp; merged", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(385, 176, 340, 56, "Read Path: MemTable -&gt; Bloom Filter -&gt; SSTables", "Bloom filters skip disk files missing the key", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dArrow(120, 116, 180, 68, "2. RAM", "var(--c-orange)")}
      ${dArrow(120, 138, 180, 198, "1. WAL", "var(--c-red)")}
      ${dArrow(325, 62, 385, 62, "Flush", "var(--c-indigo)")}
      ${dArrow(520, 62, 580, 62, "Compact", "var(--c-green)")}
      ${dArrow(452, 176, 452, 94, "", "var(--c-purple)")}
      ${dLabel(464, 138, "Index + Bloom lookup", "var(--c-purple)", 9.5, "start")}
    `
    ),
    steps: [
      "Append the mutation sequentially to the on-disk Write-Ahead Log (WAL) for crash durability.",
      "Insert the key-value pair into an in-memory sorted structure called the MemTable.",
      "When the MemTable fills up, freeze it and flush it to disk as an immutable Level-0 SSTable.",
      "Background compaction merges overlapping SSTables into deeper levels, discarding overwritten or deleted keys.",
    ],
    explanation:
      "Imagine taking notes during a fast lecture: instead of flipping through a massive binder to insert each fact in alphabetical order, you scribble every new line at the bottom of a scratchpad. Later, when class ends, you neatly sort and merge those scratchpad pages into your permanent archive.\n\nWrite-heavy databases like RocksDB, Cassandra, and LevelDB use **LSM-Trees** to avoid slow random disk seeks. Every write is first appended to the **WAL** (`fsync`) and inserted into the in-memory `MemTable`. Once full, the `MemTable` flushes as an immutable `SSTable`, while background **compaction** merges files and **Bloom filters** keep reads fast by skipping files that cannot contain the requested key.",
    keyTakeaway:
      "LSM-Trees convert expensive random disk writes into fast sequential appends and in-memory inserts, trading background compaction work for blazing write throughput.",
  },

  // ── 12. MVCC (Multi-Version Concurrency Control) ──
  {
    id: "mvcc-snapshots",
    number: 12,
    category: "Databases & Caching",
    color: "purple",
    title: "MVCC (Multi-Version Concurrency Control)",
    subtitle: "Readers never block writers and writers never block readers by keeping timestamped row versions",
    svg: dWrapSvg(
      740,
      250,
      `
      ${dBox(20, 32, 145, 56, "Tx 10 (Reader)", "Snapshot: xid &lt;= 10", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(20, 162, 145, 56, "Tx 12 (Writer)", "UPDATE balance = 90", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dBox(230, 32, 195, 56, "Row v1: balance = 100", "xmin=5, xmax=12", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(230, 162, 195, 56, "Row v2: balance = 90", "xmin=12, xmax=inf", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dBox(495, 32, 225, 56, "Tx 10 Reads 100", "Zero read locks acquired", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(495, 162, 225, 56, "Background VACUUM", "Reclaims v1 after Tx 10 ends", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(165, 60, 230, 60, "Reads", "var(--c-blue)")}
      ${dArrow(165, 190, 230, 190, "Writes", "var(--c-purple)")}
      ${dArrow(425, 60, 495, 60, "Visible", "var(--c-cyan)")}
      ${dArrow(327, 88, 327, 158, "", "var(--c-purple)")}
      ${dLabel(338, 128, "Appends v2", "var(--c-purple)", 9.5, "start")}
    `
    ),
    steps: [
      "Each transaction receives a monotonically increasing transaction ID (xid) and a consistent snapshot.",
      "When a writer updates a row, the engine leaves the old version intact and appends a new version tagged with xmin.",
      "Concurrent readers inspect xmin and xmax metadata to read only the version valid for their snapshot.",
      "Once no active transaction can see an older version, background garbage collection (VACUUM) reclaims the dead tuple.",
    ],
    explanation:
      "Think of MVCC like Git branches for database rows. Instead of locking a file so nobody else can read it while you edit, you save a new commit while readers who opened the repository earlier continue viewing their exact historical snapshot without waiting.\n\nIn engines like PostgreSQL and InnoDB, every row stores visibility bounds such as `xmin` (creating transaction) and `xmax` (deleting or updating transaction). **Tx 10** ignores `Row v2` because `xmin=12` is newer than its snapshot, seeing `100` lock-free while **Tx 12** commits `90` in parallel.",
    keyTakeaway:
      "MVCC eliminates read-write lock contention by serving each transaction a consistent point-in-time snapshot from multiple row versions.",
  },

  // ── 13. Caching Patterns ──
  {
    id: "caching-patterns",
    number: 13,
    category: "Databases & Caching",
    color: "cyan",
    title: "Caching Patterns (Cache-Aside, Write-Through, Write-Behind)",
    subtitle: "Three core strategies balancing read latency, write consistency, and durability",
    svg: dWrapSvg(
      740,
      285,
      `
      ${dLabel(18, 57, "Cache-Aside", "var(--c-cyan)", 11, "start")}
      ${dBox(135, 26, 105, 52, "App", "Read / Write", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(325, 26, 140, 52, "Redis Cache", "1. Check hit", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(550, 26, 170, 52, "Primary DB", "2. On miss, load &amp; fill", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(240, 52, 325, 52, "1. Get", "var(--c-cyan)")}
      ${dArrow(465, 52, 550, 52, "2. Miss", "var(--c-green)")}

      ${dLabel(18, 148, "Write-Through", "var(--c-indigo)", 11, "start")}
      ${dBox(135, 117, 105, 52, "App", "Write req", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(325, 117, 140, 52, "Cache", "Sync update", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(550, 117, 170, 52, "Primary DB", "Sync commit", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(240, 143, 325, 143, "1. Write", "var(--c-indigo)")}
      ${dArrow(465, 143, 550, 143, "2. Sync", "var(--c-green)")}

      ${dLabel(18, 239, "Write-Behind", "var(--c-orange)", 11, "start")}
      ${dBox(135, 208, 105, 52, "App", "Fast ACK", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(325, 208, 140, 52, "Cache + Queue", "Buffer writes", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(550, 208, 170, 52, "Primary DB", "Async batch flush", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(240, 234, 325, 234, "1. Write", "var(--c-orange)")}
      ${dArrow(465, 234, 550, 234, "2. Async", "var(--c-green)")}
    `
    ),
    steps: [
      "Cache-Aside: the application checks the cache first and loads from the database only on a cache miss.",
      "Write-Through: every write updates the cache and synchronously commits to the database before returning.",
      "Write-Behind: writes acknowledge immediately in the cache and flush asynchronously in batches to the database.",
      "Choose based on whether your workload prioritizes lazy simplicity, strict consistency, or raw write speed.",
    ],
    explanation:
      "Caching strategies mirror how you manage groceries: **Cache-Aside** is checking your fridge first and running to the store only when out of milk; **Write-Through** is logging every purchase in both your fridge and ledger immediately; **Write-Behind** is tossing receipts into a basket and updating the ledger once a week.\n\nIn **Cache-Aside**, the `App` manages misses and TTLs, keeping unused keys out of RAM. **Write-Through** guarantees cache and `Primary DB` stay in sync at the cost of higher write latency, whereas **Write-Behind** absorbs massive write spikes by batching updates asynchronously, risking data loss if the cache crashes before flushing.",
    keyTakeaway:
      "Cache-Aside optimizes read-heavy workloads simply, Write-Through enforces consistency, and Write-Behind maximizes write throughput.",
  },

  // ── 14. Redis Single-Threaded Event Loop & Persistence ──
  {
    id: "redis-architecture",
    number: 14,
    category: "Databases & Caching",
    color: "red",
    title: "Redis Single-Threaded Event Loop & Persistence (RDB vs AOF)",
    subtitle: "How one CPU core handles hundreds of thousands of ops/sec with durable disk backups",
    svg: dWrapSvg(
      740,
      250,
      `
      ${dBox(15, 92, 120, 62, "Clients (10k+)", "Pipelined cmds", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(185, 92, 135, 62, "I/O Multiplexer", "epoll / kqueue", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(375, 74, 165, 98, "Event Loop (1 Thread)", "RAM-only, zero locks", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(595, 34, 130, 60, "RDB Snapshot", "Point-in-time fork", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(595, 152, 130, 60, "AOF Log", "Append every write", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(135, 123, 185, 123, "TCP", "var(--c-blue)")}
      ${dArrow(320, 123, 375, 123, "Ready", "var(--c-orange)")}
      ${dArrow(540, 102, 595, 68, "Fork", "var(--c-purple)")}
      ${dArrow(540, 144, 595, 178, "fsync", "var(--c-green)")}
    `
    ),
    steps: [
      "Thousands of client sockets connect concurrently and send commands over non-blocking TCP.",
      "An OS I/O multiplexer (epoll or kqueue) notifies Redis whenever sockets have ready commands.",
      "The single-threaded event loop executes each command atomically in RAM without mutexes or context switches.",
      "Persistence runs via periodic RDB child-process forks and/or an Append-Only File (AOF) logging each mutation.",
    ],
    explanation:
      "A single master chef working at a well-stocked prep counter can plate dishes faster than ten cooks constantly bumping into each other and waiting for shared knives. Because Redis operates entirely in RAM, its bottleneck is network I/O and memory bandwidth, not CPU.\n\nUsing `epoll`/`kqueue`, Redis multiplexes thousands of connections into one **single-threaded event loop**, making commands like `INCR` and `ZADD` inherently atomic with zero lock overhead. For durability, **RDB** forks a child process via copy-on-write for compact snapshots, while **AOF** appends every write (`fsync everysec`) for minimal data loss.",
    keyTakeaway:
      "Redis achieves sub-millisecond speed by combining I/O multiplexing with a lock-free, single-threaded RAM event loop and out-of-band RDB/AOF persistence.",
  },

  // ── 15. What Happens When You Type a URL ──
  {
    id: "url-journey",
    number: 15,
    category: "Backend & Networking",
    color: "blue",
    title: "What Happens When You Type a URL (DNS to HTTP)",
    subtitle: "End-to-end journey from browser address bar to rendered pixels",
    svg: dWrapSvg(
      740,
      245,
      `
      ${dBox(15, 38, 115, 58, "1. Browser", "Cache &amp; HSTS", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(165, 38, 125, 58, "2. DNS Lookup", "Domain -&gt; IP", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(325, 38, 125, 58, "3. TCP + TLS", "Secure socket", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(485, 38, 115, 58, "4. CDN / LB", "Edge or Origin", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(635, 38, 90, 58, "5. Render", "HTML / DOM", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(130, 67, 165, 67, "", "var(--c-blue)")}
      ${dArrow(290, 67, 325, 67, "", "var(--c-cyan)")}
      ${dArrow(450, 67, 485, 67, "", "var(--c-indigo)")}
      ${dArrow(600, 67, 635, 67, "", "var(--c-orange)")}

      ${dBox(15, 145, 340, 68, "Resolution &amp; Secure Transport", "OS/ISP DNS -&gt; Root/TLD/Auth -&gt; SYN/ACK + TLS 1.3", "var(--border)", "var(--bg-muted)", "var(--text)")}
      ${dBox(385, 145, 340, 68, "HTTP Request &amp; Browser Pipeline", "GET / -&gt; 200 OK -&gt; Parse DOM, CSSOM, JS &amp; Paint", "var(--border)", "var(--bg-muted)", "var(--text)")}
    `
    ),
    steps: [
      "The browser parses the URL, checks its cache and HSTS list, and upgrades HTTP to HTTPS if required.",
      "A recursive DNS resolver translates the hostname into an IP address via Root, TLD, and Authoritative servers.",
      "The client opens a TCP connection and completes a TLS handshake to establish an encrypted channel.",
      "An HTTP GET request hits the CDN or load balancer, returns HTML/CSS/JS, and the browser paints the DOM.",
    ],
    explanation:
      "Typing a URL is like mailing a letter to a friend whose street address you forgot: first you check your personal address book, then ask the post office directory for the coordinates, verify the recipient's ID at the door, and finally exchange packages.\n\nYour browser checks local caches and **DNS** records (`A`/`AAAA`) to resolve the server's IP. It then performs a **TCP + TLS** handshake to encrypt traffic before sending `GET /index.html` to a **CDN** or origin server, which streams back HTML that the browser parses into the DOM, CSSOM, and rendered pixels.",
    keyTakeaway:
      "Every page load chains DNS resolution, TCP/TLS connection setup, HTTP routing, and browser DOM rendering within tens of milliseconds.",
  },

  // ── 16. TCP 3-Way Handshake vs TLS 1.3 Handshake ──
  {
    id: "tcp-vs-tls",
    number: 16,
    category: "Backend & Networking",
    color: "indigo",
    title: "TCP 3-Way Handshake vs TLS 1.3 Handshake",
    subtitle: "How reliable transport and modern 1-RTT encryption are established before data flows",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dLabel(185, 22, "TCP 3-Way Handshake (1 RTT)", "var(--c-blue)", 11.5, "middle")}
      ${dBox(35, 34, 90, 28, "Client", "", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(245, 34, 90, 28, "Server", "", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      <line x1="80" y1="62" x2="80" y2="232" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="290" y1="62" x2="290" y2="232" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${dArrow(80, 88, 290, 114, "1. SYN (seq=x)", "var(--c-blue)")}
      ${dArrow(290, 138, 80, 164, "2. SYN-ACK (seq=y, ack=x+1)", "var(--c-indigo)")}
      ${dArrow(80, 188, 290, 214, "3. ACK (ack=y+1)", "var(--c-green)")}
      ${dLabel(185, 250, "Reliable byte stream ready", "var(--text-muted)", 10, "middle")}

      <line x1="370" y1="15" x2="370" y2="255" stroke="var(--border)" stroke-width="1.5"/>

      ${dLabel(555, 22, "TLS 1.3 Handshake (1 RTT)", "var(--c-purple)", 11.5, "middle")}
      ${dBox(405, 34, 90, 28, "Client", "", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(615, 34, 90, 28, "Server", "", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      <line x1="450" y1="62" x2="450" y2="232" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="660" y1="62" x2="660" y2="232" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${dArrow(450, 88, 660, 114, "1. ClientHello + KeyShare", "var(--c-purple)")}
      ${dArrow(660, 138, 450, 164, "2. ServerHello + Cert + Finished", "var(--c-indigo)")}
      ${dArrow(450, 188, 660, 214, "3. Finished + Encrypted Data", "var(--c-green)")}
      ${dLabel(555, 250, "1 RTT (vs 2 RTT in TLS 1.2)", "var(--text-muted)", 10, "middle")}
    `
    ),
    steps: [
      "TCP begins with the client sending SYN, the server replying SYN-ACK, and the client confirming with ACK.",
      "With TCP open, TLS 1.3 sends ClientHello along with its ephemeral Diffie-Hellman KeyShare in the first flight.",
      "The server responds with ServerHello, its certificate, and Finished—deriving symmetric session keys immediately.",
      "The client sends its Finished message bundled with the first encrypted HTTP request, cutting handshake latency to 1 RTT.",
    ],
    explanation:
      "Before two strangers share a secret over walkie-talkies, they first confirm they can hear each other ('Can you hear me?' -> 'Yes, hear you!' -> 'Great'), and only then agree on a secret code word. TCP handles the 'can you hear me' reliability check, while TLS establishes the secret cipher.\n\n**TCP's 3-way handshake** synchronizes sequence numbers (`SYN`, `SYN-ACK`, `ACK`) in **1 RTT**. Immediately after, **TLS 1.3** sends `ClientHello` with a speculative `KeyShare`, letting the server reply with its certificate and keys in a single round-trip—twice as fast as legacy TLS 1.2.",
    keyTakeaway:
      "TCP guarantees ordered delivery in 1 RTT, and TLS 1.3 layers forward-secret encryption on top in just 1 additional RTT.",
  },

  // ── 17. HTTP/1.1 vs HTTP/2 Multiplexing vs HTTP/3 (QUIC) ──
  {
    id: "http-versions",
    number: 17,
    category: "Backend & Networking",
    color: "pink",
    title: "HTTP/1.1 vs HTTP/2 Multiplexing vs HTTP/3 (QUIC)",
    subtitle: "Evolution from sequential connections to multiplexed streams and UDP-based QUIC",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(15, 24, 145, 56, "HTTP/1.1 (TCP)", "1 req/conn at a time", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(190, 32, 95, 40, "Req / Res 1", "", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(300, 32, 95, 40, "Blocked...", "", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(410, 32, 95, 40, "Req / Res 2", "", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dLabel(530, 56, "Head-of-Line (HOL) Blocking", "var(--c-red)", 10.5, "start")}

      ${dBox(15, 104, 145, 56, "HTTP/2 (TCP)", "Multiplexed frames", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}
      ${dBox(190, 104, 315, 56, "Single TCP Pipe: Stream 1 | Stream 2 | Stream 3", "Interleaved binary frames + HPACK", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}
      ${dLabel(530, 136, "TCP packet loss stalls all", "var(--c-orange)", 10.5, "start")}

      ${dBox(15, 184, 145, 56, "HTTP/3 (QUIC/UDP)", "Independent streams", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(190, 192, 95, 40, "Stream 1", "Isolated", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(300, 192, 95, 40, "Stream 2", "Loss here", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(410, 192, 95, 40, "Stream 3", "Keeps flowing", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dLabel(530, 216, "No TCP HOL + 0-RTT", "var(--c-green)", 10.5, "start")}
    `
    ),
    steps: [
      "HTTP/1.1 processes one request at a time per TCP connection, forcing browsers to open 6+ parallel sockets.",
      "HTTP/2 multiplexes many binary streams over a single TCP connection with header compression (HPACK).",
      "However, if one TCP packet drops in HTTP/2, the OS stalls every stream waiting for retransmission.",
      "HTTP/3 replaces TCP with QUIC over UDP, isolating packet loss per stream and combining transport + TLS setup.",
    ],
    explanation:
      "HTTP/1.1 is a single-lane tollbooth where a slow truck holds up every car behind it. HTTP/2 widens the road into multiple lanes sharing one bridge—until a pothole on that single bridge forces every lane to stop. HTTP/3 builds separate, independent bridges for each lane.\n\n**HTTP/2** eliminates application-level blocking by interleaving binary frames over one TCP socket, but still suffers from **TCP Head-of-Line (HOL) blocking** on packet loss. **HTTP/3** runs on **QUIC** (over UDP), giving each stream independent loss recovery and built-in TLS 1.3 encryption with **0-RTT** resumption.",
    keyTakeaway:
      "HTTP/2 solves HTTP-level blocking via multiplexing, while HTTP/3 over QUIC eliminates transport-level Head-of-Line blocking.",
  },

  // ── 18. Session Cookie vs JWT Authentication ──
  {
    id: "session-vs-jwt",
    number: 18,
    category: "Backend & Networking",
    color: "green",
    title: "Session Cookie vs JWT Authentication",
    subtitle: "Comparing stateful server-side session lookups against stateless cryptographic tokens",
    svg: dWrapSvg(
      740,
      255,
      `
      ${dLabel(20, 22, "Stateful Session Cookie", "var(--c-green)", 11, "start")}
      ${dBox(20, 34, 115, 54, "Client", "Cookie: sid=abc", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(205, 34, 140, 54, "API Server", "Lookup sid=abc", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(420, 34, 145, 54, "Session Store", "Redis: sid -&gt; user", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(595, 34, 130, 54, "Instant Revoke", "Delete key in DB", "var(--border)", "var(--bg-muted)", "var(--text)")}
      ${dArrow(135, 61, 205, 61, "Cookie", "var(--c-blue)")}
      ${dArrow(345, 61, 420, 61, "Query", "var(--c-orange)")}

      <line x1="20" y1="122" x2="720" y2="122" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>

      ${dLabel(20, 148, "Stateless JWT (JSON Web Token)", "var(--c-purple)", 11, "start")}
      ${dBox(20, 160, 115, 54, "Client", "Bearer eyJhbG...", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(205, 160, 140, 54, "API Server", "Verify signature", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(420, 160, 145, 54, "Public Key / JWKS", "No DB round-trip", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(595, 160, 130, 54, "Harder Revoke", "Valid until exp", "var(--border)", "var(--bg-muted)", "var(--text)")}
      ${dArrow(135, 187, 205, 187, "JWT", "var(--c-purple)")}
      ${dArrow(345, 187, 420, 187, "Verify", "var(--c-cyan)")}
    `
    ),
    steps: [
      "Session auth issues an opaque session ID cookie and stores user state in a central store like Redis.",
      "Each subsequent request forces the API server to query the session store, enabling instant logout or revocation.",
      "JWT auth signs a JSON payload (header.payload.signature) with a secret or private key and sends it to the client.",
      "Any microservice verifies the JWT signature locally using a public key (JWKS) with zero database lookup.",
    ],
    explanation:
      "A session cookie is like a coat-check ticket: the number itself means nothing until the attendant looks it up in the back room, and they can invalidate your ticket anytime. A JWT is like a tamper-proof laminated passport: any border officer can verify the official stamp on the spot without calling headquarters.\n\n**Stateful sessions** keep payloads tiny and make revocation trivial by deleting `sid` from **Redis**, at the cost of a shared store lookup. **Stateless JWTs** scale effortlessly across microservices via **JWKS** signature verification, though revoking a stolen token early requires short expirations (`exp`) or a denylist.",
    keyTakeaway:
      "Use stateful session cookies when instant revocation and simplicity matter, and short-lived JWTs for decentralized, stateless microservice auth.",
  },

  // ── 19. OAuth 2.0 + PKCE Flow ──
  {
    id: "oauth-pkce",
    number: 19,
    category: "Backend & Networking",
    color: "purple",
    title: "OAuth 2.0 + PKCE Flow",
    subtitle: "Proof Key for Code Exchange prevents authorization code interception in SPAs and mobile apps",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(20, 22, 135, 48, "App + Browser", "Generates verifier", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(300, 22, 145, 48, "Auth Server", "/authorize &amp; /token", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(580, 22, 140, 48, "Resource API", "Protected data", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <line x1="87" y1="70" x2="87" y2="250" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="372" y1="70" x2="372" y2="218" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="650" y1="70" x2="650" y2="250" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 3"/>

      ${dArrow(87, 102, 372, 102, "1. /authorize + code_challenge = SHA256(verifier)", "var(--c-blue)")}
      ${dArrow(372, 136, 87, 136, "2. Redirect with short-lived auth_code", "var(--c-purple)")}
      ${dArrow(87, 170, 372, 170, "3. POST /token (auth_code + raw code_verifier)", "var(--c-orange)")}
      ${dArrow(372, 204, 87, 204, "4. Verify hash -&gt; return access_token", "var(--c-green)")}
      ${dArrow(87, 238, 650, 238, "5. GET /api/data with Bearer access_token", "var(--c-cyan)")}
    `
    ),
    steps: [
      "The app generates a random code_verifier, hashes it into a code_challenge, and redirects the user to /authorize.",
      "After the user logs in and consents, the Auth Server redirects back with a one-time authorization code.",
      "The app posts the authorization code along with the original unhashed code_verifier to the /token endpoint.",
      "The Auth Server hashes the verifier, confirms it matches the original challenge, and issues an access_token.",
    ],
    explanation:
      "Public apps like SPAs and mobile clients cannot safely hide a static client secret inside their source code. PKCE solves this by acting like a dynamic padlock: you lock a box with a one-time combination (`code_challenge`) before sending it across town, and only the person holding the original key (`code_verifier`) can unlock the final token.\n\nEven if malware intercepts the `auth_code` from a browser redirect, it cannot exchange it at `/token` without the secret `code_verifier` kept in app memory. Once **SHA-256(verifier)** matches the stored `code_challenge`, the **Auth Server** returns the `access_token` to call the **Resource API**.",
    keyTakeaway:
      "OAuth 2.0 with PKCE binds every authorization code to a dynamically generated secret, securing public clients without a static client secret.",
  },

  // ── 20. Rate Limiting Algorithms ──
  {
    id: "rate-limiting",
    number: 20,
    category: "Backend & Networking",
    color: "yellow",
    title: "Rate Limiting Algorithms (Token Bucket vs Sliding Window)",
    subtitle: "Protecting APIs from abuse and spikes with burst-friendly buckets or smooth rolling windows",
    svg: dWrapSvg(
      740,
      255,
      `
      ${dLabel(185, 22, "Token Bucket (Allows Bursts)", "var(--c-orange)", 11.5, "middle")}
      ${dBox(20, 40, 125, 52, "Refill Rate", "+r tokens / sec", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(205, 40, 140, 52, "Bucket (Cap = B)", "Stores tokens", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(20, 148, 325, 58, "Request Consumes 1 Token", "Empty -&gt; HTTP 429 Too Many Requests", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(145, 66, 205, 66, "Add", "var(--c-yellow)")}
      ${dArrow(275, 92, 275, 148, "", "var(--c-orange)")}
      ${dLabel(286, 124, "Consume 1", "var(--c-orange)", 9.5, "start")}
      ${dLabel(185, 236, "Smooth average rate, permits short bursts", "var(--text-muted)", 10, "middle")}

      <line x1="370" y1="15" x2="370" y2="245" stroke="var(--border)" stroke-width="1.5"/>

      ${dLabel(555, 22, "Sliding Window (Smooth Boundary)", "var(--c-cyan)", 11.5, "middle")}
      ${dBox(395, 40, 325, 52, "Rolling Window [t - W, t]", "Weighted prev + current window count", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(395, 148, 325, 58, "Threshold Check", "count &lt;= Limit -&gt; Allow | &gt; Limit -&gt; 429", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(557, 92, 557, 148, "", "var(--c-cyan)")}
      ${dLabel(568, 124, "Evaluate", "var(--c-cyan)", 9.5, "start")}
      ${dLabel(555, 236, "Prevents 2x traffic spike at minute edges", "var(--text-muted)", 10, "middle")}
    `
    ),
    steps: [
      "Token Bucket refills tokens into a fixed-capacity bucket at a steady rate r up to maximum B.",
      "Each incoming API request removes one token; if the bucket is empty, the gateway returns HTTP 429.",
      "Sliding Window tracks a rolling interval [t - W, t] by weighting the previous window's count with the current one.",
      "Enforcing limits at the edge (API gateway or Redis Lua script) shields downstream databases from overload.",
    ],
    explanation:
      "A **Token Bucket** is like an arcade machine that hands you one play coin every minute, up to a jar limit of ten: if you save up coins, you can play ten games back-to-back, then drop to one per minute. A **Sliding Window** is like a bouncer counting how many guests entered in the last rolling 60 minutes rather than resetting the clicker at the top of the hour.\n\n**Token Bucket** (`r` refill, `B` burst capacity) excels when legitimate users send short traffic bursts. **Sliding Window** counters eliminate the classic Fixed Window flaw where a user fires `100` requests at `12:00:59` and `100` more at `12:01:01`, doubling the intended limit.",
    keyTakeaway:
      "Token Bucket gracefully absorbs legitimate traffic bursts, while Sliding Window enforces strict rolling limits without boundary spikes.",
  },
];
