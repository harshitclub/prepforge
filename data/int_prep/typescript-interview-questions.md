# TypeScript Complete Learning & Interview Guide (150 Questions & Exercises)

A beginner-friendly, step-by-step TypeScript preparation guide tailored for **JavaScript & Node.js developers**. Designed so you **learn TypeScript from scratch while preparing for interviews**—covering why TypeScript exists, how `tsc` works, how to type Node.js/Express backends, hands-on coding exercises, type-error puzzles, and real-world scenarios.

---

## Table of Contents
- [Part 1: 50 Theoretical Interview Questions & Answers (Very Basics → Advanced)](#part-1-50-theoretical-interview-questions--answers-very-basics--advanced)
- [Part 2: 35 Type-Check & Output-Based Questions (Does It Compile? What's the Type?)](#part-2-35-type-check--output-based-questions-does-it-compile-whats-the-type)
- [Part 3: 40 Practical Coding & Learning Exercises (Basic → Advanced)](#part-3-40-practical-coding--learning-exercises-basic--advanced)
- [Part 4: 25 Real-World Scenario-Based Questions (Node.js & JS → TS)](#part-4-25-real-world-scenario-based-questions-nodejs--js--ts)

---

## Part 1: 50 Theoretical Interview Questions & Answers (Very Basics → Advanced)

### Section 1.1: Why TypeScript, Setup & Core Mental Model (Q1–Q12)

#### Q1. What is TypeScript, and why was it created when we already have JavaScript?
- **Concepts Used:** Static Typing, Compile-Time Safety, Superset of JS.
- **Answer:**
  TypeScript (TS) is a **statically typed superset of JavaScript** created by Microsoft that compiles (transpiles) down to plain JavaScript.
  - **Why it exists:** JavaScript is dynamically typed, so typos (`user.nmae`), wrong argument types, or `Cannot read properties of undefined` bugs only appear at **runtime** (often in production). TypeScript catches these bugs **at compile time (in your editor)** before the code ever runs, while giving you rock-solid autocomplete and safe refactoring across large Node.js/frontend codebases.

#### Q2. Does the browser or Node.js run TypeScript directly? How does TS execution work?
- **Concepts Used:** Transpilation (`tsc`), Type Erasure, Build Step vs. Runtime (`tsx`).
- **Answer:**
  Browsers do **not** run TypeScript; they only run JavaScript. The TypeScript compiler (`tsc`) checks types and then **erases all type annotations** to emit clean `.js` files.
  *(Note: Modern Node.js v22.6+ supports experimental `--experimental-strip-types`, and tools like `tsx` or `ts-node` compile-and-run `.ts` files seamlessly in development, while production builds usually compile to `dist/*.js`.)*

#### Q3. What is `tsconfig.json` and what are the most important compiler options?
- **Concepts Used:** Compiler Configuration, `strict` Mode, Module Resolution.
- **Answer:**
  `tsconfig.json` configures how `tsc` type-checks and emits JS. Key options:
  - `"strict": true` — Enables all core safety checks (`strictNullChecks`, `noImplicitAny`, etc.). Always turn this on!
  - `"target": "ES2022"` — The JS syntax version to output.
  - `"module": "NodeNext"` / `"ESNext"` — How `import`/`export` compiles.
  - `"rootDir": "src"` & `"outDir": "dist"` — Source vs. compiled output folders.
  - `"noUncheckedIndexedAccess": true` — Makes `arr[0]` or `obj[key]` include `undefined` so you don't crash on missing keys.
  - `"skipLibCheck": true` — Skips type-checking inside `node_modules` for faster builds.

#### Q4. What is the difference between Type Annotation and Type Inference?
- **Concepts Used:** Explicit Types, Implicit Inference, Best Practices.
- **Answer:**
  - **Type Annotation:** You explicitly write the type: `let age: number = 25;`.
  - **Type Inference:** TypeScript automatically deduces the type from the value: `let age = 25;` (inferred as `number`).
  - *Best Practice:* Rely on inference for local variables and return values when obvious, and **always** annotate function parameters, API boundaries, and empty arrays (`const ids: string[] = []`).

#### Q5. What is Structural Typing (Duck Typing) vs. Nominal Typing?
- **Concepts Used:** Type Compatibility, Shape-Based Matching.
- **Answer:**
  Java/C# use **Nominal Typing** (two classes with identical fields are incompatible unless they share a name/interface). TypeScript uses **Structural Typing**: if two types have the **same shape (properties and types)**, they are compatible—even if they have different names!
  ```ts
  interface Point { x: number; y: number; }
  function logPoint(p: Point) { console.log(p.x, p.y); }
  logPoint({ x: 10, y: 20 }); // Works! No "implements Point" needed.
  ```

#### Q6. Explain the difference between `any`, `unknown`, `void`, and `never`.
- **Concepts Used:** Top Types, Bottom Type, Type Safety.
- **Answer:**
  - **`any`:** Disables type checking completely (escape hatch). Unsafe—allows calling any method without errors.
  - **`unknown`:** The **type-safe** counterpart of `any`. You can assign anything to `unknown`, but you **cannot** use it until you narrow its type (`typeof x === "string"`). Always prefer `unknown` over `any` for `JSON.parse()` or `catch (err)`.
  - **`void`:** Used for functions that don't return a meaningful value (implicitly returns `undefined`).
  - **`never`:** Represents values that **never occur**—functions that always throw an error or run an infinite loop, or unreachable branches in exhaustive `switch` checks.

#### Q7. What are `strictNullChecks` and `noImplicitAny`?
- **Concepts Used:** Compiler Safety Flags, Nullability.
- **Answer:**
  - **`strictNullChecks`:** Prevents assigning `null` or `undefined` to variables of type `string`/`number` unless explicitly allowed (`string | null`). Eliminates most "Cannot read property of undefined" errors.
  - **`noImplicitAny`:** Throws a compile error if TS cannot infer a type (e.g., an untyped function parameter `function add(a, b)`) instead of silently falling back to `any`.

#### Q8. How do you type Arrays and Tuples in TypeScript?
- **Concepts Used:** `T[]`, `Array<T>`, Fixed-Length Tuples, `readonly`.
- **Answer:**
  - **Arrays:** `number[]` or `Array<number>` (arbitrary length, same element type).
  - **Tuples:** Fixed-length arrays where each position has a specific type: `type Entry = [string, number];` (e.g., `["age", 25]`, or React's `[state, setState]`).
  - Use `readonly number[]` to prevent `.push()` or index mutation.

#### Q9. What are Union (`|`) and Intersection (`&`) types?
- **Concepts Used:** Algebraic Data Types, Combining Types.
- **Answer:**
  - **Union (`A | B`):** A value can be **either** `A` **or** `B` (e.g., `type ID = string | number;`). You can only access properties common to both until you narrow.
  - **Intersection (`A & B`):** Combines `A` **and** `B` into one type that has **all** properties of both (e.g., `type AdminUser = User & { role: "admin" }`).

#### Q10. What are Literal Types and `as const` assertions?
- **Concepts Used:** Exact Value Types, Immutability, Type Narrowing.
- **Answer:**
  - **Literal Types:** Restrict a variable to exact values: `type Status = "pending" | "paid" | "failed";`.
  - **`as const`:** Freezes an object/array at the type level—making all properties `readonly` and narrowing values to their exact literals (`const roles = ["admin", "user"] as const;` → `readonly ["admin", "user"]` instead of `string[]`).

#### Q11. What is Type Assertion (`as`) vs. the Non-Null Assertion (`!`)? When are they dangerous?
- **Concepts Used:** Type Overrides, Runtime Risk, `satisfies`.
- **Answer:**
  - `val as User` tells TS "trust me, treat `val` as `User`". It performs **zero runtime conversion or validation**—if you're wrong, your app crashes at runtime.
  - `user!.name` tells TS `user` is not `null`/`undefined`. Avoid `!` and `as` where possible; prefer proper type guards or `zod` validation.

#### Q12. What is the `satisfies` operator (TS 4.9+)?
- **Concepts Used:** Type Validation Without Widening.
- **Answer:**
  `const cfg = { port: 3000, env: "prod" } satisfies Record<string, string | number>;`
  `satisfies` checks that `cfg` matches `Record<string, string | number>` **while preserving the exact inferred literal types** (`cfg.port` stays `number`, `cfg.env` stays `"prod"`—unlike `: Record<...>`, which would widen `cfg.port` to `string | number`).

---

### Section 1.2: Interfaces, Types, Functions & Narrowing (Q13–Q26)

#### Q13. What is the difference between `interface` and `type`? Which should you use?
- **Concepts Used:** Type Aliases, Declaration Merging, Extensibility.
- **Answer:**
  - **`interface`:** Best for object shapes and class contracts; supports `extends` and **declaration merging** (declaring `interface Request` twice merges them—used in Express).
  - **`type`:** Can represent **anything**—primitives, unions (`A | B`), tuples, mapped types, conditional types—and uses `&` for intersections. Does **not** merge.
  - *Rule of thumb:* Use `type` for unions/utilities/general aliases, and `interface` for extensible public API object contracts (or stick consistently to `type` unless merging is needed).

#### Q14. What is Declaration Merging?
- **Concepts Used:** `interface` Merging, Module Augmentation (Express `req.user`).
- **Answer:**
  If you define two `interface`s with the same name in the same scope, TypeScript merges their properties into one. This is how you extend third-party types in Node.js (e.g., adding `user?: AuthUser` to Express's `Request` interface).

#### Q15. How do you type Optional Properties (`?`), `readonly` Properties, and Index Signatures?
- **Concepts Used:** Object Modifiers, Dynamic Keys.
- **Answer:**
  ```ts
  interface User {
    readonly id: string;            // Cannot be reassigned
    name: string;
    bio?: string;                   // string | undefined
    [metaKey: string]: unknown;     // Index signature for extra dynamic keys
  }
  ```

#### Q16. How do you type Functions, Optional/Default Parameters, and Rest Parameters?
- **Concepts Used:** Function Signatures, Callbacks, `void` vs `Promise<void>`.
- **Answer:**
  ```ts
  type MathOp = (a: number, b?: number) => number;
  function sum(initial: number, ...nums: number[]): number {
    return nums.reduce((acc, n) => acc + n, initial);
  }
  async function fetchUser(id: string): Promise<User> { ... }
  ```

#### Q17. What are Function Overloads in TypeScript?
- **Concepts Used:** Multiple Call Signatures, Implementation Signature.
- **Answer:**
  Overloads let a single function accept different combinations of parameter types and return different exact types:
  ```ts
  function parse(input: string): number;
  function parse(input: number): string;
  function parse(input: string | number): number | string {
    return typeof input === "string" ? Number(input) : String(input);
  }
  ```

#### Q18. What is Type Narrowing and what are the built-in ways to narrow types?
- **Concepts Used:** Control Flow Analysis, `typeof`, `instanceof`, `in`, Equality Checks.
- **Answer:**
  Type Narrowing is TS automatically refining a broad type (like `string | number`) into a specific type inside an `if`/`switch` block:
  1. `typeof x === "string"` (primitives)
  2. `err instanceof Error` (class instances)
  3. `"role" in user` (property existence)
  4. Truthiness (`if (user)`) or equality (`if (x === null)`)

#### Q19. What are Custom Type Guards (`param is Type`)?
- **Concepts Used:** Type Predicates, Runtime Validation + Compile-Time Narrowing.
- **Answer:**
  A function returning `val is User` tells TypeScript that if the function returns `true`, `val` is guaranteed to be `User`:
  ```ts
  function isError(err: unknown): err is Error {
    return err instanceof Error;
  }
  ```

#### Q20. What are Assertion Functions (`asserts x is Type`)?
- **Concepts Used:** `asserts` Keyword, Throwing Guards.
- **Answer:**
  Assertion functions narrow types by **throwing** if a condition fails, so everything after the call has the narrowed type:
  ```ts
  function assertDefined<T>(val: T | null | undefined): asserts val is T {
    if (val == null) throw new Error("Expected value to be defined");
  }
  ```

#### Q21. What is a Discriminated Union (Tagged Union) and why is it a superpower in TS?
- **Concepts Used:** Literal Tag Property, Exhaustiveness Checking, `never`.
- **Answer:**
  A Discriminated Union is a union of object types sharing a common literal **tag** property (e.g., `status` or `kind`). Switching on the tag narrows all other fields automatically:
  ```ts
  type ApiResult<T> =
    | { ok: true; data: T }
    | { ok: false; error: string };
  ```
  Adding a `default: const _exhaustive: never = res;` check guarantees a compile error if you ever add a new variant and forget to handle it!

#### Q22. What are `enum`s in TypeScript, and why do many TS developers prefer `as const` unions instead?
- **Concepts Used:** Numeric vs. String Enums, Runtime Code Generation, Tree Shaking.
- **Answer:**
  - `enum` is one of the few TS features that emits **actual runtime JS code** (an object, and numeric enums even emit reverse mappings).
  - Numeric enums are unsafe (any number is assignable to a numeric enum in older TS, and `0` is falsy).
  - **Modern best practice:** Use a `const` object `as const` + a derived union type:
    ```ts
    const Role = { ADMIN: "ADMIN", USER: "USER" } as const;
    type Role = (typeof Role)[keyof typeof Role]; // "ADMIN" | "USER"
    ```

#### Q23. How do `keyof` and `typeof` (in type position) work?
- **Concepts Used:** Index Type Query (`keyof`), Type Query (`typeof`).
- **Answer:**
  - `keyof User` produces a union of `User`'s keys (`"id" | "name" | "email"`).
  - `typeof myObj` (inside a type position) extracts the TypeScript type of an existing runtime JS variable/object.

#### Q24. What are Indexed Access Types (`T[K]`)?
- **Concepts Used:** Type Lookups, DRY Types.
- **Answer:**
  `User["id"]` looks up the type of the `id` property on `User` (e.g., `string`), and `User[keyof User]` gives a union of all property value types.

#### Q25. How do Classes work in TypeScript (`public`, `private`, `protected`, `readonly`, `abstract`)?
- **Concepts Used:** Access Modifiers, Parameter Properties, `implements`.
- **Answer:**
  - `public` (default), `private` (compile-time only; prefer JS `#field` for runtime privacy), `protected` (class + subclasses).
  - **Parameter properties:** `constructor(private readonly db: Pool) {}` declares and assigns `this.db` in one line.
  - `abstract class` cannot be instantiated directly and can define `abstract` methods subclasses must implement.
  - `class Repo implements IRepo` enforces that `Repo` satisfies `IRepo`'s contract.

#### Q26. What is the difference between `private` (TS) and `#field` (JS)?
- **Concepts Used:** Compile-Time Erasure vs. Runtime Encapsulation.
- **Answer:**
  TS `private` disappears after compilation (accessible via `(obj as any).secret` at runtime). JS `#secret` is enforced by V8/JS itself at runtime and is completely inaccessible outside the class.

---

### Section 1.3: Generics & Built-in Utility Types (Q27–Q40)

#### Q27. What are Generics (`<T>`) and why do we need them?
- **Concepts Used:** Type Parameters, Reusability Without Losing Type Safety.
- **Answer:**
  Generics let you write reusable functions, classes, and types that work with **any** type while preserving exact type relationships (unlike `any`, which throws away type info):
  ```ts
  function first<T>(arr: T[]): T | undefined { return arr[0]; }
  const n = first([1, 2, 3]); // inferred as number | undefined
  ```

#### Q28. What are Generic Constraints (`<T extends ...>`)?
- **Concepts Used:** Bounded Polymorphism, `extends keyof T`.
- **Answer:**
  Constraints restrict what types `T` can be:
  ```ts
  function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
  }
  ```
  Here `K` is constrained to valid keys of `T`, preventing typos at compile time.

#### Q29. Explain `Partial<T>`, `Required<T>`, and `Readonly<T>`.
- **Concepts Used:** Mapped Utility Types.
- **Answer:**
  - `Partial<T>`: Makes all properties optional (great for `PATCH /users/:id` update payloads).
  - `Required<T>`: Makes all optional properties required.
  - `Readonly<T>`: Marks all top-level properties `readonly`.

#### Q30. Explain `Pick<T, K>` and `Omit<T, K>`.
- **Concepts Used:** Object Subset Selection/Exclusion.
- **Answer:**
  - `Pick<User, "id" | "email">`: Creates a type with **only** `id` and `email`.
  - `Omit<User, "passwordHash">`: Creates a type with everything **except** `passwordHash` (essential for API response DTOs!).

#### Q31. Explain `Record<K, V>`.
- **Concepts Used:** Dictionary / Map Object Typing.
- **Answer:**
  `Record<K, V>` creates an object type with keys of type `K` and values of type `V` (e.g., `Record<string, number>` or `Record<"pending" | "paid", number>`).

#### Q32. Explain `Exclude<T, U>` and `Extract<T, U>` vs. `Omit` / `Pick`.
- **Concepts Used:** Union Filtering vs. Object Key Filtering.
- **Answer:**
  - `Pick` / `Omit` work on **object properties**.
  - `Exclude<Union, U>` removes union members assignable to `U` (`Exclude<"a" | "b" | "c", "a">` → `"b" | "c"`).
  - `Extract<Union, U>` keeps only union members assignable to `U`.
  - `NonNullable<T>` removes `null` and `undefined` from a union.

#### Q33. Explain `ReturnType<T>`, `Parameters<T>`, and `Awaited<T>`.
- **Concepts Used:** Function & Promise Introspection Utilities.
- **Answer:**
  - `ReturnType<typeof createUser>` extracts the return type of `createUser`.
  - `Parameters<typeof createUser>` extracts its parameter types as a tuple.
  - `Awaited<ReturnType<typeof fetchUser>>` unwraps `Promise<User>` (even nested promises) into `User`.

#### Q34. What is Covariance vs. Contravariance in TypeScript (simplified)?
- **Concepts Used:** Function Parameter Types, Return Types, `strictFunctionTypes`.
- **Answer:**
  - **Covariant (Outputs / Return types):** A function returning `Dog` can be used where a function returning `Animal` is expected (`Dog` is narrower than `Animal`).
  - **Contravariant (Inputs / Parameters):** A callback accepting `Animal` can be passed where a callback accepting `Dog` is expected (because it can safely handle any `Dog`), whereas a callback requiring `Dog` cannot handle any arbitrary `Animal`.

#### Q35. What are Conditional Types (`T extends U ? X : Y`)?
- **Concepts Used:** Type-Level Branching, Distributivity.
- **Answer:**
  Conditional types choose a type based on a condition:
  `type IsString<T> = T extends string ? true : false;`
  When `T` is a naked union (`"a" | 1`), conditional types **distribute** over each member: `IsString<"a" | 1>` → `true | false` (`boolean`). Wrap in tuples `[T] extends [U]` to disable distribution.

#### Q36. What is the `infer` keyword in TypeScript?
- **Concepts Used:** Pattern Matching in Conditional Types.
- **Answer:**
  `infer` declares a temporary type variable inside a conditional type's `extends` clause to extract a nested type (e.g., how `ReturnType` and `Awaited` are built):
  ```ts
  type UnwrapArray<T> = T extends (infer Item)[] ? Item : T;
  ```

#### Q37. What are Mapped Types (`[K in keyof T]`)?
- **Concepts Used:** Transforming Object Types, Key Remapping (`as`).
- **Answer:**
  Mapped types iterate over keys to produce new object types (this is how `Partial`, `Readonly`, and `Pick` are implemented):
  ```ts
  type Nullable<T> = { [K in keyof T]: T[K] | null };
  ```

#### Q38. What are Template Literal Types?
- **Concepts Used:** String Manipulation at Type Level (`Uppercase`, `Capitalize`).
- **Answer:**
  Just like JS template strings, TS lets you build string union types:
  ```ts
  type HttpMethod = "GET" | "POST";
  type Route = `/${string}`;
  type EventName<T extends string> = `on${Capitalize<T>}`; // e.g., "onClick"
  ```

#### Q39. What are Declaration Files (`.d.ts`) and `@types/*` packages?
- **Concepts Used:** Ambient Declarations, DefinitelyTyped, JS Interop.
- **Answer:**
  `.d.ts` files contain **only type definitions** (no runtime JS). When you install a JS library in Node.js (like `express`), you install `@types/express` from DefinitelyTyped so TypeScript knows its types.

#### Q40. What is `declare` used for (`declare module`, `declare global`)?
- **Concepts Used:** Ambient Contexts, Global Augmentation.
- **Answer:**
  `declare` tells TypeScript "this variable/module exists at runtime (injected by Node, bundler, or another script), trust its type without emitting JS."

---

### Section 1.4: TypeScript in Node.js & Production Ecosystems (Q41–Q50)

#### Q41. How do you safely type `JSON.parse()` or external `fetch()` responses in TypeScript?
- **Concepts Used:** `unknown`, Runtime Validation (`zod`), Type Narrowing.
- **Answer:**
  `JSON.parse()` returns `any` (and `res.json()` returns `Promise<any>`). Never trust external data with `as User` alone—parse it through a **runtime schema validator** like **`zod`**:
  ```ts
  const UserSchema = z.object({ id: z.string(), age: z.number() });
  type User = z.infer<typeof UserSchema>; // Single source of truth!
  const user = UserSchema.parse(await res.json());
  ```

#### Q42. How do you type `catch (err)` blocks properly in TypeScript?
- **Concepts Used:** `useUnknownInCatchVariables` (TS 4.4+ default in `strict`), `instanceof`.
- **Answer:**
  In strict TS, `err` in `catch (err)` is typed as **`unknown`** (because in JS anything can be thrown: strings, objects, `Error`). Narrow it before accessing `.message`:
  ```ts
  catch (err) {
    const message = err instanceof Error ? err.message : String(err);
  }
  ```

#### Q43. How do you type `process.env` in a Node.js backend?
- **Concepts Used:** Environment Validation, `z.infer`, Fail-Fast Startup.
- **Answer:**
  By default `process.env.PORT` is `string | undefined`. Validate `process.env` once at startup with `zod` and export a typed `env` object (`env.PORT` is `number`, `env.DATABASE_URL` is `string`).

#### Q44. How do you type Express `Request`, `Response`, and custom properties like `req.user`?
- **Concepts Used:** Generic Express Types, Module Augmentation (`declare global`).
- **Answer:**
  1. Use Express generics: `Request<Params, ResBody, ReqBody, Query>`.
  2. For `req.user` attached by auth middleware, augment `Express.Request` in `src/types/express.d.ts`:
     ```ts
     declare global {
       namespace Express {
         interface Request {
           user?: { id: string; role: "admin" | "user" };
         }
       }
     }
     export {};
     ```

#### Q45. What is the difference between `import type { User } from "./types"` and `import { User } from "./types"`?
- **Concepts Used:** Type-Only Imports, `isolatedModules`, Tree Shaking.
- **Answer:**
  `import type` guarantees the import is **completely erased** in compiled JS, preventing circular runtime dependencies and keeping `isolatedModules` / bundlers happy.

#### Q46. What does `"isolatedModules": true` do and why do Vite, esbuild, and `tsx` require it?
- **Concepts Used:** Single-File Transpilation, `esbuild` / `swc`.
- **Answer:**
  Fast transpilers (`esbuild`, `tsx`, `swc`) compile each `.ts` file independently without analyzing the whole project graph. `"isolatedModules": true` warns if you write code that requires cross-file type info to compile (e.g., re-exporting a type without `export type`, or `const enum`).

#### Q47. What is `noUncheckedIndexedAccess` and why is it critical for backend reliability?
- **Concepts Used:** Index Safety, Preventing `undefined` Runtime Crashes.
- **Answer:**
  Normally, `const arr = ["a"]; const x = arr[5];` is typed as `string` even though `arr[5]` is `undefined`! Enabling `"noUncheckedIndexedAccess": true` types `arr[5]` and `record[key]` as `string | undefined`, forcing you to check before calling `.toUpperCase()`.

#### Q48. What is a Branded (Opaque) Type and when is it useful in Node.js backends?
- **Concepts Used:** Nominal Typing Simulation, Domain Safety (`UserId` vs `AccountId`).
- **Answer:**
  In structural typing, `userId: string` and `accountId: string` can be accidentally swapped in `transfer(fromAccountId, toAccountId)`. **Branded types** prevent this at zero runtime cost:
  ```ts
  type Brand<T, B> = T & { readonly __brand: B };
  type UserId = Brand<string, "UserId">;
  type AccountId = Brand<string, "AccountId">;
  ```

#### Q49. How do `tsc --noEmit` and `tsx` / `esbuild` work together in modern Node.js projects?
- **Concepts Used:** Type-Checking vs. Transpilation Separation.
- **Answer:**
  Tools like `tsx` and `esbuild` strip types super fast but **do not type-check**. Run `tsc --noEmit` in CI / `npm run typecheck` to verify all types, and use `tsx` (dev) or `tsc` / `tsup` (prod) to run/build JS.

#### Q50. What are Triple-Slash Directives (`/// <reference ... />`) and when do you still see them?
- **Concepts Used:** Ambient Type References, Next.js / Vite `env.d.ts`.
- **Answer:**
  A special comment like `/// <reference types="vite/client" />` tells TS to include a package's global type definitions without a runtime `import`. Rarely written manually today except in `env.d.ts` files.

---

## Part 2: 35 Type-Check & Output-Based Questions (Does It Compile? What's the Type?)

### Section 2.1: Inference, Literals & Structural Typing (Q1–Q15)

#### Q1.
```ts
let a = "hello";
const b = "hello";
// What are the inferred types of `a` and `b`?
```
- **Concepts Used:** Type Widening (`let` vs. `const`), Literal Types.
- **Result:** `a` is `string`; `b` is `"hello"` (literal type).
- **Explanation:** Because `let a` can be reassigned, TS widens it to `string`. `const b` cannot be reassigned, so TS narrows it to the exact literal `"hello"`.

#### Q2.
```ts
const user = { name: "Alice", role: "admin" };
function setRole(role: "admin" | "user") {}
setRole(user.role);
```
- **Concepts Used:** Object Property Widening, `as const`.
- **Result:** **Compile Error** — `Argument of type 'string' is not assignable to parameter of type '"admin" | "user"'`.
- **Explanation:** Even though `user` is `const`, its properties are mutable, so `user.role` is inferred as `string`. Fix with `role: "admin" as const` or `const user = { ... } as const`.

#### Q3.
```ts
interface User { name: string; }
const u1 = { name: "Bob", age: 30 };
const a: User = u1;                 // Line A
const b: User = { name: "Bob", age: 30 }; // Line B
```
- **Concepts Used:** Structural Typing vs. Excess Property Checking.
- **Result:** Line A **compiles**; Line B throws **Compile Error** (`'age' does not exist in type 'User'`).
- **Explanation:** Fresh object literals undergo strict **Excess Property Checking** to catch typos. Assigning an existing variable (`u1`) only checks structural compatibility (`u1` has `name: string`).

#### Q4.
```ts
let x: any = 10;
let y: unknown = 10;
x.toUpperCase(); // Line A
y.toUpperCase(); // Line B
```
- **Concepts Used:** `any` vs. `unknown`.
- **Result:** Line A **compiles** (and crashes at runtime!); Line B throws **Compile Error** (`'y' is of type 'unknown'`).
- **Explanation:** `unknown` forces you to narrow (`if (typeof y === "string")`) before calling methods.

#### Q5.
```ts
const ids = [];
ids.push(1);
ids.push("a");
```
- **Concepts Used:** Evolving `any[]` Inference, `noImplicitAny`.
- **Result:** In `strict: true`, works as an evolving array inside the same scope (`(string | number)[]`), OR if returned/exported without values, errors under `noImplicitAny` (`Variable 'ids' implicitly has type 'any[]'`).
- **Explanation:** Always annotate empty arrays explicitly: `const ids: number[] = [];`.

#### Q6.
```ts
function logId(id: string | number) {
  console.log(id.toUpperCase());
}
```
- **Concepts Used:** Union Type Common Property Rule.
- **Result:** **Compile Error** — `Property 'toUpperCase' does not exist on type 'string | number'`.
- **Explanation:** You can only call methods shared by **all** members of a union unless you narrow first (`if (typeof id === "string")`).

#### Q7.
```ts
type A = { name: string };
type B = { age: number };
type C = A & B;
const c: C = { name: "Sam" };
```
- **Concepts Used:** Intersection Types (`&`).
- **Result:** **Compile Error** — `Property 'age' is missing in type '{ name: string }'`.
- **Explanation:** An intersection `A & B` requires **every** property from both `A` and `B`.

#### Q8.
```ts
type Impossible = string & number;
```
- **Concepts Used:** Intersection of Disjoint Primitives, `never`.
- **Result:** `Impossible` resolves to **`never`**.
- **Explanation:** No value can simultaneously be both a `string` and a `number`.

#### Q9.
```ts
interface Box { width: number; }
interface Box { height: number; }
const box: Box = { width: 10 };
```
- **Concepts Used:** Interface Declaration Merging.
- **Result:** **Compile Error** — `Property 'height' is missing`.
- **Explanation:** Both `Box` declarations merge into `{ width: number; height: number }`.

#### Q10.
```ts
const arr = [1, 2, 3] as const;
arr.push(4);
```
- **Concepts Used:** `as const` Readonly Tuple.
- **Result:** **Compile Error** — `Property 'push' does not exist on type 'readonly [1, 2, 3]'`.
- **Explanation:** `as const` turns arrays into `readonly` tuples, removing mutating methods like `push`/`pop`.

#### Q11.
```ts
const routes = {
  home: "/",
  users: "/users",
} satisfies Record<string, `/${string}`>;

const homePath = routes.home; // What is the type of `homePath`?
```
- **Concepts Used:** `satisfies` Operator, Template Literal Types.
- **Result:** Compiles! `homePath` has type **`string`** (or `"/"` if `as const satisfies ...` is used).
- **Explanation:** `satisfies` validates that every value starts with `/` without widening `routes` to `Record<string, ...>` (so `routes.nonExistent` is still a compile error!).

#### Q12.
```ts
function greet(name?: string) {
  return name.toUpperCase();
}
```
- **Concepts Used:** Optional Parameter (`string | undefined`), `strictNullChecks`.
- **Result:** **Compile Error** — `'name' is possibly 'undefined'`.
- **Explanation:** Optional parameters automatically include `| undefined`. Use `name?.toUpperCase()` or a default parameter `name = "Guest"`.

#### Q13.
```ts
type User = { id: number; name: string };
type UserKeys = keyof User;
// What is UserKeys?
```
- **Concepts Used:** `keyof` Operator.
- **Result:** `"id" | "name"`.
- **Explanation:** `keyof` produces a union of all public property keys of `User`.

#### Q14.
```ts
enum Status {
  Pending,
  Done,
}
console.log(Status.Pending, Status[0]);
```
- **Concepts Used:** Numeric Enum Auto-Increment & Reverse Mapping.
- **Result:** Compiles and outputs **`0 "Pending"`**.
- **Explanation:** Numeric enums start at `0` and generate reverse lookups (`Status[0] === "Pending"`), which also means `enum` emits a runtime JS object.

#### Q15.
```ts
function fail(msg: string): never {
  throw new Error(msg);
}
const x: number = fail("boom");
```
- **Concepts Used:** `never` Assignability (Bottom Type).
- **Result:** **Compiles!**
- **Explanation:** `never` is assignable to **every** type (because execution never actually produces a value to assign).

---

### Section 2.2: Narrowing, Generics, Utility & Advanced Types (Q16–Q35)

#### Q16.
```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(s: Shape) {
  if (s.kind === "circle") return Math.PI * s.radius ** 2;
  return s.side ** 2;
}
```
- **Concepts Used:** Discriminated Union, Control Flow Narrowing.
- **Result:** **Compiles!** In the `return s.side ** 2` line, `s` is narrowed to `{ kind: "square"; side: number }`.
- **Explanation:** Checking the common literal tag `s.kind` narrows the union automatically.

#### Q17.
```ts
function printLength<T>(item: T) {
  return item.length;
}
```
- **Concepts Used:** Unconstrained Generic `T`.
- **Result:** **Compile Error** — `Property 'length' does not exist on type 'T'`.
- **Explanation:** `T` could be `number` or `boolean`. Add a constraint: `function printLength<T extends { length: number }>(item: T)`.

#### Q18.
```ts
function identity<T>(x: T): T { return x; }
const a = identity("hello");
const b = identity<string>("hello");
// What are the types of `a` and `b`?
```
- **Concepts Used:** Generic Type Argument Inference vs. Explicit Type Argument.
- **Result:** `a` is `"hello"` (literal!); `b` is `string`.
- **Explanation:** When TS infers `T` from a literal passed directly, it narrows `a` to `"hello"`; explicitly passing `<string>` fixes `T` to `string`.

#### Q19.
```ts
type User = { id: string; name: string; passwordHash: string };
type PublicUser = Omit<User, "passwordHash">;
const u: PublicUser = { id: "1", name: "Ana", passwordHash: "xyz" };
```
- **Concepts Used:** `Omit<T, K>`, Excess Property Checking.
- **Result:** **Compile Error** — `'passwordHash' does not exist in type 'PublicUser'`.
- **Explanation:** `Omit` removed `passwordHash` from the allowed keys.

#### Q20.
```ts
async function getNum() {
  return 42;
}
type R1 = ReturnType<typeof getNum>;
type R2 = Awaited<ReturnType<typeof getNum>>;
```
- **Concepts Used:** `ReturnType`, `Awaited`, `async` Function Return Type.
- **Result:** `R1` is `Promise<number>`; `R2` is `number`.
- **Explanation:** `async` functions always return a `Promise`, and `Awaited<T>` unwraps it.

#### Q21.
```ts
const obj = { a: 1, b: "hi" };
function getVal(key: string) {
  return obj[key];
}
```
- **Concepts Used:** Indexing Object With Plain `string` vs. `keyof typeof obj`.
- **Result:** **Compile Error** (under `strict`) — `Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{ a: number; b: string }'`.
- **Explanation:** `key` could be `"anything"`. Fix by typing `key: keyof typeof obj`.

#### Q22.
```ts
type ToArray<T> = T extends any ? T[] : never;
type Result = ToArray<string | number>;
```
- **Concepts Used:** Distributive Conditional Types.
- **Result:** `Result` is **`string[] | number[]`** (NOT `(string | number)[]`!).
- **Explanation:** Because `T` is a naked type parameter over a union, TS distributes `ToArray` over `string` and `number` separately. (Use `[T] extends [any]` to get `(string | number)[]`.)

#### Q23.
```ts
type NonDist<T> = [T] extends [any] ? T[] : never;
type Result = NonDist<string | number>;
```
- **Concepts Used:** Disabling Conditional Type Distribution With Tuples.
- **Result:** `Result` is **`(string | number)[]`**.
- **Explanation:** Wrapping `T` in `[T]` prevents distribution over the union.

#### Q24.
```ts
class Service {
  constructor(private readonly name: string) {}
}
const s = new Service("Auth");
console.log(s.name);         // Line A (TS compile)
console.log((s as any).name); // Line B (JS runtime)
```
- **Concepts Used:** TS `private` Parameter Property, Compile-Time Erasure.
- **Result:** Line A throws **Compile Error** (`Property 'name' is private`); Line B compiles and logs **`"Auth"`** at runtime.
- **Explanation:** TS `private` only checks at compile time; `#name` is needed for true runtime privacy.

#### Q25.
```ts
try {
  throw "something went wrong";
} catch (err) {
  console.log(err.message);
}
```
- **Concepts Used:** `catch (err)` Typed as `unknown` in Strict Mode.
- **Result:** **Compile Error** — `'err' is of type 'unknown'`.
- **Explanation:** Narrow first: `if (err instanceof Error) console.log(err.message);`.

#### Q26.
```ts
type EventMap = {
  login: { userId: string };
  logout: void;
};
function emit<K extends keyof EventMap>(event: K, payload: EventMap[K]) {}
emit("login", { userId: "42" }); // Line A
emit("login", { userId: 42 });   // Line B
```
- **Concepts Used:** Generic `K extends keyof T`, Indexed Access `T[K]`.
- **Result:** Line A **compiles**; Line B throws **Compile Error** (`Type 'number' is not assignable to type 'string'`).
- **Explanation:** `K` is inferred as `"login"`, so `payload` is automatically typed as `EventMap["login"]`.

#### Q27.
```ts
const scores: Record<string, number> = { alice: 10 };
// With "noUncheckedIndexedAccess": true
const bobScore = scores["bob"];
console.log(bobScore.toFixed(2));
```
- **Concepts Used:** `noUncheckedIndexedAccess`.
- **Result:** **Compile Error** — `'bobScore' is possibly 'undefined'`.
- **Explanation:** `noUncheckedIndexedAccess` types `scores["bob"]` as `number | undefined`, preventing a runtime `TypeError`!

#### Q28.
```ts
type Foo<T> = T extends Promise<infer U> ? U : T;
type A = Foo<Promise<string>>;
type B = Foo<number>;
```
- **Concepts Used:** Conditional Types + `infer`.
- **Result:** `A` is **`string`**; `B` is **`number`**.
- **Explanation:** `infer U` extracts the inner type `string` when `T` matches `Promise<...>`.

#### Q29.
```ts
function isString(val: unknown): val is string {
  return typeof val === "string";
}
const input: unknown = "hello";
if (isString(input)) {
  console.log(input.toUpperCase());
}
```
- **Concepts Used:** Custom Type Predicate (`val is string`).
- **Result:** **Compiles** and logs **`"HELLO"`**.
- **Explanation:** Inside the `if` block, `input` is narrowed from `unknown` to `string`.

#### Q30.
```ts
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };
function getOrder(id: OrderId) {}
const uid = "u_1" as UserId;
getOrder(uid);
```
- **Concepts Used:** Branded Types (Simulating Nominal Typing).
- **Result:** **Compile Error** — `Type '"UserId"' is not assignable to type '"OrderId"'`.
- **Explanation:** Even though both are strings at runtime, the `__brand` property prevents accidentally passing a `UserId` where an `OrderId` is expected.

#### Q31.
```ts
type Method = "GET" | "POST";
type Endpoint = `/${"users" | "orders"}`;
type RouteKey = `${Method} ${Endpoint}`;
// How many string literals are in RouteKey?
```
- **Concepts Used:** Template Literal Types, Cartesian Product of Unions.
- **Result:** **4 literals:** `"GET /users" | "GET /orders" | "POST /users" | "POST /orders"`.
- **Explanation:** Template literal types expand unions into all combinations.

#### Q32.
```ts
interface Base {
  id: string;
}
type Derived = Partial<Base>;
const d: Derived = {};
```
- **Concepts Used:** `Partial<T>`.
- **Result:** **Compiles!** `Derived` is `{ id?: string | undefined }`.
- **Explanation:** `Partial` makes all properties optional, so `{}` is valid.

#### Q33.
```ts
function add(a: number, b: number): number;
function add(a: string, b: string): string;
function add(a: any, b: any): any { return a + b; }

add(1, "2");
```
- **Concepts Used:** Function Overloads (Implementation Signature Is Hidden From Callers).
- **Result:** **Compile Error** — `No overload matches this call`.
- **Explanation:** Callers can **only** call the public overload signatures (`(number, number)` or `(string, string)`), never the implementation signature `(any, any)`.

#### Q34.
```ts
type ReadOnlyUser = { readonly name: string; address: { city: string } };
const u: ReadOnlyUser = { name: "Sam", address: { city: "Delhi" } };
u.name = "Max";        // Line A
u.address.city = "Noida"; // Line B
```
- **Concepts Used:** Shallow `readonly` Modifier.
- **Result:** Line A throws **Compile Error**; Line B **compiles**!
- **Explanation:** `readonly` is shallow, just like `Object.freeze()`. Nested `address.city` remains mutable unless you use a recursive `DeepReadonly<T>`.

#### Q35.
```ts
// File: utils.ts
export interface Config { port: number; }
// File: index.ts
import { Config } from "./utils";
// What appears in compiled index.js?
```
- **Concepts Used:** Type Erasure in Compiled JS.
- **Result:** `index.js` is **completely empty** (no `import` or `Config` in JS output).
- **Explanation:** Interfaces exist only at compile time; TS elides type-only imports from emitted JS automatically.

---

## Part 3: 40 Practical Coding & Learning Exercises (Basic → Advanced)

> **How to practice:** Create a small scratch folder (`npm init -y && npm i -D typescript @types/node tsx && npx tsc --init`), copy each exercise, and run `npx tsc --noEmit` to verify types!

### Section 3.1: TS Basics & Everyday Node.js Typing Exercises (Q1–Q15)

#### Q1. Exercise: Type a basic `formatCurrency(amountInMinorUnits, currency)` function.
- **Concepts Used:** Parameter Annotations, Literal Union Types, Default Parameters, Return Type.
```ts
type Currency = "INR" | "USD" | "EUR";

function formatCurrency(amountMinor: number, currency: Currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amountMinor / 100);
}
```

#### Q2. Exercise: Create `User` and `PublicUser` types (stripping `passwordHash`) and a `toPublicUser` mapper.
- **Concepts Used:** `interface`, `Omit<T, K>`, Destructuring.
```ts
interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}
type PublicUser = Omit<User, "passwordHash">;

function toPublicUser({ passwordHash: _, ...safe }: User): PublicUser {
  return safe;
}
```

#### Q3. Exercise: Type a `PATCH` update function using `Partial<T>` while forbidding `id` updates.
- **Concepts Used:** `Partial<T>`, `Omit<T, K>`.
```ts
type UserUpdateDto = Partial<Omit<User, "id" | "createdAt">>;

function updateUser(id: string, patch: UserUpdateDto): void {
  // Update only provided fields
}
```

#### Q4. Exercise: Build a Discriminated Union `Result<T, E>` (Rust/Go style error handling without `throw`).
- **Concepts Used:** Generic Discriminated Union, Type Narrowing.
```ts
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) return { ok: false, error: "Division by zero" };
  return { ok: true, value: a / b };
}
```

#### Q5. Exercise: Write an exhaustive `switch` handler using `never` for payment statuses.
- **Concepts Used:** Exhaustiveness Checking, `never`.
```ts
type PaymentStatus = "pending" | "paid" | "failed";

function getBadgeColor(status: PaymentStatus): string {
  switch (status) {
    case "pending": return "yellow";
    case "paid": return "green";
    case "failed": return "red";
    default: {
      const _exhaustive: never = status;
      throw new Error(`Unhandled status: ${_exhaustive}`);
    }
  }
}
```

#### Q6. Exercise: Write a Custom Type Guard `isApiError(err)` for `unknown` errors in `catch`.
- **Concepts Used:** `unknown`, Type Predicate (`err is ApiError`), `in` / `typeof`.
```ts
interface ApiError {
  statusCode: number;
  message: string;
}

function isApiError(err: unknown): err is ApiError {
  return (
    typeof err === "object" &&
    err !== null &&
    "statusCode" in err &&
    typeof (err as Record<string, unknown>).statusCode === "number" &&
    "message" in err &&
    typeof (err as Record<string, unknown>).message === "string"
  );
}
```

#### Q7. Exercise: Write an Assertion Function `assertEnv(val, name)` for Node.js environment variables.
- **Concepts Used:** `asserts val is string`, Non-Empty Validation.
```ts
function assertEnv(val: string | undefined, name: string): asserts val is string {
  if (!val) throw new Error(`Missing required env variable: ${name}`);
}
// Usage: assertEnv(process.env.DATABASE_URL, "DATABASE_URL"); -> now typed as string!
```

#### Q8. Exercise: Replace an unsafe `enum` with a type-safe `as const` object and derived union.
- **Concepts Used:** `as const`, `keyof typeof`, Indexed Access.
```ts
export const OrderStatus = {
  CREATED: "CREATED",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
```

#### Q9. Exercise: Type a `groupBy<T, K extends PropertyKey>(items, getKey)` utility.
- **Concepts Used:** Generics, `PropertyKey`, `Record<K, T[]>`.
```ts
function groupBy<T, K extends PropertyKey>(items: readonly T[], getKey: (item: T) => K): Record<K, T[]> {
  return items.reduce((acc, item) => {
    const key = getKey(item);
    (acc[key] ??= []).push(item);
    return acc;
  }, {} as Record<K, T[]>);
}
```

#### Q10. Exercise: Type `debounce` cleanly preserving parameter types and `this`.
- **Concepts Used:** Generics (`T extends (...args: any[]) => void`), `Parameters<T>`, `ReturnType<typeof setTimeout>`.
```ts
function debounce<T extends (...args: any[]) => void>(fn: T, delayMs: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>): void => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  };
}
```

#### Q11. Exercise: Type a `pluck<T, K extends keyof T>(items: T[], key: K)` helper.
- **Concepts Used:** Generic Constraints, `keyof T`, `T[K][]`.
```ts
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
```

#### Q12. Exercise: Create a type-safe `createLookup<T extends { id: string }>(items)` map builder.
- **Concepts Used:** Generic Constraints, `Map<string, T>`.
```ts
function createLookup<T extends { id: string }>(items: readonly T[]): Map<string, T> {
  return new Map(items.map((item) => [item.id, item]));
}
```

#### Q13. Exercise: Type a Node.js `tryCatch(promise)` wrapper returning `[error, data]`.
- **Concepts Used:** Tuples, Generics, `Promise<Result>`.
```ts
async function tryCatch<T, E = Error>(promise: Promise<T>): Promise<[E, null] | [null, T]> {
  try {
    return [null, await promise];
  } catch (err) {
    return [err as E, null];
  }
}
```

#### Q14. Exercise: Type an Express route handler with typed `Params`, `Body`, and `Query`.
- **Concepts Used:** Express Generics (`Request<P, ResBody, ReqBody, Q>`).
```ts
import type { Request, Response } from "express";

type Params = { id: string };
type Body = { name: string };
type Query = { dryRun?: "true" | "false" };

async function updateProfile(req: Request<Params, unknown, Body, Query>, res: Response) {
  const { id } = req.params;
  const { name } = req.body;
  const dryRun = req.query.dryRun === "true";
  res.json({ id, name, dryRun });
}
```

#### Q15. Exercise: Validate and type a Node.js `env` config using `zod` (`z.infer`).
- **Concepts Used:** Runtime + Compile-Time Single Source of Truth, `z.coerce`.
```ts
import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.string().url(),
});

export type Env = z.infer<typeof EnvSchema>;
export const env: Env = EnvSchema.parse(process.env);
```

---

### Section 3.2: Generic Classes, Patterns & Built-in Utility Implementations (Q16–Q30)

#### Q16. Exercise: Implement a Generic `LRUCache<K, V>`.
- **Concepts Used:** Generic Class, `Map<K, V>`, `O(1)` Eviction.
```ts
class LRUCache<K, V> {
  private map = new Map<K, V>();
  constructor(private readonly capacity: number) {}

  get(key: K): V | undefined {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key)!;
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  put(key: K, value: V): void {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) {
      const oldest = this.map.keys().next().value;
      if (oldest !== undefined) this.map.delete(oldest);
    }
    this.map.set(key, value);
  }
}
```

#### Q17. Exercise: Implement a Type-Safe `TypedEventEmitter<Events>` where every event enforces its payload type.
- **Concepts Used:** `Record<string, any>`, `K extends keyof Events`, `Set` of Typed Callbacks.
```ts
class TypedEventEmitter<Events extends Record<string, any>> {
  private listeners = new Map<keyof Events, Set<(payload: any) => void>>();

  on<K extends keyof Events>(event: K, fn: (payload: Events[K]) => void): () => void {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(fn);
    return () => this.listeners.get(event)?.delete(fn);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    this.listeners.get(event)?.forEach((fn) => fn(payload));
  }
}
```

#### Q18. Exercise: Implement a Generic `Repository<T extends { id: string }>` interface and in-memory class.
- **Concepts Used:** `interface` + `implements`, `Omit<T, "id">`, `Partial<T>`.
```ts
interface Repository<T extends { id: string }> {
  findById(id: string): Promise<T | null>;
  create(data: Omit<T, "id">): Promise<T>;
  update(id: string, patch: Partial<Omit<T, "id">>): Promise<T | null>;
}

class InMemoryRepo<T extends { id: string }> implements Repository<T> {
  private store = new Map<string, T>();

  async findById(id: string) { return this.store.get(id) ?? null; }
  async create(data: Omit<T, "id">) {
    const item = { ...data, id: crypto.randomUUID() } as T;
    this.store.set(item.id, item);
    return item;
  }
  async update(id: string, patch: Partial<Omit<T, "id">>) {
    const existing = this.store.get(id);
    if (!existing) return null;
    const updated = { ...existing, ...patch };
    this.store.set(id, updated);
    return updated;
  }
}
```

#### Q19. Exercise: Implement `MyPartial<T>` from scratch.
- **Concepts Used:** Mapped Types, `?` Modifier.
```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};
```

#### Q20. Exercise: Implement `MyRequired<T>` from scratch.
- **Concepts Used:** Mapped Types, `-?` Modifier Removal.
```ts
type MyRequired<T> = {
  [K in keyof T]-?: T[K];
};
```

#### Q21. Exercise: Implement `MyReadonly<T>` from scratch.
- **Concepts Used:** Mapped Types, `readonly` Modifier.
```ts
type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};
```

#### Q22. Exercise: Implement `MyPick<T, K extends keyof T>` from scratch.
- **Concepts Used:** Mapped Types, `K extends keyof T`.
```ts
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
```

#### Q23. Exercise: Implement `MyOmit<T, K extends keyof any>` from scratch.
- **Concepts Used:** `Pick`, `Exclude`, `keyof`.
```ts
type MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
```

#### Q24. Exercise: Implement `MyExclude<T, U>` and `MyExtract<T, U>` from scratch.
- **Concepts Used:** Distributive Conditional Types.
```ts
type MyExclude<T, U> = T extends U ? never : T;
type MyExtract<T, U> = T extends U ? T : never;
```

#### Q25. Exercise: Implement `MyReturnType<T>` and `MyParameters<T>` from scratch.
- **Concepts Used:** Conditional Types + `infer`.
```ts
type MyReturnType<T extends (...args: any[]) => any> =
  T extends (...args: any[]) => infer R ? R : never;

type MyParameters<T extends (...args: any[]) => any> =
  T extends (...args: infer P) => any ? P : never;
```

#### Q26. Exercise: Implement `MyAwaited<T>` (recursively unwrapping nested Promises).
- **Concepts Used:** Recursive Conditional Types, `PromiseLike`, `infer`.
```ts
type MyAwaited<T> =
  T extends null | undefined ? T :
  T extends object & { then(onfulfilled: infer F, ...args: any): any }
    ? F extends (value: infer V, ...args: any) => any
      ? MyAwaited<V>
      : never
    : T;
```

#### Q27. Exercise: Implement `DeepReadonly<T>` for nested objects and arrays.
- **Concepts Used:** Recursive Mapped Types, Function Exclusion.
```ts
type DeepReadonly<T> = T extends (...args: any[]) => any
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;
```

#### Q28. Exercise: Implement `DeepPartial<T>` for nested config overrides.
- **Concepts Used:** Recursive Mapped Types, Optional Modifiers.
```ts
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;
```

#### Q29. Exercise: Implement a type-safe `pick<T, K extends keyof T>(obj, keys)` runtime function.
- **Concepts Used:** Generics, `Pick<T, K>`, `Object.hasOwn`.
```ts
function pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  const res = {} as Pick<T, K>;
  for (const k of keys) {
    if (Object.hasOwn(obj, k)) res[k] = obj[k];
  }
  return res;
}
```

#### Q30. Exercise: Implement a type-safe `omit<T, K extends keyof T>(obj, keys)` runtime function.
- **Concepts Used:** Generics, `Omit<T, K>`, `Set`.
```ts
function omit<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K> {
  const skip = new Set<PropertyKey>(keys);
  const res = {} as Omit<T, K>;
  for (const k of Object.keys(obj) as (keyof T)[]) {
    if (!skip.has(k)) (res as any)[k] = obj[k];
  }
  return res;
}
```

---

### Section 3.3: Advanced TypeScript Patterns & Node.js Mastery (Q31–Q40)

#### Q31. Exercise: Implement Branded Types (`UserId`, `AccountId`) with smart constructors.
- **Concepts Used:** Branded Types, Runtime Validation + Nominal Safety.
```ts
type Brand<T, Name extends string> = T & { readonly __brand: Name };
type UserId = Brand<string, "UserId">;
type AccountId = Brand<string, "AccountId">;

const asUserId = (id: string): UserId => id as UserId;
const asAccountId = (id: string): AccountId => id as AccountId;
```

#### Q32. Exercise: Implement `RequireAtLeastOne<T, Keys>` (e.g., user must pass `email` OR `phone`).
- **Concepts Used:** Mapped Types, `Pick`, `Partial`, `Omit`, Union Distribution.
```ts
type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  { [K in Keys]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<Keys, K>>> }[Keys];

type Contact = RequireAtLeastOne<{ name: string; email?: string; phone?: string }, "email" | "phone">;
```

#### Q33. Exercise: Implement a Type-Safe `Builder` class that tracks which required fields have been set.
- **Concepts Used:** Fluent API, Generic Type Accumulation (`T & { host: string }`).
```ts
class QueryBuilder<T = {}> {
  private state: Record<string, unknown> = {};

  from(table: string): QueryBuilder<T & { table: string }> {
    this.state.table = table;
    return this as any;
  }

  limit(n: number): QueryBuilder<T & { limit: number }> {
    this.state.limit = n;
    return this as any;
  }

  build(this: QueryBuilder<{ table: string }>) {
    return this.state; // Cannot call .build() unless .from() was called!
  }
}
```

#### Q34. Exercise: Implement `Getters<T>` using Key Remapping (`as`) and Template Literal Types.
- **Concepts Used:** Key Remapping (`as`), `Capitalize<string & K>`, Mapped Types.
```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
// Getters<{ name: string; age: number }> -> { getName: () => string; getAge: () => number }
```

#### Q35. Exercise: Implement `DotPaths<T>` to autocomplete nested object paths (`"user.address.city"`).
- **Concepts Used:** Recursive Template Literal Types.
```ts
type DotPaths<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? K | `${K}.${DotPaths<T[K]>}`
        : K;
    }[keyof T & string]
  : never;
```

#### Q36. Exercise: Implement a type-safe Express Middleware wrapper `asyncHandler` that catches async errors.
- **Concepts Used:** Express `RequestHandler`, Promise Error Forwarding to `next(err)`.
```ts
import type { Request, Response, NextFunction, RequestHandler } from "express";

function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
```

#### Q37. Exercise: Type a `pipe` function for up to 4 typed transformations.
- **Concepts Used:** Function Overloads + Generics.
```ts
function pipe<A, B>(a: A, f1: (x: A) => B): B;
function pipe<A, B, C>(a: A, f1: (x: A) => B, f2: (x: B) => C): C;
function pipe<A, B, C, D>(a: A, f1: (x: A) => B, f2: (x: B) => C, f3: (x: C) => D): D;
function pipe(initial: unknown, ...fns: Array<(x: unknown) => unknown>): unknown {
  return fns.reduce((acc, fn) => fn(acc), initial);
}
```

#### Q38. Exercise: Type a `createHttpClient` wrapper around `fetch` with generic response validation.
- **Concepts Used:** Generics, `RequestInit`, `AbortSignal.timeout`.
```ts
async function requestJson<T>(
  url: string,
  parse: (data: unknown) => T,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000), ...init });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const raw: unknown = await res.json();
  return parse(raw);
}
```

#### Q39. Exercise: Write a generic `runWithConcurrency<T>(tasks, limit)` in TypeScript.
- **Concepts Used:** `Array<() => Promise<T>>`, `Promise<T[]>`.
```ts
async function runWithConcurrency<T>(
  tasks: ReadonlyArray<() => Promise<T>>,
  limit: number
): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let idx = 0;

  async function worker() {
    while (idx < tasks.length) {
      const i = idx++;
      results[i] = await tasks[i]!();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
}
```

#### Q40. Exercise: Write a `NullableToOptional<T>` mapped type that converts `{ a: string | null }` to `{ a?: string | null }`.
- **Concepts Used:** Conditional Filtering of Keys, Mapped Types, Intersection.
```ts
type NullableKeys<T> = {
  [K in keyof T]: null extends T[K] ? K : never;
}[keyof T];

type NullableToOptional<T> =
  Omit<T, NullableKeys<T>> & Partial<Pick<T, NullableKeys<T>>>;
```

---

## Part 4: 25 Real-World Scenario-Based Questions (Node.js & JS → TS)

#### Q1. You are migrating a 20,000-line Node.js/Express JavaScript codebase to TypeScript without stopping feature development. How do you do it?
- **Concepts Used:** Incremental Migration, `allowJs`, `checkJs`, `strict: false` → `true`.
- **Answer:**
  1. Add `tsconfig.json` with `"allowJs": true` so `.js` and `.ts` files coexist.
  2. Rename files gradually (`.js` → `.ts`) starting from leaf utilities/models up to routes.
  3. Enable `"strict": true` for new `.ts` files (or use `// @ts-check` on critical `.js` files) and eliminate `any` iteratively.

#### Q2. A developer on your team fixes every TypeScript error by slapping `as any` everywhere, and now production crashes with `Cannot read properties of undefined`. How do you prevent this?
- **Concepts Used:** ESLint `@typescript-eslint/no-explicit-any`, `unknown`, `zod`.
- **Answer:**
  Enable `"noImplicitAny": true` in `tsconfig.json` and `@typescript-eslint/no-explicit-any` in ESLint. Replace `any` with `unknown` + runtime validation (`zod`) or proper generics.

#### Q3. You installed an older npm package `legacy-sdk` that has no TypeScript types and no `@types/legacy-sdk`. `tsc` fails with `Could not find a declaration file`. How do you fix it?
- **Concepts Used:** Ambient Module Declaration (`.d.ts`).
- **Answer:**
  Create `src/types/legacy-sdk.d.ts`:
  ```ts
  declare module "legacy-sdk" {
    export function init(apiKey: string): void;
  }
  ```
  TypeScript automatically picks it up via `tsconfig.json` `include`.

#### Q4. In Express, your `authMiddleware` sets `req.user = { id, role }`, and `tsc` complains `Property 'user' does not exist on type 'Request'`. How do you fix it cleanly?
- **Concepts Used:** Module Augmentation, `declare global`, Express `Request`.
- **Answer:**
  Augment `Express.Request` in `src/types/express.d.ts` using `declare global { namespace Express { interface Request { user?: AuthUser; } } }` and `export {};`.

#### Q5. Your Node.js service boots up fine, then crashes 10 minutes later when a rare code path reads `process.env.STRIPE_SECRET` which is `undefined`. How does TS help?
- **Concepts Used:** Startup Env Validation, `zod`, Non-Null Guarantees.
- **Answer:**
  Validate `process.env` at boot with `zod` (`EnvSchema.parse(process.env)`). The app fails immediately at startup if a secret is missing, and the rest of the app uses `env.STRIPE_SECRET` typed as `string` (never `string | undefined`).

#### Q6. In your API, `res.json()` returns `Promise<any>`. Your frontend compiles cleanly, then crashes when the backend renames `userName` to `fullName`. How do you catch contract drift?
- **Concepts Used:** Shared Types/Schemas (`zod`), Monorepo / OpenAPI Codegen, `unknown`.
- **Answer:**
  Never trust `res.json()` directly. Parse responses with a shared `zod` schema (or generate TS types from OpenAPI/tRPC) so any field rename fails either at compile time (shared workspace package) or immediately at the validation boundary.

#### Q7. You have `transfer(fromAccountId: string, toUserId: string)`, and someone accidentally passes `(userId, accountId)`—TS doesn't catch it! How do you make that impossible?
- **Concepts Used:** Structural Typing Pitfall, Branded Types.
- **Answer:**
  Because both are `string`, structural typing treats them identically. Use **Branded Types** (`AccountId` vs `UserId`) so swapping them becomes a compile-time error.

#### Q8. A `Record<string, User>` lookup `usersById[id].name` compiles without error, then crashes with `TypeError` when `id` isn't in the map. Which `tsconfig` flag catches this?
- **Concepts Used:** `noUncheckedIndexedAccess`.
- **Answer:**
  Turn on `"noUncheckedIndexedAccess": true` in `tsconfig.json`. Now `usersById[id]` has type `User | undefined`, forcing an `if (!user)` check.

#### Q9. Your `catch (err)` block logs `err.message`, and TS complains `'err' is of type 'unknown'`. Should you change it to `catch (err: any)`?
- **Concepts Used:** `useUnknownInCatchVariables`, `instanceof Error`.
- **Answer:**
  No! Keep `err` as `unknown` and narrow safely: `err instanceof Error ? err.message : String(err)`, because in JS third-party code can `throw` strings, `null`, or plain objects.

#### Q10. You wrote `enum Role { Admin, User }` and checked `if (user.role)`—it failed for `Role.Admin`! Why?
- **Concepts Used:** Numeric Enum Zero-Value Falsy Trap, `as const` Unions.
- **Answer:**
  Numeric enums start at `0` (`Role.Admin === 0`), which is falsy! Always use string literal unions (`type Role = "admin" | "user"`) or `as const` objects instead of numeric enums.

#### Q11. Running `tsc` on your growing Node.js monorepo takes 25 seconds on every save in dev. How do you make dev instant without losing type safety?
- **Concepts Used:** `tsx` / `esbuild` Transpilation vs. `tsc --noEmit` Type-Checking.
- **Answer:**
  Use `tsx watch src/index.ts` in development (transpiles via `esbuild` in milliseconds), and run `tsc --noEmit` in a parallel terminal or CI/pre-commit hook for full type-checking.

#### Q12. Switching to Vite/`tsx` gives an error: `Re-exporting a type when 'isolatedModules' is enabled requires using 'export type'`. Why?
- **Concepts Used:** `isolatedModules`, `import type` / `export type`.
- **Answer:**
  Single-file transpilers cannot tell if `export { User } from "./types"` is a runtime value or a type-only interface. Use `export type { User } from "./types"` (and `import type`).

#### Q13. You have a union `type Event = { type: "click"; x: number } | { type: "keypress"; key: string }`. Later someone adds `{ type: "scroll"; y: number }`, and a `switch` statement silently does nothing. How do you force TS to catch it?
- **Concepts Used:** Exhaustive `never` Check.
- **Answer:**
  Add `default: { const _exhaustive: never = event; throw new Error(...); }` in the `switch`. TS immediately flags a compile error anywhere `"scroll"` isn't handled.

#### Q14. You typed a config object `const routes: Record<string, RouteConfig> = { home: ... }`, and now `routes.hom` (typo) doesn't error and autocomplete for `routes.home` is gone! How do you fix it?
- **Concepts Used:** `satisfies` Operator.
- **Answer:**
  Replace `: Record<string, RouteConfig>` with `satisfies Record<string, RouteConfig>`. TS validates every entry against `RouteConfig` while keeping exact key autocomplete (`routes.home`)!

#### Q15. An object has optional fields `{ a?: string }`, and passing `{ a: undefined }` fails under `exactOptionalPropertyTypes`. What does that flag do?
- **Concepts Used:** `exactOptionalPropertyTypes`.
- **Answer:**
  With `exactOptionalPropertyTypes: true`, `a?: string` means `a` can be omitted, **not** explicitly set to `undefined` unless typed as `a?: string | undefined`. This catches subtle bugs with `Object.keys()` and spread overrides.

#### Q16. Your `User` interface has 15 fields, and you need a `CreateUserInput` without `id`, `createdAt`, `updatedAt`. Should you copy-paste a new interface?
- **Concepts Used:** `Omit<T, K>`, Single Source of Truth.
- **Answer:**
  No—derive it: `type CreateUserInput = Omit<User, "id" | "createdAt" | "updatedAt">;` so changes to `User` propagate automatically.

#### Q17. You want a helper `getValue(obj, key)` that works for any object and returns the exact property type (not `any` or `unknown`). How do you type it?
- **Concepts Used:** Generics, `K extends keyof T`, Indexed Access `T[K]`.
- **Answer:**
  `function getValue<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }`.

#### Q18. A third-party library function `connect(opts)` doesn't export its `Options` type, and you need to store `opts` in a variable. How do you extract its type?
- **Concepts Used:** `Parameters<typeof fn>[0]`.
- **Answer:**
  `type ConnectOptions = Parameters<typeof connect>[0];`.

#### Q19. Similarly, an internal helper `buildDashboardData()` returns a complex object without an explicit interface, and another module needs that return type. How do you get it?
- **Concepts Used:** `ReturnType<typeof fn>`, `Awaited<T>`.
- **Answer:**
  `type DashboardData = Awaited<ReturnType<typeof buildDashboardData>>;`.

#### Q20. You have a function `process(id: string | number)` and inside you pass `id` into a `setTimeout` callback—why does TS sometimes lose the narrowing inside callbacks?
- **Concepts Used:** Control Flow Narrowing Across Closures.
- **Answer:**
  TS cannot guarantee that a `let` variable won't be reassigned before the async callback runs, so narrowing resets inside nested functions/callbacks. Assign to a `const` (`const strId = id;`) after narrowing, and use `strId` inside the callback.

#### Q21. Your backend receives `{ kind: "email", to: "..." }` or `{ kind: "sms", phone: "..." }`. If you type it as `{ kind: "email" | "sms"; to?: string; phone?: string }`, you have to do `if (msg.to!)` everywhere. How do you model it better?
- **Concepts Used:** Making Illegal States Unrepresentable, Discriminated Unions.
- **Answer:**
  Model it as a **Discriminated Union**:
  `type Notification = { kind: "email"; to: string } | { kind: "sms"; phone: string };`.
  Now `if (msg.kind === "email")` guarantees `msg.to` is a `string` with zero `!` assertions.

#### Q22. In a Node.js ESM TypeScript project (`"module": "NodeNext"`), why does `import { foo } from "./utils"` fail with `Relative import paths need explicit file extensions`?
- **Concepts Used:** ESM Module Resolution in `NodeNext`, `.js` Extensions in `.ts` Imports.
- **Answer:**
  Node.js ESM requires explicit file extensions, and TS does not rewrite import paths during emit—so in `"module": "NodeNext"`, you must write `import { foo } from "./utils.js";` (even though the source file is `utils.ts`).

#### Q23. You want `readonly` protection on a deeply nested configuration object returned by `getConfig()`. `Readonly<Config>` only protected top-level keys. How do you protect nested keys?
- **Concepts Used:** Recursive `DeepReadonly<T>`.
- **Answer:**
  Use a recursive `DeepReadonly<Config>` mapped type at the type level (and `deepFreeze()` if runtime immutability is also needed).

#### Q24. A function accepts a callback `(item: Animal) => void`, and you pass `(dog: Dog) => void` (`Dog extends Animal`). Under `strictFunctionTypes`, TS rejects it. Why?
- **Concepts Used:** Contravariance of Function Parameters.
- **Answer:**
  If `process` calls the callback with a `Cat` (which is also an `Animal`), a callback expecting `Dog` would crash! Function parameters are **contravariant**: the callback must accept `Animal` (or a supertype), not a narrower subtype `Dog`.

#### Q25. You are starting a brand-new Node.js + TypeScript backend in 2026. What minimal `tsconfig.json` and tooling setup gives maximum safety and speed?
- **Concepts Used:** Modern `tsconfig.json`, `strict`, `tsx`, `zod`, `tsc --noEmit`.
- **Answer:**
  - **Tooling:** `tsx` for dev, `tsc` (or `tsup`) for build, `tsc --noEmit` in CI, `zod` for env & API boundaries.
  - **`tsconfig.json`:** `"strict": true`, `"noUncheckedIndexedAccess": true`, `"isolatedModules": true`, `"skipLibCheck": true`, `"target": "ES2022"`, `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`.
