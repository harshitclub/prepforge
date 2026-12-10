import { ArchitectureDiagram, dBox, dArrow, dLabel, dWrapSvg } from "./diagram-helpers";

export const DIAGRAMS_PART_1: ArchitectureDiagram[] = [
  {
    id: "js-event-loop",
    number: 1,
    category: "JavaScript & TypeScript",
    color: "yellow",
    title: "How JavaScript Works (Call Stack, Web APIs & Event Loop)",
    subtitle: "Single-threaded execution coordinated with asynchronous queues",
    svg: dWrapSvg(
      740,
      265,
      `
      <rect x="18" y="25" width="175" height="215" rx="8" fill="var(--bg-card)" stroke="var(--c-yellow)" stroke-width="1.5"/>
      ${dLabel(105, 46, "Call Stack (LIFO)", "var(--c-yellow)", 11)}
      ${dBox(33, 62, 145, 38, "console.log()", "Top frame", "var(--c-yellow)", "var(--c-yellow-soft)")}
      ${dBox(33, 112, 145, 38, "fetchUser()", "Active frame", "var(--border)", "var(--bg-muted)")}
      ${dBox(33, 162, 145, 38, "main()", "Global frame", "var(--border)", "var(--bg-muted)")}
      ${dLabel(105, 224, "1 thread, 1 frame at a time", "var(--text-muted)", 9.5)}

      ${dBox(265, 30, 200, 72, "Web APIs (Browser / Host)", "fetch() / setTimeout() / DOM", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(530, 30, 190, 68, "Microtask Queue", "Promise.then / queueMicrotask", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(530, 128, 190, 68, "Callback / Task Queue", "setTimeout / click / I/O", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(265, 162, 200, 74, "Event Loop", "Stack empty? Micro first, then 1 Task", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(193, 66, 265, 66, "offload", "var(--c-blue)")}
      ${dArrow(465, 64, 530, 64, "resolve", "var(--c-purple)")}
      ${dArrow(465, 86, 530, 152, "done", "var(--c-orange)")}
      ${dArrow(530, 88, 465, 178, "microtask", "var(--c-purple)")}
      ${dArrow(530, 178, 465, 200, "", "var(--c-orange)")}
      ${dArrow(265, 198, 193, 198, "push", "var(--c-green)")}
      `
    ),
    steps: [
      "1. Synchronous function calls are pushed onto the single-threaded Call Stack and popped as they return.",
      "2. Async operations like fetch() or setTimeout() are handed off to host Web APIs so the Call Stack never blocks.",
      "3. When Web APIs finish, Promise callbacks enter the high-priority Microtask Queue while timers and DOM events enter the Task Queue.",
      "4. Once the Call Stack is empty, the Event Loop drains every Microtask first, then moves one Macrotask onto the Call Stack."
    ],
    explanation:
      "Think of JavaScript as a single chef at a busy counter. The chef can only chop one ingredient at a time on the cutting board (the **Call Stack**). Rather than staring at an oven for twenty minutes, the chef hands slow tasks like baking or boiling to kitchen appliances (**Web APIs**) and keeps prepping other orders.\n\nWhen an appliance finishes, it places a ticket on one of two pass-through shelves: a VIP shelf (**Microtask Queue**) for `Promise.then` and `await` continuations, and a regular shelf (**Task Queue**) for `setTimeout` or click handlers. Every time the cutting board clears, the **Event Loop** empties the entire VIP shelf before picking up a single ticket from the regular shelf.",
    keyTakeaway:
      "JavaScript achieves concurrency on a single thread by offloading async work to host APIs and draining microtasks before each macrotask."
  },
  {
    id: "v8-pipeline",
    number: 2,
    category: "JavaScript & TypeScript",
    color: "yellow",
    title: "How the V8 Engine Runs Your Code",
    subtitle: "From raw source text to Ignition bytecode and TurboFan machine code",
    svg: dWrapSvg(
      740,
      235,
      `
      ${dBox(16, 40, 108, 66, "JS Source", "UTF-16 text", "var(--border)", "var(--bg-muted)")}
      ${dBox(156, 40, 114, 66, "Parser", "Tokens -&gt; AST", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(304, 40, 126, 66, "Ignition", "Bytecode Interpreter", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(464, 40, 114, 66, "Profiler", "Type Feedback", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(612, 40, 112, 66, "TurboFan", "Optimizing JIT", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(540, 152, 184, 58, "Optimized Machine Code", "Direct CPU instructions", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(262, 152, 200, 58, "Deoptimization Bailout", "Type changed -&gt; revert", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      ${dArrow(124, 73, 156, 73, "", "var(--text-muted)")}
      ${dArrow(270, 73, 304, 73, "AST", "var(--c-blue)")}
      ${dArrow(430, 73, 464, 73, "runs", "var(--c-yellow)")}
      ${dArrow(578, 73, 612, 73, "hot!", "var(--c-orange)")}
      ${dArrow(668, 106, 668, 152, "", "var(--c-green)")}
      ${dLabel(675, 134, "compile", "var(--c-green)", 9.5, "start")}
      ${dArrow(540, 181, 462, 181, "guard fail", "var(--c-red)")}
      ${dArrow(362, 152, 362, 106, "", "var(--c-red)")}
      ${dLabel(354, 134, "fallback", "var(--c-red)", 9.5, "end")}
      `
    ),
    steps: [
      "1. V8's Parser tokenizes JavaScript source code into an Abstract Syntax Tree (AST) without waiting to compile everything upfront.",
      "2. Ignition compiles the AST into compact bytecode and executes it immediately for fast startup.",
      "3. As Ignition runs, inline caches and the Profiler record how often functions run and what object shapes they receive.",
      "4. Hot functions are compiled by TurboFan into native machine code, falling back to Ignition bytecode if runtime types change."
    ],
    explanation:
      "Imagine learning to cook a new recipe: on your first try, you read each step aloud from the card (**Ignition** bytecode) so you can start cooking right away. Once you have made that same dish fifty times, your hands move on muscle memory (**TurboFan** machine code) without looking at the card.\n\nV8 pairs its **Ignition** interpreter with the **TurboFan** optimizing JIT compiler. The **Profiler** tracks hot loops and Hidden Classes (object shapes); when a function consistently receives the same types, TurboFan emits specialized CPU instructions. If a dynamic call later passes an unexpected type, V8 triggers a **deoptimization** bailout and safely resumes in Ignition bytecode.",
    keyTakeaway:
      "V8 combines instant bytecode startup with speculative JIT compilation that optimizes hot code paths and bails out when types shift."
  },
  {
    id: "js-closures",
    number: 3,
    category: "JavaScript & TypeScript",
    color: "orange",
    title: "Closures & Lexical Scope Chain",
    subtitle: "How inner functions retain access to outer variables after return",
    svg: dWrapSvg(
      740,
      255,
      `
      <rect x="18" y="24" width="205" height="148" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.5"/>
      ${dLabel(120, 44, "outer() Execution Context", "var(--c-blue)", 11)}
      ${dBox(33, 58, 175, 42, "let count = 0", "Local variable", "var(--border)", "var(--bg-muted)")}
      ${dBox(33, 112, 175, 42, "return inner()", "Creates closure", "var(--border)", "var(--bg-muted)")}
      ${dLabel(120, 190, "Popped off Call Stack", "var(--text-muted)", 9.5)}

      <rect x="272" y="24" width="196" height="148" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.5"/>
      ${dLabel(370, 44, "[[Environment]] in Heap", "var(--c-orange)", 11)}
      ${dBox(287, 68, 166, 72, "Lexical Environment", "count: 0 -&gt; 1 -&gt; 2", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dLabel(370, 160, "Kept alive by reference", "var(--text-muted)", 9.5)}

      <rect x="517" y="24" width="205" height="148" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
      ${dLabel(620, 44, "inner() Execution Context", "var(--c-green)", 11)}
      ${dBox(532, 58, 175, 42, "return ++count", "Mutates closed-over var", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(532, 112, 175, 42, "Scope Chain Lookup", "Local -&gt; [[Env]] -&gt; Global", "var(--border)", "var(--bg-muted)")}

      ${dArrow(223, 98, 272, 98, "saves", "var(--c-orange)")}
      ${dArrow(517, 98, 468, 98, "reads", "var(--c-green)")}

      ${dBox(18, 206, 704, 36, "Global Lexical Environment", "Final fallback on the scope chain if identifier is not found", "var(--border)", "var(--bg-muted)")}
      `
    ),
    steps: [
      "1. Calling outer() creates a local Lexical Environment containing count = 0 and defines inner().",
      "2. Because inner() references count, JavaScript preserves that Lexical Environment in Heap memory as [[Environment]].",
      "3. outer() returns inner() and its stack frame is popped, yet count is not garbage-collected.",
      "4. Each subsequent call to inner() walks its lexical scope chain to read and mutate the preserved count in the Heap."
    ],
    explanation:
      "Think of a closure like a backpack a function packs at birth. Wherever that function is carried or called later, it still carries the backpack containing all the variables that were in scope where it was written—even after the parent function has finished and left the room.\n\nIn JavaScript, scope is **lexical** (determined by where code is written, not where it is called). When `outer()` returns `inner()`, `outer()`'s stack frame is popped, but V8 moves referenced variables like `count` into a heap-allocated `[[Environment]]` record. Calling `inner()` resolves `count` by walking the **scope chain** from local scope to `[[Environment]]` and finally to the global scope.",
    keyTakeaway:
      "A closure binds a function to its birth lexical environment in the heap, letting it persist and mutate outer state after the outer function returns."
  },
  {
    id: "ts-compiler",
    number: 4,
    category: "JavaScript & TypeScript",
    color: "blue",
    title: "How TypeScript Works (Compile-Time vs Runtime)",
    subtitle: "Static type checking and complete type erasure before execution",
    svg: dWrapSvg(
      740,
      245,
      `
      ${dLabel(370, 22, "COMPILE TIME (tsc / bundler)", "var(--c-blue)", 11)}
      ${dBox(18, 36, 135, 68, ".ts Source Code", "interface User { ... }", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(198, 36, 150, 68, "Type Checker", "Structural analysis", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(393, 36, 145, 68, "Type Erasure", "Strips types &amp; interfaces", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(583, 36, 138, 68, "Emitted .js", "Pure JavaScript", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(153, 70, 198, 70, "AST", "var(--c-blue)")}
      ${dArrow(348, 70, 393, 70, "valid", "var(--c-indigo)")}
      ${dArrow(538, 70, 583, 70, "emit", "var(--c-green)")}

      <line x1="18" y1="128" x2="722" y2="128" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="5 4"/>
      ${dLabel(105, 146, "RUNTIME BOUNDARY", "var(--text-muted)", 9.5)}

      ${dBox(198, 160, 150, 60, "Compile Error", "TS2322: Halts build", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(548, 160, 173, 60, "V8 / Node / Browser", "Zero type overhead", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(273, 104, 273, 160, "", "var(--c-red)")}
      ${dLabel(282, 142, "mismatch", "var(--c-red)", 9.5, "start")}
      ${dArrow(652, 104, 652, 160, "", "var(--c-green)")}
      ${dLabel(660, 142, "runs", "var(--c-green)", 9.5, "start")}
      `
    ),
    steps: [
      "1. The TypeScript compiler parses .ts files into an AST and builds a symbol table of types and interfaces.",
      "2. The Type Checker verifies structural compatibility across assignments, function calls, and generics.",
      "3. If mismatches exist, tsc reports compile-time errors; otherwise, Type Erasure strips all type annotations.",
      "4. Standard JavaScript is emitted and executed by V8 or the browser with zero runtime type-checking overhead."
    ],
    explanation:
      "TypeScript acts like a strict building inspector who reviews your architectural blueprints before construction begins. The inspector catches mismatched measurements and missing supports on paper, but once the building opens, the red-pen blueprint notes are never bolted onto the walls.\n\nDuring **compile time**, `tsc` parses `.ts` files and runs **structural type checking** (checking shapes rather than class names). When emitting `.js` output, TypeScript performs **type erasure**: `interface`, `type`, and `: string` annotations vanish completely. Because no types exist at **runtime**, external JSON or API payloads still need runtime validation (such as Zod) at system boundaries.",
    keyTakeaway:
      "TypeScript enforces safety strictly at compile time and erases all types before JavaScript ever reaches the runtime."
  },
  {
    id: "nodejs-architecture",
    number: 5,
    category: "Node.js & Express",
    color: "green",
    title: "How Node.js Works (V8 + libuv + Thread Pool + OS Async I/O)",
    subtitle: "Bridging single-threaded JavaScript with non-blocking OS and worker I/O",
    svg: dWrapSvg(
      740,
      265,
      `
      ${dBox(18, 36, 155, 72, "JS Application", "Your code &amp; npm", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(18, 152, 155, 72, "V8 Engine", "Call Stack &amp; Heap", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dBox(222, 92, 150, 78, "Node C++ Bindings", "fs, net, crypto, http", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(418, 92, 138, 78, "libuv", "Event Loop Engine", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(598, 34, 126, 76, "OS Kernel Async", "epoll / kqueue / IOCP", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(598, 154, 126, 76, "libuv Thread Pool", "4 Workers (fs, dns)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(95, 108, 95, 152, "", "var(--text-muted)")}
      ${dArrow(173, 72, 222, 118, "", "var(--c-blue)")}
      ${dArrow(372, 131, 418, 131, "async", "var(--c-green)")}
      ${dArrow(556, 114, 598, 74, "", "var(--c-cyan)")}
      ${dLabel(564, 80, "net", "var(--c-cyan)", 9.5)}
      ${dArrow(556, 148, 598, 190, "", "var(--c-orange)")}
      ${dLabel(560, 184, "disk/cpu", "var(--c-orange)", 9.5)}
      ${dArrow(222, 148, 173, 184, "", "var(--c-yellow)")}
      `
    ),
    steps: [
      "1. Your JavaScript code runs on V8's single-threaded Call Stack and invokes Node.js APIs like fs.readFile or http.",
      "2. Node's C++ bindings translate those calls into asynchronous requests managed by the libuv C library.",
      "3. Network sockets are delegated directly to OS kernel async primitives (epoll on Linux, kqueue on macOS, IOCP on Windows).",
      "4. Blocking file I/O, DNS lookups, and crypto tasks run in libuv's 4-thread worker pool, queuing callbacks back to V8."
    ],
    explanation:
      "Picture a busy hotel concierge (the **V8** JavaScript thread). The concierge greets every guest personally and never leaves the front desk. For taxi requests (**network I/O**), the city's dispatch system (**OS Kernel**) handles them asynchronously; for heavy luggage (**file I/O** or **crypto**), four bellhops (**libuv Thread Pool**) carry bags in the back.\n\nNode.js glues **V8** to **libuv** through C++ bindings. Network operations use non-blocking OS kernel facilities (`epoll`, `kqueue`, `IOCP`) with zero extra threads, while operations lacking universal async OS support (like `fs` or `pbkdf2`) use `libuv`'s default 4-worker thread pool (`UV_THREADPOOL_SIZE`). Completed results return to the **libuv Event Loop**, which invokes your JavaScript callbacks on V8.",
    keyTakeaway:
      "Node.js stays responsive on one JS thread by routing network I/O to the OS kernel and disk/crypto work to libuv's thread pool."
  },
  {
    id: "node-event-loop",
    number: 6,
    category: "Node.js & Express",
    color: "green",
    title: "Node.js Event Loop Phases & Microtask Queues",
    subtitle: "The six-phase libuv cycle and priority microtasks between every phase",
    svg: dWrapSvg(
      740,
      270,
      `
      <rect x="18" y="20" width="704" height="54" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.5"/>
      ${dLabel(145, 51, "After Callbacks &amp; Phases:", "var(--c-red)", 10.5)}
      ${dBox(265, 29, 195, 36, "1. process.nextTick()", "Highest priority", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(495, 29, 212, 36, "2. Promise Microtasks", "Promise.then / await", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(460, 47, 495, 47, "", "var(--c-red)")}

      ${dBox(18, 112, 195, 54, "1. Timers", "setTimeout / setInterval", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(272, 112, 195, 54, "2. Pending Callbacks", "Deferred OS I/O errors", "var(--border)", "var(--bg-muted)")}
      ${dBox(527, 112, 195, 54, "3. Idle / Prepare", "Internal libuv setup", "var(--border)", "var(--bg-muted)")}

      ${dBox(527, 198, 195, 54, "4. Poll", "I/O callbacks &amp; wait", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(272, 198, 195, 54, "5. Check", "setImmediate() callbacks", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(18, 198, 195, 54, "6. Close Callbacks", "socket.on('close')", "var(--border)", "var(--bg-muted)")}

      ${dArrow(213, 139, 272, 139, "", "var(--text-muted)")}
      ${dArrow(467, 139, 527, 139, "", "var(--text-muted)")}
      ${dArrow(624, 166, 624, 198, "", "var(--text-muted)")}
      ${dArrow(527, 225, 467, 225, "", "var(--text-muted)")}
      ${dArrow(272, 225, 213, 225, "", "var(--text-muted)")}
      ${dArrow(115, 198, 115, 166, "", "var(--text-muted)")}

      ${dLabel(370, 98, "Microtasks drain completely before advancing to next phase", "var(--c-red)", 9.5)}
      `
    ),
    steps: [
      "1. The Timers phase executes expired setTimeout() and setInterval() callbacks.",
      "2. Pending and Idle/Prepare phases handle deferred system callbacks and internal libuv housekeeping.",
      "3. The Poll phase retrieves new I/O events and executes I/O callbacks, blocking briefly if no timers or setImmediate() are waiting.",
      "4. Check runs setImmediate(), Close handles cleanup, and since Node v11+, process.nextTick() plus Promise queues drain after every callback and between phases."
    ],
    explanation:
      "Think of the Node.js Event Loop as a six-station subway train circling a track. At every station, the train stops to handle one category of work—timers at Station 1, incoming network/disk data at Station 4 (**Poll**), and `setImmediate` at Station 5 (**Check**). Before the train is allowed to leave any station, express couriers (**Microtasks**) must clear their entire bag.\n\nIn Node.js, `process.nextTick()` is an even faster express lane than `Promise.then`. Between every `libuv` phase, Node drains the `nextTick` queue first and the `Promise` microtask queue second. That is why calling `setImmediate()` inside an `fs.readFile` callback always runs before `setTimeout(..., 0)`: after the **Poll** phase, the loop immediately enters **Check**.",
    keyTakeaway:
      "Node.js cycles through six libuv phases while draining process.nextTick and Promise microtasks after every callback and between phase transitions."
  },
  {
    id: "node-streams",
    number: 7,
    category: "Node.js & Express",
    color: "cyan",
    title: "Streams & Backpressure Flow",
    subtitle: "Processing gigabytes in fixed chunks without exhausting memory",
    svg: dWrapSvg(
      740,
      245,
      `
      ${dBox(18, 42, 168, 72, "Readable Stream", "fs.createReadStream()", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(256, 42, 218, 72, "HighWaterMark Buffer", "Internal queue (default 64KB)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(546, 42, 176, 72, "Writable Stream", "HTTP res / Disk write", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(226, 162, 288, 58, "Backpressure Control Loop", "write() === false -&gt; pause() -&gt; 'drain' -&gt; resume()", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(186, 78, 256, 78, "chunks", "var(--c-cyan)")}
      ${dArrow(474, 78, 546, 78, "pipe()", "var(--c-green)")}
      ${dArrow(634, 114, 514, 184, "", "var(--c-orange)")}
      ${dLabel(615, 162, "buffer full", "var(--c-orange)", 9.5)}
      ${dArrow(226, 184, 102, 114, "", "var(--c-orange)")}
      ${dLabel(122, 162, "pause / drain", "var(--c-orange)", 9.5)}
      `
    ),
    steps: [
      "1. A Readable stream reads a large file or socket in small, fixed-size chunks (typically 16KB to 64KB).",
      "2. Chunks flow into the Writable stream's internal buffer up to its highWaterMark threshold.",
      "3. When the consumer is slower than the producer, writable.write() returns false, signaling backpressure.",
      "4. pipe() or pipeline() pauses the Readable stream until the Writable emits a 'drain' event, then resumes."
    ],
    explanation:
      "Imagine pouring water from a firehose into a kitchen funnel. If you keep the valve wide open while the funnel drains slowly, water spills all over the counter (an out-of-memory crash). **Backpressure** is the funnel telling your hand to pause pouring until the water level drops.\n\nIn Node.js, **Streams** move data in small chunks instead of buffering an entire 4 GB file in RAM. Each stream has a `highWaterMark` buffer limit. When a fast `Readable` overwhelms a slow `Writable` (like a slow client socket), `write()` returns `false`. Using `stream.pipeline()` automatically calls `pause()` on the source and waits for the `'drain'` event before calling `resume()`, keeping memory flat.",
    keyTakeaway:
      "Backpressure pauses fast producers when a consumer's highWaterMark buffer fills up, keeping memory usage constant."
  },
  {
    id: "express-pipeline",
    number: 8,
    category: "Node.js & Express",
    color: "lime",
    title: "Express.js Request-Response Middleware Pipeline",
    subtitle: "Sequential middleware chain, early responses, and error routing",
    svg: dWrapSvg(
      740,
      240,
      `
      ${dBox(16, 42, 118, 66, "HTTP Request", "req, res, next", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(174, 42, 134, 66, "Middleware 1", "cors() / express.json()", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dBox(348, 42, 134, 66, "Middleware 2", "authGuard(req)", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dBox(522, 42, 200, 66, "Route Handler", "app.get() -&gt; res.json()", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(245, 160, 235, 56, "Error Middleware (4 args)", "(err, req, res, next) -&gt; 500", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dBox(535, 160, 187, 56, "Early Exit Response", "res.status(401).send()", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      ${dArrow(134, 75, 174, 75, "", "var(--text-muted)")}
      ${dArrow(308, 75, 348, 75, "next()", "var(--c-lime)")}
      ${dArrow(482, 75, 522, 75, "next()", "var(--c-lime)")}
      ${dArrow(362, 108, 362, 160, "", "var(--c-red)")}
      ${dLabel(354, 140, "next(err)", "var(--c-red)", 9.5, "end")}
      ${dArrow(445, 108, 535, 182, "", "var(--c-orange)")}
      ${dLabel(516, 140, "reject", "var(--c-orange)", 9.5)}
      `
    ),
    steps: [
      "1. Express wraps each incoming HTTP request in req and res objects and starts at the first registered middleware.",
      "2. Each middleware inspects or mutates req/res (such as parsing JSON or verifying JWTs) and calls next() to advance.",
      "3. Calling res.json() or res.status(401).send() ends the cycle immediately without invoking later handlers.",
      "4. Passing an argument to next(err) skips all normal middleware and jumps straight to the 4-argument error handler."
    ],
    explanation:
      "Think of Express as an airport security line. Every passenger (**request**) passes through sequential checkpoints—ticket scan, bag X-ray, passport check—before reaching the boarding gate (**route handler**). If any checkpoint rejects a passenger, they exit early; if an alarm trips, they are routed straight to a specialist desk.\n\nEach middleware function receives `(req, res, next)`. Calling `next()` hands control to the next matching layer in registration order. Sending a response via `res.json()` terminates the pipeline early. Whenever `next(err)` is called, Express bypasses all remaining 3-argument middleware and jumps directly to the 4-argument error-handling middleware `(err, req, res, next)`.",
    keyTakeaway:
      "Express processes requests in registration order via next(), short-circuiting on res.send() or jumping to error handlers on next(err)."
  },
  {
    id: "sql-execution",
    number: 9,
    category: "Databases & Caching",
    color: "orange",
    title: "How SQL Queries Execute (Parser to Storage)",
    subtitle: "Turning declarative SQL into an optimized physical execution plan",
    svg: dWrapSvg(
      740,
      245,
      `
      ${dBox(16, 36, 134, 64, "1. SQL Query", "SELECT * FROM users", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(190, 36, 144, 64, "2. Parser", "Lexer &amp; Parse Tree", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      ${dBox(374, 36, 162, 64, "3. Query Optimizer", "Cost-based Plan", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(576, 36, 146, 64, "4. Executor", "Pull-Based Row Pipeline", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(374, 158, 162, 58, "Catalog &amp; Stats", "Row counts, histograms", "var(--border)", "var(--bg-muted)")}
      ${dBox(576, 158, 146, 58, "Buffer Pool &amp; Disk", "8KB RAM pages / SSD", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dBox(16, 158, 170, 58, "Result Stream", "Rows sent to client", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(150, 68, 190, 68, "", "var(--text-muted)")}
      ${dArrow(334, 68, 374, 68, "AST", "var(--c-indigo)")}
      ${dArrow(536, 68, 576, 68, "plan", "var(--c-orange)")}
      ${dArrow(455, 158, 455, 100, "", "var(--text-muted)")}
      ${dLabel(462, 134, "stats", "var(--text-muted)", 9.5, "start")}
      ${dArrow(649, 158, 649, 100, "", "var(--c-cyan)")}
      ${dLabel(656, 134, "pages", "var(--c-cyan)", 9.5, "start")}
      ${dArrow(576, 187, 536, 187, "", "var(--border)")}
      ${dArrow(374, 187, 186, 187, "rows", "var(--c-green)")}
      `
    ),
    steps: [
      "1. The Parser lexes the SQL string, checks syntax, and resolves table and column names against the system catalog.",
      "2. The Query Optimizer uses table statistics and index metadata to compare join orders and pick the lowest-cost plan.",
      "3. The Executor runs the physical plan operators (Index Scan, Hash Join, Sort) using a pull-based iterator pipeline.",
      "4. Pages are fetched from the RAM Buffer Pool—or loaded from SSD on a cache miss—and streamed back to the client."
    ],
    explanation:
      "SQL is declarative: you tell the database *what* groceries you want, not which aisles to walk down. The **Query Optimizer** acts like a GPS navigation system—checking live traffic (**table statistics**) to decide whether taking the highway (**index scan**) or side streets (**sequential scan**) will get you there fastest.\n\nFirst, the **Parser** validates syntax and builds an AST. Next, the **Optimizer** estimates I/O and CPU costs using catalog histograms to generate a physical execution plan. Finally, the **Executor** pulls rows step-by-step (known as the Volcano pull model) from the **Buffer Pool** (in-memory 8KB pages), only hitting disk storage when a requested page is not already cached.",
    keyTakeaway:
      "Databases separate what you ask for from how it is fetched by compiling SQL through a cost-based optimizer before touching storage pages."
  },
  {
    id: "btree-vs-scan",
    number: 10,
    category: "Databases & Caching",
    color: "orange",
    title: "B+Tree Index vs Full Table Scan",
    subtitle: "Logarithmic tree traversal versus reading every page on disk",
    svg: dWrapSvg(
      740,
      275,
      `
      <rect x="16" y="18" width="328" height="238" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.5"/>
      ${dLabel(180, 40, "Full Table Scan - O(N)", "var(--c-red)", 11)}
      ${dBox(42, 54, 276, 36, "Page 1: Rows 1 - 250", "Miss", "var(--border)", "var(--bg-muted)")}
      ${dBox(42, 102, 276, 36, "Page 2: Rows 251 - 500", "Miss", "var(--border)", "var(--bg-muted)")}
      ${dBox(42, 150, 276, 36, "Page 3: Rows 501 - 750", "Match found!", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(42, 198, 276, 36, "Page 4: Rows 751 - 1000", "Still reads", "var(--border)", "var(--bg-muted)")}

      <rect x="364" y="18" width="360" height="238" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
      ${dLabel(544, 40, "B+Tree Index Lookup - O(log N)", "var(--c-green)", 11)}
      ${dBox(474, 54, 140, 38, "Root [ 50 | 100 ]", "Hop 1", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(384, 124, 130, 38, "Branch [ 10 | 30 ]", "Hop 2", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(574, 124, 130, 38, "Branch [ 70 | 90 ]", "Skipped", "var(--border)", "var(--bg-muted)")}
      ${dBox(384, 196, 130, 40, "Leaf [ 25, 30* ]", "Row pointer", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(574, 196, 130, 40, "Leaf [ 70, 85 ]", "Linked leaves", "var(--border)", "var(--bg-muted)")}

      ${dArrow(510, 92, 460, 124, "", "var(--c-green)")}
      ${dArrow(578, 92, 628, 124, "", "var(--border)")}
      ${dArrow(449, 162, 449, 196, "", "var(--c-green)")}
      ${dArrow(514, 216, 574, 216, "", "var(--text-muted)")}
      `
    ),
    steps: [
      "1. Without an index, the database performs a Full Table Scan, loading every heap page sequentially from disk to check the WHERE clause.",
      "2. A B+Tree index stores sorted keys in a shallow, balanced tree with high fan-out (hundreds of keys per node).",
      "3. Searching for key 30 starts at the Root, follows one Branch pointer, and lands directly on the target Leaf in 3 to 4 hops.",
      "4. Leaf nodes hold row pointers (or clustered row data) and link sideways for fast range queries like BETWEEN."
    ],
    explanation:
      "Finding a name in an unindexed table is like reading a 1,000-page phone book from page one until you spot the name. A **B+Tree index** is like using the alphabetical thumb tabs: you jump straight to the right letter, narrow down to the exact page in three glances, and grab the phone number.\n\nA **Full Table Scan** scales linearly at `O(N)` I/O operations. By contrast, a **B+Tree** keeps all data pointers in sorted **leaf nodes** linked together like a doubly linked list, while internal nodes act purely as compact routing keys. Even on a table with 100 million rows, a 3-to-4-level B+Tree locates any exact match in `O(log N)` page reads.",
    keyTakeaway:
      "B+Tree indexes turn linear O(N) table scans into O(log N) 3-to-4-hop lookups and enable fast sorted range scans."
  }
];
