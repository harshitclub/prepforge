# Computer Networks & Operating Systems for Backend Engineers (200 Questions)

A complete, step-by-step **Computer Networks (100 Questions)** and **Operating Systems (100 Questions)** guide written specifically in the context of **Backend Engineering, Linux servers, Node.js/APIs, Databases, and Cloud deployments**. Every term is explained in plain English with **Study Tips**, **Linux CLI checks**, and **real production scenarios**.

---

## Table of Contents
- [Part 1: 100 Computer Networks (CN) Questions (Basics → Advanced)](#part-1-100-computer-networks-cn-questions-basics--advanced)
- [Part 2: 100 Operating Systems (OS) Questions (Basics → Advanced)](#part-2-100-operating-systems-os-questions-basics--advanced)

---

## Part 1: 100 Computer Networks (CN) Questions (Basics → Advanced)

### Step 1: Network Fundamentals, IP, MAC, Ports & Models (Q1–Q15)

#### Q1. What is the difference between a MAC Address and an IP Address?
- **Concepts Used:** Data Link Layer (L2) vs. Network Layer (L3), Local vs. Global Addressing.
- **Answer:**
  - **MAC Address:** A permanent hardware ID burned into your network card (`00:1A:2B:3C:4D:5E`), used **only** to deliver frames on the same local Wi-Fi/LAN.
  - **IP Address:** A logical network address (`192.168.1.10` or `34.120.5.1`) assigned by your router/ISP/cloud, used to route packets across the internet.

#### Q2. Explain IPv4 vs. IPv6 and why IPv6 exists.
- **Concepts Used:** Address Exhaustion, 32-bit vs. 128-bit.
- **Answer:**
  IPv4 uses 32 bits (~4.3 billion addresses—we ran out!). IPv6 uses 128 bits (`2001:0db8::1`), providing virtually unlimited addresses (`3.4 × 10^38`) and simpler routing. Most cloud backends support dual-stack (IPv4 + IPv6).

#### Q3. What is the difference between Public IP, Private IP, `127.0.0.1`, and `0.0.0.0`?
- **Concepts Used:** RFC 1918 Private Ranges, Loopback, Binding Interfaces.
- **Answer:**
  - **Public IP:** Reachable from anywhere on the internet (e.g., your Load Balancer).
  - **Private IP:** Only reachable inside your local Wi-Fi or Cloud VPC (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`). Your Databases should **only** have Private IPs!
  - **`127.0.0.1` (`localhost`):** Loopback—only reachable from the *same machine*.
  - **`0.0.0.0`:** When your backend server listens on `0.0.0.0:3000`, it accepts connections on **all** network interfaces (mandatory inside Docker containers—if you bind to `127.0.0.1` inside Docker, the host/LB can't reach it!).

#### Q4. What is NAT (Network Address Translation) and why does your Cloud VPC need a NAT Gateway?
- **Concepts Used:** Private-to-Public Translation, Outbound Internet Access.
- **Answer:**
  NAT lets multiple devices with Private IPs share **one** Public IP to access the internet. In AWS/GCP, your backend containers sit in a **Private Subnet** (no public IP). To call Stripe or `npm install` outbound, they go through a **NAT Gateway**—so they can talk *out*, while hackers on the internet can't initiate connections *in*.

#### Q5. What is CIDR notation (like `10.0.1.0/24`) in simple terms?
- **Concepts Used:** Subnetting, IP Range Sizing.
- **Answer:**
  `/24` means the first 24 bits (out of 32) are fixed as the network prefix, leaving `32 - 24 = 8` bits for hosts (`2^8 = 256` IPs, ~251 usable in AWS). `/16` gives `65,536` IPs (typical for a Cloud VPC).

#### Q6. What are Ports (0–65535), and which ports must every backend engineer know?
- **Concepts Used:** Process Multiplexing, Well-Known vs. Ephemeral Ports.
- **Answer:**
  An IP identifies the **machine**; a Port identifies the **specific program** running on that machine.
  - **Must-know ports:** `22` (SSH), `53` (DNS), `80` (HTTP), `443` (HTTPS), `3306` (MySQL), `5432` (PostgreSQL), `6379` (Redis), `27017` (MongoDB).
  - **Ephemeral ports (`32768–60999`):** Temporary source ports your OS picks automatically when making outbound requests (like `fetch()` or DB connections).

#### Q7. Explain the OSI 7-Layer Model vs. TCP/IP 4-Layer Model (where does backend code live?).
- **Concepts Used:** Layer Abstraction, Protocol Placement.
- **Answer:**
  - **TCP/IP 4 Layers:**
    1. **Link (OSI 1–2):** Ethernet, Wi-Fi, MAC addresses.
    2. **Internet (OSI 3):** IP, ICMP (`ping`), routing.
    3. **Transport (OSI 4):** TCP, UDP, Ports.
    4. **Application (OSI 5–7):** HTTP, HTTPS/TLS, DNS, WebSockets, gRPC, SSH.
  *(Backend devs work mostly at Layers 4 & 7!)*

#### Q8. What happens when you run `ping` vs. `traceroute`?
- **Concepts Used:** ICMP, TTL (Time-To-Live), Hop Inspection.
- **Answer:**
  - `ping` sends ICMP Echo Requests to check if a host is reachable and measures round-trip time (RTT). *(Note: Many cloud servers block ICMP, so `ping` failing doesn't always mean HTTP is down!)*
  - `traceroute` sends packets with `TTL = 1, 2, 3...` to reveal every router hop along the path and where packets are slowing down or dropping.

#### Q9. What is ARP (Address Resolution Protocol)?
- **Concepts Used:** IP-to-MAC Mapping on LAN.
- **Answer:**
  Before sending a packet to `192.168.1.1` (your router) on local Wi-Fi, your OS broadcasts *"Who has `192.168.1.1`? Tell me your MAC!"* and caches the reply in its ARP table.

#### Q10. What is MTU (Maximum Transmission Unit) and why does it matter in Cloud/VPNs?
- **Concepts Used:** Packet Fragmentation, `1500` bytes.
- **Answer:**
  MTU is the largest packet size an interface accepts without splitting (standard Ethernet = `1500` bytes). VPNs/tunnels add headers—if MTU isn't adjusted, large packets get dropped silently when fragmentation is disabled.

#### Q11–Q15 (Quick-Fire Network Fundamentals):
- **Q11. How to check open ports on Linux/Mac/Windows:** `ss -tulnp` (Linux) or `lsof -i :3000` (macOS/Linux) or `netstat -ano` (Windows).
- **Q12. What is a Socket?** The combination of `(IP Address + Port + Protocol)` representing one endpoint of a network connection.
- **Q13. Full-Duplex vs. Half-Duplex:** Full-duplex sends and receives simultaneously (modern Ethernet, WebSockets); Half-duplex is one direction at a time (walkie-talkie).
- **Q14. Unicast vs. Broadcast vs. Multicast vs. Anycast:** Unicast = 1-to-1; Broadcast = 1-to-all on LAN; Multicast = 1-to-group; Anycast = 1-to-nearest-server sharing the same IP (CDNs!).
- **Q15. Study Tip:** Run `ss -tulnp` or `lsof -i :3000` while running an Express server locally to see your app literally bound to `0.0.0.0:3000`!

---

### Step 2: DNS — How Domain Names Become IPs (Q16–Q25)

#### Q16. Trace a DNS Lookup step-by-step from browser to IP address.
- **Concepts Used:** Browser/OS Cache, Recursive Resolver, Root, TLD, Authoritative Nameserver.
- **Answer:**
  1. Check **Browser Cache** → **OS Cache** (`/etc/hosts` & OS DNS cache).
  2. Ask **Recursive Resolver** (your ISP or `8.8.8.8` / `1.1.1.1`).
  3. Resolver asks **Root Server (`.`)** → points to `.com` **TLD Server**.
  4. TLD Server → points to `myapp.com`'s **Authoritative Nameserver** (e.g., Cloudflare / Route53).
  5. Authoritative NS returns the IP (`34.120.5.1`), which is cached per its **TTL**.

#### Q17. Explain the 6 essential DNS Record Types (`A`, `AAAA`, `CNAME`, `MX`, `TXT`, `NS`).
- **Concepts Used:** DNS Zone Configuration.
- **Answer:**
  - `A`: Domain → IPv4 (`34.120.5.1`).
  - `AAAA`: Domain → IPv6.
  - `CNAME`: Alias Domain → Another Domain (`www.app.com` → `app.com`). *(Cannot be used on root/apex domain `app.com` in standard DNS!)*
  - `MX`: Mail servers for receiving emails.
  - `TXT`: Arbitrary text (SPF/DKIM email verification, domain ownership checks).
  - `NS`: Which nameservers are authoritative for this domain.

#### Q18. What is DNS TTL, and how should you use it before a server migration?
- **Concepts Used:** DNS Caching, Cutover Planning.
- **Answer:**
  **TTL (Time-To-Live)** tells resolvers how many seconds to cache an IP (e.g., `3600s` = 1 hour).
  *Pro Tip:* 24 hours *before* migrating a domain to a new Load Balancer IP, lower TTL to **`60s`** so users switch to the new IP within 1 minute instead of hitting the dead IP for an hour!

#### Q19. Why can `dns.lookup()` in Node.js hurt performance under high load?
- **Concepts Used:** `libuv` Thread Pool Blocking vs. `dns.resolve()`.
- **Answer:**
  `dns.lookup()` uses OS `getaddrinfo()`, which blocks a **`libuv` thread pool** thread (only 4 by default!). If a backend calls many uncached external hostnames, it can starve `fs` and `crypto`! Enable DNS caching or connection pooling.

#### Q20. What is GeoDNS and DNS-based Failover?
- **Concepts Used:** Latency Routing, Health Checks.
- **Answer:**
  **GeoDNS** (e.g., AWS Route53) returns Mumbai's LB IP to Indian users and Frankfurt's LB IP to European users. With health checks, if Mumbai goes down, Route53 stops returning Mumbai's IP automatically.

#### Q21–Q25 (Quick-Fire DNS):
- **Q21. How to debug DNS from CLI:** `dig +trace myapp.com` or `nslookup myapp.com`.
- **Q22. What is `/etc/hosts`?** Local static file checked *before* DNS—used for local overrides or blocking domains.
- **Q23. What is Reverse DNS (`PTR`)?** Maps IP → Domain (critical for email servers so Gmail doesn't mark your emails as spam!).
- **Q24. What is DNS Spoofing / DNSSEC?** Forging fake DNS replies; DNSSEC cryptographically signs DNS records so resolvers can verify authenticity.
- **Q25. Why does a Load Balancer give you a DNS name (`xxx.elb.amazonaws.com`) instead of a static IP?** Because LB underlying IPs scale and rotate behind the scenes—you point a `CNAME` / `ALIAS` at the DNS name.

---

### Step 3: Transport Layer — TCP vs. UDP & Connection Lifecycle (Q26–Q45)

#### Q26. Compare TCP vs. UDP in backend engineering.
- **Concepts Used:** Reliability, Ordering, Overhead.
- **Answer:**
  - **TCP:** Connection-oriented, guaranteed ordered delivery, retransmits lost packets, flow & congestion control. Used for **HTTP/1.1, HTTP/2, REST, PostgreSQL, Redis, SSH**.
  - **UDP:** Connectionless, fire-and-forget, minimal header (8 bytes vs 20+ bytes), no ordering/retransmit delay. Used for **DNS, video/audio calls (WebRTC), gaming, HTTP/3 (QUIC)**.

#### Q27. Explain the TCP 3-Way Handshake (`SYN` → `SYN-ACK` → `ACK`).
- **Concepts Used:** Connection Establishment, Sequence Numbers, RTT Cost.
- **Answer:**
  1. **Client → Server (`SYN`):** *"Hi, I want to connect, my starting sequence number is X."*
  2. **Server → Client (`SYN-ACK`):** *"Got it, my starting number is Y, expecting X+1."*
  3. **Client → Server (`ACK`):** *"Got Y, sending data now!"*
  *(Notice: This takes 1 full Round-Trip Time before a single byte of HTTP is sent—plus another 1–2 RTTs for TLS!)*

#### Q28. What is a SYN Flood Attack, and how do SYN Cookies defend against it?
- **Concepts Used:** Half-Open Connections, Backlog Queue Exhaustion.
- **Answer:**
  Attacker sends millions of `SYN` packets with fake IPs and never sends the final `ACK`, filling the server's half-open connection queue so real users can't connect. **SYN Cookies** encode connection state in the `SYN-ACK` sequence number instead of allocating RAM until the final `ACK` arrives.

#### Q29. Explain the TCP 4-Way Teardown (`FIN` / `ACK`) and what `TIME_WAIT` means.
- **Concepts Used:** Graceful Close, `TIME_WAIT` (2×MSL), Ephemeral Port Exhaustion.
- **Answer:**
  Since TCP is full-duplex (2-way), each side closes its direction with `FIN` + `ACK` (4 packets total).
  The side that closes **first** enters **`TIME_WAIT`** for ~60 seconds (2×MSL) to ensure delayed packets from the old connection don't confuse a brand-new connection on the same port.
  *Backend Gotcha:* If your API opens and closes 1,000 new short-lived TCP connections/sec to Redis/Postgres without **Connection Pooling / Keep-Alive**, you'll run out of ephemeral ports stuck in `TIME_WAIT`!

#### Q30. What is `CLOSE_WAIT` in `ss` / `netstat`, and why is it a bug in your backend code?
- **Concepts Used:** Unclosed Sockets, Resource Leak.
- **Answer:**
  `CLOSE_WAIT` means the **remote** side closed the connection (`FIN`), the OS acknowledged it, and now the OS is waiting for **your application code** to call `socket.close()`. Thousands of `CLOSE_WAIT` sockets mean a **socket leak** in your HTTP client/DB driver!

#### Q31. What is Flow Control (Sliding Window) vs. Congestion Control in TCP?
- **Concepts Used:** Receiver Buffer Protection vs. Network Router Protection.
- **Answer:**
  - **Flow Control (Sliding Window):** Protects a **slow receiver**—the receiver advertises how much free buffer space (`rwnd`) it has so the sender doesn't overwhelm its RAM.
  - **Congestion Control:** Protects the **network/routers** in between—starts slow (Slow Start) and halves sending rate if packet loss occurs so the internet doesn't collapse.

#### Q32. What is TCP Head-of-Line (HoL) Blocking?
- **Concepts Used:** In-Order Byte Stream, Packet Loss Latency.
- **Answer:**
  TCP delivers bytes strictly in order. If Packet #2 is lost on Wi-Fi, Packets #3, #4, #5 sit waiting in the OS buffer until Packet #2 is retransmitted—stalling *all* multiplexed HTTP/2 streams on that TCP connection! (HTTP/3 over QUIC fixes this.)

#### Q33. What is Nagle's Algorithm, and why do low-latency backends set `TCP_NODELAY`?
- **Concepts Used:** Small Packet Buffering vs. Immediate Flush.
- **Answer:**
  Nagle's algorithm buffers tiny writes (e.g., 10 bytes) until an `ACK` arrives to save bandwidth. Combined with Delayed ACKs, this adds **40–200ms** artificial lag! Node.js, Redis, and Postgres drivers set `TCP_NODELAY = true` to send packets immediately.

#### Q34. Explain the difference between `ECONNREFUSED`, `ETIMEDOUT`, and `ECONNRESET` in backend logs.
- **Concepts Used:** Troubleshooting Network Errors.
- **Answer:**
  - **`ECONNREFUSED`:** Server is reachable, *but* nothing is listening on that port (e.g., Postgres crashed or wrong port) → OS immediately sent `RST`.
  - **`ETIMEDOUT`:** Packet disappeared into a black hole (firewall/Security Group silently dropping packets, or server completely dead).
  - **`ECONNRESET`:** Connection was open, and the other side abruptly killed it (`RST`—e.g., peer crashed, or `keepAliveTimeout` mismatch with Load Balancer!).

#### Q35. What is TCP Keep-Alive vs. HTTP Keep-Alive?
- **Concepts Used:** Dead Peer Detection vs. Connection Reuse.
- **Answer:**
  - **HTTP Keep-Alive:** Reuses an open TCP connection for multiple sequential HTTP requests (avoids repeating 3-way handshake).
  - **TCP Keep-Alive:** Sends tiny empty probe packets on an idle TCP socket to detect if the remote server silently crashed/unplugged.

#### Q36–Q45 (Quick-Fire Transport Layer):
- **Q36. `SO_REUSEADDR`:** Lets a restarting server bind to port `3000` immediately even if old sockets are in `TIME_WAIT`.
- **Q37. Listen Backlog (`somaxconn`):** Queue size for incoming TCP connections waiting for `accept()`; increase on high-traffic servers so bursts don't drop connections.
- **Q38. `RST` vs `FIN`:** `FIN` = polite goodbye; `RST` = immediate hang-up/abort.
- **Q39. Why Connection Pooling matters:** Skips TCP 3-way handshake + TLS handshake + DB auth on every query (saves 20–100ms per query!).
- **Q40. What is QUIC?** Google's UDP-based transport powering HTTP/3: built-in TLS 1.3, independent streams (no HoL blocking), and connection migration (switching Wi-Fi → 5G without dropping!).
- **Q41. Bandwidth vs. Latency:** Bandwidth = width of the pipe (Mbps); Latency = how fast 1 drop travels (ms).
- **Q42. RTT (Round-Trip Time):** Time for a packet to go Client → Server → Client.
- **Q43. Ephemeral Port Exhaustion:** Hitting ~28k–64k outbound connections to the same `(IP, port)`—fixed by connection pooling and Keep-Alive.
- **Q44. Half-Open Connection:** One side crashed without sending `FIN`; detected via application heartbeats (`ping`/`pong`) or TCP Keep-Alive.
- **Q45. Study Tip:** Run `curl -v https://example.com` in your terminal right now and read the top lines—you'll literally see DNS, TCP connect, TLS handshake, and HTTP headers in action!

---

### Step 4: Security in Transit — HTTPS, TLS & Certificates (Q46–Q60)

#### Q46. Why is plain HTTP dangerous, and what 3 things does HTTPS (TLS) guarantee?
- **Concepts Used:** Encryption, Integrity, Authentication.
- **Answer:**
  Plain HTTP sends passwords, tokens, and JSON in **plaintext** (anyone on public Wi-Fi or an ISP router can read or modify it). **TLS** guarantees:
  1. **Confidentiality:** Encrypted—nobody can read it.
  2. **Integrity:** Tamper-proof (MAC/AEAD)—nobody can alter bytes in flight.
  3. **Authentication:** Certificate proves you're talking to the real `myapp.com`, not an imposter.

#### Q47. How does TLS combine Symmetric and Asymmetric encryption?
- **Concepts Used:** Public/Private Keys (RSA/ECDHE) + Fast Session Key (AES/ChaCha20).
- **Answer:**
  - **Asymmetric encryption** (Public/Private key) is slow, so it's used **only during the TLS Handshake** to verify identity and safely agree on a shared secret.
  - **Symmetric encryption** (AES-GCM / ChaCha20) is 1,000x faster, so both sides use the agreed session key to encrypt all actual HTTP data!

#### Q48. What happens during the TLS 1.3 Handshake?
- **Concepts Used:** 1-RTT Handshake, Forward Secrecy (ECDHE).
- **Answer:**
  1. **ClientHello:** Sends supported TLS versions, cipher suites, and key share.
  2. **ServerHello + Certificate + Finished:** Server picks cipher, sends its key share + SSL certificate signed by a CA, and both derive the symmetric session key.
  3. **Client verifies cert + sends encrypted HTTP** immediately (**1-RTT** total—twice as fast as TLS 1.2's 2-RTT!).

#### Q49. What is a Certificate Authority (CA) and a Certificate Chain?
- **Concepts Used:** Chain of Trust, Root CAs, Let's Encrypt.
- **Answer:**
  Anyone can generate a self-signed certificate. Browsers/OSes ship a list of trusted **Root CAs** (DigiCert, Let's Encrypt, ISRG). Your server's cert is signed by an Intermediate CA, which is signed by a trusted Root CA—proving your domain ownership.

#### Q50. What is mTLS (Mutual TLS) and when do backends use it?
- **Concepts Used:** Zero-Trust Service-to-Service Auth, Client Certificates.
- **Answer:**
  In normal TLS, only the **server** shows a certificate. In **mTLS**, **both** client and server present and verify certificates! Used in banking APIs, B2B integrations, and internal microservices (Service Mesh) so only authorized services can call each other.

#### Q51. What is SNI (Server Name Indication)?
- **Concepts Used:** Multi-Domain TLS Hosting on 1 IP.
- **Answer:**
  If one Load Balancer IP hosts `a.com` and `b.com`, how does it know which SSL certificate to send before decrypting HTTP? **SNI** sends the hostname (`a.com`) in plaintext inside `ClientHello` so the server picks the right cert!

#### Q52. What is Forward Secrecy (ECDHE)?
- **Concepts Used:** Ephemeral Session Keys, Past Traffic Protection.
- **Answer:**
  If a hacker records your encrypted traffic today and steals your server's private key 2 years later, **Forward Secrecy** ensures they still *cannot* decrypt past sessions because every connection generated a temporary ephemeral key (`ECDHE`) that was thrown away after the session.

#### Q53. What is HSTS (`Strict-Transport-Security`)?
- **Concepts Used:** Preventing HTTP Downgrade Attacks.
- **Answer:**
  An HTTP response header telling browsers: *"Never connect to this domain over plain `http://` for the next 1 year—always upgrade to `https://` locally before sending a packet!"*

#### Q54. Why should TLS usually terminate at the Load Balancer / Nginx instead of inside Node.js?
- **Concepts Used:** TLS Termination, Cert Management, CPU Offloading.
- **Answer:**
  Terminating TLS at Nginx/ALB/Cloudflare centralizes SSL certificates (auto-renewal via Let's Encrypt/ACM), lets the L7 proxy inspect HTTP paths/headers, and keeps backend app servers simpler and faster.

#### Q55–Q60 (Quick-Fire TLS & Security):
- **Q55. Symmetric vs. Asymmetric key sizes:** AES-256 (symmetric) is ~equivalent in strength to RSA-15360 or ECC-512; ECC (Elliptic Curve) is much faster and smaller than RSA.
- **Q56. Mixed Content Error:** An `https://` page trying to load an `http://` script/image—browsers block it for security.
- **Q57. Certificate Expiry Outage:** Expired SSL certs break all API clients immediately—use automated cert managers (ACM, Certbot, Caddy).
- **Q58. Certificate Pinning:** Mobile apps hardcoding your server's public key hash to stop MITM proxies—careful, because rotating certs without updating the app breaks old mobile builds!
- **Q59. TLS 1.2 vs. TLS 1.3:** TLS 1.3 removed weak legacy ciphers (RC4, SHA1, static RSA) and cut handshake latency in half (1-RTT).
- **Q60. CLI check for SSL certs:** `curl -vI https://google.com` or `openssl s_client -connect myapp.com:443`.

---

### Step 5: Application Layer — HTTP, CORS, Real-Time & gRPC (Q61–Q80)

#### Q61. Explain HTTP Request and Response anatomy.
- **Concepts Used:** Start Line, Headers, Blank Line, Body.
- **Answer:**
  - **Request:** `Method + Path + Version` (`GET /users HTTP/1.1`), `Headers` (`Host`, `Authorization`, `Content-Type`), optional `Body`.
  - **Response:** `Version + Status Code` (`HTTP/1.1 200 OK`), `Headers` (`Content-Type`, `Set-Cookie`, `Cache-Control`), `Body`.

#### Q62. What are Safe vs. Idempotent HTTP methods?
- **Concepts Used:** `GET`, `HEAD`, `OPTIONS`, `PUT`, `DELETE`, `POST`, `PATCH`.
- **Answer:**
  - **Safe (read-only, no server state change):** `GET`, `HEAD`, `OPTIONS`.
  - **Idempotent (1x = Nx same state):** `GET`, `HEAD`, `OPTIONS`, `PUT`, `DELETE`.
  - **Neither:** `POST` (creates a new resource each time unless an `Idempotency-Key` is used), `PATCH` (can be non-idempotent like `increment: 1`).

#### Q63. Compare HTTP/1.1 vs. HTTP/2 vs. HTTP/3.
- **Concepts Used:** Text vs. Binary, Multiplexing, Header Compression, QUIC.
- **Answer:**
  - **HTTP/1.1:** Text-based, 1 request at a time per TCP socket (slow HoL blocking).
  - **HTTP/2:** Binary framing, **multiplexes** dozens of parallel requests over 1 TCP connection, HPACK header compression.
  - **HTTP/3:** Runs over **QUIC (UDP)**—no TCP HoL blocking, faster connection setup, survives Wi-Fi → 5G switches!

#### Q64. What is CORS (Cross-Origin Resource Sharing) and why does it only happen in browsers?
- **Concepts Used:** Same-Origin Policy (`scheme + host + port`), Preflight `OPTIONS`.
- **Answer:**
  Browsers enforce the **Same-Origin Policy** so a malicious tab (`evil.com`) can't silently call `bank.com/api` using your cookies.
  `http://localhost:5173` calling `http://localhost:3000` is **cross-origin** (different port!). For JSON/Auth requests, the browser sends an `OPTIONS` **preflight** first. `curl`/Postman ignore CORS because they aren't browsers.

#### Q65. What is Chunked Transfer Encoding (`Transfer-Encoding: chunked`)?
- **Concepts Used:** Streaming HTTP Responses Without `Content-Length`.
- **Answer:**
  When a server streams a dynamic response (like SSE or an AI response or a large DB CSV export) and doesn't know the total byte size upfront, it sends `Transfer-Encoding: chunked`—writing `[size]\r\n[data]\r\n` chunks ending with `0\r\n\r\n`.

#### Q66. How do HTTP Caching Headers (`Cache-Control`, `ETag`, `304 Not Modified`) work?
- **Concepts Used:** Browser/CDN Caching, Conditional Validation.
- **Answer:**
  - `Cache-Control: public, max-age=3600`: Browser/CDN serves cached copy for 1 hour with **zero** server hit.
  - `ETag: "abc123"`: Fingerprint of the response. Next time, browser sends `If-None-Match: "abc123"`. If unchanged, server replies **`304 Not Modified`** (empty body, saves bandwidth!).
  - `Cache-Control: no-store`: Never cache (use for banking/PII!).

#### Q67. Explain `Set-Cookie` security flags: `HttpOnly`, `Secure`, `SameSite`, `Domain`, `Path`.
- **Concepts Used:** XSS & CSRF Defense.
- **Answer:**
  - `HttpOnly`: Blocks `document.cookie` JS access (protects against XSS token theft).
  - `Secure`: Sent only over `https://`.
  - `SameSite=Lax` (default modern): Sent on normal top-level navigation, blocked on cross-site `POST`/AJAX (protects against CSRF); `Strict` blocks even link clicks; `None` allows cross-site (requires `Secure`).

#### Q68. How does a WebSocket connection start, and why does it use `101 Switching Protocols`?
- **Concepts Used:** HTTP Upgrade Handshake, Full-Duplex TCP.
- **Answer:**
  WebSockets start as a normal HTTP/1.1 `GET` request with `Upgrade: websocket` and `Connection: Upgrade`. If the server agrees, it replies **`101 Switching Protocols`**—and from that moment on, both sides keep that exact TCP socket open for 2-way binary/text frames!

#### Q69. How does gRPC work over the network compared to REST?
- **Concepts Used:** HTTP/2 + Protocol Buffers (Binary), Streaming.
- **Answer:**
  gRPC uses **HTTP/2** (multiplexed streams) + **Protobuf** (compact binary serialization instead of verbose JSON text), making it 3–10x faster for internal service-to-service calls, with bidirectional streaming built in.

#### Q70. What is a `301` vs. `302` vs. `307` vs. `308` HTTP Redirect?
- **Concepts Used:** Permanent vs. Temporary Caching, Method Preservation.
- **Answer:**
  - `301` (Permanent) & `302` (Temporary): Browsers historically changed `POST` to `GET` on redirect! `301` is cached aggressively by browsers.
  - `307` (Temporary) & `308` (Permanent): Strictly preserve the original HTTP method (`POST` stays `POST`).

#### Q71–Q80 (Quick-Fire Application Layer):
- **Q71. `User-Agent` header:** Identifies client browser/OS/SDK (useful for debugging mobile app versions, never trust for security!).
- **Q72. `Content-Type` vs `Accept`:** `Content-Type` = format of the body *I am sending*; `Accept` = format *I want back*.
- **Q73. `429 Too Many Requests` + `Retry-After`:** Tells well-behaved clients/bots exactly how many seconds to wait.
- **Q74. `OPTIONS` preflight caching (`Access-Control-Max-Age`):** Lets browsers cache CORS preflight results for e.g. 24h (`86400s`), cutting extra `OPTIONS` round-trips!
- **Q75. Multipart Form Data (`multipart/form-data`):** Separates binary files and text fields using `--boundary` markers for uploads.
- **Q76. `X-Request-Id` / `traceparent`:** Standard headers to trace a single request across proxies, APIs, and logs.
- **Q77. `413 Payload Too Large` & `414 URI Too Long`:** Returned when request body or query string exceeds server limits.
- **Q78. `502` vs `503` vs `504`:** `502 Bad Gateway` = proxy got invalid/dead response from upstream; `503 Service Unavailable` = server overloaded/maintenance; `504 Gateway Timeout` = upstream took too long to respond.
- **Q79. Webhook vs. Polling:** Webhooks push events via HTTP `POST` only when something happens, saving 99% of empty polling requests.
- **Q80. Study Tip:** Open Chrome DevTools → Network tab → click any API request → inspect *Timing* (DNS, Connect, SSL, Waiting/TTFB, Content Download) to see CN concepts live!

---

### Step 6: Proxies, Load Balancers, Cloud & Network Scenarios (Q81–Q100)

#### Q81. How does `X-Forwarded-For` work, and how can attackers spoof it if you're careless?
- **Concepts Used:** Reverse Proxy Headers, `trust proxy` Security.
- **Answer:**
  When Nginx/ALB forwards a request to your backend, it appends the client's real IP to `X-Forwarded-For: <client_ip>, <proxy_ip>`.
  *Security Trap:* If your backend sits directly on the internet (or trusts *all* hops), an attacker can send a fake `X-Forwarded-For: 1.2.3.4` header to bypass your IP rate limiter! Only trust the exact number of proxy hops in front of your app (`app.set("trust proxy", 1)`).

#### Q82. What is a Firewall vs. AWS Security Group vs. Network ACL (NACL)?
- **Concepts Used:** Stateful vs. Stateless Packet Filtering.
- **Answer:**
  - **Security Group (Stateful):** Attached to servers/DBs. If you allow inbound port `443`, outbound return traffic is **automatically allowed**.
  - **NACL (Stateless):** Attached to subnets. Must explicitly allow both inbound and outbound ephemeral ports.

#### Q83. Scenario: Your WebSocket connections behind Nginx keep disconnecting every 60 seconds! Why?
- **Concepts Used:** `proxy_read_timeout`, Heartbeat `ping`/`pong`.
- **Answer:**
  Nginx's default `proxy_read_timeout` is **60s**—if no bytes flow for 60s, Nginx kills the idle WebSocket! Fix by sending WebSocket `ping`/`pong` heartbeats every 25–30 seconds (and raising `proxy_read_timeout` if needed).

#### Q84. Scenario: Clients get `504 Gateway Timeout` from Nginx/ALB even though your backend finishes the job 10 seconds later. Why?
- **Concepts Used:** Proxy Timeout < Backend Processing Time.
- **Answer:**
  ALB/Nginx timed out (default 60s) waiting for your backend to send headers. Either optimize the slow query/job, or move long work (>10s) to an async queue returning `202 Accepted`.

#### Q85. Scenario: You get `Error: listen EADDRINUSE: address already in use :::3000`. How do you diagnose and fix it?
- **Concepts Used:** Port Conflict, `lsof` / `ss` / `Get-NetTCPConnection`.
- **Answer:**
  Another process is already bound to port `3000`. Find its PID with `lsof -i :3000` (Mac/Linux) or `netstat -ano | findstr :3000` (Windows) and kill/stop that old process.

#### Q86–Q100 (Quick-Fire Network Scenarios):
- **Q86. Docker container API unreachable from host browser (`localhost:3000` resets):** App bound to `127.0.0.1` inside container instead of `0.0.0.0`!
- **Q87. Random `502 Bad Gateway` only under load on AWS ALB + Node.js:** Node `keepAliveTimeout` (5s) < ALB idle timeout (60s)—set Node `keepAliveTimeout = 65000`.
- **Q88. Outbound `fetch()` from Private Subnet times out:** Private subnet lacks a route to a **NAT Gateway** (or Security Group blocks outbound `443`).
- **Q89. App can't connect to Postgres (`ETIMEDOUT`):** Security Group on Postgres doesn't allow inbound `5432` from App Security Group.
- **Q90. App can't connect to Postgres (`ECONNREFUSED`):** Postgres isn't running, or is listening only on `127.0.0.1` instead of private IP / `0.0.0.0`.
- **Q91. High `TIME_WAIT` count on server:** Short-lived outbound HTTP/DB calls without Keep-Alive / Connection Pooling.
- **Q92. High `CLOSE_WAIT` count on server:** Application bug forgetting to close sockets/streams.
- **Q93. Cross-region DB queries feel super slow (250ms per query) despite fast SQL (`EXPLAIN` = 1ms):** Speed of light! App server is in `us-east-1` while DB is in `ap-south-1`—co-locate app and DB in the same region!
- **Q94. Large file upload fails with `413 Request Entity Too Large`:** Nginx default `client_max_body_size` is `1MB`—increase it or use S3 Presigned URLs!
- **Q95. HTTPS works on `myapp.com` but fails on `www.myapp.com`:** SSL certificate didn't include `www.myapp.com` in SAN (Subject Alternative Names).
- **Q96. Packet loss on UDP video call:** Expected on UDP—use adaptive bitrate / FEC instead of switching to TCP (which would freeze the call!).
- **Q97. `tcpdump` / Wireshark:** Packet capture tools used to inspect raw TCP/HTTP/DNS traffic on the wire when logs aren't enough.
- **Q98. Split-DNS (Internal vs External):** `db.internal.myapp.com` resolves to a Private IP inside the VPC and doesn't exist on public DNS.
- **Q99. Keep-Alive Connection Limit behind HTTP/1.1 Proxy:** HTTP/1.1 between Nginx and Node still benefits from `keepalive 64;` upstream pooling in Nginx.
- **Q100. CN Checkpoint:** If you understand **DNS → TCP/TLS → HTTP/Proxy → Keep-Alive/Pools**, you can debug 95% of backend network issues!

---

## Part 2: 100 Operating Systems (OS) Questions (Basics → Advanced)

### Step 1: OS Basics, Kernel vs. User Space & System Calls (Q1–Q15)

#### Q1. What is an Operating System, and why do backend engineers need to understand it?
- **Concepts Used:** Hardware Abstraction, Resource Multiplexing, Isolation.
- **Answer:**
  The OS (Linux on almost all cloud servers) sits between your backend app and the physical hardware (CPU, RAM, SSD, NIC). It ensures apps don't crash each other, schedules CPU time, manages RAM, and handles files/network sockets safely.

#### Q2. Explain Kernel Space vs. User Space.
- **Concepts Used:** Privilege Rings, Hardware Protection.
- **Answer:**
  - **Kernel Space (Ring 0):** Full access to CPU, RAM, disk, and network cards. Runs the OS kernel and device drivers.
  - **User Space (Ring 3):** Where your Node.js/Python/Go backend runs. Restricted—cannot touch hardware directly (so a buggy app can't wipe the disk or read another app's RAM!).

#### Q3. What is a System Call (syscall), and why do frequent syscalls slow down a backend?
- **Concepts Used:** Mode Switching, `read`, `write`, `open`, `socket`.
- **Answer:**
  When your backend wants to read a file or send an HTTP response, it must ask the Kernel via a **System Call** (`read()`, `write()`, `open()`, `fork()`). Each syscall requires switching CPU mode (User → Kernel → User), saving registers, and flushing caches—so batching writes/logs instead of calling `write()` 10,000 times/sec is much faster!

#### Q4. What are the important Linux directories every backend developer should know?
- **Concepts Used:** Linux Filesystem Hierarchy.
- **Answer:**
  - `/etc`: System & Nginx/Postgres config files (`/etc/hosts`, `/etc/nginx/`).
  - `/var/log`: System & app logs.
  - `/tmp`: Temporary files (often cleared on reboot).
  - `/proc`: Virtual filesystem exposing live kernel & process stats (`/proc/cpuinfo`, `/proc/meminfo`, `/proc/<pid>/fd`).

#### Q5. How do you inspect CPU, RAM, and running processes on a Linux server?
- **Concepts Used:** CLI Diagnostics.
- **Answer:**
  - `top` / `htop`: Live CPU, RAM, and per-process usage.
  - `free -h`: Total, used, free, and cached RAM + Swap.
  - `df -h` (disk space) & `df -i` (inodes!).
  - `ps aux | grep node`: Find running Node processes and PIDs.

#### Q6–Q15 (Quick-Fire OS Foundations):
- **Q6. `strace`:** Linux tool that traces every system call a process makes—great for debugging why a binary is hanging or failing to open a file.
- **Q7. Shell vs. Kernel:** The Kernel is the OS core; the Shell (`bash`/`zsh`) is a User-space program that takes your commands and makes syscalls.
- **Q8. Boot Process (simplified):** BIOS/UEFI → Bootloader (GRUB) → Linux Kernel → `init` / `systemd` (PID 1) → user services.
- **Q9. PID 1 in Docker:** Inside a container, your app (e.g., `node`) often runs as PID 1, which changes signal handling (`SIGTERM` isn't forwarded by `sh -c` unless you use `exec` or `["node", "server.js"]`!).
- **Q10. Environment Variables at OS Level:** Key-value pairs passed from parent process to child process at `fork`/`exec`; readable via `process.env`.
- **Q11. Standard Streams:** `0` = `stdin`, `1` = `stdout`, `2` = `stderr` (12-factor apps log to `stdout`/`stderr`).
- **Q12. What is `/dev/null`?** A virtual "black hole" file that discards anything written to it.
- **Q13. What is `systemd`?** Modern Linux service manager that starts daemons on boot, restarts crashed apps, and collects logs (`journalctl`).
- **Q14. Monolithic Kernel (Linux) vs. Microkernel:** Linux runs drivers/FS/networking inside Kernel space for speed; Microkernels move them to User space for isolation.
- **Q15. Study Tip:** On Linux/WSL, run `ls /proc/$$/fd` to see the exact File Descriptors open in your current shell!

---

### Step 2: Processes, Threads & IPC (Q16–Q32)

#### Q16. What is the exact difference between a Program, a Process, and a Thread?
- **Concepts Used:** Execution Units, Shared vs. Isolated Memory.
- **Answer:**
  - **Program:** Passive executable file on disk (`node`, `postgres`).
  - **Process:** A running instance of a program with its **own isolated virtual memory**, PID, and file descriptors.
  - **Thread:** A lightweight execution unit **inside** a process. Threads in the same process **share** Heap memory, globals, and open files, but each thread has its **own Stack** and CPU registers.

#### Q17. Draw/explain the 4 sections of a Process's Memory Layout.
- **Concepts Used:** Text, Data, Heap, Stack.
- **Answer:**
  1. **Text (Code):** Compiled machine instructions (read-only).
  2. **Data (Static/BSS):** Global and static variables.
  3. **Heap (grows upward):** Dynamically allocated objects (`new Object()`, arrays, closures)—managed by GC in JS.
  4. **Stack (grows downward):** Function call frames, local primitives, return addresses.

#### Q18. What is a PCB (Process Control Block) and Context Switching?
- **Concepts Used:** Scheduling State, Switching Overhead.
- **Answer:**
  The **PCB** is the kernel's struct holding a process's PID, state, CPU registers, program counter, and page table pointer.
  **Context Switching** saves the current process/thread's state into its PCB and loads the next one's state. Switching **threads** in the same process is much faster than switching **processes** because threads share the same virtual memory (no TLB/page-table flush!).

#### Q19. How do `fork()` and `exec()` work, and what is Copy-on-Write (CoW)?
- **Concepts Used:** Process Creation in Unix, Redis `BGSAVE` Trick.
- **Answer:**
  - `fork()` creates a child process duplicating the parent.
  - **Copy-on-Write (CoW):** Instead of copying 10GB of RAM immediately, parent and child **share** the same physical RAM pages marked read-only—the OS only copies a page if one of them *writes* to it! (This is how Redis `RDB` snapshots save RAM.)
  - `exec()` replaces the child's memory with a new program binary.

#### Q20. What is a Zombie Process vs. an Orphan Process?
- **Concepts Used:** `wait()`, `init` / PID 1 Reaping.
- **Answer:**
  - **Zombie (`Z` state):** A child process that finished executing, *but* its parent hasn't called `wait()` to read its exit code yet—its PCB entry stays in the process table.
  - **Orphan:** A child whose parent died first; the OS re-parents it to PID 1 (`init`/`systemd`), which cleans it up.

#### Q21. Compare Inter-Process Communication (IPC) mechanisms: Pipes, Shared Memory, Signals, and Sockets.
- **Concepts Used:** IPC Trade-Offs.
- **Answer:**
  - **Pipes (`|`) & Named Pipes:** Unidirectional byte stream between processes (`cat log.txt | grep ERROR`).
  - **Shared Memory (`shm`):** Fastest IPC (processes map the same RAM pages directly)—requires synchronization locks!
  - **Signals:** Tiny async notifications (`SIGTERM`, `SIGKILL`).
  - **Sockets:** Work both locally (**Unix Domain Sockets**, e.g. `/var/run/docker.sock`, faster than TCP!) and across networks (TCP/UDP).

#### Q22. Why are Unix Domain Sockets (UDS) faster than TCP `127.0.0.1` for local Nginx ↔ Node.js or App ↔ Postgres?
- **Concepts Used:** Skipping TCP/IP Stack Overhead.
- **Answer:**
  UDS uses a filesystem path (`/tmp/app.sock`) and copies data directly between kernel buffers—skipping IP routing, TCP handshakes, checksums, and Congestion Control (~20–30% lower latency locally).

#### Q23–Q32 (Quick-Fire Processes & Threads):
- **Q23. Daemon Process:** Background process detached from any terminal (e.g., `sshd`, `nginx`, `postgres`).
- **Q24. User-level vs. Kernel-level Threads:** Kernel threads are scheduled by the OS across multiple CPU cores; User-level threads/coroutines (Go goroutines) are multiplexed by a runtime over fewer OS threads.
- **Q25. Why Node.js avoids 1-thread-per-request:** 10,000 OS threads × ~1–2MB stack each = 10–20 GB RAM wasted just on stacks + heavy context-switching!
- **Q26. `ulimit -u` / Fork Bomb:** Limits max processes/threads per user so a runaway loop spawning processes doesn't freeze the whole server.
- **Q27. Thread Safety:** Code that works correctly when multiple threads access shared memory concurrently without corrupting state.
- **Q28. Thread-Local Storage (TLS):** Variables where each OS thread gets its own private copy.
- **Q29. `child_process` vs `worker_threads` in Node:** `child_process` = separate OS process (own V8 + memory); `worker_threads` = separate thread inside same process (can share `SharedArrayBuffer`).
- **Q30. Hyper-Threading (SMT):** Hardware trick allowing 1 physical CPU core to run 2 hardware threads simultaneously by overlapping execution units.
- **Q31. Why `ps` shows `RSS` vs `VSZ`:** `VSZ` is total virtual memory mapped; `RSS` (Resident Set Size) is actual physical RAM currently used.
- **Q32. Study Tip:** In Linux, `htop` (press `H` to toggle threads) lets you literally see all `libuv` worker threads inside a single Node.js process!

---

### Step 3: CPU Scheduling & Performance (Q33–Q45)

#### Q33. Trace the 5 Process States in an OS.
- **Concepts Used:** State Transitions, Blocking on I/O.
- **Answer:**
  `New` → `Ready` (waiting in CPU run queue) → `Running` (executing on a CPU core) → `Waiting/Blocked` (paused waiting for disk/network/lock) → `Terminated`.

#### Q34. Preemptive vs. Non-Preemptive Scheduling — which do modern OSes use?
- **Concepts Used:** Timer Interrupts, Responsiveness.
- **Answer:**
  - **Non-Preemptive:** A process keeps the CPU until it finishes or blocks (one infinite loop freezes the whole computer!).
  - **Preemptive (Linux/Windows/macOS):** The OS hardware timer interrupts a running process after a tiny **Time Quantum** (e.g., few milliseconds) so all apps stay responsive.

#### Q35. Compare Scheduling Algorithms: FCFS, SJF, Round Robin, Priority, and Linux CFS.
- **Concepts Used:** Turnaround Time, Fairness, Starvation & Aging.
- **Answer:**
  - **FCFS (First-Come First-Served):** Simple queue, *but* "Convoy Effect" (one long CPU job blocks 100 tiny ones).
  - **SJF (Shortest Job First):** Minimizes average wait time, *but* can starve long jobs.
  - **Round Robin:** Gives every task a fixed Time Quantum (e.g., 10ms) in a circle—fair and responsive.
  - **Priority + Aging:** Important tasks run first; **Aging** gradually boosts priority of waiting low-priority tasks so they never **starve**.
  - **Linux CFS (Completely Fair Scheduler) / EEVDF:** Tracks virtual runtime (`vruntime`) to give every runnable task a fair share of CPU.

#### Q36. What does `Load Average: 4.50, 4.20, 3.80` in `uptime` / `top` mean on a 4-core vs. 16-core server?
- **Concepts Used:** Run Queue + Uninterruptible I/O Wait (`D` state).
- **Answer:**
  Load Average is the average number of processes **running OR waiting** (for CPU or disk I/O) over 1, 5, and 15 minutes.
  - On a **4-core** machine: Load `4.50` means **100%+ saturated** (work is queuing!).
  - On a **16-core** machine: Load `4.50` means **~28% utilized** (plenty of headroom!).
  *(Always compare Load Average against your CPU core count `nproc`!)*

#### Q37–Q45 (Quick-Fire Scheduling):
- **Q37. CPU-Bound vs. I/O-Bound Processes:** CPU-bound (video encoding, hashing) uses full time quantums; I/O-bound (APIs, DBs) blocks quickly waiting for network/disk.
- **Q38. Priority Inversion:** A low-priority thread holds a lock needed by a high-priority thread, while a medium-priority thread preempts the low-priority one—fixed with **Priority Inheritance**.
- **Q39. CPU Affinity (`taskset`):** Pinning a process/thread to specific CPU cores so L1/L2 CPU caches stay warm.
- **Q40. `nice` / `renice`:** Adjusts process scheduling priority (`-20` highest to `+19` lowest, e.g., run backup scripts at `nice 19`).
- **Q41. Why `iowait` matters:** High `%wa` in `top` means the CPU is sitting idle waiting on slow SSD/disk reads—upgrading CPU won't help, faster disk/caching will!
- **Q42. Time Quantum Trade-Off:** Too small = excessive context-switch overhead; too large = sluggish interactive response.
- **Q43. Real-Time Scheduling (`SCHED_FIFO`):** Used for audio/robotics where strict deadlines beat fairness.
- **Q44. CPU Throttling in Docker/Kubernetes:** Setting `limits.cpu: 0.5` enforces CFS quota—if your app bursts, Linux pauses it every 100ms, causing mysterious P99 latency spikes!
- **Q45. NUMA (Non-Uniform Memory Access):** On big multi-socket servers, accessing RAM attached to *another* CPU socket is slower than local RAM.

---

### Step 4: Concurrency, Synchronization & Deadlocks (Q46–Q50)

#### Q46. What is a Race Condition and a Critical Section?
- **Concepts Used:** Non-Atomic Read-Modify-Write (`count++`).
- **Answer:**
  `count++` is actually 3 CPU steps: Read `count` → Add 1 → Write `count`. If two threads run `count++` simultaneously on `0`, both read `0` and both write `1` instead of `2` (**Race Condition**). The code touching shared state is the **Critical Section**.

#### Q47. What is the difference between a Mutex and a Semaphore?
- **Concepts Used:** Ownership vs. Signaling/Counting Permits.
- **Answer:**
  - **Mutex (Mutual Exclusion Lock):** Binary lock with **ownership**—only the thread that locked it can unlock it. Protects a single shared resource (1 at a time).
  - **Semaphore:** A counter of **permits** (`N`). Any thread can signal/release. `N = 1` (binary semaphore) or `N = 10` (e.g., bounding a DB connection pool to max 10 concurrent callers!).

#### Q48. What is a Spinlock vs. a Mutex, and when is each faster?
- **Concepts Used:** Busy-Waiting vs. Sleeping.
- **Answer:**
  - **Spinlock:** Loops (`while (locked) {}`) burning CPU waiting for the lock. Faster if the lock is held for **nanoseconds** (avoids OS context-switch cost).
  - **Mutex:** Puts the waiting thread to **sleep** in the OS queue, freeing the CPU. Better when locks are held longer.

#### Q49. What are the 4 Coffman Conditions required for a Deadlock?
- **Concepts Used:** Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.
- **Answer:**
  All 4 must hold simultaneously:
  1. **Mutual Exclusion:** Resource can't be shared.
  2. **Hold & Wait:** Thread holds Lock A while waiting for Lock B.
  3. **No Preemption:** OS won't forcibly rip Lock A away.
  4. **Circular Wait:** Thread 1 waits for Thread 2, and Thread 2 waits for Thread 1.
  *(Break **any one**—most practically **Circular Wait** via **Lock Ordering**—and deadlocks become impossible!)*

#### Q50. What is Livelock vs. Deadlock vs. Starvation?
- **Concepts Used:** Concurrency Failure Modes.
- **Answer:**
  - **Deadlock:** Threads are frozen/blocked forever waiting on each other.
  - **Livelock:** Threads keep changing state/retrying politely (like two people stepping left-right in a hallway forever) without making progress—fixed by adding **random jitter**!
  - **Starvation:** One thread never gets CPU or a lock because higher-priority threads keep cutting in line.

#### Q51. How does a Read-Write Lock (`RWLock`) work?
- **Concepts Used:** Shared Readers, Exclusive Writer.
- **Answer:**
  Allows **many readers** simultaneously (since reading doesn't corrupt data), *but* gives a **writer** exclusive access (zero readers, zero other writers). Great for read-heavy in-memory configs/caches.

#### Q52. What is CAS (Compare-And-Swap) / Lock-Free Programming?
- **Concepts Used:** Atomic CPU Instruction, Optimistic Concurrency.
- **Answer:**
  A hardware CPU instruction: *"Set `X = newVal` ONLY IF `X` currently equals `expectedVal`, and tell me if it worked."* It powers mutexes, atomic counters (`Atomics.add` in JS `SharedArrayBuffer`), and optimistic DB updates (`WHERE version = 1`) without OS thread sleeping!

#### Q53. How do OS synchronization concepts map directly to Backend & Database engineering?
- **Concepts Used:** Mutex → `FOR UPDATE`, Semaphore → Connection Pool, Lock Ordering → Deadlocks.
- **Answer:**
  - **OS Mutex** ↔ Postgres `SELECT ... FOR UPDATE` or Redis distributed lock.
  - **OS Counting Semaphore** ↔ `pg.Pool({ max: 10 })` or `runWithConcurrency(tasks, 5)`.
  - **OS Lock Ordering** ↔ Sorting `account_id`s before locking rows in your Bank Backend!
  - **OS Producer-Consumer** ↔ API pushing jobs to BullMQ/Kafka and Workers consuming them.

#### Q54–Q62 (Quick-Fire Concurrency):
- **Q54. Producer-Consumer Problem:** Producers add to a bounded buffer; wait if full; consumers wait if empty—solved with 1 Mutex + 2 Semaphores (or Condition Variables).
- **Q55. Condition Variable:** Lets a thread sleep until a condition becomes true (`wait()` / `signal()`), avoiding wasteful busy-waiting.
- **Q56. Reentrant (Recursive) Lock:** A mutex that the *same* thread can acquire multiple times without deadlocking itself.
- **Q57. Volatile / Memory Barriers:** Tells CPU/compiler not to reorder or cache a variable in a register when another thread/hardware modifies it.
- **Q58. Dining Philosophers Problem:** Classic deadlock demo (5 people, 5 chopsticks)—solved by breaking symmetry (picking up lower-numbered chopstick first = lock ordering!).
- **Q59. False Sharing:** Two threads on different CPU cores modifying *different* variables that happen to sit on the same 64-byte CPU cache line, bouncing cache invalidations back and forth.
- **Q60. Why `async/await` in Node.js still has race conditions:** Even on 1 thread, `await` yields control—two requests running `const bal = await get(); await save(bal - 100);` interleave and cause Lost Updates!
- **Q61. `Atomics` in JS:** `SharedArrayBuffer` + `Atomics.wait/notify/add` enables true lock-free sync between `worker_threads`.
- **Q62. Study Tip:** Remember: **1 thread can still have race conditions across `await`s!** Always guard read-modify-write DB steps with SQL transactions or `AsyncMutex`.

---

### Step 5: Virtual Memory, Paging & OOM Killer (Q63–Q78)

#### Q63. What is Virtual Memory, and why does every process think it owns all of RAM?
- **Concepts Used:** Address Space Isolation, MMU, Security.
- **Answer:**
  **Virtual Memory** gives each process its own private address space starting at `0x0000...`. The CPU's **MMU (Memory Management Unit)** translates virtual addresses to real physical RAM addresses.
  **Why it's awesome:** (1) Process A physically *cannot* read Process B's RAM (security), (2) processes can't overwrite each other, and (3) unused memory doesn't even need physical RAM allocated yet!

#### Q64. Explain Paging, Page Tables, and the TLB (Translation Lookaside Buffer).
- **Concepts Used:** 4KB Pages, Virtual-to-Physical Lookup, Hardware Cache.
- **Answer:**
  Memory is divided into fixed **4 KB chunks** called **Pages** (virtual) and **Frames** (physical). The OS stores the mapping in a **Page Table**. Because looking up Page Tables in RAM on every instruction would be slow, the CPU caches recent translations in an ultra-fast hardware cache called the **TLB**.

#### Q65. What is a Page Fault (Minor vs. Major)?
- **Concepts Used:** Demand Paging, Disk Swap.
- **Answer:**
  - **Minor Page Fault:** The page is already in RAM (e.g., shared library or allocated lazily), just not yet linked in this process's page table—super fast!
  - **Major Page Fault:** The page is **not in RAM** and must be fetched from **SSD/Disk** (or Swap)—1,000x slower!

#### Q66. What is Swap Space and what is Thrashing?
- **Concepts Used:** Disk-Backed RAM Overflow, Performance Collapse.
- **Answer:**
  **Swap** is disk space used as emergency overflow when RAM fills up.
  **Thrashing** happens when RAM is so full that the OS spends 99% of its time swapping pages back and forth between RAM and disk—CPU drops to 1%, disk hits 100%, and the server becomes completely unresponsive! *(Many Kubernetes/Redis clusters disable Swap so pods fail fast instead of thrashing.)*

#### Q67. What is the Linux OOM Killer (`Exit Code 137` in Docker/Kubernetes)?
- **Concepts Used:** Out-Of-Memory Protection, `oom_score`, Container Memory Limits.
- **Answer:**
  When a Linux host (or a Docker container exceeding its `memory` cgroup limit) runs completely out of RAM, the **Linux OOM Killer** picks a high-memory process (like your Node.js/Java app with a memory leak) and sends **`SIGKILL` (`kill -9`)** immediately—resulting in **`Exit Code 137`** (`128 + 9`).

#### Q68. What is Memory-Mapped I/O (`mmap`), and how do Kafka and LMDB use it?
- **Concepts Used:** Mapping Files Directly to Virtual Address Space, OS Page Cache.
- **Answer:**
  `mmap` maps a file on disk directly into a process's virtual memory so reading/writing memory reads/writes the file via the OS **Page Cache** without extra user-space buffer copies. Kafka uses `mmap` + `sendfile` for multi-GB/sec throughput!

#### Q69. What is Stack Overflow vs. Heap Out-of-Memory?
- **Concepts Used:** Fixed Stack Limit vs. Dynamic Heap Limit (`--max-old-space-size`).
- **Answer:**
  - **Stack Overflow:** Infinite or overly deep recursion exhausts the small fixed thread stack (~1–8 MB) → `RangeError: Maximum call stack size exceeded`.
  - **Heap OOM:** Creating too many objects/closures/buffers without releasing references exhausts the Heap → V8 crashes or Linux OOM Killer kills the process.

#### Q70–Q78 (Quick-Fire Memory Management):
- **Q70. OS Page Cache:** Linux automatically uses "free" RAM to cache recently read disk files (`buff/cache` in `free -h`)—this is **good**, not a memory leak!
- **Q71. `free -h` "available" vs "free":** Always look at **`available`** (includes reclaimable Page Cache), not `free`!
- **Q72. Memory Fragmentation (Internal vs External):** Internal = wasted space inside an allocated block; External = enough total free RAM, but scattered in tiny non-contiguous holes (Paging solves external fragmentation!).
- **Q73. Dirty Pages:** Modified RAM pages not yet written to disk; flushed periodically by the OS or forced via `fsync()`.
- **Q74. HugePages (`2MB`):** Larger page sizes for huge DBs (Postgres/Oracle) to reduce TLB misses.
- **Q75. ASLR (Address Space Layout Randomization):** Security feature randomizing where Stack/Heap/Libraries load in memory so buffer-overflow exploits can't guess addresses.
- **Q76. `v8` `--max-old-space-size`:** In Docker containers with e.g. 1GB RAM, set `--max-old-space-size=768` so Node's GC runs aggressively before the container hits 1GB and gets `137` OOMKilled!
- **Q77. Memory Leak vs. High Baseline:** A leak grows continuously over time until crash; high baseline plateaus.
- **Q78. Study Tip:** Run `free -h` on Linux and notice `buff/cache` + `available`—never panic just because `free` looks low!

---

### Step 6: File Systems, I/O Models, Signals & Backend OS Scenarios (Q79–Q100)

#### Q79. What is an Inode, and what is the difference between a Hard Link and a Soft (Symbolic) Link?
- **Concepts Used:** File Metadata, `df -i`, Directory Entries.
- **Answer:**
  An **Inode** stores a file's metadata (size, owner, permissions, disk block pointers—everything *except* the filename!).
  - **Hard Link:** Another filename pointing directly to the **same Inode**. Deleting the original name keeps the data alive until the last hard link is removed.
  - **Soft Link (Symlink):** A shortcut file storing a **path string** pointing to another file (breaks if target is moved/deleted).

#### Q80. What is a File Descriptor (`fd`), and why do servers hit `EMFILE: too many open files`?
- **Concepts Used:** Per-Process Open File Table, `ulimit -n`.
- **Answer:**
  In Unix, *"everything is a file"*—every open file, directory, and **network socket** gets an integer **File Descriptor (`fd`)**. Linux limits FDs per process (`ulimit -n`, often `1024` by default!). Under high traffic (5,000 concurrent HTTP/DB sockets), your server hits `EMFILE` unless you raise `ulimit -n` (e.g., `65535`) and bound concurrency.

#### Q81. How does `fsync()` guarantee Database Durability (ACID `D`)?
- **Concepts Used:** Bypassing OS Write Buffering, WAL Flush.
- **Answer:**
  Normal `write()` only copies data to the OS **Page Cache** in RAM and returns immediately (if power fails 1 second later, data is lost!). Databases like PostgreSQL call **`fsync()`** on their Write-Ahead Log (WAL) before saying `COMMIT OK`—forcing the OS/SSD to physically flush bytes to disk.

#### Q82. Compare Blocking I/O, Non-Blocking I/O, and I/O Multiplexing (`select` → `poll` → `epoll` / `kqueue`).
- **Concepts Used:** How Node.js & Nginx Handle 50,000 Connections on 1 Thread!
- **Answer:**
  - **Blocking I/O:** Thread sleeps until socket has data (requires 1 thread per connection).
  - **Non-Blocking I/O:** Returns `EAGAIN` immediately if no data (polling in a loop wastes 100% CPU).
  - **I/O Multiplexing:** Ask the kernel to watch **thousands of sockets at once** and wake you only when one is ready:
    - `select` / `poll`: `O(N)`—kernel scans all `N` FDs every time (slow at 10k sockets).
    - **`epoll` (Linux) / `kqueue` (macOS) / `IOCP` (Windows):** `O(1)`—kernel maintains an event list and hands you **only the active sockets**! This is the exact engine inside **`libuv` (Node.js)** and **Nginx**.

#### Q83. What is Zero-Copy I/O (`sendfile`) and why is Nginx so fast at serving static files?
- **Concepts Used:** Kernel-to-NIC Direct Transfer, Avoiding User-Space Copies.
- **Answer:**
  Normally, sending a file over HTTP copies bytes 4 times (`Disk → Kernel Buffer → User App Buffer → Kernel Socket Buffer → NIC`). **`sendfile()`** tells the kernel to transfer bytes directly from the Page Cache to the Network Card without ever copying them into User Space—cutting CPU usage in half!

#### Q84. Explain Linux Signals: `SIGINT`, `SIGTERM`, `SIGKILL`, `SIGHUP`.
- **Concepts Used:** Process Control, Graceful vs. Force Kill.
- **Answer:**
  - `SIGINT` (Ctrl+C, signal 2): Interrupt from terminal (catchable).
  - `SIGTERM` (signal 15): Polite request to stop cleanly (catchable—Docker/K8s sends this first for **graceful shutdown**!).
  - `SIGKILL` (`kill -9`, signal 9): Kernel kills the process **immediately**—cannot be caught or ignored (no cleanup!).
  - `SIGHUP` (signal 1): Historically terminal hangup; today Nginx/daemons catch it to **reload config without restarting**.

#### Q85. How do Docker Containers actually work under the hood in Linux (Namespaces + cgroups)?
- **Concepts Used:** Process Isolation vs. Virtual Machines.
- **Answer:**
  A Docker container is **not** a Virtual Machine—it is just a normal **Linux process** running on the host kernel with two Linux kernel features:
  1. **Namespaces:** Isolate what the process can **see** (own PIDs, network interfaces, filesystem mount, hostname).
  2. **cgroups (Control Groups):** Limit what the process can **use** (max CPU cores, max RAM—triggering OOM Killer at the limit!).

#### Q86–Q100 (Quick-Fire Backend OS Scenarios):
- **Q86. `No space left on device` (`ENOSPC`) even though `df -h` shows 40% free disk:** You ran out of **Inodes** (`df -i` = 100%) due to millions of tiny 1KB temp/session files!
- **Q87. Deleted a 20GB log file with `rm app.log`, yet `df -h` still shows disk is 100% full:** A running process (Nginx/Node) still has an open **File Descriptor** to that deleted file! Data is only freed once that process closes the FD or reloads/restarts.
- **Q88. Container exits with `Exit Code 137`:** Killed by `SIGKILL` (`128 + 9`)—almost always the **OOM Killer**! Check memory leaks or raise container RAM / `--max-old-space-size`.
- **Q89. Container exits with `Exit Code 143`:** Stopped via `SIGTERM` (`128 + 15`)—normal orchestration stop/scale-down.
- **Q90. Graceful shutdown fails in Docker (always waits 10s then force-kills):** `Dockerfile` used shell form `CMD node server.js` (`/bin/sh` as PID 1 swallows `SIGTERM`) instead of exec form `CMD ["node", "server.js"]`!
- **Q91. High Load Average (`12.0` on 4 cores) but CPU usage is only `10%`:** Look at `%wa` (**I/O wait**) in `top`—processes are stuck waiting on slow disk/NFS!
- **Q92. Server suddenly throws `EMFILE: too many open files`:** Raise `ulimit -n` and check for unclosed file/HTTP streams.
- **Q93. `Permission denied` on port `80` or `443` in Linux:** Ports `< 1024` are privileged; run Node on port `3000` as non-root `USER node` behind Nginx/ALB on `443`.
- **Q94. Zombie processes (`Z`) piling up in `ps`:** Parent process isn't calling `wait()` on exited child processes (or PID 1 inside container isn't reaping zombies—use `docker run --init` or `tini`).
- **Q95. Sudden latency spikes every 100ms in Kubernetes despite low average CPU:** Container hit its **CFS CPU quota** (`limits.cpu` throttling).
- **Q96. Why `chmod 777` is a huge security bug:** Gives read, write, and execute permissions to **every** user on the system. Use `640`/`750` or least-privilege ownership.
- **Q97. Sticky Bit (`/tmp` `drwxrwxrwt`):** Allows everyone to create files in `/tmp`, *but* only the file's owner (or root) can delete/rename their own files.
- **Q98. `lsof +L1`:** Finds deleted files still held open by running processes (fixes Q87!).
- **Q99. `vmstat` / `iostat`:** Quick CLI tools to inspect paging/swapping (`si`/`so`) and disk I/O bottlenecks.
- **Q100. Final OS Takeaway:** Whenever a backend misbehaves in production, check the **4 OS Vital Signs**: **CPU/Load (`top`), RAM/OOM (`free -h`/`dmesg`), Disk/Inodes (`df -h`/`df -i`), and Sockets/FDs (`ss -tulnp`/`ulimit -n`)**.
