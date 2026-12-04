# Node.js & Express.js Complete Interview & Architecture Guide (250 Questions)

A complete, beginner-to-advanced guide to mastering **Node.js internals, Express.js API development, production architecture, and real-world decision-making**. Every question lists **Concepts Used** and gives clear, practical explanations so you know **what to use and how to build anything** in Node.js & Express.

---

## Table of Contents
- [Part 1: 80 Theoretical Interview Questions & Answers (Basics → Advanced)](#part-1-80-theoretical-interview-questions--answers-basics--advanced)
- [Part 2: 40 Output-Based & Debugging Questions (Node.js & Express)](#part-2-40-output-based--debugging-questions-nodejs--express)
- [Part 3: 50 Practical Coding Questions & Building Blocks (Basic → Advanced)](#part-3-50-practical-coding-questions--building-blocks-basic--advanced)
- [Part 4: 80 Real-World Scenario-Based & Architecture Questions ("What to Use & How to Build")](#part-4-80-real-world-scenario-based--architecture-questions-what-to-use--how-to-build)

---

## Part 1: 80 Theoretical Interview Questions & Answers (Basics → Advanced)

### Section 1.1: Node.js Foundations, Architecture & Modules (Q1–Q15)

#### Q1. What is Node.js, and how is it different from browser JavaScript?
- **Concepts Used:** JS Runtime, V8 Engine, `libuv`, Host APIs.
- **Answer:**
  Node.js is an open-source, cross-platform **JavaScript runtime** built on Chrome's **V8 engine** and the **`libuv`** C library.
  - **Browser JS** has `window`, `document` (DOM), `localStorage`, and runs inside a sandboxed tab.
  - **Node.js** has no DOM; instead it provides server-side APIs (`fs` for files, `http` for servers, `process` for OS/env, `crypto`, `child_process`, `worker_threads`).

#### Q2. Why is Node.js fast for I/O-heavy apps, and when is Node.js a bad choice?
- **Concepts Used:** Single-Threaded Non-Blocking I/O, Event-Driven Architecture, CPU-Bound Bottlenecks.
- **Answer:**
  - **Great for I/O-bound apps** (REST APIs, GraphQL, real-time chat/WebSockets, BFFs, streaming): Node handles tens of thousands of concurrent connections on a single thread without spawning a thread per request, avoiding thread context-switch overhead.
  - **Poor for heavy CPU-bound apps** (video transcoding, ML training, heavy image processing) on the main thread, because CPU work blocks the Event Loop for all other users (unless offloaded to `worker_threads` or another service).

#### Q3. What is `package.json` vs. `package-lock.json`?
- **Concepts Used:** Dependency Management, SemVer (`^` vs `~`), Reproducible Builds.
- **Answer:**
  - **`package.json`:** Lists project metadata, `scripts`, `"type"` (`"commonjs"` or `"module"`), `dependencies` (production), and `devDependencies` (testing/linting/TS). Uses SemVer ranges like `^4.18.2` (allows minor/patch) or `~4.18.2` (allows patch only).
  - **`package-lock.json`:** Locks the **exact** version and integrity hash of every direct and transitive package so `npm ci` installs the identical dependency tree in CI and production. Always commit it!

#### Q4. What is the difference between `npm`, `npx`, and `pnpm`?
- **Concepts Used:** Package Managers, Binary Execution, Disk Efficiency.
- **Answer:**
  - **`npm`:** Default Node package manager for installing/managing packages.
  - **`npx`:** Executes a package binary (local `node_modules/.bin` or downloaded temporarily) without installing it globally.
  - **`pnpm`:** Fast, disk-efficient package manager using a global content-addressable store + hard links, preventing phantom dependencies.

#### Q5. Compare CommonJS (`require`) vs. ES Modules (`import`/`export`) in Node.js.
- **Concepts Used:** Module Systems, Static vs. Dynamic Loading, `"type": "module"`.
- **Answer:**
  - **CommonJS (CJS):** `require()` / `module.exports`. Synchronous, dynamic (can be inside `if`), exports are copied values, provides `__dirname` and `__filename`.
  - **ES Modules (ESM):** `import` / `export`. Enabled via `"type": "module"` in `package.json` or `.mjs` extension. Static/asynchronous, supports top-level `await` and Tree Shaking; uses `import.meta.dirname` (Node 20.11+) or `fileURLToPath(import.meta.url)` instead of `__dirname`.

#### Q6. How does `require()` work under the hood (including Module Caching)?
- **Concepts Used:** Module Resolution, Module Wrapper Function, `require.cache`.
- **Answer:**
  When you call `require("./math")`, Node: (1) resolves the file path, (2) checks `require.cache` (if cached, returns `module.exports` immediately—making modules singletons!), (3) wraps the file in `(function(exports, require, module, __filename, __dirname) { ... })`, (4) executes it, and (5) caches `module.exports`.

#### Q7. What is the difference between `module.exports` and `exports`?
- **Concepts Used:** Object Reference, CommonJS Wrapper.
- **Answer:**
  Initially, `exports` is just a shorthand reference pointing to `module.exports`. Adding properties (`exports.add = ...`) mutates `module.exports`. However, **reassigning** `exports = myFn` breaks the link—Node **only** returns `module.exports`! Always use `module.exports = ...` when exporting a single function/class.

#### Q8. What is the `process` global object in Node.js? Name its most used properties/methods.
- **Concepts Used:** Process Environment, CLI Args, Exit Codes, Signals.
- **Answer:**
  `process` provides info and control over the current Node.js process:
  - `process.env` (environment variables)
  - `process.argv` (CLI arguments)
  - `process.cwd()` (current working directory)
  - `process.pid` (process ID)
  - `process.memoryUsage()` (RSS, heapTotal, heapUsed)
  - `process.exit(code)` (`0` success, `1` error)
  - `process.on("SIGTERM" | "SIGINT" | "uncaughtException" | "unhandledRejection")`

#### Q9. What is the difference between `path.join()` and `path.resolve()`?
- **Concepts Used:** `node:path`, Cross-Platform Paths, Absolute vs. Relative Paths.
- **Answer:**
  - `path.join("/a", "b", "../c")` joins segments with the OS separator → `"/a/c"`.
  - `path.resolve("a", "b")` resolves right-to-left into an **absolute path** starting from `process.cwd()` (unless an argument starts with `/`, which resets the root).

#### Q10. How does the `fs` module work in Node.js (Sync vs. Callback vs. Promises vs. Streams)?
- **Concepts Used:** `node:fs`, `fs/promises`, Blocking vs. Non-Blocking.
- **Answer:**
  - `fs.readFileSync`: **Blocks** the Event Loop—only use at app startup (reading config), **never** inside route handlers!
  - `fs.readFile` (callback) / `fs/promises` (`await fs.readFile`): Non-blocking, loads entire file into RAM.
  - `fs.createReadStream`: Non-blocking and constant-memory—use for large files (CSV, logs, videos).

#### Q11. What is `EventEmitter` in Node.js and where is it used internally?
- **Concepts Used:** `node:events`, Observer Pattern, Core Node Architecture.
- **Answer:**
  `EventEmitter` is the backbone of Node.js async APIs (`http.Server`, `fs.ReadStream`, `process` all inherit from it). It lets objects emit named events (`.emit("data", chunk)`) and register listeners (`.on`, `.once`, `.off`).
  *Gotcha:* Emitting an `"error"` event with no `"error"` listener crashes the Node process!

#### Q12. What is a `Buffer` in Node.js, and what is the difference between `Buffer.alloc()` and `Buffer.allocUnsafe()`?
- **Concepts Used:** Binary Data, Raw Memory, Security.
- **Answer:**
  `Buffer` represents fixed-size raw binary data outside V8's string heap (used for TCP packets, files, images, crypto).
  - `Buffer.alloc(size)` zeroes out the memory (safe, slightly slower).
  - `Buffer.allocUnsafe(size)` does **not** zero out old memory—it's faster, but may contain leftover sensitive data if not immediately overwritten.

#### Q13. What is `crypto` in Node.js used for?
- **Concepts Used:** `node:crypto`, Hashing, HMAC, Timing-Safe Comparison, Random Bytes.
- **Answer:**
  Built-in `node:crypto` handles:
  - `crypto.randomUUID()` / `crypto.randomBytes(32)` (secure tokens)
  - `crypto.createHmac("sha256", secret)` (webhook signatures)
  - `crypto.timingSafeEqual(bufA, bufB)` (prevents timing attacks when comparing signatures)
  - `crypto.scrypt` / `pbkdf2` (though `bcrypt`/`argon2` packages are common for passwords).

#### Q14. What is the difference between `process.cwd()` and `__dirname`?
- **Concepts Used:** Working Directory vs. File Directory.
- **Answer:**
  - `process.cwd()` returns the directory from which you **launched** the `node` command.
  - `__dirname` (or `import.meta.dirname`) returns the directory where the **current JS file** actually lives.

#### Q15. How do you handle `uncaughtException` and `unhandledRejection` in Node.js?
- **Concepts Used:** Process Stability, Crash-and-Restart Principle.
- **Answer:**
  Listen to `process.on("unhandledRejection", ...)` and `process.on("uncaughtException", ...)`: **log the error**, perform **graceful cleanup** (close server/DB), and **exit with code `1`** so your process manager (Docker/Kubernetes/PM2) restarts a clean process. Never try to "keep running" after an `uncaughtException` because internal state may be corrupted.

---

### Section 1.2: Node.js Internals — Event Loop, `libuv`, Streams & Scaling (Q16–Q35)

#### Q16. Explain the 6 phases of the Node.js (`libuv`) Event Loop in exact order.
- **Concepts Used:** `libuv`, Event Loop Phases, Microtask Interleaving.
- **Answer:**
  1. **Timers:** Executes expired `setTimeout` and `setInterval` callbacks.
  2. **Pending Callbacks:** Executes I/O callbacks deferred to the next loop iteration (e.g., TCP errors).
  3. **Idle, Prepare:** Internal `libuv` housekeeping.
  4. **Poll:** Retrieves new I/O events (`fs`, network sockets, incoming HTTP requests) and executes their callbacks; blocks here briefly if no timers are due.
  5. **Check:** Executes `setImmediate()` callbacks.
  6. **Close Callbacks:** Executes cleanup events like `socket.on("close")`.
  *(Between **every** phase transition, Node drains the `process.nextTick()` queue first, then the Promise Microtask queue!)*

#### Q17. What is the difference between `process.nextTick()`, `Promise.then()`, `setImmediate()`, and `setTimeout(fn, 0)`?
- **Concepts Used:** Microtasks vs. Macrotasks, Phase Priority.
- **Answer:**
  - `process.nextTick`: Highest priority—runs immediately after the current JS stack, **before** Promise microtasks and before the Event Loop advances.
  - `Promise.then` / `queueMicrotask`: Runs right after `nextTick` is empty.
  - `setImmediate`: Runs in the **Check** phase (right after Poll/I/O).
  - `setTimeout(fn, 0)`: Clamped to ~1ms, runs in the **Timers** phase.

#### Q18. What is the `libuv` Thread Pool and which Node.js APIs use it?
- **Concepts Used:** Worker Pool (`UV_THREADPOOL_SIZE`), OS Async I/O vs. Thread Pool.
- **Answer:**
  `libuv` maintains a thread pool (default **4 threads**, configurable up to 1024 via `UV_THREADPOOL_SIZE`) for operations the OS doesn't expose asynchronously:
  - **Uses Thread Pool:** `fs.*` file operations, `dns.lookup()`, `crypto` (`pbkdf2`, `scrypt`, `randomBytes`), `zlib` compression.
  - **Does NOT use Thread Pool:** Network/socket I/O (`http`, `net`, `fetch`, Postgres/Redis TCP sockets)—these use OS kernel async multiplexing (`epoll` on Linux, `kqueue` on macOS, `IOCP` on Windows).

#### Q19. How does `dns.lookup()` differ from `dns.resolve()`?
- **Concepts Used:** `libuv` Thread Pool Exhaustion, Network DNS.
- **Answer:**
  `dns.lookup()` calls the OS `getaddrinfo()` (synchronous C call), which consumes a **`libuv` thread pool** thread! `dns.resolve()` makes a direct async UDP/TCP DNS query on the network without touching the thread pool.

#### Q20. Compare `child_process` (`spawn`, `exec`, `fork`), `cluster`, and `worker_threads`.
- **Concepts Used:** Multi-Processing vs. Multi-Threading, IPC, Port Sharing.
- **Answer:**
  - **`child_process.spawn`:** Launches a new OS process and streams stdout/stderr (best for large output / CLI tools like `ffmpeg`).
  - **`child_process.exec`:** Spawns a shell and buffers entire output in memory (easy for small commands, risky for untrusted input due to shell injection).
  - **`child_process.fork`:** Spawns a new Node.js process with an IPC message channel.
  - **`cluster`:** Forks multiple Node.js processes that **share the same TCP port** (round-robin load balancing across CPU cores).
  - **`worker_threads`:** Runs JS in parallel **threads within the same process**, sharing memory via `SharedArrayBuffer`—ideal for CPU-heavy tasks (image resizing, crypto, heavy parsing).

#### Q21. Should you use Node.js `cluster` module or run multiple Docker containers behind Nginx/K8s?
- **Concepts Used:** Container Orchestration, Horizontal Scaling, Process Isolation.
- **Answer:**
  In modern containerized deployments (Docker / Kubernetes), run **1 Node.js process per container** and scale horizontally with container replicas behind a Load Balancer (Nginx/AWS ALB/K8s Service). Use `cluster` (or PM2 cluster mode) only when running directly on a bare-metal VM/EC2 instance to utilize all CPU cores.

#### Q22. What are Streams in Node.js and what are the 4 types?
- **Concepts Used:** Chunked Processing, Constant Memory, `node:stream`.
- **Answer:**
  Streams process data piece-by-piece instead of loading everything into RAM:
  1. **Readable:** Source of data (`fs.createReadStream`, `req` in HTTP).
  2. **Writable:** Destination (`fs.createWriteStream`, `res` in HTTP).
  3. **Duplex:** Both Readable and Writable independently (`net.Socket`).
  4. **Transform:** Duplex stream that modifies data as it passes through (`zlib.createGzip()`).

#### Q23. What is Backpressure in Streams, and why is `stream.pipeline()` better than `.pipe()`?
- **Concepts Used:** `highWaterMark`, Memory Safety, Error Propagation.
- **Answer:**
  - **Backpressure:** When a fast Readable produces data faster than a slow Writable (e.g., disk/network) can consume it, `.write()` returns `false` so the Readable pauses until `"drain"` fires—preventing RAM from exploding.
  - **`.pipe()` vs `stream.pipeline()`:** `.pipe()` does **not** forward errors or close upstream streams if a downstream stream fails (causing memory/fd leaks). `stream.pipeline(src, transform, dest)` (or `await pipeline(...)` from `node:stream/promises`) handles backpressure, error propagation, and cleanup automatically.

#### Q24. What is `AsyncLocalStorage` in Node.js and why is it essential for backend logging?
- **Concepts Used:** `node:async_hooks`, Request Context Propagation, Correlation IDs.
- **Answer:**
  `AsyncLocalStorage` stores per-request context (like `requestId` or `userId`) that automatically persists across `await`s, promises, and timers—without manually passing `req` or `requestId` into every service and repository function.

#### Q25. What is HTTP Keep-Alive in Node.js, and why does it matter for performance?
- **Concepts Used:** TCP Connection Reuse, `http.Agent`, `keepAliveTimeout`.
- **Answer:**
  Without Keep-Alive, every outbound HTTP call opens a new TCP + TLS handshake (~50–150ms overhead). Node's `fetch` (undici) and `http.Agent({ keepAlive: true })` reuse open TCP sockets.
  *Critical Prod Gotcha:* Node's default `server.keepAliveTimeout` (5s) is shorter than AWS ALB/Nginx's (60s), which can cause random `502 Bad Gateway` errors unless you set `server.keepAliveTimeout = 65000` (higher than the load balancer).

#### Q26. What is `ulimit -n` / `EMFILE: too many open files` in Node.js?
- **Concepts Used:** File Descriptors, OS Limits, Bounded Concurrency.
- **Answer:**
  Every open file and TCP socket consumes a **file descriptor (`fd`)**. Opening thousands of files or DB/HTTP connections simultaneously exceeds the OS limit (`ulimit -n`), throwing `EMFILE`. Fix by raising `ulimit -n` in production AND bounding concurrency with pools.

#### Q27. How does `EventEmitter` handle `maxListeners` warnings?
- **Concepts Used:** Listener Leak Detection (`MaxListenersExceededWarning`).
- **Answer:**
  By default, `EventEmitter` warns if >10 listeners are attached to the same event on one emitter—usually indicating a memory leak (e.g., attaching a listener inside a request handler without removing it).

#### Q28. What is `undici` / built-in `fetch` in Node.js (v18+)?
- **Concepts Used:** Modern HTTP Client, Connection Pooling, `AbortSignal.timeout`.
- **Answer:**
  Node.js 18+ includes a fast, spec-compliant global `fetch()` powered by `undici`, eliminating the need for `axios` or `node-fetch` for most backend HTTP calls. Always pass `signal: AbortSignal.timeout(ms)` so calls don't hang forever.

#### Q29. What is the difference between `readable` streams in `flowing` mode vs. `paused` mode?
- **Concepts Used:** Stream Consumption (`data` event vs. `for await...of` / `.read()`).
- **Answer:**
  In **flowing mode** (`stream.on("data", ...)` or `.pipe()`), chunks are pushed automatically as fast as possible. In **paused mode**, you pull chunks on demand (`for await (const chunk of stream)`), which naturally respects async backpressure!

#### Q30. How do you test Node.js applications without external test frameworks?
- **Concepts Used:** `node:test`, `node:assert/strict`, Vitest.
- **Answer:**
  Node 18+ ships a built-in test runner (`node --test` with `node:test` and `node:assert/strict`), though **Vitest** or **Jest** are widely used in Express/TS projects for mocking, watch mode, and coverage.

#### Q31–Q35 (Quick-Fire Node.js Internals):
- **Q31. What is `Buffer.concat()`?** Combines an array of Buffers into one Buffer cleanly (always prefer over string `+=` on binary chunks).
- **Q32. What is `AbortController` in Node.js?** Cancels `fetch()`, `fs.readFile()`, `timers/promises`, and `EventEmitter` listeners via `signal`.
- **Q33. What is `perf_hooks`?** Built-in module for high-resolution timing (`performance.now()`) and `monitorEventLoopDelay()` to detect Event Loop blocking.
- **Q34. What is `--inspect` / `--cpu-prof` / `--heap-prof`?** Node CLI flags to attach Chrome DevTools or generate CPU/Heap profiles in production/staging.
- **Q35. What is `NODE_ENV=production`?** Signals Express and libraries to enable view/template caching, skip verbose dev error stacks, and optimize runtime paths.

---

### Section 1.3: Express.js Core — Routing, Middleware & Request Lifecycle (Q36–Q55)

#### Q36. What is Express.js and why is it so popular in Node.js?
- **Concepts Used:** Minimalist Web Framework, Middleware Architecture, HTTP Abstraction.
- **Answer:**
  Express is a minimal, unopinionated web framework over Node's `node:http`. It adds clean **routing**, **middleware pipelines**, and helper methods on `req` and `res` without forcing a rigid folder structure or ORM.

#### Q37. Explain the Express Middleware pattern (`(req, res, next)`).
- **Concepts Used:** Chain of Responsibility Pattern, Sequential Execution.
- **Answer:**
  A middleware is a function `(req, res, next)` that can: (1) execute code, (2) modify `req` or `res`, (3) end the request-response cycle (`res.json(...)`), or (4) call `next()` to pass control to the next middleware/route. Failing to either send a response or call `next()` leaves the client **hanging** until timeout!

#### Q38. What are the 5 types of Middleware in Express?
- **Concepts Used:** Express Architecture, Scoped Execution.
- **Answer:**
  1. **Application-level:** `app.use(logger)` or `app.get("/users", ...)`
  2. **Router-level:** `router.use(requireAuth)`
  3. **Built-in:** `express.json()`, `express.urlencoded({ extended: true })`, `express.static("public")`
  4. **Error-handling:** Has **4 parameters** `(err, req, res, next)`
  5. **Third-party:** `cors()`, `helmet()`, `morgan()`, `compression()`

#### Q39. Why does `express.json()` need to be registered *before* your routes, and what happens if you forget it?
- **Concepts Used:** Middleware Ordering, Stream Body Parsing.
- **Answer:**
  Express executes middlewares in **registration order**. `express.json()` reads the incoming `req` stream, parses JSON, and attaches it to `req.body`. If registered after routes (or forgotten), `req.body` is `undefined`.

#### Q40. How does `express.Router()` work and why should you use it?
- **Concepts Used:** Modular Routing, Sub-Apps, `req.baseUrl` vs `req.url`.
- **Answer:**
  `express.Router()` creates a mini, mountable route handler (`app.use("/api/v1/users", userRouter)`). It keeps code modular by feature, lets you attach middleware (like auth) to a specific group of routes, and strips the mount prefix inside the router (`/` inside `userRouter` matches `/api/v1/users`).

#### Q41. What is the difference between `app.use("/api", fn)` and `app.all("/api", fn)`?
- **Concepts Used:** Prefix Matching vs. Exact Path Matching.
- **Answer:**
  - `app.use("/api", fn)` matches **any HTTP method** AND **any path starting with `/api`** (`/api`, `/api/users`, `/api/v1/orders`).
  - `app.all("/api", fn)` matches any HTTP method, but **only the exact path `/api`**.

#### Q42. Explain `req.params`, `req.query`, `req.body`, and `req.headers`.
- **Concepts Used:** HTTP Request Anatomy.
- **Answer:**
  - `req.params`: URL path parameters (`/users/:id` → `req.params.id`).
  - `req.query`: URL query string (`/users?role=admin&page=2` → `req.query.role`).
  - `req.body`: Parsed request payload (requires `express.json()` / `express.urlencoded()`).
  - `req.headers`: Lowercased HTTP headers (`req.headers.authorization` or `req.get("authorization")`).

#### Q43. Compare `res.send()`, `res.json()`, `res.end()`, and `res.status()`.
- **Concepts Used:** HTTP Response Methods, Content-Type Headers.
- **Answer:**
  - `res.status(201)`: Sets status code and returns `res` for chaining (does **not** send the response!).
  - `res.json(obj)`: Sets `Content-Type: application/json`, serializes `obj` (even `null`/`boolean`), and ends the response.
  - `res.send(data)`: Auto-sets `Content-Type` (`text/html` for string, `application/json` for object, `application/octet-stream` for Buffer) and ends the response.
  - `res.end()`: Ends the response immediately with no body/formatting (e.g., `res.status(204).end()`).

#### Q44. How does Error-Handling Middleware `(err, req, res, next)` work in Express?
- **Concepts Used:** 4-Argument Signature, `next(err)`, Centralized Error Handling.
- **Answer:**
  Express identifies error middleware strictly by its **4 parameters** `(err, req, res, next)`. Calling `next(err)` from any route or middleware skips all remaining normal middlewares and jumps straight to the error middleware. Always register it **last** (after all routes).

#### Q45. What is the big difference in `async` route error handling between Express 4 and Express 5?
- **Concepts Used:** Unhandled Rejections in Express 4, Native Promise Support in Express 5.
- **Answer:**
  - **Express 4:** Does **not** catch rejected promises returned by `async (req, res) => { ... }`. If an `await` throws without `try/catch` + `next(err)` (or an `asyncHandler` wrapper), the request hangs or crashes Node!
  - **Express 5:** Automatically catches rejected promises from `async` handlers and forwards them to `next(err)`.

#### Q46. What is the difference between `PUT` and `PATCH` vs. `POST`? What does "Idempotent" mean?
- **Concepts Used:** REST Semantics, HTTP Idempotency.
- **Answer:**
  - **Idempotent** means calling the same request 1 time or 10 times produces the **same server state** (`GET`, `PUT`, `DELETE` are idempotent; `POST` is not).
  - `POST`: Create a new resource.
  - `PUT`: Replace the entire resource at a known URI.
  - `PATCH`: Partially update specific fields of a resource.

#### Q47. What are the most important HTTP Status Codes every backend developer must know?
- **Concepts Used:** REST API Contracts, Client vs. Server Errors.
- **Answer:**
  - `200 OK`, `201 Created`, `204 No Content` (successful `DELETE` / `OPTIONS`)
  - `301` (Permanent Redirect), `304 Not Modified` (ETag cache hit)
  - `400 Bad Request` (validation error), `401 Unauthorized` (not logged in / invalid token), `403 Forbidden` (logged in, lacks permission), `404 Not Found`, `409 Conflict` (duplicate email / optimistic lock conflict), `422 Unprocessable Entity`, `429 Too Many Requests`
  - `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`

#### Q48. How does `cors` work in Express, and what is a Preflight (`OPTIONS`) request?
- **Concepts Used:** Same-Origin Policy, `Access-Control-Allow-*` Headers.
- **Answer:**
  Browsers block cross-origin JS requests unless the server responds with `Access-Control-Allow-Origin`. For non-simple requests (e.g., `Content-Type: application/json` or `Authorization` header), the browser first sends an **`OPTIONS` preflight** request asking which methods/headers are allowed. Register `cors({ origin: [...], credentials: true })` early in Express.

#### Q49. What is `app.set("trust proxy", 1)` and when MUST you enable it in Express?
- **Concepts Used:** Reverse Proxies (Nginx/ALB/Cloudflare), `req.ip`, `X-Forwarded-For`, Rate Limiting.
- **Answer:**
  When Express sits behind Nginx, Cloudflare, or AWS ALB, `req.ip` is the proxy's internal IP (`127.0.0.1` / `10.x.x.x`), causing rate limiters to block *all* users together! Setting `app.set("trust proxy", 1)` tells Express to trust the `X-Forwarded-For` / `X-Forwarded-Proto` headers from the proxy.

#### Q50. How do you serve static files in Express, and should you do it in production?
- **Concepts Used:** `express.static()`, Nginx/CDN Offloading.
- **Answer:**
  `app.use("/static", express.static("public", { maxAge: "1d" }))` works well for small apps or local dev. In high-traffic production, offload static assets to a **CDN** (Cloudflare/CloudFront) or **Nginx** so Node.js only handles dynamic API logic.

#### Q51–Q55 (Quick-Fire Express Core):
- **Q51. `next("route")`:** Skips the remaining middleware functions in the *current* route stack and jumps to the next matching route.
- **Q52. `express.urlencoded({ extended: true })`:** Parses HTML form submissions (`application/x-www-form-urlencoded`); `extended: true` allows nested objects via `qs`.
- **Q53. `res.locals`:** Request-scoped object for passing data from one middleware to the next (e.g., `res.locals.requestId`).
- **Q54. `app.disable("x-powered-by")`:** Removes the `X-Powered-By: Express` header (minor security hygiene; `helmet()` does this automatically).
- **Q55. `express.json({ limit: "100kb" })`:** Limits JSON body size to prevent Denial-of-Service (DoS) memory exhaustion from huge payloads.

---

### Section 1.4: Production Architecture, Security, Performance & Deployment (Q56–Q80)

#### Q56. Explain the Layered Architecture (Routes → Controllers → Services → Repositories) in Express.
- **Concepts Used:** Separation of Concerns, Testability, Maintainability.
- **Answer:**
  - **Routes:** Map URLs + HTTP methods + validation/auth middlewares to controllers.
  - **Controller:** Parses `req` (`params`, `body`, `query`), calls service, formats HTTP `res` (`status`, `json`). **No SQL or business rules here!**
  - **Service:** Pure business logic, transactions, calling external APIs. Doesn't know about `req`/`res`.
  - **Repository:** Database queries (SQL/Prisma/Drizzle). Easy to mock in unit tests.

#### Q57. Why should you separate `app.js` (Express app setup) from `server.js` (`app.listen`)?
- **Concepts Used:** Integration Testing (`supertest`), Clean Entrypoints.
- **Answer:**
  Exporting `app` without calling `app.listen()` lets integration tests (`supertest(app)`) hit your routes in-memory without binding ports or conflicting with running servers.

#### Q58. Compare Stateful Sessions (Cookie + Redis) vs. Stateless JWTs in Express.
- **Concepts Used:** Authentication, Revocation, Horizontal Scaling.
- **Answer:**
  - **Stateful Sessions:** Server stores session data in Redis and sends an opaque `sessionId` in an `HttpOnly` cookie. Instant revocation (delete from Redis), small cookie, requires 1 fast Redis lookup per request.
  - **Stateless JWT:** Signed token (`Header.Payload.Signature`) verified with a secret/public key without a DB lookup. Fast, but **cannot be revoked before expiry**—so keep Access Tokens short-lived (5–15m) paired with rotating Refresh Tokens stored in the DB/Redis.

#### Q59. What is `helmet()` and what headers does it set?
- **Concepts Used:** HTTP Security Headers, XSS/Clickjacking Protection.
- **Answer:**
  `helmet()` sets protective HTTP headers in Express: removes `X-Powered-By`, sets `X-Content-Type-Options: nosniff`, `X-Frame-Options` / `CSP` (anti-clickjacking & XSS), `Strict-Transport-Security` (HSTS), and `Referrer-Policy`.

#### Q60. What is IDOR (Broken Object Level Authorization) and how do you prevent it in Express?
- **Concepts Used:** OWASP API #1, Ownership Checks.
- **Answer:**
  IDOR occurs when User A requests `GET /orders/123` (belonging to User B) and the API only checks if User A is logged in, not if they **own** order `123`. Always scope queries by `req.user.id`: `WHERE id = $1 AND user_id = $2`.

#### Q61. What is Mass Assignment and how do you prevent it?
- **Concepts Used:** Schema Validation (`zod`), Allowlisting Fields.
- **Answer:**
  If you pass `req.body` directly into `User.update(req.body)`, an attacker can send `{ "role": "admin", "balance": 99999 }` and overwrite protected columns! Always parse `req.body` through a strict `zod` schema (`.strip()`) and pass explicit allowlisted fields to your DB.

#### Q62. How do you handle Webhook Signature Verification in Express when `express.json()` is enabled?
- **Concepts Used:** Raw Body (`verify` hook), HMAC-SHA256, `crypto.timingSafeEqual`.
- **Answer:**
  Payment providers (Stripe/Razorpay) sign the **exact raw bytes** of the request body. If `express.json()` parses and re-stringifies it, whitespace changes and the signature fails! Capture `req.rawBody` via `express.json({ verify: (req, res, buf) => { req.rawBody = buf; } })` or mount `express.raw({ type: "application/json" })` on `/webhooks`.

#### Q63. How do you handle File Uploads securely in Node.js/Express?
- **Concepts Used:** `multer`, S3 Presigned URLs, Magic Bytes, Size Limits.
- **Answer:**
  - **Best for scale:** Generate an **S3/GCS Presigned URL** in Express so the client uploads directly to object storage (zero load on Node RAM/bandwidth).
  - **If uploading through Express:** Use `multer` streaming to disk/S3 (never `memoryStorage` for large files), enforce `limits: { fileSize }`, validate file magic bytes (not just `.jpg` extension), and randomize filenames.

#### Q64. Compare Offset Pagination vs. Cursor Pagination in Express APIs.
- **Concepts Used:** SQL Performance, Infinite Scroll, Duplicate/Skipped Rows.
- **Answer:**
  - **Offset (`?page=500&limit=20`):** Simple, supports jumping to page N, but slow at high offsets (`OFFSET 100000` scans and discards 100k rows) and shifts rows when new items arrive.
  - **Cursor (`?cursor=eyJ...&limit=20`):** Uses indexed `WHERE (created_at, id) < ($1, $2) LIMIT 20`—constant `O(log n)` speed at any depth and zero duplicate/skipped items!

#### Q65. How do you implement Idempotency in a Node.js Payment/Order API?
- **Concepts Used:** `Idempotency-Key` Header, DB Unique Constraint, Atomic Response Replay.
- **Answer:**
  Client sends a UUID `Idempotency-Key` header. Server checks `idempotency_keys` table/Redis: if seen & completed, return the cached response immediately; if in-flight, return `409 Conflict`; if new, execute inside a DB transaction and save the response alongside the key.

#### Q66. How do you design Health Checks (`/health/live` vs. `/health/ready`)?
- **Concepts Used:** Kubernetes Probes, Readiness vs. Liveness.
- **Answer:**
  - **`/health/live` (Liveness):** Returns `200 OK` immediately if the Node process Event Loop is responsive (never checks DB—if DB blips, you don't want K8s restarting all healthy API pods!).
  - **`/health/ready` (Readiness):** Runs lightweight checks (`SELECT 1` on Postgres, `PING` on Redis) and returns `503` if dependencies aren't ready so the Load Balancer stops routing traffic until ready.

#### Q67. Why should you use `pino` or `winston` instead of `console.log()` in production?
- **Concepts Used:** Structured JSON Logging, Log Levels, Async Non-Blocking I/O, PII Redaction.
- **Answer:**
  `console.log` is synchronous/unstructured. `pino` outputs fast **JSON logs** (easy to query in Datadog/CloudWatch/ELK), supports log levels (`info`, `warn`, `error`), attaches `requestId`, and redacts sensitive fields (`req.headers.authorization`, `password`).

#### Q68. How do you implement Graceful Shutdown in Express?
- **Concepts Used:** `SIGTERM`/`SIGINT`, `server.close()`, DB Pool Draining.
- **Answer:**
  On `SIGTERM`: (1) mark readiness probe as `503`, (2) call `server.close()` to stop accepting new connections while finishing in-flight requests, (3) close DB/Redis pools and queues, (4) exit `0` (with a 10s force-exit timer fallback).

#### Q69. When should you offload work to a Background Job Queue (BullMQ / RabbitMQ / SQS) instead of doing it in an Express route?
- **Concepts Used:** Async Processing, Retries, User-Perceived Latency.
- **Answer:**
  Offload anything that takes >200ms, calls unreliable third parties, or isn't needed for the immediate HTTP response: sending emails/SMS, generating PDFs/exports, resizing images, syncing webhooks, or bulk imports. Return `202 Accepted` with a `jobId`.

#### Q70. Compare Express vs. Fastify vs. NestJS. When should you choose each?
- **Concepts Used:** Framework Trade-offs, Performance, Ecosystem.
- **Answer:**
  - **Express:** Largest ecosystem, simple, battle-tested, great for most REST APIs and microservices.
  - **Fastify:** 2–3x higher raw throughput, built-in JSON schema validation (`ajv`) + TypeScript support + `pino` logging out of the box—great for high-throughput Node services.
  - **NestJS:** Opinionated, Angular-like DI + decorators + modules—great for large enterprise teams wanting strict structure.

#### Q71–Q80 (Quick-Fire Production & DevOps):
- **Q71. How do you protect Express against Slowloris / large header attacks?** Set `server.requestTimeout`, `server.headersTimeout`, and `express.json({ limit })`.
- **Q72. Should Express handle TLS/HTTPS directly in production?** Usually **no**—terminate TLS at Nginx/ALB/Cloudflare for performance and cert management, and talk plain HTTP on the private VPC.
- **Q73. How do you version an Express API?** URL prefix (`/api/v1/users`, `/api/v2/users`) is the clearest and easiest to route/cache.
- **Q74. How do you stream Server-Sent Events (SSE) in Express?** Set `Content-Type: text/event-stream`, `Cache-Control: no-cache`, `Connection: keep-alive`, `res.flushHeaders()`, write `data: ...\n\n`, and clean up on `req.on("close")`.
- **Q75. What is `compression()` middleware and when to skip it?** Gzips responses >1KB in Express; skip if Nginx/CDN already compresses, and never compress SSE streams (`res.flush`).
- **Q76. How do you handle `BigInt` in `res.json()`?** `JSON.stringify` crashes on `BigInt`; convert `BigInt` IDs/money to `string` in DTOs or set `app.set("json replacer", ...)`.
- **Q77. Why use multi-stage `Dockerfile` for Node/Express?** Build TS in stage 1 (`node:22`), copy only `dist/` + `package.json` + prod `node_modules` into stage 2 (`node:22-alpine`), run as non-root `USER node`.
- **Q78. How do you prevent SQL Injection in Node/Express?** Always use parameterized queries (`pool.query("SELECT * FROM users WHERE id = $1", [id])`) or an ORM/query builder—never string interpolation!
- **Q79. What is `req.aborted` / `req.on("close")` used for?** Detecting if the client disconnected early so you can abort expensive DB queries or AI streams via `AbortController`.
- **Q80. How do you handle Rate Limiting across multiple Express server instances?** In-memory rate limiters fail with >1 instance; store counters/sorted sets in **Redis** (e.g., `rate-limit-redis`).

---

## Part 2: 40 Output-Based & Debugging Questions (Node.js & Express)

### Section 2.1: Node.js Internals, Event Loop & Modules (Q1–Q20)

#### Q1.
```js
console.log("1");
setImmediate(() => console.log("2"));
process.nextTick(() => console.log("3"));
Promise.resolve().then(() => console.log("4"));
console.log("5");
```
- **Concepts Used:** Sync Stack, `process.nextTick`, Promise Microtask, `setImmediate` (Check Phase).
- **Output:** `1`, `5`, `3`, `4`, `2`.
- **Explanation:** Sync runs first (`1`, `5`). Next, `nextTick` (`3`) drains before Promise microtasks (`4`), and `setImmediate` (`2`) runs in the Check phase.

#### Q2.
```js
const fs = require("fs");
fs.readFile(__filename, () => {
  setTimeout(() => console.log("timer"), 0);
  setImmediate(() => console.log("immediate"));
  process.nextTick(() => console.log("nextTick"));
});
```
- **Concepts Used:** Poll Phase → Check Phase (`setImmediate`) → Next Tick Timers.
- **Output:** `nextTick`, `immediate`, `timer` (always deterministic here!).
- **Explanation:** Inside an I/O (Poll) callback, `nextTick` runs immediately after the callback, then the loop enters the Check phase (`setImmediate`) before looping back to Timers (`setTimeout`).

#### Q3.
```js
// counter.js
let count = 0;
module.exports = () => ++count;

// app.js
const incA = require("./counter");
const incB = require("./counter");
console.log(incA(), incA(), incB());
```
- **Concepts Used:** CommonJS Module Caching (`require.cache`), Singleton Behavior.
- **Output:** `1 2 3`.
- **Explanation:** `counter.js` executes only **once**; both `incA` and `incB` reference the exact same cached function and closure `count`.

#### Q4.
```js
// math.js
exports = { add: (a, b) => a + b };

// app.js
const math = require("./math");
console.log(math);
```
- **Concepts Used:** `exports` vs. `module.exports` Reference Break.
- **Output:** `{}`.
- **Explanation:** Reassigning `exports = ...` detaches it from `module.exports`. Node still returns the original empty `module.exports` (`{}`).

#### Q5.
```js
const EventEmitter = require("events");
const ee = new EventEmitter();
ee.on("msg", (x) => console.log("A:", x));
console.log("before");
ee.emit("msg", 1);
console.log("after");
```
- **Concepts Used:** `EventEmitter.emit()` Is **Synchronous**!
- **Output:**
  ```
  before
  A: 1
  after
  ```
- **Explanation:** `EventEmitter.emit()` invokes all registered listeners **synchronously** in registration order, not asynchronously.

#### Q6.
```js
const EventEmitter = require("events");
const ee = new EventEmitter();
ee.emit("error", new Error("boom"));
console.log("alive");
```
- **Concepts Used:** Unhandled `"error"` Event in `EventEmitter`.
- **Output:** **Process crashes** with `Error: boom`; `"alive"` never prints.
- **Explanation:** `EventEmitter` treats `"error"` specially: if no `"error"` listener is registered, Node throws it as an uncaught exception.

#### Q7.
```js
const path = require("path");
console.log(path.join("/a", "/b", "c"));
console.log(path.resolve("/a", "/b", "c"));
```
- **Concepts Used:** `path.join()` vs. `path.resolve()` Root Reset.
- **Output (POSIX):**
  ```
  /a/b/c
  /b/c
  ```
- **Explanation:** `path.resolve` treats any argument starting with `/` as a new root, discarding `"/a"`. `path.join` simply concatenates segments.

#### Q8.
```js
// ESM file (index.mjs)
console.log(typeof __dirname);
```
- **Concepts Used:** ES Modules Missing CJS Globals (`__dirname`, `__filename`, `require`).
- **Output:** `"undefined"` (accessing `__dirname` directly throws `ReferenceError`).
- **Explanation:** ESM uses `import.meta.dirname` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))`.

#### Q9.
```js
const b1 = Buffer.from("hello");
const b2 = b1.subarray(0, 2);
b2[0] = 72; // 'H'
console.log(b1.toString());
```
- **Concepts Used:** `Buffer.subarray()` Shares Underlying Memory!
- **Output:** `"Hello"`.
- **Explanation:** `subarray()` creates a view over the **same** memory, not a copy. Mutating `b2` mutates `b1`.

#### Q10.
```js
process.on("exit", () => {
  setTimeout(() => console.log("timeout in exit"), 0);
  console.log("exiting");
});
```
- **Concepts Used:** `process.on("exit")` Only Runs Synchronous Code.
- **Output:** `exiting` (`"timeout in exit"` **never** runs!).
- **Explanation:** When the `"exit"` event fires, the Event Loop has already stopped; async callbacks like `setTimeout` are ignored.

#### Q11.
```js
// a.js
exports.done = false;
const b = require("./b");
console.log("in a, b.done =", b.done);
exports.done = true;

// b.js
exports.done = false;
const a = require("./a");
console.log("in b, a.done =", a.done);
exports.done = true;

// main.js: require("./a");
```
- **Concepts Used:** CommonJS Circular Dependency Handling (Partial Exports).
- **Output:**
  ```
  in b, a.done = false
  in a, b.done = true
  ```
- **Explanation:** To prevent infinite loops, CJS returns the unfinished `exports` object of `a` (`done: false`) when `b` requires `a`.

#### Q12.
```js
Promise.reject(new Error("fail"));
setTimeout(() => console.log("still running?"), 100);
```
- **Concepts Used:** Node.js v15+ Default Unhandled Rejection Behavior.
- **Output:** **Process crashes** immediately with `UnhandledPromiseRejection`; `"still running?"` does not print.
- **Explanation:** Modern Node exits with code 1 on unhandled rejections.

#### Q13.
```js
function nextTickLoop() {
  process.nextTick(nextTickLoop);
}
nextTickLoop();
setTimeout(() => console.log("timer"), 0);
```
- **Concepts Used:** `process.nextTick` Starvation.
- **Output:** Prints nothing; process spins forever (`"timer"` never runs).
- **Explanation:** Recursive `nextTick` starves the Event Loop before it can reach the Timers phase.

#### Q14.
```js
const { Readable } = require("stream");
const s = Readable.from(["a", "b", "c"]);
(async () => {
  let out = "";
  for await (const chunk of s) out += chunk;
  console.log(out);
})();
```
- **Concepts Used:** `Readable.from()` + `for await...of` Async Iteration.
- **Output:** `"abc"`.
- **Explanation:** Node streams implement `Symbol.asyncIterator`, letting you consume chunks cleanly with `for await...of`.

#### Q15.
```js
const crypto = require("crypto");
const a = Buffer.from("secret123");
const b = Buffer.from("secret124");
console.log(crypto.timingSafeEqual(a, b));
```
- **Concepts Used:** Constant-Time Comparison (`crypto.timingSafeEqual`).
- **Output:** `false`.
- **Explanation:** Compares buffers in constant time (preventing timing side-channel attacks). *Note:* Throws `RangeError` if buffer lengths differ!

#### Q16.
```js
const cluster = require("cluster");
let hits = 0;
// Imagine 2 cluster workers handling 1 request each
// Worker 1: hits++ -> ? | Worker 2: hits++ -> ?
```
- **Concepts Used:** `cluster` Processes Have Separate Memory Spaces.
- **Output:** Worker 1 logs `hits = 1`, Worker 2 logs `hits = 1` (not `2`).
- **Explanation:** Cluster workers are separate OS processes and do **not** share RAM/variables. Use Redis for shared counters/sessions.

#### Q17.
```js
const fs = require("fs");
const readable = fs.createReadStream("missing-file.txt");
const writable = fs.createWriteStream("out.txt");
readable.pipe(writable);
```
- **Concepts Used:** `.pipe()` Does Not Forward Errors!
- **Output:** **Unhandled `'error'` event crashes Node** (`ENOENT`), and `writable` stays open!
- **Explanation:** `.pipe()` doesn't attach error listeners or clean up `writable`. Use `stream.pipeline(readable, writable, cb)` instead.

#### Q18.
```js
const url = new URL("https://api.example.com/users?role=admin&role=mod");
console.log(url.searchParams.get("role"));
console.log(url.searchParams.getAll("role"));
```
- **Concepts Used:** WHATWG `URL` & `URLSearchParams`.
- **Output:**
  ```
  "admin"
  ["admin", "mod"]
  ```
- **Explanation:** `.get()` returns only the first matching value; `.getAll()` returns all values as an array.

#### Q19.
```js
// Running: node app.js --port 8080
console.log(process.argv.slice(2));
```
- **Concepts Used:** `process.argv` (`[nodePath, scriptPath, ...userArgs]`).
- **Output:** `["--port", "8080"]`.
- **Explanation:** Index 0 is the `node` executable, index 1 is the script path, and index 2+ are CLI arguments.

#### Q20.
```js
const os = require("os");
console.log(Array.isArray(os.cpus()));
```
- **Concepts Used:** `node:os`, `os.cpus().length` / `os.availableParallelism()`.
- **Output:** `true`.
- **Explanation:** `os.cpus()` returns an array of CPU core objects (in Node 18.14+, prefer `os.availableParallelism()` for container-aware CPU count).

---

### Section 2.2: Express.js Middleware, Routing & Debugging (Q21–Q40)

#### Q21.
```js
app.get("/users", (req, res, next) => {
  res.json({ ok: true });
  next();
});
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});
```
- **Concepts Used:** Calling `next()` After Sending Response.
- **Output/Error:** Client gets `{ ok: true }`, and server logs **`Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`**.
- **Explanation:** Once `res.json()` sends the response, calling `next()` runs the 404 handler which tries to send a second response. Always `return res.json(...)` or omit `next()`.

#### Q22.
```js
app.post("/login", (req, res) => {
  console.log(req.body);
  res.send("ok");
});
// Note: express.json() was NOT registered!
```
- **Concepts Used:** Missing Body Parser Middleware.
- **Output:** Logs **`undefined`**.
- **Explanation:** Express does not parse JSON bodies automatically; you must register `app.use(express.json())` before routes.

#### Q23.
```js
app.get("/users/me", (req, res) => res.send("Me"));
app.get("/users/:id", (req, res) => res.send("ID: " + req.params.id));
// vs if :id was registered FIRST and client requests GET /users/me?
```
- **Concepts Used:** Route Registration Order, Param Greedy Matching.
- **Output:** With `/users/me` first → `"Me"`. If `/users/:id` were first → `"ID: me"`!
- **Explanation:** Express matches routes top-to-bottom; static paths (`/users/me`) must always be registered before parameterized paths (`/users/:id`).

#### Q24.
```js
app.use((req, res, next) => { console.log("1"); next(); console.log("2"); });
app.get("/", (req, res) => { console.log("3"); res.send("hi"); });
```
- **Concepts Used:** Middleware Call Stack Unwinding.
- **Output:** `1`, `3`, `2`.
- **Explanation:** `next()` is a synchronous function call into the next middleware; once `res.send` finishes synchronously, execution resumes after `next()` (`2`).

#### Q25.
```js
app.get("/a", (req, res, next) => next(new Error("boom")));
app.use((req, res, next) => { console.log("normal middleware"); next(); });
app.use((err, req, res, next) => {
  console.log("error middleware:", err.message);
  res.status(500).send("err");
});
```
- **Concepts Used:** `next(err)` Skipping Normal Middlewares.
- **Output:** `"error middleware: boom"` (`"normal middleware"` is **skipped**).
- **Explanation:** Passing any argument (except `"route"` or `"router"`) to `next()` tells Express to jump directly to the next 4-argument error middleware.

#### Q26.
```js
// Error middleware with ONLY 3 arguments:
app.use((err, req, res) => {
  res.status(500).json({ error: err.message });
});
```
- **Concepts Used:** Express 4-Parameter Arity Detection (`fn.length === 4`).
- **Output:** **Never runs as an error handler!** Express treats it as normal `(req, res, next)` middleware, and falls back to the default HTML error stack trace.
- **Explanation:** Express checks `fn.length === 4`. Even if you don't use `next`, you **must** include all 4 parameters `(err, req, res, next)`.

#### Q27.
```js
// Express 4
app.get("/fail", async (req, res) => {
  throw new Error("async boom");
});
app.use((err, req, res, next) => res.status(500).send("caught"));
```
- **Concepts Used:** Express 4 Async Error Trap.
- **Output:** Error middleware is **NOT** called! Client **hangs** forever and Node crashes with `UnhandledPromiseRejection`.
- **Explanation:** Express 4 ignores the rejected Promise returned by `async` handlers. Wrap with `try/catch` + `next(err)` or an `asyncHandler` wrapper (or upgrade to Express 5).

#### Q28.
```js
const router = express.Router();
router.get("/items", (req, res) => {
  res.json({ url: req.url, originalUrl: req.originalUrl, baseUrl: req.baseUrl });
});
app.use("/api/v1", router);
// Client requests GET /api/v1/items?page=2
```
- **Concepts Used:** `req.url` vs. `req.baseUrl` vs. `req.originalUrl` in Routers.
- **Output:**
  ```json
  { "url": "/items?page=2", "originalUrl": "/api/v1/items?page=2", "baseUrl": "/api/v1" }
  ```
- **Explanation:** Inside a mounted router, `req.url` has the mount prefix stripped, while `req.originalUrl` preserves the full URL.

#### Q29.
```js
app.get("/ping", (req, res) => {
  res.status(200);
});
```
- **Concepts Used:** `res.status()` Does Not End the Response.
- **Output:** Request **hangs** until timeout!
- **Explanation:** `res.status(200)` only sets the status code; you must call `.send()`, `.json()`, or `.end()`.

#### Q30.
```js
app.get("/users/:id", (req, res) => {
  res.json({ id: req.params.id, type: typeof req.params.id });
});
// GET /users/42
```
- **Concepts Used:** Route Params & Query Params Are Always Strings!
- **Output:** `{ "id": "42", "type": "string" }`.
- **Explanation:** URL params and query values are always parsed as strings (unless coerced by validation like `zod`).

#### Q31.
```js
app.get("/check", (req, res) => {
  res.json({ active: req.query.active });
});
// GET /check?active=false
```
- **Concepts Used:** Query String `"false"` Is Truthy!
- **Output:** `{ "active": "false" }` — and `Boolean("false")` is **`true`**!
- **Explanation:** Never check `if (req.query.active)` for boolean query params; compare `req.query.active === "true"` or coerce via `zod`.

#### Q32.
```js
app.use(express.json());
app.post("/webhook", (req, res) => {
  // Verify HMAC using JSON.stringify(req.body)
});
```
- **Concepts Used:** Raw Body Mismatch in HMAC Verification.
- **Output:** Signature verification **fails** if key order or whitespace differs from the sender's raw payload.
- **Explanation:** Always verify HMAC signatures against the raw `Buffer` (`req.rawBody`), not `JSON.stringify(req.body)`.

#### Q33.
```js
app.get("/search", (req, res, next) => {
  if (!req.query.q) return next("route");
  res.send("Results for " + req.query.q);
});
app.get("/search", (req, res) => res.send("All items"));
// GET /search
```
- **Concepts Used:** `next("route")` Skipping to Next Matching Route.
- **Output:** `"All items"`.
- **Explanation:** `next("route")` bypasses any remaining handlers in the first `/search` route and jumps to the second `/search` route.

#### Q34.
```js
app.get("/user", (req, res) => {
  res.json({ name: "Ali", token: undefined });
});
```
- **Concepts Used:** `res.json()` Uses `JSON.stringify()` Internally.
- **Output:** `{ "name": "Ali" }` (`token` is omitted).
- **Explanation:** `JSON.stringify` drops keys with `undefined` values.

#### Q35.
```js
app.use(cors({ origin: "https://app.example.com" }));
// Frontend at https://app.example.com sends fetch(url, { credentials: "include" })
```
- **Concepts Used:** CORS `credentials: true` Requirement.
- **Output:** Browser **blocks** the response with a CORS error (`Access-Control-Allow-Credentials` missing).
- **Explanation:** Both client (`credentials: "include"`) and server (`cors({ origin: "...", credentials: true })`) must enable credentials—and `origin` cannot be `"*"` when credentials are enabled.

#### Q36.
```js
// Express behind Nginx without `app.set("trust proxy", 1)`
app.get("/ip", (req, res) => res.send(req.ip));
```
- **Concepts Used:** Reverse Proxy IP Spoofing / Default `req.ip`.
- **Output:** `"127.0.0.1"` (or `"::ffff:127.0.0.1"`), ignoring `X-Forwarded-For`.
- **Explanation:** Without `trust proxy`, Express ignores `X-Forwarded-For` and reports the proxy's local IP.

#### Q37.
```js
app.get("/crash", (req, res) => {
  setTimeout(() => {
    throw new Error("timer boom");
  }, 10);
});
app.use((err, req, res, next) => res.status(500).send("caught"));
```
- **Concepts Used:** Errors Inside Async Callbacks (`setTimeout`) Bypass Express Error Middleware.
- **Output:** Error middleware is **NOT** called; Node crashes with `uncaughtException`!
- **Explanation:** `setTimeout` runs in a fresh stack outside Express's `try/catch`. Inside callbacks, you must catch and call `next(err)` explicitly.

#### Q38.
```js
app.use("/admin", requireAuth);
app.get("/admin", (req, res) => res.send("Dashboard"));
// Client sends GET /admin/settings
```
- **Concepts Used:** `app.use("/admin", ...)` Runs for Subpaths Too!
- **Output:** `requireAuth` runs for `/admin/settings`, then falls through to 404.
- **Explanation:** `app.use("/admin", ...)` matches every path starting with `/admin`.

#### Q39.
```js
app.post("/upload", (req, res) => {
  res.status(201).json({ ok: true }).send("done");
});
```
- **Concepts Used:** Calling Both `.json()` and `.send()` on the Same Response.
- **Output:** `ERR_HTTP_HEADERS_SENT: Cannot set headers after they are sent`.
- **Explanation:** `.json()` already ends the response; chaining `.send()` afterwards attempts a second response.

#### Q40.
```js
// Error middleware registered BEFORE routes:
app.use((err, req, res, next) => res.status(500).send("err"));
app.get("/boom", (req, res, next) => next(new Error("fail")));
```
- **Concepts Used:** Error Middleware Must Be Registered **After** Routes.
- **Output:** Custom error handler does **not** catch it; Express's default error handler sends HTML stack trace.
- **Explanation:** Express only looks *forward* down the middleware stack when `next(err)` is called.

---

## Part 3: 50 Practical Coding Questions & Building Blocks (Basic → Advanced)

### Section 3.1: Node.js Core Building Blocks (Q1–Q20)

#### Q1. Create a basic HTTP server using built-in `node:http` (no Express) with JSON routing.
- **Concepts Used:** `http.createServer`, `req.method`, `req.url`, `res.writeHead`.
```js
import http from "node:http";

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(3000);
```

#### Q2. Manually parse a JSON request body from a raw `node:http` `IncomingMessage` stream with a size limit.
- **Concepts Used:** Readable Stream (`for await...of`), `Buffer.concat`, DoS Size Guard.
```js
async function readJsonBody(req, maxBytes = 1024 * 100) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw new Error("Payload too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
```

#### Q3. Read and parse a JSON file safely using `fs/promises` + `import.meta.dirname`.
- **Concepts Used:** `node:fs/promises`, `node:path`, ESM Path Resolution.
```js
import fs from "node:fs/promises";
import path from "node:path";

async function loadConfig() {
  const filePath = path.join(import.meta.dirname, "config.json");
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw);
}
```

#### Q4. Stream-compress a large file (`.txt` → `.txt.gz`) using `stream.pipeline()`.
- **Concepts Used:** `fs.createReadStream`, `zlib.createGzip`, `stream/promises.pipeline`, Backpressure.
```js
import fs from "node:fs";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

async function compressFile(src, dest) {
  await pipeline(fs.createReadStream(src), zlib.createGzip(), fs.createWriteStream(dest));
}
```

#### Q5. Count lines in a 5GB log file with constant RAM using `readline` + streams.
- **Concepts Used:** `node:readline`, `fs.createReadStream`, `for await...of`.
```js
import fs from "node:fs";
import readline from "node:readline";

async function countLines(filePath) {
  const rl = readline.createInterface({ input: fs.createReadStream(filePath), crlfDelay: Infinity });
  let count = 0;
  for await (const _line of rl) count++;
  return count;
}
```

#### Q6. Run a CPU-heavy task in a `worker_threads` Worker without blocking the main Event Loop.
- **Concepts Used:** `node:worker_threads`, `isMainThread`, `workerData`, `parentPort`.
```js
// fibWorker.js
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

if (!isMainThread) {
  const fib = (n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2));
  parentPort.postMessage(fib(workerData));
}

export function runFibInWorker(n) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: n });
    worker.once("message", resolve);
    worker.once("error", reject);
  });
}
```

#### Q7. Spawn an external CLI command safely (no shell injection) using `child_process.spawn`.
- **Concepts Used:** `node:child_process`, `shell: false`, Streaming `stdout`/`stderr`.
```js
import { spawn } from "node:child_process";

function runCommand(cmd, args = []) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { shell: false });
    let out = "", err = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("close", (code) => (code === 0 ? resolve(out) : reject(new Error(err || `Exit ${code}`))));
    child.on("error", reject);
  });
}
```

#### Q8. Verify an HMAC-SHA256 webhook signature using `crypto.timingSafeEqual`.
- **Concepts Used:** `node:crypto`, `createHmac`, `timingSafeEqual`, Buffer Length Check.
```js
import crypto from "node:crypto";

function verifyHmac(rawBodyBuffer, signatureHex, secret) {
  const expected = crypto.createHmac("sha256", secret).update(rawBodyBuffer).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signatureHex || "", "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
```

#### Q9. Implement `AsyncLocalStorage` request context so any function can read `requestId`.
- **Concepts Used:** `node:async_hooks`, `AsyncLocalStorage`, Correlation IDs.
```js
import { AsyncLocalStorage } from "node:async_hooks";

export const requestContext = new AsyncLocalStorage();
export const getRequestId = () => requestContext.getStore()?.requestId;
```

#### Q10. Implement a Node.js `fetch()` helper with timeout + JSON validation.
- **Concepts Used:** Global `fetch`, `AbortSignal.timeout`, Error Handling.
```js
async function fetchJson(url, { timeoutMs = 5000, ...options } = {}) {
  const res = await fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}
```

#### Q11. Measure Event Loop Lag in Node.js using `perf_hooks`.
- **Concepts Used:** `monitorEventLoopDelay`, Observability.
```js
import { monitorEventLoopDelay } from "node:perf_hooks";

const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();
setInterval(() => {
  console.log(`Event Loop P99 lag: ${(h.percentile(99) / 1e6).toFixed(2)}ms`);
  h.reset();
}, 5000).unref();
```

#### Q12. Recursively walk a directory and list all `.js` files using `fs/promises`.
- **Concepts Used:** `fs.readdir(dir, { withFileTypes: true })`, Recursion.
```js
import fs from "node:fs/promises";
import path from "node:path";

async function listJsFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listJsFiles(full)));
    else if (entry.name.endsWith(".js")) files.push(full);
  }
  return files;
}
```

#### Q13. Create a Transform stream that uppercases text chunks.
- **Concepts Used:** `node:stream` `Transform`.
```js
import { Transform } from "node:stream";

const upperCaseTransform = new Transform({
  transform(chunk, _encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});
```

#### Q14. Implement a `cluster` primary/worker setup that restarts crashed workers.
- **Concepts Used:** `node:cluster`, `os.availableParallelism()`, Auto-Restart.
```js
import cluster from "node:cluster";
import os from "node:os";

if (cluster.isPrimary) {
  const cpus = os.availableParallelism();
  for (let i = 0; i < cpus; i++) cluster.fork();
  cluster.on("exit", () => cluster.fork());
} else {
  // Start Express server here
}
```

#### Q15. Generate a cryptographically secure URL-safe token (e.g., for password resets) and hash it before storing in DB.
- **Concepts Used:** `crypto.randomBytes`, `crypto.createHash("sha256")`.
```js
import crypto from "node:crypto";

function createResetToken() {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  return { rawToken, tokenHash }; // Email rawToken; store tokenHash in DB!
}
```

#### Q16. Write a non-blocking `sleep(ms)` using `node:timers/promises` with `AbortSignal`.
- **Concepts Used:** `timers/promises` `setTimeout`, Cancellation.
```js
import { setTimeout as delay } from "node:timers/promises";

await delay(1000, undefined, { signal: abortController.signal });
```

#### Q17. Create a simple CLI script reading `process.argv` and exiting with proper exit codes.
- **Concepts Used:** `process.argv`, `process.exitCode`.
```js
const [command, target] = process.argv.slice(2);
if (!command) {
  console.error("Usage: node cli.js <command> <target>");
  process.exit(1);
}
console.log(`Running ${command} on ${target}`);
```

#### Q18. Write a unit test using Node's built-in `node:test` and `node:assert/strict`.
- **Concepts Used:** Native Node Test Runner.
```js
import test from "node:test";
import assert from "node:assert/strict";

test("adds two numbers", () => {
  assert.equal(2 + 3, 5);
});
```

#### Q19. Write an atomic file-write helper (write to temp file, then `rename`) to avoid corrupted JSON files on crash.
- **Concepts Used:** Atomic `fs.rename`, Crash-Safe Persistence.
```js
import fs from "node:fs/promises";

async function writeAtomic(filePath, content) {
  const tmp = `${filePath}.${process.pid}.tmp`;
  await fs.writeFile(tmp, content, "utf8");
  await fs.rename(tmp, filePath);
}
```

#### Q20. Implement a graceful shutdown manager for `http.Server` + DB pools on `SIGTERM`/`SIGINT`.
- **Concepts Used:** Signals, `server.close()`, Timeout Fallback.
```js
function setupGracefulShutdown(server, cleanupFns = []) {
  let shuttingDown = false;
  const shutdown = async (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`Received ${signal}, shutting down...`);
    const forceExit = setTimeout(() => process.exit(1), 10000).unref();
    server.close(async () => {
      for (const fn of cleanupFns) await fn();
      clearTimeout(forceExit);
      process.exit(0);
    });
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}
```

---

### Section 3.2: Express.js Production Building Blocks (Q21–Q50)

#### Q21. Structure a clean Express `app.js` (testable without `.listen()`) with essential security middlewares.
- **Concepts Used:** `helmet`, `cors`, `express.json({ limit })`, `trust proxy`.
```js
import express from "express";
import helmet from "helmet";
import cors from "cors";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "100kb" }));
  return app;
}
```

#### Q22. Build a custom `AppError` class and Centralized Error-Handling Middleware.
- **Concepts Used:** Operational vs. Programmer Errors, 4-Arg Error Middleware.
```js
export class AppError extends Error {
  constructor(statusCode, message, code = "INTERNAL_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
  }
}

export function errorHandler(err, req, res, _next) {
  const status = err.isOperational ? err.statusCode : 500;
  const message = err.isOperational ? err.message : "Internal Server Error";
  req.log?.error({ err, status }, "Request failed");
  res.status(status).json({ error: { code: err.code || "ERROR", message } });
}
```

#### Q23. Write an `asyncHandler` wrapper for Express 4 routes.
- **Concepts Used:** Promise Rejection Forwarding (`Promise.resolve(...).catch(next)`).
```js
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
```

#### Q24. Write a reusable `zod` request validation middleware (`validate({ body, query, params })`).
- **Concepts Used:** Schema Validation, Strip Unknown Keys, `400` Error Formatting.
```js
export const validate = (schemas) => (req, res, next) => {
  try {
    if (schemas.params) req.params = schemas.params.parse(req.params);
    if (schemas.query) req.query = schemas.query.parse(req.query);
    if (schemas.body) req.body = schemas.body.parse(req.body);
    next();
  } catch (err) {
    res.status(400).json({ error: "Validation failed", details: err.errors });
  }
};
```

#### Q25. Write a `requestId` + `AsyncLocalStorage` correlation middleware.
- **Concepts Used:** `x-request-id` Header, `crypto.randomUUID()`, `AsyncLocalStorage`.
```js
import crypto from "node:crypto";
import { requestContext } from "./context.js";

export function correlationMiddleware(req, res, next) {
  const requestId = req.get("x-request-id") || crypto.randomUUID();
  res.setHeader("x-request-id", requestId);
  requestContext.run({ requestId }, next);
}
```

#### Q26. Write a 404 Not Found catch-all middleware (placed after all routes, before `errorHandler`).
- **Concepts Used:** Catch-All Middleware, `AppError`.
```js
app.use((req, _res, next) => {
  next(new AppError(404, `Route ${req.method} ${req.originalUrl} not found`, "NOT_FOUND"));
});
```

#### Q27. Write a JWT Authentication Middleware (`requireAuth`) reading Bearer tokens.
- **Concepts Used:** `Authorization: Bearer <token>`, `401 Unauthorized`.
```js
import jwt from "jsonwebtoken";

export function requireAuth(req, _res, next) {
  const header = req.get("authorization");
  if (!header?.startsWith("Bearer ")) {
    return next(new AppError(401, "Missing bearer token", "UNAUTHORIZED"));
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    next();
  } catch {
    next(new AppError(401, "Invalid or expired token", "INVALID_TOKEN"));
  }
}
```

#### Q28. Write a Role-Based Access Control (RBAC) middleware (`requireRole("admin", "mod")`).
- **Concepts Used:** Higher-Order Middleware, `403 Forbidden`.
```js
export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(new AppError(401, "Unauthorized"));
  if (!roles.includes(req.user.role)) return next(new AppError(403, "Forbidden"));
  next();
};
```

#### Q29. Write a Redis-backed Sliding Window Rate Limiter middleware in Express.
- **Concepts Used:** Redis `ZSET` (`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD`), `429 Too Many Requests`.
```js
export function rateLimit({ redis, limit = 100, windowMs = 60_000 }) {
  return async (req, res, next) => {
    const key = `rl:${req.user?.id || req.ip}`;
    const now = Date.now();
    const tx = redis.multi();
    tx.zremrangebyscore(key, 0, now - windowMs);
    tx.zcard(key);
    tx.zadd(key, now, `${now}-${Math.random()}`);
    tx.pexpire(key, windowMs);
    const [, count] = await tx.exec();
    if (count[1] >= limit) {
      res.setHeader("Retry-After", Math.ceil(windowMs / 1000));
      return next(new AppError(429, "Too many requests", "RATE_LIMITED"));
    }
    next();
  };
}
```

#### Q30. Write a Cache-Aside middleware for `GET` routes using Redis.
- **Concepts Used:** Redis `GET`/`SET EX`, Cache Hit/Miss.
```js
export const cacheResponse = (redis, ttlSec = 60) => async (req, res, next) => {
  const key = `cache:${req.originalUrl}`;
  const cached = await redis.get(key);
  if (cached) return res.type("application/json").send(cached);

  const origJson = res.json.bind(res);
  res.json = (body) => {
    redis.set(key, JSON.stringify(body), "EX", ttlSec).catch(() => {});
    return origJson(body);
  };
  next();
};
```

#### Q31. Write an Idempotency-Key middleware for `POST` endpoints using Redis.
- **Concepts Used:** `Idempotency-Key`, `SET NX` Lock, Response Replay.
```js
export function idempotency(redis, ttlSec = 86400) {
  return async (req, res, next) => {
    const key = req.get("idempotency-key");
    if (!key) return next();
    const redisKey = `idem:${req.user?.id || "anon"}:${key}`;
    const existing = await redis.get(redisKey);
    if (existing) {
      const parsed = JSON.parse(existing);
      if (parsed.status === "IN_FLIGHT") return next(new AppError(409, "Request in progress"));
      return res.status(parsed.code).json(parsed.body);
    }
    await redis.set(redisKey, JSON.stringify({ status: "IN_FLIGHT" }), "EX", 60, "NX");
    const origJson = res.json.bind(res);
    res.json = (body) => {
      redis.set(redisKey, JSON.stringify({ status: "DONE", code: res.statusCode, body }), "EX", ttlSec);
      return origJson(body);
    };
    next();
  };
}
```

#### Q32. Implement `/health/live` and `/health/ready` endpoints in Express.
- **Concepts Used:** Liveness vs. Readiness Probes, `Promise.all` Dependency Check.
```js
app.get("/health/live", (_req, res) => res.status(200).json({ status: "alive" }));

app.get("/health/ready", async (_req, res) => {
  try {
    await Promise.all([db.query("SELECT 1"), redis.ping()]);
    res.status(200).json({ status: "ready" });
  } catch {
    res.status(503).json({ status: "not_ready" });
  }
});
```

#### Q33. Implement a Cursor-Based Pagination Express endpoint (with PostgreSQL).
- **Concepts Used:** Base64 Cursor, Keyset Pagination (`limit + 1` trick for `hasMore`).
```js
app.get("/messages", asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const cursor = req.query.cursor
    ? JSON.parse(Buffer.from(req.query.cursor, "base64url").toString("utf8"))
    : null;

  const { rows } = await db.query(
    `SELECT id, text, created_at FROM messages
     WHERE ($1::timestamptz IS NULL OR (created_at, id) < ($1, $2))
     ORDER BY created_at DESC, id DESC LIMIT $3`,
    [cursor?.createdAt ?? null, cursor?.id ?? null, limit + 1]
  );

  const hasMore = rows.length > limit;
  const items = hasMore ? rows.slice(0, limit) : rows;
  const last = items.at(-1);
  const nextCursor = hasMore
    ? Buffer.from(JSON.stringify({ createdAt: last.created_at, id: last.id })).toString("base64url")
    : null;

  res.json({ items, nextCursor });
}));
```

#### Q34. Stream a large file download in Express using `stream.pipeline()`.
- **Concepts Used:** Streaming Response, `Content-Disposition`, Client Disconnect Handling.
```js
import { pipeline } from "node:stream/promises";

app.get("/export", asyncHandler(async (req, res) => {
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", 'attachment; filename="report.csv"');
  await pipeline(fs.createReadStream("./report.csv"), res);
}));
```

#### Q35. Implement HTTP `206 Partial Content` video/audio range streaming in Express.
- **Concepts Used:** `Range` Header, `Content-Range`, `fs.createReadStream({ start, end })`.
```js
app.get("/video", asyncHandler(async (req, res) => {
  const filePath = "./sample.mp4";
  const { size } = await fs.promises.stat(filePath);
  const range = req.headers.range;
  if (!range) return res.status(416).send("Requires Range header");

  const [s, e] = range.replace(/bytes=/, "").split("-");
  const start = Number(s);
  const end = e ? Number(e) : Math.min(start + 10 ** 6, size - 1);

  res.writeHead(206, {
    "Content-Range": `bytes ${start}-${end}/${size}`,
    "Accept-Ranges": "bytes",
    "Content-Length": end - start + 1,
    "Content-Type": "video/mp4",
  });
  fs.createReadStream(filePath, { start, end }).pipe(res);
}));
```

#### Q36. Implement a Server-Sent Events (SSE) real-time endpoint in Express.
- **Concepts Used:** `text/event-stream`, Heartbeat Keep-Alive, Cleanup on `req.on("close")`.
```js
app.get("/events", (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.write(`data: ${JSON.stringify({ connected: true })}\n\n`);

  const timer = setInterval(() => res.write(": heartbeat\n\n"), 15000);
  req.on("close", () => clearInterval(timer));
});
```

#### Q37. Capture `rawBody` in Express specifically for Webhook HMAC verification.
- **Concepts Used:** `express.json({ verify })`, Raw Buffer Preservation.
```js
app.use(express.json({
  verify: (req, _res, buf) => { req.rawBody = buf; },
}));

app.post("/webhooks/stripe", (req, res) => {
  const sig = req.get("stripe-signature");
  if (!verifyHmac(req.rawBody, sig, process.env.WEBHOOK_SECRET)) {
    return res.status(401).send("Invalid signature");
  }
  res.sendStatus(200);
});
```

#### Q38. Configure `multer` safely with file size limits and MIME type filtering.
- **Concepts Used:** `multer`, `fileFilter`, `limits.fileSize`.
```js
import multer from "multer";

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    cb(allowed.includes(file.mimetype) ? null : new AppError(400, "Invalid file type"), allowed.includes(file.mimetype));
  },
});
```

#### Q39. Configure `pino` structured logger with sensitive header/field redaction.
- **Concepts Used:** `pino`, `redact`, JSON Logging.
```js
import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: ["req.headers.authorization", "req.headers.cookie", "*.password", "*.token"],
});
```

#### Q40. Write a clean Controller → Service → Repository module for `Orders`.
- **Concepts Used:** Layered Architecture, Dependency Injection, Unit Testability.
```js
// order.service.js
export function createOrderService({ orderRepo, paymentGateway }) {
  return {
    async placeOrder(userId, items) {
      if (!items.length) throw new AppError(400, "Cart is empty");
      const total = items.reduce((s, i) => s + i.price * i.qty, 0);
      return orderRepo.create({ userId, total });
    },
  };
}
// order.controller.js
export const createOrderController = (orderService) => ({
  create: asyncHandler(async (req, res) => {
    const order = await orderService.placeOrder(req.user.id, req.body.items);
    res.status(201).json(order);
  }),
});
```

#### Q41. Cancel an expensive PostgreSQL/fetch operation when the HTTP client disconnects (`req.on("close")`).
- **Concepts Used:** `AbortController`, Client Disconnect Detection.
```js
app.get("/ai-stream", asyncHandler(async (req, res) => {
  const ac = new AbortController();
  req.on("close", () => ac.abort());
  const data = await fetch("https://upstream.local/data", { signal: ac.signal });
  res.json(await data.json());
}));
```

#### Q42. Write an Express integration test using `supertest` + `vitest` (without binding a port).
- **Concepts Used:** `supertest(app)`, Isolated App Factory.
```js
import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";

describe("GET /health/live", () => {
  it("returns 200", async () => {
    const res = await request(createApp()).get("/health/live");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("alive");
  });
});
```

#### Q43. Implement an API Key Authentication middleware using `crypto.timingSafeEqual`.
- **Concepts Used:** `x-api-key`, Constant-Time Comparison.
```js
function requireApiKey(req, _res, next) {
  const key = req.get("x-api-key") || "";
  const expected = process.env.INTERNAL_API_KEY;
  const a = Buffer.from(key), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return next(new AppError(401, "Invalid API key"));
  }
  next();
}
```

#### Q44. Implement ETag / `304 Not Modified` conditional caching on a read-heavy Express endpoint.
- **Concepts Used:** HTTP `ETag`, `If-None-Match`, Bandwidth Saving.
```js
app.get("/catalog", asyncHandler(async (req, res) => {
  const data = await getCatalog();
  const etag = `"${crypto.createHash("md5").update(JSON.stringify(data)).digest("hex")}"`;
  if (req.get("if-none-match") === etag) return res.status(304).end();
  res.setHeader("ETag", etag);
  res.json(data);
}));
```

#### Q45. Write a CORS allowlist middleware supporting multiple origins and Postman/server-to-server requests.
- **Concepts Used:** Dynamic `cors` Origin Callback.
```js
const allowed = new Set(["https://app.example.com", "http://localhost:5173"]);
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowed.has(origin)) return cb(null, true);
    cb(new AppError(403, "CORS not allowed"));
  },
  credentials: true,
}));
```

#### Q46. Write a Maintenance Mode middleware toggled by an env/Redis flag.
- **Concepts Used:** `503 Service Unavailable`, `Retry-After` Header.
```js
app.use(async (req, res, next) => {
  if (req.path.startsWith("/health")) return next();
  if ((await redis.get("maintenance")) === "1") {
    res.setHeader("Retry-After", "300");
    return res.status(503).json({ error: "Scheduled maintenance" });
  }
  next();
});
```

#### Q47. Write a simple BullMQ producer in an Express route returning `202 Accepted`.
- **Concepts Used:** Async Job Offloading, `202 Accepted`.
```js
app.post("/reports", asyncHandler(async (req, res) => {
  const job = await reportQueue.add("generate-pdf", { userId: req.user.id });
  res.status(202).json({ jobId: job.id, status: "queued" });
}));
```

#### Q48. Write a multi-stage `Dockerfile` for a Node.js + Express production service.
- **Concepts Used:** Small Alpine Image, `npm ci --omit=dev`, Non-Root `USER node`.
```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

#### Q49. Set Node `http.Server` timeouts properly to match Nginx/AWS ALB.
- **Concepts Used:** `keepAliveTimeout`, `headersTimeout`, Preventing `502 Bad Gateway`.
```js
const server = app.listen(3000);
server.keepAliveTimeout = 65_000; // Must be > ALB/Nginx idle timeout (60s)
server.headersTimeout = 66_000;   // Must be > keepAliveTimeout
```

#### Q50. Write a middleware that logs slow requests (>500ms) automatically.
- **Concepts Used:** `res.on("finish")`, `process.hrtime.bigint()`.
```js
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on("finish", () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    if (ms > 500) logger.warn({ method: req.method, url: req.originalUrl, ms }, "Slow request");
  });
  next();
});
```

---

## Part 4: 80 Real-World Scenario-Based & Architecture Questions ("What to Use & How to Build")

### Section 4.1: "What Should I Use?" — Tool & Pattern Selection (Q1–Q20)

#### Q1. You are building a new REST API in Node.js: should you pick Express, Fastify, or NestJS?
- **Concepts Used:** Framework Selection, Team Size, Throughput.
- **Answer:**
  - **Express:** Best default when you want simplicity, massive middleware ecosystem, and fast onboarding.
  - **Fastify:** Best when raw RPS/latency matters, or you want built-in JSON schema validation + `pino` + first-class TS.
  - **NestJS:** Best for large teams wanting strict OOP/DI/modular conventions out of the box.

#### Q2. A feature needs live updates from server to client (e.g., order status or live notifications). Should you use Short Polling, Long Polling, SSE, or WebSockets?
- **Concepts Used:** Real-Time Protocols, Unidirectional vs. Bidirectional.
- **Answer:**
  - **Server → Client only** (notifications, AI text streaming, progress bars): Use **SSE (Server-Sent Events)**—it's plain HTTP, auto-reconnects, and works through corporate proxies easily.
  - **Bidirectional** (chat, multiplayer games, collaborative editing): Use **WebSockets** (`ws` or Socket.IO).
  - Avoid Short Polling at scale (wastes bandwidth/DB); use Long Polling only as a fallback.

#### Q3. Users need to upload 200MB–2GB videos. Should you upload through Express (`multer`) or directly to S3?
- **Concepts Used:** S3 Presigned URLs, Node Memory/Bandwidth Offloading.
- **Answer:**
  **Direct-to-S3 via Presigned URLs!** Express generates a short-lived signed PUT URL (`15s`), the browser uploads directly to S3/R2, and S3 triggers a webhook or the client calls `POST /uploads/complete`. Express handles zero file bytes.

#### Q4. You need to resize uploaded profile images (CPU-heavy). Should you run `sharp` in the Express route, `worker_threads`, or a background job queue?
- **Concepts Used:** CPU Offloading, BullMQ, `worker_threads`.
- **Answer:**
  If the user doesn't need the resized image instantaneously before getting a `201`, use a **Background Job Queue (BullMQ + Redis)** so the API returns `202 Accepted` immediately and workers process retries safely. If it must be synchronous in-process, use **`worker_threads`** so the Event Loop isn't blocked.

#### Q5. Should you use Node.js `cluster` module or multiple Docker containers in production?
- **Concepts Used:** Containerization, Process Managers.
- **Answer:**
  On **Kubernetes / ECS / Docker Swarm**: run **1 Node process per container** and scale container replicas (cleaner health checks, logs, and memory limits). On a **single VPS / EC2 without Docker**: use **PM2 cluster mode** or Node `cluster`.

#### Q6. You need to store user sessions for an Express web app: JWT in `localStorage`, JWT in `HttpOnly` cookie, or Redis Session ID in `HttpOnly` cookie?
- **Concepts Used:** Auth Architecture, Revocation, XSS/CSRF.
- **Answer:**
  - **Traditional web/SaaS with instant logout/banning:** **Redis Session ID in `HttpOnly; Secure; SameSite=Lax` cookie** (instant revocation, zero token bloat).
  - **Microservices / Mobile + Web:** Short-lived **JWT Access Token** (5–15m) + **Refresh Token** stored in DB/Redis (for rotation & revocation), delivered via `HttpOnly` cookies on web. Never store sensitive tokens in `localStorage`.

#### Q7. You need to validate request payloads in Express: `zod`, `joi`, or manual `if` checks?
- **Concepts Used:** Runtime Validation, TypeScript Inference.
- **Answer:**
  Use **`zod`** (especially with TypeScript, since `z.infer` gives you TS types for free) or **`joi`** / `ajv`. Never rely on manual `if (!req.body.email)` checks—they miss nested types, extra fields (Mass Assignment), and edge cases.

#### Q8. Should you use `axios`, `node-fetch`, or built-in `fetch` in Node.js 20+?
- **Concepts Used:** Built-in `fetch` (`undici`), Zero-Dependency HTTP.
- **Answer:**
  Use **built-in `fetch`** with `AbortSignal.timeout(ms)` for standard HTTP calls—it's fast, built on `undici`, and adds zero dependencies. Use `undici.Pool` directly only if you need ultra-tuned connection pooling.

#### Q9. You need scheduled tasks (e.g., send daily digest at 9 AM, expire unpaid orders every 5 mins). Should you use `setInterval`, `node-cron`, or BullMQ repeatable jobs?
- **Concepts Used:** Distributed Cron, Duplicate Execution Across Replicas.
- **Answer:**
  If you run **more than 1 Express instance**, `setInterval` or `node-cron` will fire **N times** (once per instance)! Use **BullMQ repeatable jobs** (backed by Redis locks) or a dedicated single-runner cron (K8s CronJob / Cloud Scheduler calling an internal endpoint).

#### Q10. You need to query PostgreSQL from Express: raw `pg` pool, Prisma, or Drizzle?
- **Concepts Used:** SQL Control, Transactions, Performance.
- **Answer:**
  - **Raw `pg` (`pg.Pool`) / `postgres.js`:** Best when you need full SQL control (`SELECT ... FOR UPDATE SKIP LOCKED`, complex CTEs, zero abstraction overhead).
  - **Drizzle:** Lightweight, SQL-like, type-safe, zero heavy runtime.
  - **Prisma:** Great DX & schema migrations, slightly heavier runtime.
  *(All three require proper connection pool sizing!)*

#### Q11. You need to serve a React SPA + Express API on the same domain. Should Express `express.static` serve the React build or Nginx/CDN?
- **Concepts Used:** Static Asset Caching, Reverse Proxy.
- **Answer:**
  In production, serve static React files from a **CDN (Cloudflare/Vercel/S3+CloudFront)** or **Nginx**, and route `/api/*` to Express. Only use `express.static` for small internal tools or local dev.

#### Q12. You need to hash user passwords in Node.js. Should you use `crypto.createHash("sha256")`, `bcrypt`, or `argon2`?
- **Concepts Used:** Slow Password Hashing, Salt, GPU Resistance.
- **Answer:**
  Never use SHA-256 (way too fast—billions of guesses/sec on GPUs). Use **`argon2id`** (modern gold standard) or **`bcrypt`** (async `bcrypt.hash`, never `hashSync`), both of which salt automatically and are intentionally slow.

#### Q13. You need to log HTTP requests and app errors in production. `morgan` + `console.log` or `pino` (`pino-http`)?
- **Concepts Used:** Structured JSON Logging, Performance.
- **Answer:**
  Use **`pino` + `pino-http`**—it's ~5–10x faster than `winston`, outputs structured JSON with `requestId`, and supports automatic PII redaction.

#### Q14. Should you store uploaded files on the Express server's local `./uploads` folder?
- **Concepts Used:** Ephemeral Containers, Horizontal Scaling.
- **Answer:**
  **No!** Containers/PaaS (Docker, Render, ECS, Heroku) have ephemeral disks—files vanish on redeploy, and Server 2 can't read files saved on Server 1's disk. Always store files in **Object Storage (S3 / GCS / Cloudflare R2)**.

#### Q15. You have 20 endpoints that all need `db`, `redis`, and `logger`. Should you import global singletons or inject them?
- **Concepts Used:** Dependency Injection vs. Module Singletons, Testing.
- **Answer:**
  In Node, module singletons (`import { db } from "./db.js"`) work fine for small apps, **but** passing `{ db, redis, logger }` into factory functions (`createOrderService({ db })`) makes unit testing trivial without complex module mocking.

#### Q16. You need to export 100,000 rows from PostgreSQL to CSV in an Express endpoint. `SELECT *` into an array + `res.send(csv)` or Streaming?
- **Concepts Used:** `pg-query-stream`, `stream.pipeline`, Memory Constant `O(1)`.
- **Answer:**
  **Stream** rows directly from Postgres (`pg-query-stream`) → CSV Transform stream → `res` using `stream.pipeline()`. Loading 100k rows into a JS array + string can spike RAM by hundreds of MBs and crash Node.

#### Q17. Should you use `compression()` middleware inside Express?
- **Concepts Used:** Gzip/Brotli Offloading.
- **Answer:**
  If Nginx/Cloudflare/ALB sits in front of Express, let the proxy/CDN handle gzip/brotli so Node's CPU/thread pool stays free. Only enable `compression()` in Express if Express faces clients directly.

#### Q18. You want to share TypeScript types between your Express backend and React/Next.js frontend. What's the cleanest way?
- **Concepts Used:** Monorepo (`pnpm workspaces` / Turborepo), Shared `packages/shared` (`zod` schemas).
- **Answer:**
  Put shared `zod` schemas and DTO types in a `packages/shared` workspace package (or generate an OpenAPI client from Express). Both frontend and backend import the exact same types.

#### Q19. Should you put `try/catch` in every single Express controller?
- **Concepts Used:** `asyncHandler`, Centralized Error Middleware.
- **Answer:**
  No! Wrap routes with `asyncHandler` (or use Express 5) and throw `AppError`s from services—let **one** centralized `errorHandler` middleware format all error responses consistently.

#### Q20. When should you split an Express Modular Monolith into Microservices?
- **Concepts Used:** Modular Monolith vs. Microservices Trade-Offs.
- **Answer:**
  Start with a **Modular Monolith** (clean `modules/auth`, `modules/orders`, `modules/billing` folders). Split a module out into its own service **only** when it has genuinely different scaling/runtime needs (e.g., a Python ML service or a CPU-heavy video transcoder) or independent team deployment bottlenecks.

---

### Section 4.2: Production Debugging & Incident Scenarios (Q21–Q45)

#### Q21. Users report random `502 Bad Gateway` errors from AWS ALB / Nginx even though your Express app shows no errors in logs. What is happening?
- **Concepts Used:** `server.keepAliveTimeout` Race Condition.
- **Answer:**
  Node's default `keepAliveTimeout` is **5 seconds**, while Nginx/ALB defaults to **60 seconds**. If Node closes an idle TCP socket at the exact millisecond ALB reuses it, ALB gets a reset and returns `502`. Fix: set `server.keepAliveTimeout = 65000` and `server.headersTimeout = 66000`.

#### Q22. A `POST /api/orders` endpoint receives `req.body === undefined` or `{}` from a client. List all 4 possible causes.
- **Concepts Used:** `express.json()`, `Content-Type` Header, Middleware Order.
- **Answer:**
  1. `app.use(express.json())` is missing or registered **after** the route.
  2. Client forgot `Content-Type: application/json` header.
  3. Client sent `application/x-www-form-urlencoded` without `express.urlencoded({ extended: true })`.
  4. Client sent `multipart/form-data` (needs `multer`).

#### Q23. Every time a user hits `/api/report`, **all** other users' `/health` and `/login` requests stall for 6 seconds. Why?
- **Concepts Used:** Synchronous Event Loop Blocking.
- **Answer:**
  `/api/report` is doing synchronous CPU or I/O work on the main thread (`fs.readFileSync`, `bcrypt.hashSync`, huge `JSON.parse`/`stringify`, or a synchronous `for` loop). Move it to async I/O, streams, `worker_threads`, or a BullMQ job.

#### Q24. Your Express server crashes with `ERR_HTTP_HEADERS_SENT: Cannot set headers after they are sent`. How do you find and fix it?
- **Concepts Used:** Double Response Sending, Missing `return`.
- **Answer:**
  Two places tried to send a response for the same request—usually an `if (err) res.status(400).json(...)` **without `return`**, so execution continued to `res.json(data)`, or calling `next()` after `res.send()`. Always `return res.status(...).json(...)`.

#### Q25. A `GET /users/:id` route works for `/users/123`, but when someone calls `/users/profile`, it treats `"profile"` as `:id`! Why?
- **Concepts Used:** Route Precedence.
- **Answer:**
  `router.get("/:id", ...)` was registered before `router.get("/profile", ...)`. Move static routes (`/profile`, `/me`) **above** parameterized routes (`/:id`).

#### Q26. Your rate limiter (`express-rate-limit`) suddenly blocked **everyone** in the office/company after deploying behind Nginx! Why?
- **Concepts Used:** Missing `app.set("trust proxy", 1)`.
- **Answer:**
  Without `trust proxy`, `req.ip` is Nginx's internal IP (`127.0.0.1`), so every user shares the same rate-limit bucket. Enable `app.set("trust proxy", 1)`.

#### Q27. Your Node.js container gets killed with `Exit Code 137 (OOMKilled)` every few days. How do you diagnose it?
- **Concepts Used:** Memory Leaks, Heap Snapshots, `--max-old-space-size`.
- **Answer:**
  1. Monitor `process.memoryUsage().heapUsed` vs `rss`.
  2. Take two Heap Snapshots (`v8.writeHeapSnapshot()`) 15 minutes apart and compare retained objects in Chrome DevTools.
  3. Check common culprits: unbounded `Map`/array caches, unremoved `EventEmitter` listeners, or buffering large files/uploads in RAM.

#### Q28. Your `crypto.pbkdf2` / `fs.readFile` calls become super slow under load even though CPU usage is only 30%. Why?
- **Concepts Used:** `libuv` Thread Pool Contention (`UV_THREADPOOL_SIZE`).
- **Answer:**
  By default `libuv` only has **4** worker threads. If 4 `fs` or `pbkdf2` or `dns.lookup` calls are busy, the 5th waits in line! Increase `UV_THREADPOOL_SIZE=16` (matching cores) or switch `dns.lookup` to `dns.resolve`.

#### Q29. `npm test` works on your laptop, `GET /api/users` works in Postman, but fails in the browser with `CORS policy: No 'Access-Control-Allow-Origin' header`. Why?
- **Concepts Used:** Browser Same-Origin Policy, CORS Preflight (`OPTIONS`).
- **Answer:**
  Postman/curl ignore CORS; only browsers enforce it. Ensure `cors({ origin: "https://your-frontend.com", credentials: true })` is registered **before** routes (and before auth middleware, so `OPTIONS` preflight isn't rejected with `401`!).

#### Q30. A webhook endpoint `/webhooks/stripe` keeps failing signature verification (`401 Invalid Signature`) in Express, even though your secret is 100% correct. Why?
- **Concepts Used:** `express.json()` Mutating Raw Body Bytes.
- **Answer:**
  `express.json()` parsed the stream into an object, and re-stringifying `req.body` alters whitespace/escaping. Use `express.raw({ type: "application/json" })` on that route or capture `req.rawBody` in `express.json({ verify })`.

#### Q31. A `GET /search?page=50000&limit=20` endpoint takes 4.5 seconds on PostgreSQL. How do you fix it?
- **Concepts Used:** `OFFSET` Scan Cost vs. Cursor Pagination.
- **Answer:**
  Postgres must scan and discard 1,000,000 rows for `OFFSET 50000*20`. Switch to **Cursor-based pagination** (`WHERE (created_at, id) < ($1, $2) LIMIT 20`) with a composite index `(created_at DESC, id DESC)`.

#### Q32. Under load, PostgreSQL throws `sorry, too many clients already` from your Node.js app. Why?
- **Concepts Used:** `pg.Pool` Max Connections, Multi-Instance Math.
- **Answer:**
  If Postgres `max_connections` is 100 and you run 10 Express containers each with `pg.Pool({ max: 20 })`, they try to open 200 connections! Set `max: 10` per instance (or put **PgBouncer** in front of Postgres) and always release clients in `finally`.

#### Q33. A user closes their browser tab 1 second after starting a heavy 10-second AI/report request, yet your Express server still runs all 10 seconds of DB/API work. How do you stop wasted work?
- **Concepts Used:** `req.on("close")`, `AbortController`.
- **Answer:**
  Attach `const ac = new AbortController(); req.on("close", () => ac.abort());` and pass `ac.signal` to downstream `fetch()` or cancellable DB queries.

#### Q34. Your Express 4 server hangs for 2 minutes and then crashes whenever a DB query throws inside an `async` route. Why?
- **Concepts Used:** Express 4 Unhandled Async Rejections.
- **Answer:**
  Express 4 doesn't catch rejected promises from `async` route handlers. Wrap every async route in `asyncHandler(fn)` (or upgrade to Express 5).

#### Q35. You enabled `cluster` mode with 4 workers, and now Socket.IO / WebSockets randomly fail with `400 Session ID unknown` and your in-memory rate limiter lets users make 4x requests. Why?
- **Concepts Used:** Multi-Process State Isolation, Redis Adapter, Sticky Sessions.
- **Answer:**
  Cluster workers have separate memory. Fix: (1) use **Redis** for rate limits, sessions, and Socket.IO `@socket.io/redis-adapter`, and (2) enable sticky sessions on Nginx/ALB for Socket.IO handshake polling.

#### Q36. Your Node.js app logs `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 close listeners added`. What caused it?
- **Concepts Used:** Listener Leak Inside Request Handler.
- **Answer:**
  You attached `emitter.on("event", handler)` inside a route or loop without calling `emitter.off("event", handler)` when the request ended.

#### Q37. A regex `/^(a+)+$/` used to validate user input causes 100% CPU freeze on a specific 30-character string. What is this?
- **Concepts Used:** ReDoS (Regular Expression Denial of Service), Catastrophic Backtracking.
- **Answer:**
  **ReDoS!** Evil nested quantifiers cause exponential backtracking on the single JS thread. Avoid nested quantifiers, use `zod` built-in validators, or `re2` for untrusted regexes.

#### Q38. Your Docker image for a small Express API is 1.3 GB and takes 4 minutes to deploy. How do you shrink it to ~120 MB?
- **Concepts Used:** Multi-Stage Docker Build, `node:22-alpine`, `.dockerignore`, `--omit=dev`.
- **Answer:**
  Use `.dockerignore` (`node_modules`, `.git`), a multi-stage `Dockerfile` based on `node:22-alpine`, install only production dependencies (`npm ci --omit=dev`) in the final stage, and copy only `dist/`.

#### Q39. In production logs, all errors say `Error` with no `requestId`, making it impossible to trace which user's request failed. How do you fix it?
- **Concepts Used:** `x-request-id`, `AsyncLocalStorage`, `pino`.
- **Answer:**
  Generate/propagate `x-request-id` in an early middleware, store it in `AsyncLocalStorage` (or `pino-http` `req.log`), and include it automatically in every log line.

#### Q40. An `npm` dependency update broke your production build even though `package.json` didn't change. Why?
- **Concepts Used:** `npm install` vs. `npm ci`, `^` Ranges, `package-lock.json`.
- **Answer:**
  CI/Docker ran `npm install` (which can update lockfile/versions within `^` ranges) instead of **`npm ci`** (which installs strictly from `package-lock.json`). Always use `npm ci` in CI/CD.

#### Q41–Q45 (Quick-Fire Debugging):
- **Q41. `JSON.parse` fails on `BigInt` IDs from Postgres `BIGINT`:** Configure `pg` type parser or cast `BIGINT` to `TEXT` / `string` in DTOs.
- **Q42. `res.cookie()` not saved by browser on localhost/cross-origin:** Needs `sameSite: "none", secure: true` (HTTPS) for cross-site, or proxy frontend & backend on the same origin in dev.
- **Q43. `multer` crashes server on 500MB file:** Someone used `multer.memoryStorage()` instead of disk/S3 streaming + `limits.fileSize`.
- **Q44. `dotenv` variables are `undefined` in ESM:** Static `import`s are hoisted and run *before* `dotenv.config()` in `index.js`! Run `node --env-file=.env app.js` (Node 20.6+) or `import "dotenv/config"` as the very first line.
- **Q45. `PATH_TRAVERSAL` in file download (`req.query.file = "../../etc/passwd"`):** Resolve path with `path.resolve(BASE_DIR, filename)` and verify `resolved.startsWith(BASE_DIR + path.sep)`.

---

### Section 4.3: Security, Auth & Data Integrity Scenarios (Q46–Q65)

#### Q46. How do you design Refresh Token Rotation so stolen refresh tokens are detected immediately?
- **Concepts Used:** Refresh Token Family, Reuse Detection, Token Revocation.
- **Answer:**
  Store hashed refresh tokens in DB/Redis with a `used` flag (or `familyId`). When a refresh token is used, mark it used and issue a new pair. If an **already-used** refresh token is ever presented again (reuse = theft!), immediately revoke the **entire token family** for that user and force re-login.

#### Q47. A user updates their profile via `PATCH /users/me` and sends `{"name": "Bob", "role": "admin", "isVerified": true}`. Your code does `await db.update(req.body)`. What's the bug?
- **Concepts Used:** Mass Assignment (OWASP API #3).
- **Answer:**
  **Mass Assignment** lets attackers overwrite privileged fields. Always validate with `zod` (`z.object({ name: z.string() })`) and pass only explicit allowed fields (`{ name: parsed.name }`) to the DB.

#### Q48. How do you prevent CSRF when using `HttpOnly` cookie authentication?
- **Concepts Used:** `SameSite=Lax/Strict`, Origin Header Check, Double-Submit CSRF Token.
- **Answer:**
  Set `SameSite=Lax` (or `Strict`) on auth cookies, verify `Origin` / `Referer` headers on state-changing requests (`POST`/`PUT`/`DELETE`), and optionally use a Double-Submit CSRF token header for cross-origin apps.

#### Q49. An endpoint takes a `webhookUrl` from the user and your Express server `fetch(webhookUrl)`s it. An attacker passes `http://169.254.169.254/latest/meta-data/` (AWS metadata!). What is this?
- **Concepts Used:** SSRF (Server-Side Request Forgery).
- **Answer:**
  **SSRF!** Never let users make your server `fetch` arbitrary internal IPs. Validate URL scheme (`https:` only), resolve DNS and block private/loopback/link-local IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.0.0/16`), and disable redirects.

#### Q50. How do you prevent Brute-Force login & OTP guessing attacks in Express?
- **Concepts Used:** Rate Limiting (IP + Account), Account Lockout / Exponential Delay.
- **Answer:**
  Rate-limit by **both IP and target email/account** in Redis (e.g., max 5 failed attempts per 15 mins per email), use constant-time comparisons for OTPs, and return generic `"Invalid email or password"` messages (preventing user enumeration).

#### Q51. Your `pino` logs accidentally printed `Bearer eyJ...` and user passwords during a failed login error. How do you prevent PII/secret leaks in logs?
- **Concepts Used:** Log Redaction, Error Serialization.
- **Answer:**
  Configure `pino` `redact: ["req.headers.authorization", "req.headers.cookie", "req.body.password"]`, never log full `req.body` on auth routes, and ensure error objects don't attach raw DB credentials.

#### Q52. How do you handle two concurrent `POST /withdraw` requests from the same user trying to withdraw ₹1,000 when balance is ₹1,000?
- **Concepts Used:** Race Condition, PostgreSQL `SELECT ... FOR UPDATE`, Atomic `UPDATE`.
- **Answer:**
  Never do `check balance in JS -> update in JS`. Run inside a DB transaction using `SELECT balance FROM accounts WHERE id = $1 FOR UPDATE` (or `UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1 RETURNING balance`).

#### Q53. How do you prevent SQL Injection when building dynamic `WHERE` filters (e.g., optional `status`, `minPrice`, `search`)?
- **Concepts Used:** Parameterized Queries, Allowlisted Sort Columns.
- **Answer:**
  Push values into a `params` array (`$1`, `$2`, ...) dynamically, and for `ORDER BY` column names (which cannot be parameterized), validate against an **allowlist** (`const SORT_COLS = { price: "price", date: "created_at" }`).

#### Q54. A user uploads an `.svg` avatar, and when another user views `/uploads/avatar.svg`, JavaScript inside the SVG executes! Why?
- **Concepts Used:** Stored XSS via SVG, `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`.
- **Answer:**
  SVGs can contain `<script>` tags! Serve user uploads from a separate sandboxed domain/CDN (not your app's origin), force `Content-Disposition: attachment` for non-safe types, or convert/strip SVGs.

#### Q55. How do you securely implement "Delete My Account" or "Admin Impersonation" audit trails?
- **Concepts Used:** Audit Logs, Immutable Append-Only Table, `actorId` + `targetId`.
- **Answer:**
  Log every sensitive action (`actor_id`, `action`, `target_id`, `ip`, `request_id`, `timestamp`) in an append-only `audit_logs` table inside the same DB transaction as the mutation.

#### Q56–Q65 (Quick-Fire Security & Data Integrity):
- **Q56. Timing attack on API key / reset token comparison:** Always use `crypto.timingSafeEqual()`, never `===`.
- **Q57. JWT `alg: none` attack:** Always pass explicit `algorithms: ["HS256"]` (or `["RS256"]`) to `jwt.verify(token, secret, { algorithms: ["HS256"] })`.
- **Q58. Express `req.query.id` turns into an array `["1", "2"]` when client sends `?id=1&id=2` (HTTP Parameter Pollution):** Validate `req.query` with `zod` (`z.string()`) so arrays are rejected with `400`.
- **Q59. Returning stack traces in `500` responses:** Only include `err.stack` in `NODE_ENV === "development"`, never in production!
- **Q60. Storing plain reset tokens / API keys in DB:** Hash them with SHA-256 (`crypto.createHash`) before storing so a DB leak doesn't compromise active tokens.
- **Q61. Password reset link clicked twice:** Mark token `used_at` atomically (`UPDATE ... WHERE token_hash = $1 AND used_at IS NULL RETURNING *`).
- **Q62. Preventing Prototype Pollution in `req.body`:** `zod` strips unknown keys; also avoid unsafe recursive `merge(target, req.body)`.
- **Q63. Limiting concurrent connections / slow requests:** Set `server.requestTimeout = 30_000` and `express.json({ limit: "100kb" })`.
- **Q64. Secure cookie flags:** `httpOnly: true, secure: true, sameSite: "lax"`.
- **Q65. Verifying third-party OAuth (Google/GitHub) login:** Always use Authorization Code + PKCE, verify `state` parameter, and verify ID token signature + `aud` (client ID).

---

### Section 4.4: "How Would You Build X in Node.js & Express?" (Q66–Q80)

#### Q66. How would you build a URL Shortener API in Node.js + Express?
- **Concepts Used:** Base62 / NanoID, Redis Cache-Aside, `302` Redirect, Async Click Analytics.
- **Answer:**
  - `POST /urls`: Validate URL (`zod`, block `javascript:`/`data:` schemes), generate 7-char Base62/NanoID code, save to Postgres, return short URL.
  - `GET /:code`: Check Redis first (`GET code`), on miss query Postgres and cache in Redis with TTL, return `302` redirect (not `301` if you want analytics!).
  - Push click events to a Redis stream / BullMQ queue asynchronously so redirects stay <5ms.

#### Q67. How would you build an Asynchronous Email / Notification Service in Node.js?
- **Concepts Used:** BullMQ, Retries with Backoff, Dead-Letter Queue (DLQ), Provider Abstraction.
- **Answer:**
  Express validates the notification request and enqueues a job into **BullMQ** (Redis), returning `202 Accepted`. Separate **Worker** processes consume jobs with concurrency limits, retry transient SMTP/SMS failures with exponential backoff, and move permanently failed jobs to a **DLQ** for inspection.

#### Q68. How would you build a Rate-Limited Public API Gateway in Express?
- **Concepts Used:** API Key Auth, Redis Sliding Window / Token Bucket, `X-RateLimit-*` Headers.
- **Answer:**
  Middleware pipeline: `correlationMiddleware` → `requireApiKey` (lookup plan tier from Redis/DB) → `redisRateLimiter(plan.limit)` (sets `X-RateLimit-Remaining`, `Retry-After`) → proxy/route handler.

#### Q69. How would you build a Multi-Tenant SaaS Backend in Express?
- **Concepts Used:** Tenant Isolation (`org_id`), Middleware Context, RBAC.
- **Answer:**
  Extract `orgId` from JWT/subdomain/header in `requireTenant` middleware, verify user membership & role in that org, store `{ userId, orgId, role }` in `req.auth` (and `AsyncLocalStorage`), and enforce `WHERE org_id = $1` on every repository query.

#### Q70. How would you build a Real-Time Chat Backend in Node.js?
- **Concepts Used:** `ws` / Socket.IO, Redis Pub/Sub, Cursor Pagination, Presence TTLs.
- **Answer:**
  REST Express handles auth + chat history (`GET /conversations/:id/messages?cursor=...`). WebSocket server authenticates on HTTP upgrade, subscribes to **Redis Pub/Sub** channels so users on Server 1 and Server 2 receive messages in real time, and stores online presence in Redis with 30s TTL refreshed by `ping`/`pong` heartbeats.

#### Q71. How would you build a Double-Entry Bank/Wallet Transfer API in Node.js + Express?
- **Concepts Used:** Postgres Transactions, `SELECT ... FOR UPDATE` Lock Ordering, Idempotency.
- **Answer:**
  `POST /transfers` requires `Idempotency-Key` + `zod`-validated integer minor-unit `amount > 0`. Inside a Postgres transaction, lock both accounts in **sorted `account_id` order** (`ORDER BY id` with `FOR UPDATE`) to prevent deadlocks, check `balance >= amount`, insert immutable `debit` & `credit` `ledger_entries`, update balances, and commit.

#### Q72. How would you build a Reliable Outbound Webhook Delivery System?
- **Concepts Used:** HMAC Signing, BullMQ Retries, Timeout, Circuit Breaker, Delivery Logs.
- **Answer:**
  When an event occurs, save an `outbox`/webhook delivery record and enqueue a BullMQ job. The worker signs the JSON payload with the customer's secret (`X-Signature-256`), sends `POST` with `AbortSignal.timeout(5000)`, retries `5xx`/timeouts with exponential backoff up to 24h, and disables endpoints that fail continuously.

#### Q73. How would you build a Large CSV/PDF Report Export Endpoint without timing out HTTP?
- **Concepts Used:** `202 Accepted`, Background Worker, S3 Presigned Download URL, SSE/Polling.
- **Answer:**
  `POST /exports` creates a `jobs` row (`PENDING`), enqueues a BullMQ job, and returns `202 { jobId }`. The worker streams DB rows into a CSV, uploads to S3, and marks the job `COMPLETED`. The client polls `GET /exports/:jobId` (or listens via SSE) and downloads via a signed S3 URL.

#### Q74. How would you build a Graceful Feature Flag system in Node.js?
- **Concepts Used:** Redis + Local In-Memory Cache, Deterministic Hashing (`% 100` Rollout).
- **Answer:**
  Store flags in Postgres/Redis, sync them into an in-memory `Map` in Express every 10s (or via Redis Pub/Sub) so `isEnabled(flag, userId)` is synchronous `0ms`—and use `hash(flag + userId) % 100 < percentage` for deterministic percentage rollouts.

#### Q75. How would you build a Search-as-you-type Autocomplete Endpoint?
- **Concepts Used:** `AbortController` (client), Redis/Postgres Trigram (`pg_trgm`) or `Trie`, Cache-Aside.
- **Answer:**
  Validate `q` (min 2 chars, max 50), check Redis cache for popular prefixes, query Postgres with a GIN `pg_trgm` index (or Elasticsearch/Meilisearch) with `LIMIT 10`, and pass `req.on("close")` `AbortSignal` so cancelled keystrokes abort DB work.

#### Q76. How would you build a Flash-Sale / Seat-Booking API in Node.js?
- **Concepts Used:** Optimistic/Pessimistic Locking, Redis TTL Seat Hold, Queueing.
- **Answer:**
  1. `POST /seats/:id/hold`: Atomically claim seat in Postgres (`UPDATE seats SET status = 'HELD', held_until = NOW() + '10m', user_id = $1 WHERE id = $2 AND (status = 'AVAILABLE' OR held_until < NOW()) RETURNING *`).
  2. `POST /bookings/confirm`: Verify payment + convert `HELD` → `BOOKED` inside a transaction.

#### Q77. How would you build a Zero-Downtime Database Migration workflow for an Express app?
- **Concepts Used:** Expand-and-Contract Pattern, Backward-Compatible Deploys.
- **Answer:**
  Never rename/drop a column in one step while old Express containers are still running! Use **Expand & Contract**: (1) add new column & dual-write, (2) backfill old rows, (3) deploy code reading new column, (4) drop old column in a later deploy.

#### Q78. How would you build an API Request/Response Audit & Analytics Pipeline without slowing down Express?
- **Concepts Used:** `res.on("finish")`, In-Memory `BatchProcessor`, Bulk Insert.
- **Answer:**
  In `res.on("finish")`, push a lightweight log object into an in-memory `BatchProcessor` that flushes every 500 events or 2 seconds in a single bulk insert (and flushes on `SIGTERM`).

#### Q79. How would you build a Multi-Step Onboarding/Workflow API that survives server restarts?
- **Concepts Used:** Persisted State Machine in DB, Idempotent Step Transitions.
- **Answer:**
  Store `current_step` and `step_data` (`JSONB`) in PostgreSQL, validate allowed transitions via a finite state machine table (`STEP_1 -> STEP_2`), and use optimistic locking (`version = version + 1`) on updates.

#### Q80. How would you structure a brand-new, production-ready Node.js + Express + TypeScript project folder?
- **Concepts Used:** Feature-Based Modular Monolith, Clean Boundaries.
- **Answer:**
  ```text
  src/
    config/         # env.ts (zod), db.ts, redis.ts, logger.ts
    middlewares/    # auth.ts, validate.ts, errorHandler.ts, correlation.ts
    modules/
      users/        # user.routes.ts, user.controller.ts, user.service.ts, user.repo.ts, user.schema.ts
      orders/       # order.routes.ts, ...
    app.ts          # createApp() (no .listen(), easy for supertest)
    server.ts       # app.listen(), timeouts, gracefulShutdown
  ```
