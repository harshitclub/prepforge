import { ArchitectureDiagram, dBox, dArrow, dLabel, dWrapSvg } from "./diagram-helpers";

export const DIAGRAMS_LIST2_A: ArchitectureDiagram[] = [
  {
    id: "js-prototype-chain",
    number: 30,
    category: "JavaScript",
    topicSlug: "javascript",
    color: "yellow",
    title: "Prototype Chain & Property Lookup ([[Prototype]])",
    subtitle: "Delegation chain from instance to Object.prototype and null",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dLabel(380, 22, "Property Lookup: user.toString() vs user.missing", "var(--text)", 12)}

      ${dBox(30, 50, 155, 76, "user (Instance)", "name: 'Ada' | [[Proto]]", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(185, 88, 235, 88, "miss", "var(--c-yellow)")}
      ${dBox(235, 50, 165, 76, "User.prototype", "greet() | [[Proto]]", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(400, 88, 450, 88, "miss", "var(--c-blue)")}
      ${dBox(450, 50, 175, 76, "Object.prototype", "toString() | [[Proto]]", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(625, 88, 670, 88, "end", "var(--c-red)")}
      ${dBox(670, 62, 65, 52, "null", "Terminator", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      <rect x="30" y="152" width="705" height="102" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(48, 174, "Lookup Resolution Rules:", "var(--text)", 11, "start")}
      ${dLabel(48, 196, "1. user.name  -> Found directly as own property on user ('Ada') — stops immediately.", "var(--c-yellow)", 10.5, "start")}
      ${dLabel(48, 216, "2. user.toString() -> Misses user &amp; User.prototype -> Found on Object.prototype -> called with this = user.", "var(--c-green)", 10.5, "start")}
      ${dLabel(48, 236, "3. user.missing -> Walks entire chain to null -> returns undefined (no ReferenceError).", "var(--c-red)", 10.5, "start")}
      `
    ),
    steps: [
      "Check own properties on the target object (`user`) first using its internal hidden class.",
      "If not found, follow the internal `[[Prototype]]` link (`Object.getPrototypeOf(user)`) to `User.prototype`.",
      "Continue walking up each `[[Prototype]]` link to `Object.prototype` until the property key matches.",
      "Execute any matched method with `this` bound to the original receiver (`user`), or return `undefined` upon reaching `null`."
    ],
    explanation:
      "Think of JavaScript's prototype chain like asking a chain of specialists for a tool. You check your own desk first; if you do not have it, you ask your team lead, then the department head, and if nobody in the building has it, you walk out empty-handed.\n\nUnlike class-based languages that copy methods into every instance, JavaScript links objects via an internal `[[Prototype]]` slot. Property reads walk `user` -> `User.prototype` -> `Object.prototype` -> `null`, while writes (`user.x = 1`) always create or mutate an own property on `user` directly without modifying shared prototypes.",
    keyTakeaway:
      "JavaScript inheritance is live object delegation through [[Prototype]] links, not static copying of class blueprints."
  },
  {
    id: "js-gc-v8",
    number: 31,
    category: "JavaScript",
    topicSlug: "javascript",
    color: "yellow",
    title: "Garbage Collection in V8 (Scavenge vs Mark-Sweep)",
    subtitle: "Generational heap split into fast Young Space and Old Space",
    svg: dWrapSvg(
      760,
      285,
      `
      <rect x="20" y="18" width="355" height="245" rx="8" fill="var(--bg-muted)" stroke="var(--c-yellow)" stroke-width="1.4"/>
      ${dLabel(197, 38, "Young Generation (New Space: 1-16 MB)", "var(--c-yellow)", 11.5)}

      ${dBox(35, 52, 145, 92, "From-Space", "Live A | Dead X | Live B", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(180, 98, 215, 98, "Copy", "var(--c-green)")}
      ${dBox(215, 52, 145, 92, "To-Space", "Live A | Live B (Compact)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dBox(35, 170, 325, 76, "Scavenger (Cheney's Algorithm)", "Fast minor GC (~1-2ms): copies survivors &amp; flips spaces", "var(--c-yellow)", "var(--bg-card)", "var(--text)")}

      ${dArrow(375, 115, 425, 115, "Promote", "var(--c-blue)")}
      ${dLabel(400, 134, "(2+ cycles)", "var(--text-muted)", 9)}

      <rect x="425" y="18" width="315" height="245" rx="8" fill="var(--bg-muted)" stroke="var(--c-blue)" stroke-width="1.4"/>
      ${dLabel(582, 38, "Old Generation (Old Space)", "var(--c-blue)", 11.5)}

      ${dBox(442, 54, 280, 52, "1. Mark Phase (Tri-color)", "Trace reachable objects from GC Roots (Stack/Global)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(582, 106, 582, 126, "", "var(--c-blue)")}
      ${dBox(442, 126, 280, 52, "2. Sweep Phase", "Reclaim unmarked memory into free-lists", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(582, 178, 582, 198, "", "var(--c-purple)")}
      ${dBox(442, 198, 280, 52, "3. Compact Phase (Incremental)", "Defragment pages to eliminate holes", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}
      `
    ),
    steps: [
      "Allocate short-lived objects in Young Generation's From-Space using a fast bump-pointer.",
      "Run Scavenge when From-Space fills: copy only reachable objects to To-Space and reclaim dead objects in bulk.",
      "Promote objects that survive two Scavenge cycles into the much larger Old Generation.",
      "Run Major GC (Mark-Sweep-Compact) incrementally in Old Space to mark from GC roots, sweep dead slots, and compact pages."
    ],
    explanation:
      "Most objects in JavaScript die young—like temporary arrays, closures, or JSON payloads created during a single request. Instead of scanning the entire heap every time, V8 acts like a two-bin sorting desk: a small desktop tray for new scraps and a filing cabinet for long-term records.\n\nIn **New Space**, V8 uses Cheney's **Scavenge** algorithm to copy live objects from `From-Space` to `To-Space` and swap their roles, leaving dead garbage behind with zero per-object freeing cost. Survivors are promoted to **Old Space**, where V8's **Orinoco** collector performs concurrent and incremental **Mark-Sweep-Compact** to prevent long main-thread pauses.",
    keyTakeaway:
      "V8 optimizes for the generational hypothesis by scavenging short-lived objects cheaply and compacting long-lived ones incrementally."
  },
  {
    id: "js-promises-async",
    number: 32,
    category: "JavaScript",
    topicSlug: "javascript",
    color: "yellow",
    title: "Promises & async/await Microtask Execution Flow",
    subtitle: "How awaited continuations drain the Microtask Queue before macrotasks",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 35, 195, 105, "Call Stack", "async fn() hits await api() -> suspends frame", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(215, 88, 260, 88, "returns", "var(--c-yellow)")}

      ${dBox(260, 28, 215, 118, "Promise State Machine", "Pending -> Fulfilled(val) / Rejected(err)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(475, 88, 520, 88, "enqueue", "var(--c-green)")}

      ${dBox(520, 35, 220, 105, "Microtask Queue (FIFO)", ".then() &amp; await continuations", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      ${dArrow(630, 140, 630, 175, "drain all", "var(--c-green)")}
      ${dBox(20, 175, 455, 76, "Event Loop Priority Gate", "1. Stack empty? -> 2. Drain ALL Microtasks -> 3. Pick 1 Macrotask", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dArrow(520, 213, 475, 213, "next", "var(--c-orange)")}
      ${dBox(520, 175, 220, 76, "Macrotask Queue", "setTimeout, I/O callbacks (waits)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      `
    ),
    steps: [
      "An `async` function runs synchronously until its first `await`, then suspends its frame and returns a pending `Promise`.",
      "When the awaited `Promise` settles (fulfilled or rejected), its continuation is pushed into the Microtask Queue.",
      "As soon as the Call Stack empties, the Event Loop drains every item in the Microtask Queue—including newly added microtasks.",
      "Only after the Microtask Queue is completely empty does the Event Loop dequeue a single Macrotask (`setTimeout`, I/O)."
    ],
    explanation:
      "Think of microtasks as urgent VIP follow-ups at a bank counter: the teller finishes the current customer (Call Stack), then clears every VIP slip waiting on the counter (Microtask Queue) before calling the next ticket number from the lobby (Macrotask Queue).\n\nSyntactically, `async/await` is built directly on top of Promises. Every `await` splits the function into a synchronous prefix and a `.then()` continuation. Because the engine drains the **Microtask Queue** to completion before moving to the next macrotask, a `Promise.resolve().then(...)` always executes ahead of `setTimeout(..., 0)`.",
    keyTakeaway:
      "await pauses only the async function—not the thread—and resumes via the Microtask Queue before any macrotask runs."
  },
  {
    id: "js-cjs-vs-esm",
    number: 33,
    category: "JavaScript",
    topicSlug: "javascript",
    color: "yellow",
    title: "CommonJS vs ES Modules (Static Linking & Live Bindings)",
    subtitle: "Runtime value copies vs static 3-phase module graph linking",
    svg: dWrapSvg(
      760,
      280,
      `
      <rect x="20" y="18" width="720" height="114" rx="8" fill="var(--bg-muted)" stroke="var(--c-orange)" stroke-width="1.4"/>
      ${dLabel(36, 38, "CommonJS (require / module.exports) — Dynamic &amp; Synchronous", "var(--c-orange)", 11, "start")}
      ${dBox(36, 52, 195, 64, "1. Runtime require()", "Can be inside if() or loops", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(231, 84, 276, 84, "exec", "var(--c-orange)")}
      ${dBox(276, 52, 200, 64, "2. Synchronous Eval", "Runs file top-to-bottom now", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(476, 84, 521, 84, "copy", "var(--c-red)")}
      ${dBox(521, 52, 203, 64, "3. Value Copy Snapshot", "Primitive exports stay stale", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

      <rect x="20" y="148" width="720" height="114" rx="8" fill="var(--bg-muted)" stroke="var(--c-blue)" stroke-width="1.4"/>
      ${dLabel(36, 168, "ES Modules (import / export) — Static 3-Phase Pipeline", "var(--c-blue)", 11, "start")}
      ${dBox(36, 182, 195, 64, "1. Parse &amp; Resolve", "Build static AST graph first", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(231, 214, 276, 214, "link", "var(--c-blue)")}
      ${dBox(276, 182, 200, 64, "2. Instantiate Bindings", "Wire live read-only pointers", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dArrow(476, 214, 521, 214, "eval", "var(--c-green)")}
      ${dBox(521, 182, 203, 64, "3. Evaluate &amp; Sync", "Importer sees live updates", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      `
    ),
    steps: [
      "CommonJS resolves `require()` dynamically at runtime, executes the module synchronously, and caches `module.exports`.",
      "Destructuring a primitive from CommonJS (`const { count } = require('./c')`) copies the value at import time.",
      "ES Modules first parse the entire static `import`/`export` graph before running a single line of user code.",
      "ESM instantiates live, read-only bindings in memory so updates in the exporter are immediately visible to importers."
    ],
    explanation:
      "CommonJS is like photocopying a spreadsheet at the moment you ask for it: if the original author updates a number later, your photocopy still shows the old value. ES Modules are like sharing a read-only live dashboard link: everyone sees updates as they happen.\n\nBecause ESM `import` and `export` declarations are statically analyzable, runtimes and bundlers can construct the full dependency graph, allocate **live bindings** in the Module Environment Record, and perform **tree-shaking** before executing any code. CommonJS `require()` is a regular function call, which allows conditional loading but prevents static dead-code elimination.",
    keyTakeaway:
      "CommonJS copies exported values dynamically at runtime, whereas ESM statically links live read-only bindings before evaluation."
  },
  {
    id: "ts-structural-vs-nominal",
    number: 34,
    category: "TypeScript",
    topicSlug: "typescript",
    color: "blue",
    title: "Structural Typing vs Nominal Typing",
    subtitle: "Shape compatibility (duck typing) vs explicit declaration identity",
    svg: dWrapSvg(
      760,
      275,
      `
      <rect x="20" y="18" width="350" height="238" rx="8" fill="var(--bg-muted)" stroke="var(--c-blue)" stroke-width="1.4"/>
      ${dLabel(195, 40, "Structural Typing (TypeScript)", "var(--c-blue)", 12)}
      ${dBox(38, 56, 145, 72, "interface Point2D", "{ x: number; y: number }", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(207, 56, 145, 72, "class Vector3D", "{ x: number; y: number; z: number }", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dArrow(279, 128, 195, 166, "shape matches", "var(--c-green)")}
      ${dBox(45, 168, 300, 68, "const p: Point2D = new Vector3D()", "ALLOWED: all required properties exist", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="390" y="18" width="350" height="238" rx="8" fill="var(--bg-muted)" stroke="var(--c-purple)" stroke-width="1.4"/>
      ${dLabel(565, 40, "Nominal / Branded Typing", "var(--c-purple)", 12)}
      ${dBox(408, 56, 145, 72, "type UserId", "string &amp; { __brand: 'User' }", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
      ${dBox(577, 56, 145, 72, "type OrderId", "string &amp; { __brand: 'Order' }", "var(--c-pink)", "var(--c-pink-soft)", "var(--c-pink)")}
      ${dArrow(649, 128, 565, 166, "brand mismatch", "var(--c-red)")}
      ${dBox(415, 168, 300, 68, "const u: UserId = orderId", "ERROR: incompatible nominal brand", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      `
    ),
    steps: [
      "TypeScript compares types by their member shapes rather than their declared names or class hierarchies.",
      "Any object with at least the required properties (`x` and `y` as numbers) satisfies `Point2D`, even if it has extra fields (`z`).",
      "In nominal languages (like Java or C#), two classes with identical fields are still incompatible unless they share a base type.",
      "To enforce nominal safety in TypeScript (e.g., `UserId` vs `OrderId`), add a phantom `__brand` property intersection."
    ],
    explanation:
      "Structural typing is like a keycard reader that only checks whether your badge has the right magnetic stripe format, regardless of which department printed it. Nominal typing checks the exact badge title printed on the front.\n\nIn TypeScript, `Point2D` and `Vector3D` are compatible because `Vector3D` contains every property `Point2D` requires. When you want to prevent accidentally passing an `OrderId` into a function expecting a `UserId` (since both are `string`), TypeScript developers simulate nominal typing using **branded types** (`string & { readonly __brand: unique symbol }`), which cost zero bytes at runtime.",
    keyTakeaway:
      "TypeScript checks type compatibility by structure (shape), and uses phantom brand properties when nominal separation is needed."
  },
  {
    id: "ts-type-narrowing",
    number: 35,
    category: "TypeScript",
    topicSlug: "typescript",
    color: "blue",
    title: "Control Flow Type Narrowing & Discriminated Unions",
    subtitle: "Refining wide union types into exact branches via type guards",
    svg: dWrapSvg(
      760,
      280,
      `
      ${dBox(190, 20, 380, 56, "Union Input: ApiResult", "{ status: 'ok'; data: User } | { status: 'err'; error: string }", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(380, 76, 380, 108, "switch (res.status)", "var(--text-muted)")}
      ${dBox(255, 108, 250, 44, "Control Flow Type Guard", "Discriminant literal check", "var(--c-indigo)", "var(--c-indigo-soft)", "var(--c-indigo)")}

      ${dArrow(255, 130, 130, 178, "case 'ok'", "var(--c-green)")}
      ${dArrow(380, 152, 380, 178, "case 'err'", "var(--c-orange)")}
      ${dArrow(505, 130, 630, 178, "default", "var(--c-red)")}

      ${dBox(20, 178, 220, 76, "Narrowed: Success", "{ status: 'ok'; data: User }", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dBox(270, 178, 220, 76, "Narrowed: Failure", "{ status: 'err'; error: string }", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dBox(520, 178, 220, 76, "Exhaustive: never", "Compile error if case missed", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      `
    ),
    steps: [
      "Start with a discriminated union where every member shares a literal tag field such as `status: 'ok' | 'err'`.",
      "Evaluate a type guard (`switch (res.status)`, `typeof`, `in`, or `instanceof`) in the TypeScript Control Flow Graph.",
      "Inside each branch, TypeScript narrows the variable type to only the matching union member, unlocking safe property access.",
      "Assigning the `default` branch to `never` guarantees compile-time exhaustiveness if a new union variant is added later."
    ],
    explanation:
      "Type narrowing works like a mail sorting machine: a bin arrives labeled 'Packages OR Letters', and as soon as a sensor checks the barcode, the item is routed onto a dedicated conveyor belt where downstream workers know its exact shape.\n\nTypeScript's compiler builds a **Control Flow Graph (CFG)** for every function. When it sees a **discriminated union** checked with `switch`, `if (x.status === 'ok')`, `typeof`, or a custom `is` predicate, it eliminates impossible union members along each execution path and verifies exhaustiveness using the bottom type `never`.",
    keyTakeaway:
      "Discriminated unions paired with control-flow narrowing turn runtime checks into compile-time guarantees with zero extra overhead."
  },
  {
    id: "ts-generics-inference",
    number: 36,
    category: "TypeScript",
    topicSlug: "typescript",
    color: "blue",
    title: "Generics & Type Inference Flow",
    subtitle: "Constraint checking, call-site inference, and compile-time erasure",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 35, 215, 90, "1. Generic Signature", "pick&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K]", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(235, 80, 275, 80, "call", "var(--c-blue)")}
      ${dBox(275, 35, 225, 90, "2. Call-Site Inference", "pick({ id: 42, role: 'admin' }, 'role')", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dArrow(500, 80, 540, 80, "bind", "var(--c-green)")}
      ${dBox(540, 35, 200, 90, "3. Resolved Return", "T[K] -&gt; string (inferred type)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="20" y="152" width="720" height="98" rx="8" fill="var(--bg-muted)" stroke="var(--border)" stroke-width="1.2"/>
      ${dLabel(38, 174, "Compiler Pipeline Steps:", "var(--text)", 11, "start")}
      ${dLabel(38, 196, "Step A: Infers T = { id: number; role: string } and K = 'role' from arguments.", "var(--c-cyan)", 10.5, "start")}
      ${dLabel(38, 216, "Step B: Verifies constraint K extends keyof T ('role' in 'id' | 'role').", "var(--c-blue)", 10.5, "start")}
      ${dLabel(38, 236, "Step C: Erases &lt;T, K&gt; completely when emitting JavaScript: function pick(obj, key) { return obj[key]; }", "var(--c-orange)", 10.5, "start")}
      `
    ),
    steps: [
      "Declare type parameters (`<T, K extends keyof T>`) with constraints that link inputs to outputs.",
      "At the call site, TypeScript infers `T` and `K` automatically from the argument values—no manual angle brackets needed.",
      "The type checker validates constraints (`K` must be a valid key of `T`) and computes the indexed return type `T[K]`.",
      "During emit, all generic parameters and type annotations are erased, leaving clean, zero-overhead JavaScript."
    ],
    explanation:
      "Generics are like algebraic variables for types: instead of writing separate functions for `User`, `Order`, and `Product`, you write one formula `pick<T, K>` that preserves the exact relationship between the input object and the returned field.\n\nDuring type checking, TypeScript uses **contextual and call-site inference** to bind `T` and `K` from the passed arguments, validates `extends` constraints such as `keyof T`, and resolves indexed access types like `T[K]`. Once verified, **type erasure** strips all generic syntax from the emitted `.js` output.",
    keyTakeaway:
      "Generics preserve exact input-to-output type relationships at compile time and vanish completely in emitted JavaScript."
  },
  {
    id: "node-cluster-vs-workers",
    number: 37,
    category: "Node.js",
    topicSlug: "nodejs",
    color: "green",
    title: "Cluster Mode vs Worker Threads vs Child Processes",
    subtitle: "Choosing between multi-process scaling, shared-memory threads, and OS binaries",
    svg: dWrapSvg(
      760,
      290,
      `
      <rect x="20" y="18" width="228" height="252" rx="8" fill="var(--bg-muted)" stroke="var(--c-green)" stroke-width="1.4"/>
      ${dLabel(134, 40, "Cluster Mode", "var(--c-green)", 12)}
      ${dBox(36, 54, 196, 52, "Primary Process", "Shared TCP Port (Round-Robin)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(134, 106, 134, 128, "fork()", "var(--c-green)")}
      ${dBox(36, 128, 196, 62, "N Worker Processes", "Own PID + V8 + Event Loop", "var(--bg-card)", "var(--bg-card)", "var(--text)")}
      ${dBox(36, 202, 196, 52, "Best For", "Scaling HTTP servers across cores", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="266" y="18" width="228" height="252" rx="8" fill="var(--bg-muted)" stroke="var(--c-blue)" stroke-width="1.4"/>
      ${dLabel(380, 40, "Worker Threads", "var(--c-blue)", 12)}
      ${dBox(282, 54, 196, 52, "Single Node Process", "1 PID, SharedArrayBuffer", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(380, 106, 380, 128, "new Worker()", "var(--c-blue)")}
      ${dBox(282, 128, 196, 62, "N Worker Threads", "Own V8 Isolate + Event Loop", "var(--bg-card)", "var(--bg-card)", "var(--text)")}
      ${dBox(282, 202, 196, 52, "Best For", "CPU-heavy JS, crypto, Wasm", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

      <rect x="512" y="18" width="228" height="252" rx="8" fill="var(--bg-muted)" stroke="var(--c-orange)" stroke-width="1.4"/>
      ${dLabel(626, 40, "Child Processes", "var(--c-orange)", 12)}
      ${dBox(528, 54, 196, 52, "Parent Node Process", "spawn / exec / fork", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(626, 106, 626, 128, "stdio pipes", "var(--c-orange)")}
      ${dBox(528, 128, 196, 62, "OS Subprocess", "Any binary (ffmpeg, python)", "var(--bg-card)", "var(--bg-card)", "var(--text)")}
      ${dBox(528, 202, 196, 52, "Best For", "External CLIs &amp; isolated jobs", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      `
    ),
    steps: [
      "Use `cluster` to fork multiple full Node.js processes that share a single listening TCP port via OS/round-robin dispatch.",
      "Use `worker_threads` inside one process to offload CPU-bound JavaScript without blocking the main Event Loop.",
      "Worker threads communicate over `MessagePort` or share raw memory directly via `SharedArrayBuffer`.",
      "Use `child_process` (`spawn` or `exec`) to run external OS binaries like `ffmpeg`, `git`, or Python scripts over `stdio` pipes."
    ],
    explanation:
      "Scaling Node.js is like scaling a restaurant kitchen: **Cluster Mode** opens identical duplicate kitchens sharing one front door; **Worker Threads** hire extra prep chefs inside the same kitchen sharing the same pantry; **Child Processes** outsource a specialized task to a bakery down the street.\n\nEach `cluster` worker has its own PID, memory space, and V8 instance, making it resilient to crashes and ideal for multi-core HTTP servers. `worker_threads` avoid OS process overhead and support zero-copy `SharedArrayBuffer` sharing for CPU-intensive JS. `child_process` spawns arbitrary OS executables connected via `stdin`/`stdout`/`stderr` streams.",
    keyTakeaway:
      "Use Cluster for multi-core HTTP scaling, Worker Threads for CPU-heavy JS, and Child Processes for external OS binaries."
  },
  {
    id: "node-buffer-slab",
    number: 38,
    category: "Node.js",
    topicSlug: "nodejs",
    color: "green",
    title: "Buffer Memory & Off-Heap 8KB Slab Pool",
    subtitle: "How Node.js allocates binary data outside V8's garbage-collected heap",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 32, 205, 86, "V8 Heap (GC Tracked)", "JS Buffer wrapper + pointer", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(225, 75, 285, 75, "points off-heap", "var(--c-green)")}

      <rect x="285" y="20" width="455" height="232" rx="8" fill="var(--bg-muted)" stroke="var(--c-green)" stroke-width="1.4"/>
      ${dLabel(512, 42, "C++ Off-Heap Memory (Outside V8 Heap Limit)", "var(--c-green)", 11.5)}

      ${dBox(305, 58, 415, 78, "8 KB Slab Pool (Buffer.poolSize = 8192)", "[ Slice 1 (512B) | Slice 2 (1KB) | Free (6.5KB) ]", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dLabel(512, 152, "allocUnsafe(n) where n &lt; 4KB -> fast poolOffset bump (no syscall)", "var(--text-secondary)", 10)}

      ${dBox(305, 170, 200, 66, "Buffer.alloc(n)", "Zero-filled, safe, slightly slower", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dBox(520, 170, 200, 66, "Large Alloc (&gt;= 4KB)", "Dedicated C++ malloc() block", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      `
    ),
    steps: [
      "A Node.js `Buffer` is a lightweight `Uint8Array` wrapper on the V8 heap whose underlying bytes live in C++ off-heap memory.",
      "Node pre-allocates an 8 KB (`8192` byte) memory slab to avoid expensive OS `malloc()` calls for small buffers.",
      "Calling `Buffer.allocUnsafe(size)` with `size < 4096` slices directly from the active 8 KB slab by bumping `poolOffset`.",
      "Allocations `>= 4 KB` or `Buffer.alloc()` (which zeroes memory to prevent data leaks) bypass or clear memory safely."
    ],
    explanation:
      "Instead of calling the OS warehouse every time you need a 64-byte sticky note, Node.js buys an 8 KB roll of paper upfront and tears off small strips as needed.\n\nBecause `Buffer` data lives in **off-heap C++ memory** (`ArrayBuffer` backing stores), large binary streams do not count against V8's JS heap limit. Small `Buffer.allocUnsafe()` calls share the **8 KB slab pool** via a fast pointer bump (`poolOffset`), whereas `Buffer.alloc()` explicitly zero-fills every byte so old uninitialized memory cannot leak.",
    keyTakeaway:
      "Node.js stores Buffer bytes off-heap in C++ and uses an 8 KB slab pool to make small binary allocations nearly free."
  },
  {
    id: "node-asynclocalstorage",
    number: 39,
    category: "Node.js",
    topicSlug: "nodejs",
    color: "green",
    title: "AsyncLocalStorage Request Context Propagation",
    subtitle: "Implicit per-request context across awaits, timers, and callbacks",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 40, 175, 76, "HTTP Middleware", "als.run({ reqId: 'r-901' })", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(195, 78, 240, 78, "enters", "var(--c-green)")}

      <rect x="240" y="24" width="285" height="225" rx="8" fill="var(--bg-muted)" stroke="var(--c-cyan)" stroke-width="1.4"/>
      ${dLabel(382, 46, "Async Execution Context Tree", "var(--c-cyan)", 11.5)}
      ${dBox(260, 62, 245, 46, "await db.query('SELECT ...')", "Context { reqId: 'r-901' } attached", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      ${dArrow(382, 108, 382, 128, "propagates", "var(--c-cyan)")}
      ${dBox(260, 128, 245, 46, "setTimeout / Promise.all()", "Child async resources inherit store", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(382, 174, 382, 194, "persists", "var(--c-blue)")}
      ${dBox(260, 194, 245, 42, "Service / Repository Layer", "No manual req param threading", "var(--bg-card)", "var(--bg-card)", "var(--text)")}

      ${dArrow(505, 215, 560, 215, "reads", "var(--c-purple)")}
      ${dBox(560, 175, 180, 74, "Logger / Tracer", "als.getStore()?.reqId", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

      ${dBox(20, 152, 175, 96, "Concurrent Req B", "als.run({ reqId: 'r-902' }) (Isolated Store)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      `
    ),
    steps: [
      "Wrap the request lifecycle in `als.run({ reqId }, next)` at the edge middleware.",
      "Node's `AsyncLocalStorage` binds the store to the current async execution context using V8/AsyncContext hooks.",
      "Whenever `await`, `Promise.then`, or `setTimeout` schedules a continuation, the active store reference is automatically carried forward.",
      "Any deep helper or logger calls `als.getStore()` to read `reqId` without passing `req` through every function signature."
    ],
    explanation:
      "Passing a `requestId` through 12 layers of service functions just for logging is tedious and error-prone. `AsyncLocalStorage` acts like an invisible lanyard badge that follows a request through every room it enters—even when multiple requests interleave on the same Event Loop.\n\nUnder the hood, Node.js hooks into asynchronous resource creation and promise continuations (`AsyncContextFrame`). Calling `als.run(store, fn)` isolates `store` to that async call tree, so concurrent requests (`r-901` and `r-902`) never overwrite each other's context.",
    keyTakeaway:
      "AsyncLocalStorage provides thread-local-style request isolation across asynchronous boundaries without prop-drilling context."
  },
  {
    id: "express-router-errors",
    number: 40,
    category: "Express.js",
    topicSlug: "express",
    color: "lime",
    title: "Express Router Layer Stack & Error Forwarding",
    subtitle: "How next() walks 3-arg layers while next(err) jumps to 4-arg handlers",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 44, 150, 74, "Layer 1: Auth", "(req, res, next)", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dArrow(170, 81, 210, 81, "next()", "var(--c-lime)")}
      ${dBox(210, 44, 155, 74, "Layer 2: Validate", "(req, res, next)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(365, 81, 405, 81, "next()", "var(--c-green)")}
      ${dBox(405, 44, 150, 74, "Layer 3: Route", "(req, res, next)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(555, 81, 595, 81, "200 OK", "var(--c-blue)")}
      ${dBox(595, 44, 145, 74, "Client Response", "res.json(data)", "var(--bg-muted)", "var(--bg-muted)", "var(--text)")}

      <path d="M 287 118 L 287 184 L 405 184" fill="none" stroke="var(--c-red)" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#darr)"/>
      ${dLabel(340, 174, "next(err) skips Layer 3", "var(--c-red)", 10)}

      ${dBox(405, 148, 335, 76, "Layer 4: Error Middleware (4 args)", "(err, req, res, next) -&gt; res.status(500).json(...)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
      ${dLabel(20, 248, "Note: Express inspects fn.length === 4 to distinguish error handlers from normal middleware.", "var(--text-muted)", 10, "start")}
      `
    ),
    steps: [
      "Express stores every `app.use()` and route handler as an ordered `Layer` in the Router stack.",
      "Calling `next()` with no arguments advances to the next matching 3-argument `(req, res, next)` layer.",
      "Calling `next(err)` (or throwing inside a sync/Express 5 async handler) flags an error state.",
      "Express skips all remaining 3-argument layers and jumps straight to the first 4-argument `(err, req, res, next)` handler."
    ],
    explanation:
      "Think of Express's router stack as an airport security line with a red emergency bypass lane. Normally, every traveler stops at each checkpoint (`auth`, `validate`, `route`) in order.\n\nWhen a middleware calls `next(err)`, Express switches tracks: it checks each subsequent layer's function arity (`fn.length === 4`), bypassing every normal 3-parameter middleware until it lands on an error-handling middleware `(err, req, res, next)` that formats and sends the failure response.",
    keyTakeaway:
      "Express routes normal flow through 3-arg functions via next(), and fast-tracks next(err) straight to 4-arg error handlers."
  },
  {
    id: "express-cors-preflight",
    number: 41,
    category: "Express.js",
    topicSlug: "express",
    color: "lime",
    title: "CORS Preflight (OPTIONS) vs Actual Request Flow",
    subtitle: "Two-step browser security handshake for cross-origin APIs",
    svg: dWrapSvg(
      760,
      280,
      `
      <rect x="20" y="18" width="720" height="114" rx="8" fill="var(--bg-muted)" stroke="var(--c-orange)" stroke-width="1.4"/>
      ${dLabel(36, 38, "Phase 1: Preflight Check (Non-simple headers like Authorization or application/json)", "var(--c-orange)", 11, "start")}
      ${dBox(36, 52, 185, 64, "Browser (app.com)", "Origin: https://app.com", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(221, 74, 345, 74, "OPTIONS /api", "var(--c-orange)")}
      ${dBox(345, 52, 215, 64, "Express cors() Middleware", "Checks Origin + Methods", "var(--c-lime)", "var(--c-lime-soft)", "var(--c-lime)")}
      ${dArrow(345, 98, 221, 98, "204 Allow-Origin", "var(--c-green)")}
      ${dBox(580, 52, 144, 64, "Cached Preflight", "Access-Control-Max-Age", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}

      <rect x="20" y="148" width="720" height="114" rx="8" fill="var(--bg-muted)" stroke="var(--c-green)" stroke-width="1.4"/>
      ${dLabel(36, 168, "Phase 2: Actual Request (Runs only if Preflight passes)", "var(--c-green)", 11, "start")}
      ${dBox(36, 182, 185, 64, "Browser (app.com)", "Sends real payload", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(221, 204, 345, 204, "POST /api + Auth", "var(--c-green)")}
      ${dBox(345, 182, 215, 64, "Express Route Handler", "Mutates DB &amp; sets CORS hdr", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
      ${dArrow(345, 228, 221, 228, "200 + Allow-Origin", "var(--c-green)")}
      ${dBox(580, 182, 144, 64, "JS Receives Body", "Otherwise blocked by browser", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
      `
    ),
    steps: [
      "Before sending a cross-origin request with custom headers (`Authorization`) or `application/json`, the browser sends an `OPTIONS` preflight.",
      "Express's `cors()` middleware inspects `Origin` and `Access-Control-Request-Method`, returning `204 No Content` with `Access-Control-Allow-*` headers.",
      "If allowed (and optionally cached via `Access-Control-Max-Age`), the browser dispatches the actual `POST`/`PUT` request.",
      "The Express route executes and must still include `Access-Control-Allow-Origin` on the final response for JS to read the body."
    ],
    explanation:
      "A CORS preflight is like calling a building's security desk before driving a delivery truck up to the loading dock: you ask whether your company (`Origin`) is permitted to deliver (`POST`) with a specific pass (`Authorization`) before actually sending the cargo.\n\nBrowsers enforce CORS automatically—servers do not block requests on their own unless configured to. When Express's `cors()` middleware handles the `OPTIONS` preflight with `204` and valid `Access-Control-Allow-Origin` headers, the browser unlocks the actual request. Setting `maxAge` caches that permission so repeated API calls skip the extra round-trip.",
    keyTakeaway:
      "Preflight OPTIONS asks the server for cross-origin permission before the browser sends potentially mutating requests."
  },
  {
    id: "express-graceful-shutdown",
    number: 42,
    category: "Express.js",
    topicSlug: "express",
    color: "lime",
    title: "Graceful Shutdown (SIGTERM to Drain to Close DB)",
    subtitle: "Zero-dropped-request container termination sequence",
    svg: dWrapSvg(
      760,
      275,
      `
      ${dBox(20, 48, 155, 86, "1. SIGTERM Signal", "K8s / Docker stops routing new traffic", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
      ${dArrow(175, 91, 210, 91, "trap", "var(--c-orange)")}

      ${dBox(210, 48, 165, 86, "2. Stop Accepting", "server.close() &amp; /health -&gt; 503", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
      ${dArrow(375, 91, 410, 91, "wait", "var(--c-blue)")}

      ${dBox(410, 48, 165, 86, "3. Drain In-Flight", "Active HTTP requests finish cleanly", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
      ${dArrow(575, 91, 610, 91, "done", "var(--c-green)")}

      ${dBox(610, 48, 130, 86, "4. Close &amp; Exit", "db.end(), redis.quit(), exit(0)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

      <rect x="20" y="164" width="720" height="82" rx="8" fill="var(--bg-muted)" stroke="var(--c-red)" stroke-width="1.2"/>
      ${dLabel(38, 188, "Safety Guard: Force-Exit Timeout (e.g. 10-25s)", "var(--c-red)", 11, "start")}
      ${dLabel(38, 210, "const timer = setTimeout(() =&gt; process.exit(1), 15000).unref();", "var(--text-secondary)", 10.5, "start")}
      ${dLabel(38, 230, "Prevents zombie pods if a hung keep-alive socket refuses to close before SIGKILL.", "var(--text-muted)", 10, "start")}
      `
    ),
    steps: [
      "Listen for `SIGTERM` (and `SIGINT` locally) when Kubernetes or Docker begins rolling out a new container.",
      "Flip readiness checks (`/healthz`) to `503` and call `server.close()` so no new TCP connections are accepted.",
      "Allow all in-flight HTTP requests to finish processing and return responses to clients.",
      "Inside `server.close()`'s callback, close database pools and Redis clients cleanly, then call `process.exit(0)` (with a `setTimeout` safety net before `SIGKILL`)."
    ],
    explanation:
      "Killing a server immediately on deploy is like locking the restaurant doors and turning off the lights while customers are still eating. Graceful shutdown puts up a 'Closed' sign at the entrance while letting seated diners finish their meals.\n\nWhen `SIGTERM` arrives, `server.close()` stops accepting new connections while keeping existing sockets open until their responses complete. Only after HTTP traffic drains do you close PostgreSQL pools and Redis connections—preventing 'pool already closed' errors mid-request—while an `.unref()`ed timeout ensures the process exits before Kubernetes sends `SIGKILL`.",
    keyTakeaway:
      "Always drain active HTTP requests via server.close() before closing database pools, backed by a force-exit timeout."
  }
];
