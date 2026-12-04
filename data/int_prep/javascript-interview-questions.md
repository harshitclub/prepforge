# JavaScript Interview Preparation Guide

350 questions on the JavaScript language, its standard built-ins, and common runtime interview topics. The timer and microtask examples use scheduling tools provided by the host.

---

## Table of Contents
- [Part 1: Theory](#part-1-theory)
- [Part 2: Predict the Output](#part-2-predict-the-output)
- [Part 3: Coding Exercises](#part-3-coding-exercises)
- [Part 4: Scenario Questions](#part-4-scenario-questions)

---

## Part 1: Theory

### Section 1.1: Foundations, Data Types & Coercion (Q1–Q15)

#### Q1. What does it mean that JavaScript is dynamically typed and runs jobs to completion?
- **Concepts Used:** ECMAScript, Dynamic Typing, Host Scheduling.
- **Answer:** Values have types, and a variable can hold values of different types over time. Within one JavaScript agent, synchronous code runs to completion before another job runs. A long computation can block other work on that agent. The host provides facilities such as timers.

#### Q2. What are the primitive and object types in JavaScript?
- **Concepts Used:** Primitive Values, Object Identity.
- **Answer:** The seven primitive types are `undefined`, `null`, `boolean`, `number`, `bigint`, `string`, and `symbol`. Primitive values are immutable. Arrays, functions, dates, maps, and plain objects are objects with identity. Two separately created objects compare unequal even when their properties match. Memory layout is an engine implementation detail.

#### Q3. Why does `typeof null` return `"object"`?
- **Concepts Used:** `typeof` Operator, Historical JS Engine Quirks, Type Checking.
- **Answer:**
  It is a famous legacy bug from the first version of JavaScript (1995), where values were represented with a 32-bit type tag and `000` denoted an object; `null` was represented as the NULL pointer (`0x00`), so `typeof null` evaluated to `"object"`. It was never fixed to avoid breaking existing web code. Always check `value === null` instead.

#### Q4. What is the difference between `undefined`, `null`, and `undeclared`?
- **Concepts Used:** Variable Lifecycle, `ReferenceError`, Type Semantics.
- **Answer:**
  - **`undefined`:** A variable has been declared but not assigned a value yet (or a function has no `return`). `typeof x === "undefined"`.
  - **`null`:** An intentional assignment representing an intentional absence of value. `typeof null === "object"`.
  - **Undeclared:** A variable was never declared with `var`, `let`, or `const`. Accessing it directly throws a `ReferenceError` (though `typeof undeclaredVar` safely returns `"undefined"`).

#### Q5. What is the difference between `==` (loose equality) and `===` (strict equality)?
- **Concepts Used:** Abstract Equality Comparison, Type Coercion, Strict Equality.
- **Answer:**
  - **`==` (Loose Equality):** Performs **type coercion** if the operands have different types before comparing (e.g., `5 == "5"` is `true`, `null == undefined` is `true`).
  - **`===` (Strict Equality):** Compares both **value and type** without coercion (e.g., `5 === "5"` is `false`).
  - *Best Practice:* Always use `===` (except occasionally `x == null` to check for both `null` and `undefined`).

#### Q6. What is Type Coercion (Implicit vs. Explicit)?
- **Concepts Used:** `ToString`, `ToNumber`, `ToBoolean`, Coercion Rules.
- **Answer:**
  - **Implicit Coercion:** JS automatically converts types during operations: `"5" + 2` → `"52"` (string concatenation), `"5" - 2` → `3` (numeric subtraction), `if ("hello")` → `true`.
  - **Explicit Coercion:** Developer manually converts types using `Number("42")`, `String(42)`, `Boolean(1)`, `parseInt("42px", 10)`.

#### Q7. What are Truthy and Falsy values in JavaScript?
- **Concepts Used:** Boolean Context, `ToBoolean` Abstract Operation.
- **Answer:**
  The falsy primitive values are:
  `false`, `0`, `-0`, `0n` (BigInt zero), `""` (empty string), `null`, `undefined`, `NaN`.
  *Gotcha:* `[]`, `{}`, `"0"`, `"false"`, and `new Boolean(false)` are all **truthy**.

#### Q8. What is `NaN` and how should you check for it?
- **Concepts Used:** IEEE 754 Floating Point, `NaN === NaN`, `Number.isNaN()` vs `isNaN()`.
- **Answer:**
  `NaN` stands for "Not-a-Number" (its `typeof` is `"number"`). By IEEE 754 spec, `NaN === NaN` is `false` (it is the only JS value not equal to itself).
  - Global `isNaN("hello")` coerces `"hello"` to `NaN` and returns `true` (misleading).
  - **`Number.isNaN(val)`** does **not** coerce and returns `true` only if `val` is literally `NaN` (best practice). Alternatively, `Object.is(val, NaN)` works too.

#### Q9. What is `Symbol` and why is it useful?
- **Concepts Used:** ES6 Primitives, Unique Keys, Well-Known Symbols.
- **Answer:**
  `Symbol()` creates a guaranteed **unique and immutable** primitive value, even with identical descriptions (`Symbol("id") !== Symbol("id")`).
  - **Use cases:** Creating non-colliding object property keys (hidden from `for...in` and `Object.keys()`), and customizing built-in behavior via Well-Known Symbols like `Symbol.iterator` and `Symbol.toPrimitive`.

#### Q10. What is `BigInt` and what are its limitations?
- **Concepts Used:** `Number.MAX_SAFE_INTEGER`, Arbitrary-Precision Integers.
- **Answer:**
  `Number` is a 64-bit float, safe only up to `2^53 - 1` (`9007199254740991`). `BigInt` (e.g., `123n` or `BigInt(123)`) represents integers of arbitrary size.
  - **Limitations:** Cannot be mixed with regular `Number` in arithmetic (`1n + 2` throws `TypeError`), cannot represent decimals, and `JSON.stringify()` throws on `BigInt` by default.

#### Q11. Is JavaScript pass-by-value or pass-by-reference?
- **Concepts Used:** Evaluation Strategy, Stack References, Heap Mutation.
- **Answer:**
  JavaScript is strictly **pass-by-value** (sometimes called *call-by-sharing* for objects):
  - For primitives, the actual value is copied into the function parameter.
  - For objects, the parameter and the caller's variable initially refer to the same object. Mutating a property (`obj.a = 1`) affects the original object, but reassigning the parameter (`obj = {}`) does **not** affect the caller's variable.

#### Q12. Why are Strings immutable in JavaScript?
- **Concepts Used:** Primitive Immutability, Memory Efficiency.
- **Answer:**
  Once a string is created, its characters cannot be modified in place (`str[0] = "X"` fails silently or throws in strict mode). Any string method (`toUpperCase()`, `slice()`, `+`) returns a **new string**. This allows engines to safely intern/share string memory and hash them reliably.

#### Q13. What are Template Literals and Tagged Templates?
- **Concepts Used:** ES6 Strings, String Interpolation, Tag Functions.
- **Answer:**
  Template literals (`` `Hello ${name}` ``) support multi-line strings and expression interpolation.
  **Tagged Templates** allow you to parse template literals with a function: `` tag`Hello ${user}` `` receives `(stringsArray, ...values)`. The first argument contains the literal string segments. The remaining arguments are the interpolation values.

#### Q14. What is the difference between `String(x)` and `x.toString()`?
- **Concepts Used:** Type Conversion, Null/Undefined Safety.
- **Answer:**
  `String(x)` handles `null` (`"null"`) and `undefined` (`"undefined"`). Calling `x.toString()` on `null` or `undefined` throws a `TypeError` because they have no wrapper object/methods.

#### Q15. What is `Object.is()` and how does it differ from `===`?
- **Concepts Used:** SameValue Algorithm, Edge-Case Equality.
- **Answer:**
  `Object.is(a, b)` behaves like `===` with two exact differences:
  1. `Object.is(NaN, NaN)` is `true` (`===` gives `false`).
  2. `Object.is(+0, -0)` is `false` (`===` gives `true`).

---

### Section 1.2: Scope, Hoisting, Execution Context & Closures (Q16–Q30)

#### Q16. What is an Execution Context and what are its two phases?
- **Concepts Used:** Execution Context (EC), Variable Environment, Lexical Environment, Call Stack.
- **Answer:**
  An Execution Context is the abstract environment where JS code is evaluated and executed (Global EC, Function EC, Eval EC). It runs in two phases:
  1. **Creation (Memory) Phase:** Allocates memory for variables and functions (hoisting), sets up the Scope Chain, and determines `this`.
  2. **Execution Phase:** Executes code line by line, assigns values, and invokes functions (pushing new ECs onto the Call Stack).

#### Q17. What is the Call Stack and what causes a Stack Overflow?
- **Concepts Used:** LIFO Data Structure, Recursion, Call Stack Limit.
- **Answer:**
  The Call Stack is a LIFO stack tracking active function Execution Contexts. When a function is called, its frame is pushed; when it returns, it is popped. Infinite or excessively deep recursion without a base case exhausts the fixed stack size, throwing `RangeError: Maximum call stack size exceeded`.

#### Q18. What is the difference between `var`, `let`, and `const`?
- **Concepts Used:** Scope, Hoisting, TDZ, Reassignment vs. Mutation.
- **Answer:**
  - **`var`:** Function-scoped (or global), hoisted and initialized with `undefined`, can be re-declared and reassigned. A top-level `var` in a global script generally creates a global-object property. In an ES module it stays module-scoped.
  - **`let`:** Block-scoped (`{}`), hoisted but uninitialized (in TDZ), cannot be re-declared in the same scope, can be reassigned.
  - **`const`:** Block-scoped, hoisted in TDZ, must be initialized at declaration, cannot be reassigned (though properties of a `const` object *can* still be mutated).

#### Q19. Explain Hoisting for `var`, `let`/`const`, Function Declarations, and Function Expressions.
- **Concepts Used:** Creation Phase, Memory Allocation, Hoisting.
- **Answer:**
  - **Function Declarations (`function foo() {}`):** Fully hoisted (both name and body); can be called before their definition.
  - **`var`:** Hoisted and initialized to `undefined`.
  - **`let` / `const` / `class`:** Hoisted (engine knows they exist in the block) but **not initialized**, placing them in the TDZ.
  - **Function Expressions (`const foo = function() {}`):** Follow the rules of `var`/`let`/`const` (if `var`, `foo` is `undefined`, so calling `foo()` throws `TypeError: foo is not a function`).

#### Q20. What is the Temporal Dead Zone (TDZ)?
- **Concepts Used:** `let`/`const` Initialization, `ReferenceError`, Block Scope.
- **Answer:**
  The TDZ is the period between entering a block scope and the line where a `let`, `const`, or `class` variable is declared and initialized. Accessing the variable inside the TDZ throws a `ReferenceError: Cannot access 'x' before initialization`. It catches bugs from using variables before declaration.

#### Q21. What is Lexical Scope and the Scope Chain?
- **Concepts Used:** Static Scoping, Outer Environment Reference, Variable Lookup.
- **Answer:**
  **Lexical (Static) Scope** means a function's accessible variables are determined by **where the function is written** in the source code, not where it is called.
  When resolving a variable, JS looks in the current local scope, then walks outward through parent lexical environments (the **Scope Chain**) up to the Global Scope, throwing `ReferenceError` if not found.

#### Q22. What is Variable Shadowing and Illegal Shadowing?
- **Concepts Used:** Block Scope, Function Scope, Redeclaration Rules.
- **Answer:**
  - **Shadowing:** Declaring a variable in an inner scope with the same name as an outer scope variable (e.g., `let a = 1` outside, `let a = 2` inside `{}`).
  - **Illegal Shadowing:** Trying to shadow an outer `let`/`const` using `var` inside a block (`let a = 1; { var a = 2; }`) throws a `SyntaxError` because `var` leaks out of the block into the same function/global scope.

#### Q23. What is a Closure? Explain how it works internally.
- **Concepts Used:** Lexical Environment, Heap Retention, First-Class Functions.
- **Answer:**
  A **Closure** is the combination of a function bundled together with references to its surrounding lexical environment. An inner function can read or update outer bindings after the outer function returns. Closures from the same call can share a binding, while separate calls can create independent bindings.

#### Q24. What are practical, real-world use cases of Closures?
- **Concepts Used:** Encapsulation, Factories, Memoization, Currying, Event Handlers.
- **Answer:**
  1. **Data Privacy / Encapsulation:** Creating private counters or state without exposing variables directly.
  2. **Function Factories:** Generating specialized functions (e.g., `createMultiplier(2)`).
  3. **Memoization & Caching:** Retaining a `cache` object across calls.
  4. **Debouncing / Throttling:** Retaining `timerId` across rapid events.
  5. **Iterators:** Retaining the current position between calls to `next()`.

#### Q25. What are the memory pitfalls of closures?
- **Concepts Used:** Reachability, Retained References.
- **Answer:** A long-lived callback that reads a large object can keep that object reachable. Unsubscribe the callback after its work ends or capture only the data it needs.

#### Q26. What is an IIFE (Immediately Invoked Function Expression) and why was it used?
- **Concepts Used:** Function Expressions, Scope Isolation, Module Pattern.
- **Answer:**
  An IIFE is a function defined and executed immediately: `(function() { /* private */ })()`. Before ES6 modules and `let`/`const`, IIFEs were essential to create private scopes and avoid polluting the global namespace. Today they are mostly used for top-level `async` blocks in non-module scripts.

#### Q27. What is Strict Mode (`'use strict'`) and what changes does it enforce?
- **Concepts Used:** Error Prevention, Silent Failures, `this` Binding.
- **Answer:**
  Activated via `'use strict';` (automatically enabled in ES Modules and `class` bodies):
  1. Prevents accidental global variables (assigning to undeclared variable throws `ReferenceError`).
  2. Makes silent assignment failures (e.g., writing to `Object.freeze` or read-only properties) throw `TypeError`.
  3. Default `this` inside standalone functions becomes `undefined` instead of the global object.
  4. Disallows duplicate parameter names and `with` statements.

#### Q28. What is `globalThis`?
- **Concepts Used:** Global Object, ES Modules.
- **Answer:** `globalThis` is the standard way to access the global `this` value. An ES module's top-level `this` is `undefined`, and its declarations are module-scoped. `globalThis` remains accessible.

#### Q29. How does garbage collection work in JavaScript?
- **Concepts Used:** Reachability, Object Lifetimes.
- **Answer:** A garbage collector can reclaim objects that are no longer reachable from roots such as active execution contexts and global bindings. A cycle can be collected if the whole cycle is unreachable. Collection timing is implementation-dependent.

#### Q30. What is the difference between Function Declaration and Function Expression?
- **Concepts Used:** Hoisting, First-Class Functions, Syntax.
- **Answer:**
  - **Function Declaration:** `function add(a, b) {}` — must have a name, is fully hoisted, and can be called before its line.
  - **Function Expression:** `const add = function(a, b) {}` — can be anonymous or named, is not hoisted as a callable function, and is ideal for callbacks, IIFEs, or conditional assignment.

---

### Section 1.3: `this`, Functions & Objects (Q31–Q45)

#### Q31. What are the 4 rules that determine the value of `this`?
- **Concepts Used:** Dynamic `this` Binding, Precedence Rules.
- **Answer:**
  In order of **highest to lowest precedence**:
  1. **`new` binding:** Inside a constructor called with `new`, `this` is the newly created object.
  2. **Explicit binding:** Using `.call(ctx)`, `.apply(ctx)`, or `.bind(ctx)` sets `this` to `ctx`.
  3. **Implicit binding:** Called as a method (`obj.fn()`), `this` is the object before the dot (`obj`).
  4. **Default binding:** Standalone call (`fn()`), `this` is `globalThis` (sloppy mode) or `undefined` (strict mode).
  *(Arrow functions ignore all 4 and inherit `this` lexically from their enclosing scope.)*

#### Q32. How do Arrow Functions differ from Regular Functions?
- **Concepts Used:** Lexical `this`, `arguments`, Constructors, `prototype`.
- **Answer:**
  1. **No own `this`:** Inherits `this` from the outer lexical scope (cannot be changed with `call`/`apply`/`bind`).
  2. **No `arguments` object:** Must use rest parameters (`...args`).
  3. **Cannot be used as constructors:** Calling with `new` throws `TypeError`, and they have no `.prototype` property.
  4. **Implicit return:** Single-expression bodies return automatically without `{}` / `return`.

#### Q33. Explain the difference between `call()`, `apply()`, and `bind()`.
- **Concepts Used:** Explicit `this` Binding, Function Borrowing, Partial Application.
- **Answer:**
  All three set `this` explicitly on a function:
  - **`fn.call(thisArg, arg1, arg2)`:** Invokes `fn` immediately with comma-separated arguments.
  - **`fn.apply(thisArg, [arg1, arg2])`:** Invokes `fn` immediately with an array (or array-like) of arguments.
  - **`fn.bind(thisArg, arg1)`:** Does **not** invoke immediately; returns a **new permanently bound function** (also supports partial application).

#### Q34. What happens if you call `.bind()` twice on the same function?
- **Concepts Used:** Bound Function Internals, Lexical/Hard Binding.
- **Answer:**
  Only the **first** `.bind()` determines `this`. Calling `fn.bind(obj1).bind(obj2)()` still binds `this` to `obj1`, because `bind` wraps the original function in a bound exotic object whose `[[BoundThis]]` cannot be overridden.

#### Q35. What are Property Descriptors in JavaScript?
- **Concepts Used:** `Object.defineProperty()`, `Object.getOwnPropertyDescriptor()`, Metadata Attributes.
- **Answer:**
  Every object property has hidden metadata attributes:
  - `value`: The property's value.
  - `writable` (boolean): Whether the value can be changed.
  - `enumerable` (boolean): Whether it shows up in `for...in` and `Object.keys()`.
  - `configurable` (boolean): Whether the property can be deleted or its attributes modified.
  *(Accessor descriptors use `get` and `set` instead of `value` and `writable`.)*

#### Q36. Compare `Object.freeze()`, `Object.seal()`, and `Object.preventExtensions()`.
- **Concepts Used:** Object Immutability, Property Descriptors.
- **Answer:**
  - **`Object.preventExtensions(obj)`:** Cannot add new properties; existing properties can be modified or deleted.
  - **`Object.seal(obj)`:** Cannot add or delete properties (`configurable: false`); existing properties *can* still be modified.
  - **`Object.freeze(obj)`:** Cannot add, delete, or modify properties (`writable: false`, `configurable: false`). Note: all three are **shallow**—nested objects remain mutable unless frozen recursively.

#### Q37. What is the difference between Shallow Copy and Deep Copy?
- **Concepts Used:** Reference Sharing, Cloning.
- **Answer:**
  - **Shallow Copy** (`{...obj}`, `Object.assign({}, obj)`, `arr.slice()`): Copies only top-level properties. Nested objects/arrays still share the same memory references.
  - **Deep Copy**: Recursively duplicates all nested objects so mutations to the copy never affect the original.

#### Q38. When is a JSON round trip safe as a copy?
- **Concepts Used:** Serialization, Data Loss, Cycles.
- **Answer:** Use `JSON.parse(JSON.stringify(value))` for JSON-compatible data when object identity is irrelevant. A `Date` becomes a string, ordinary `Map` and `Set` instances usually become empty objects, and object properties containing `undefined` are omitted. Circular references and ordinary `BigInt` values cause serialization to throw.

#### Q39. What is Destructuring Assignment and how do Rest (`...`) and Spread (`...`) differ?
- **Concepts Used:** ES6 Syntax, Iterables, Destructuring.
- **Answer:**
  - **Destructuring:** Unpacks values from arrays or properties from objects into variables (`const { name, age = 18 } = user`).
  - **Spread (`...`):** Expands an iterable/object into individual elements/properties (used in function calls, array/object literals).
  - **Rest (`...`):** Collects multiple remaining elements/arguments into a single array/object (used in function parameters or destructuring).

#### Q40. What are Optional Chaining (`?.`) and Nullish Coalescing (`??`)?
- **Concepts Used:** Short-Circuiting, `null`/`undefined` vs. Falsy.
- **Answer:**
  - **Optional Chaining (`?.`):** Safely accesses nested properties, methods, or array indices (`user?.address?.city`, `fn?.()`), short-circuiting to `undefined` if the left side is `null` or `undefined`.
  - **Nullish Coalescing (`??`):** Returns the right-hand operand **only** when the left-hand operand is `null` or `undefined` (unlike `||`, which falls back on `0`, `""`, or `false`).

#### Q41. What are Getters and Setters (`get` / `set`)?
- **Concepts Used:** Accessor Properties, Encapsulation, Computed Properties.
- **Answer:**
  Getters and setters are accessor methods on objects/classes that look like regular property reads/writes (`user.fullName` or `user.age = 25`), allowing validation, computed values, or lazy evaluation without changing the external API.

#### Q42. What is the difference between `for...in` and `for...of`?
- **Concepts Used:** Enumeration vs. Iteration, Prototype Chain, `Symbol.iterator`.
- **Answer:**
  - **`for...in`:** Iterates over **enumerable string keys** of an object, including inherited properties on the prototype chain (use `Object.hasOwn()` to filter). Not recommended for arrays.
  - **`for...of`:** Iterates over **values** of any **iterable** (`Array`, `String`, `Map`, `Set`, `Generator`) using `Symbol.iterator`. Does not work on plain objects.

#### Q43. What is the difference between `Object.keys()`, `Object.values()`, `Object.entries()`, and `Reflect.ownKeys()`?
- **Concepts Used:** Object Inspection, Enumerability, Symbol Keys.
- **Answer:**
  - `Object.keys/values/entries`: Return **own enumerable string-keyed** properties only.
  - `Object.getOwnPropertyNames()`: Returns own enumerable **and non-enumerable** string keys.
  - `Reflect.ownKeys()`: Returns **all** own keys (enumerable, non-enumerable, string, and `Symbol` keys).

#### Q44. What are Higher-Order Functions? Give common examples.
- **Concepts Used:** First-Class Functions, Functional Programming.
- **Answer:**
  A Higher-Order Function (HOF) either takes one or more functions as arguments or returns a function. Examples: `Array.prototype.map`, `filter`, `reduce`, `sort`, `setTimeout`, `debounce`, and `bind`.

#### Q45. How does `Array.prototype.sort()` work by default, and what is a common pitfall?
- **Concepts Used:** Lexicographical Sorting, In-Place Mutation, Comparator Function.
- **Answer:**
  By default, `.sort()` converts elements to **strings** and sorts lexicographically (`[10, 2].sort()` → `[10, 2]`), and it **mutates** the original array.
  Always pass a numeric comparator: `arr.sort((a, b) => a - b)` (or use ES2023 `arr.toSorted((a, b) => a - b)` for an immutable copy).

---

### Section 1.4: Prototypes, OOP & Classes (Q46–Q60)

#### Q46. What is a Prototype and the Prototype Chain?
- **Concepts Used:** Prototypal Inheritance, `[[Prototype]]`, Property Lookup.
- **Answer:**
  Every JS object has an internal `[[Prototype]]` link (exposed via `Object.getPrototypeOf(obj)` or legacy `__proto__`) pointing to another object or `null`. When accessing a property not found on the object itself, JS walks up the **Prototype Chain** until it finds the property or reaches `Object.prototype` → `null`.

#### Q47. What is the difference between `prototype` and `__proto__`?
- **Concepts Used:** Constructor Functions, Instance Links.
- **Answer:**
  - **`prototype`:** A property that exists on **constructor functions / classes** (`Person.prototype`). It is the blueprint object assigned as the `[[Prototype]]` of instances created with `new Person()`.
  - **`__proto__`:** A getter/setter on **instances** pointing to their `[[Prototype]]` (`alice.__proto__ === Person.prototype`). Prefer `Object.getPrototypeOf(alice)` in modern code.

#### Q48. What happens internally when you call a function with `new`?
- **Concepts Used:** Constructor Invocation, 4-Step `new` Mechanism.
- **Answer:**
  Calling `new Fn(args)` performs 4 steps:
  1. Creates a brand-new empty object `{}`.
  2. Links its `[[Prototype]]` to `Fn.prototype`.
  3. Calls `Fn` with `this` bound to that new object.
  4. Returns the object implicitly (unless `Fn` explicitly returns a different non-primitive object).

#### Q49. What does `Object.create(proto)` do?
- **Concepts Used:** Pure Prototypal Inheritance, Null-Prototype Objects.
- **Answer:**
  `Object.create(proto)` creates a new object with its `[[Prototype]]` directly set to `proto`, without calling any constructor function. Passing `null` (`Object.create(null)`) creates a pure dictionary object with **no** `Object.prototype` methods (`toString`, `hasOwnProperty`), avoiding prototype collisions.

#### Q50. Are ES6 `class`es real classes or syntactic sugar? How do they differ from constructor functions?
- **Concepts Used:** ES6 Classes, Hoisting, Strict Mode, `[[Construct]]`.
- **Answer:**
  ES6 `class` is mostly syntactic sugar over prototypal inheritance, with key stricter rules:
  1. Classes are **not** hoisted like function declarations (they stay in TDZ).
  2. Class bodies always execute in **strict mode**.
  3. Calling a class without `new` throws `TypeError`.
  4. Class methods are **non-enumerable** by default.

#### Q51. How do `extends` and `super` work in ES6 classes?
- **Concepts Used:** Class Inheritance, `super()`, Prototype Linking.
- **Answer:**
  - `extends` links both `Child.prototype.__proto__` → `Parent.prototype` (for instance methods) and `Child.__proto__` → `Parent` (for static methods).
  - Inside a derived constructor, `super(...)` **must** be called before using `this`, because the parent constructor allocates and initializes `this`. `super.method()` also lets you call parent methods.

#### Q52. What are `static` methods and Private Class Fields (`#field`)?
- **Concepts Used:** Class-Level Members, Hard Privacy (ES2022).
- **Answer:**
  - **`static`:** Belongs to the class itself (`Math.max`, `User.fromJSON()`), not instances.
  - **Private Fields (`#balance`):** Enforced at the language level—accessible only inside the class body. Accessing `acc.#balance` outside throws a `SyntaxError`, unlike naming conventions like `_balance`.

#### Q53. How does the `instanceof` operator work, and when can it fail?
- **Concepts Used:** Prototype Chain Check, `Symbol.hasInstance`, Cross-Realm Pitfall.
- **Answer:**
  `obj instanceof Constructor` checks whether `Constructor.prototype` appears anywhere in `obj`'s prototype chain (and can be customized via `Symbol.hasInstance`).
  - **When it fails:** Across different realms (e.g., an `iframe` or VM context) where `Array` has a different constructor reference, or if the prototype was mutated. For arrays, prefer `Array.isArray()`.

#### Q54. What is Composition over Inheritance (Mixins) in JavaScript?
- **Concepts Used:** Object Composition, Mixins, Avoiding Fragile Base Class.
- **Answer:**
  Deep inheritance hierarchies create tight coupling ("gorilla-banana problem"). Composition builds objects by combining small, reusable capability functions/objects (`Object.assign(target, canFly, canSwim)` or factory functions returning composed methods).

#### Q55. What is the difference between `Map` and a plain `{}` Object?
- **Concepts Used:** Hash Maps, Key Types, Performance, Prototype Safety.
- **Answer:**
  - **`Map`:** Keys can be **any type** (objects, functions, primitives); preserves insertion order; has `.size` property (`O(1)`); no prototype key collisions (`toString`); optimized for frequent additions/deletions.
  - **Plain `{}`:** Keys are strings/Symbols only; has inherited prototype keys unless `Object.create(null)`; size requires `Object.keys(obj).length`; easier JSON serialization.

#### Q56. What is `Set` and how does it compare to `Array`?
- **Concepts Used:** Unique Collections, SameValueZero Equality, `O(1)` Lookup.
- **Answer:**
  `Set` stores **unique** values (comparing with SameValueZero, so `NaN` equals `NaN`). `set.has(val)` and `set.delete(val)` run in `O(1)` average time, whereas `array.includes(val)` is `O(n)`.

#### Q57. What is `Object.hasOwn()` and why is it preferred over `obj.hasOwnProperty()`?
- **Concepts Used:** Own vs. Inherited Properties, Null-Prototype Safety.
- **Answer:**
  `Object.hasOwn(obj, "prop")` (ES2022) safely checks if `"prop"` is an own property of `obj`. Calling `obj.hasOwnProperty("prop")` crashes if `obj` was created with `Object.create(null)` or if `obj` overrides `hasOwnProperty`.

#### Q58. What is Polymorphism in JavaScript?
- **Concepts Used:** Duck Typing, Method Overriding, OOP.
- **Answer:**
  Polymorphism allows different objects to respond to the same method call in their own way. In JS, this happens via **method overriding** in classes/prototypes or **duck typing** ("if it has a `.pay()` method, we can call `.pay()` regardless of its class").

#### Q59. What is `new.target`?
- **Concepts Used:** Meta-Properties, Constructor Enforcement, Abstract Classes.
- **Answer:**
  `new.target` is a meta-property inside functions/classes that points to the constructor invoked with `new` (or `undefined` if called without `new`). Useful for enforcing `new` or simulating abstract classes (`if (new.target === Shape) throw Error(...)`).

#### Q60. What is the difference between `Array.from()` and `Array.of()`?
- **Concepts Used:** Array Creation, Array-Like Objects, Iterables.
- **Answer:**
  - `Array.from(iterableOrArrayLike, mapFn)` converts iterables (`Set`, `NodeList`, `String`) or array-like objects (`{ length: 3 }`) into real arrays.
  - `Array.of(3)` creates `[3]`, fixing the `new Array(3)` quirk that creates 3 empty slots (`[ <3 empty items> ]`).

---

### Section 1.5: Asynchronous JS, Promises & Event Loop (Q61–Q75)

#### Q61. What is Callback Hell and Inversion of Control?
- **Concepts Used:** Nested Callbacks, Trust/Control Flow, Promises.
- **Answer:**
  - **Callback Hell (Pyramid of Doom):** Deeply nested callbacks for sequential async steps, making error handling and readability terrible.
  - **Inversion of Control:** Passing your callback to a third-party function gives it control over *when*, *how many times*, or *if* your callback runs. Promises solve this by returning a standardized, immutable future value you control.

#### Q62. What is a Promise and what are its 3 states?
- **Concepts Used:** Async State Machine, Settlement, Immutability.
- **Answer:**
  A Promise represents the eventual completion or failure of an async operation. Its 3 states are:
  1. **`pending`:** Initial state.
  2. **`fulfilled`:** Completed successfully with a value.
  3. **`rejected`:** Failed with a reason (error).
  Once settled (`fulfilled` or `rejected`), a Promise is **immutable**—it can never change state again.

#### Q63. Explain `.then()`, `.catch()`, and `.finally()` in Promise chaining.
- **Concepts Used:** Promise Chaining, Error Propagation, Value Pass-Through.
- **Answer:**
  - `.then(onFulfilled, onRejected)` returns a **new Promise**, enabling flat chaining instead of nesting.
  - `.catch(fn)` is shorthand for `.then(null, fn)` and catches any rejection from earlier in the chain.
  - `.finally(fn)` runs regardless of fulfillment or rejection (receives no arguments) and passes through the previous value/error (unless it throws or returns a rejected promise).

#### Q64. Compare `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()`.
- **Concepts Used:** Promise Combinators, Concurrency, Short-Circuiting.
- **Answer:**
  - **`Promise.all(iter)`:** Resolves when **all** resolve; **rejects immediately** if any one rejects (fail-fast).
  - **`Promise.allSettled(iter)`:** Waits for **all** to settle; never rejects; returns array of `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }`.
  - **`Promise.race(iter)`:** Settles as soon as the **first** promise settles (fulfills OR rejects).
  - **`Promise.any(iter)`:** Resolves as soon as the **first** promise **fulfills**; rejects with `AggregateError` only if **all** reject.

#### Q65. How does `async/await` work under the hood?
- **Concepts Used:** Syntactic Sugar, Promises, Generators/State Machine, Microtasks.
- **Answer:**
  `async/await` is syntactic sugar over **Promises** (conceptually like Generators + Promises).
  - An `async` function **always returns a Promise** (wrapping non-promise return values).
  - `await` pauses execution of that `async` function, yields control back to the Call Stack, and schedules the remainder of the function as a **Microtask** once the awaited Promise settles.

#### Q66. When should you await operations sequentially or concurrently?
- **Concepts Used:** Promise Composition, Error Handling.
- **Answer:** When B depends on A, await A before starting B. For independent operations, start both and await `Promise.all([loadA(), loadB()])`. Catch an awaited rejection with `try`/`catch` or let the caller handle the returned promise.

#### Q67. How do synchronous code, promise reactions, and timers interact?
- **Concepts Used:** Call Stack, Promise Jobs, Microtasks, Tasks.
- **Answer:** The current synchronous code runs to completion. Promise reactions and resumed `await` continuations are scheduled as jobs, typically processed as microtasks. In the event-loop model used here, pending microtasks run before the next timer task. The host defines timers and event-loop details.

#### Q68. What is the difference between Microtasks and Macrotasks?
- **Concepts Used:** Task Scheduling, Priority, Event Loop Ticks.
- **Answer:**
  - **Microtasks** include promise reactions and callbacks scheduled through `queueMicrotask()`. At a microtask checkpoint, the host drains the queue before moving to the next task.
  - **Macrotasks** (`setTimeout`, `setInterval`, `setImmediate`, I/O) run one per Event Loop turn after microtasks are empty.

#### Q69. What is Microtask Starvation?
- **Concepts Used:** Infinite Microtask Loop, Event Loop Blocking.
- **Answer:**
  Because the Event Loop drains the **entire** Microtask Queue before moving to the next Macrotask or UI render, recursively scheduling microtasks (`function loop() { Promise.resolve().then(loop); }`) starves `setTimeout`, I/O, and rendering—freezing the app.

#### Q70. Why is `setTimeout(fn, 0)` not guaranteed to run after `0ms`?
- **Concepts Used:** Macrotask Queue, Minimum Delay Clamping, Call Stack Blocking.
- **Answer:**
  A timer schedules a future task. Even once it becomes eligible, the callback waits for the current synchronous work and pending microtasks. The host can apply delay floors and other scheduling constraints.

#### Q71. What is the difference between resolving and settling a promise?
- **Concepts Used:** Promise States, Thenables, Adoption.
- **Answer:** A settled promise is fulfilled or rejected. Resolving with a plain value fulfills the promise. Resolving with a pending promise or thenable can lock in its eventual result while the outer promise remains pending. Later calls to that outer promise's original resolving functions have no effect.

#### Q72. How does `queueMicrotask()` compare with `Promise.resolve().then()`?
- **Concepts Used:** Microtasks, Exceptions, Rejections.
- **Answer:** `queueMicrotask(fn)` schedules a microtask directly through the host. `Promise.resolve().then(fn)` schedules a reaction and returns a new promise. A thrown error rejects the returned promise in the second case. The host reports an exception thrown from a directly queued microtask.

#### Q73. Can you cancel an operation with `Promise.race()`?
- **Concepts Used:** Promise Settlement, Cooperative Cancellation.
- **Answer:** The race settles when its first input settles. A timeout can reject the result while the original operation continues. Stopping the underlying work requires a cancellation mechanism that the operation honors.

#### Q74. What happens when you await a plain value, a promise, or a thenable?
- **Concepts Used:** Promise Resolution, `await`.
- **Answer:** JavaScript adopts a promise or thenable's eventual result. A non-thenable becomes the fulfillment value. Code after `await` resumes asynchronously, and a rejection is thrown at the `await` expression.

#### Q75. What happens when a promise rejection has no handler?
- **Concepts Used:** Rejection Handling, Host Reporting.
- **Answer:** The host can report the unhandled rejection. Await it in a suitable `try`/`catch`, return it to a caller that owns error handling, or attach an explicit handler when starting background work.

---

### Section 1.6: Iterators, Generators, Metaprogramming & Functional Patterns (Q76–Q90)

#### Q76. What are Iterators and Iterables?
- **Concepts Used:** Iteration Protocol, `Symbol.iterator`, `next()`.
- **Answer:**
  - **Iterable:** Any object implementing `[Symbol.iterator]()` which returns an iterator (e.g., `Array`, `String`, `Map`, `Set`). Works with `for...of` and `...` spread.
  - **Iterator:** Any object with a `.next()` method returning `{ value, done }`.

#### Q77. What are Generators (`function*`) and `yield`?
- **Concepts Used:** Lazy Evaluation, Pausable Execution, Coroutines.
- **Answer:**
  A Generator function (`function* gen()`) returns a Generator object (which is both an Iterator and an Iterable). Calling `.next()` runs until the next `yield`, pauses execution, preserves local state, and returns `{ value, done: false }`. Useful for infinite sequences, lazy data streams, and custom iterables.

#### Q78. What are Async Iterators and `for await...of`?
- **Concepts Used:** `Symbol.asyncIterator`, Streaming Data, Paginated APIs.
- **Answer:**
  An Async Iterator's `.next()` returns a **Promise** resolving to `{ value, done }`. `for await (const value of iterable)` waits for each result in order. It also accepts synchronous iterables.

#### Q79. What are `WeakMap` and `WeakSet`, and when should you use them?
- **Concepts Used:** Weak References, Garbage Collection, Memory Safety.
- **Answer:**
  - **`WeakMap`:** Keys must be objects (or non-registered Symbols) and are held **weakly**—if no other reference to the key object exists, the GC automatically removes the entry. Not iterable, no `.size`.
  - **`WeakSet`:** Stores objects and non-registered symbols weakly.
  - **Use cases:** Associating metadata with instances without preventing their collection.

#### Q80. What are `Proxy` and `Reflect`?
- **Concepts Used:** Metaprogramming, Traps, Reactivity, Validation.
- **Answer:**
  - **`Proxy(target, handler)`:** Wraps an object to intercept fundamental operations (`get`, `set`, `has`, `deleteProperty`, `apply`) via trap functions. Useful for observing property reads and validating writes.
  - **`Reflect`:** Provides static methods matching every Proxy trap (`Reflect.get`, `Reflect.set`) to safely forward default behavior with proper `this` (`receiver`) binding.

#### Q81. What is a Pure Function and why does Immutability matter?
- **Concepts Used:** Functional Programming, Determinism, Side Effects.
- **Answer:**
  A **Pure Function**: (1) always returns the same output for the same inputs, and (2) causes **no side effects** (doesn't mutate arguments, globals, or perform I/O). Pure functions + immutable updates make code predictable, cacheable (memoizable), and trivial to unit test.

#### Q82. Explain `map()`, `filter()`, and `reduce()`.
- **Concepts Used:** Array HOFs, Immutability, Data Transformation.
- **Answer:**
  - `map(fn)`: Transforms each element 1-to-1 into a new array of the same length.
  - `filter(fn)`: Selects elements passing a predicate into a new (usually shorter) array.
  - `reduce(fn, init)`: Folds an array down into a single accumulated value (number, object, array, etc.).

#### Q83. What is Currying vs. Partial Application?
- **Concepts Used:** Closures, Arity, Functional Composition.
- **Answer:**
  - **Currying:** Transforming `f(a, b, c)` into a chain of **unary** (single-argument) functions `f(a)(b)(c)`.
  - **Partial Application:** Fixing a few arguments of a function now to produce a new function taking the remaining arguments (`f(a, b, c)` → `g(b, c)`).

#### Q84. What is Function Composition (`compose` and `pipe`)?
- **Concepts Used:** Pipelines, `reduce` / `reduceRight`, Point-Free Style.
- **Answer:**
  Combining small functions so the output of one becomes the input of the next:
  - `compose(f, g)(x)` executes right-to-left: `f(g(x))`.
  - `pipe(f, g)(x)` executes left-to-right: `g(f(x))` (often easier to read).

#### Q85. Explain Debouncing vs. Throttling with real-world examples.
- **Concepts Used:** Rate Limiting UI/Events, Timers, Closures.
- **Answer:**
  - **Debouncing:** Delays execution until `N` ms have passed **since the last event** (resets timer on every call). *Example:* Search autocomplete input.
  - **Throttling:** Guarantees execution at most **once every `N` ms**, regardless of how many times the event fires. *Example:* Limiting how often a progress callback reports updates.

#### Q86. What is Memoization?
- **Concepts Used:** Caching, Closures, Time-Space Trade-off.
- **Answer:**
  Memoization caches the return value of an expensive pure function keyed by its arguments. Subsequent calls with identical arguments return the cached result in `O(1)` instead of recomputing.

#### Q87. What is Tail Call Optimization (TCO) and Trampolining?
- **Concepts Used:** Recursion, Stack Frames, Tail Position.
- **Answer:**
  A **tail call** occurs when a function's very last action is returning the result of another function call (`return helper(n - 1, acc + n)`). TCO reuses the current stack frame so recursion takes `O(1)` stack space.
  *Note:* Proper tail calls apply under specific strict-mode conditions, and practical support varies by engine. **Trampolining** simulates TCO in any engine by returning thunks in a `while` loop.

#### Q88. What are the most common causes of Memory Leaks in JavaScript?
- **Concepts Used:** Retained References, Heap Snapshots, GC Roots.
- **Answer:**
  1. Accidental global variables (`leaked = ...` without `let/const`).
  2. Forgotten `setInterval` / `setTimeout` callbacks.
  3. Unremoved event listeners (`addEventListener` without `removeEventListener`).
  4. Long-lived objects that still reference discarded data.
  5. Unbounded in-memory caches (`Map`/`Object` growing without eviction/LRU).

#### Q89. How do you diagnose unexpected object retention?
- **Concepts Used:** Reachability, Heap Snapshots, Retainers.
- **Answer:** Repeat the same operation and compare heap snapshots at comparable points. Identify which object groups grow and which references keep them reachable. Common retainers include caches, subscriber lists, and closures held by timers.

#### Q90. How do direct `eval()` and `with` affect scope?
- **Concepts Used:** Dynamic Lookup, Strict Mode.
- **Answer:** A direct `eval(source)` can observe its caller's bindings and executes the supplied text as JavaScript. `with` adds an object to identifier lookup, so resolution can depend on runtime properties. Strict mode forbids `with`. Use explicit property access for data and `JSON.parse()` for JSON text.

---

### Section 1.7: ES Modules, Strings, Binary Data & Object Keys (Q91–Q100)

#### Q91. How do named exports, default exports, and live imports work?
- **Concepts Used:** ES Modules, Module Scope, Live Bindings.
- **Answer:** A module can have several named exports and one default export. An import of an exported binding observes updates made by the exporting module. The importing module cannot reassign that binding. If the value is a mutable object, its properties can still change.

#### Q92. What can go wrong with circular ES module imports?
- **Concepts Used:** Module Linking, Evaluation Order, Temporal Dead Zone.
- **Answer:** Modules are linked before their bodies execute. A cycle can work if bindings are read after initialization. Reading an imported `let`, `const`, or class too early can throw a `ReferenceError`. Move shared declarations into a third module or defer the read until after initialization.

#### Q93. What does dynamic `import()` return?
- **Concepts Used:** Module Namespace, Promise-Based Imports.
- **Answer:** `import(specifier)` returns a promise for a module namespace object. Call it conditionally when useful and handle loading or evaluation failures as rejections. Static `import` declarations are linked before the importing module body executes.

#### Q94. How does top-level `await` affect an importer?
- **Concepts Used:** ES Module Evaluation, Async Dependencies.
- **Answer:** An ES module can use `await` outside a function. It pauses that module's evaluation, and importing modules that depend on it wait before evaluating their own bodies. If the awaited operation rejects, module evaluation can fail and a corresponding dynamic import can reject.

#### Q95. Why can repeated calls to `RegExp.test()` alternate between true and false?
- **Concepts Used:** Regular Expressions, Global and Sticky Flags, `lastIndex`.
- **Answer:** With `g` or `y`, a regex starts at `lastIndex` and tracks its position. A nonempty successful match advances it, and a failed match resets it to zero. For independent Boolean checks, omit those flags or reset the position deliberately.

#### Q96. How do code units, code points, and grapheme clusters differ?
- **Concepts Used:** UTF-16, Unicode, `Intl.Segmenter`.
- **Answer:** `length` and bracket access use UTF-16 code units. String iteration yields Unicode code points. One visible character can contain multiple code points, such as a letter followed by a combining mark. Use `Intl.Segmenter` with `granularity: 'grapheme'` for user-perceived characters.

#### Q97. How do `ArrayBuffer`, typed arrays, and `DataView` work together?
- **Concepts Used:** Binary Data, Shared Views, Byte Order.
- **Answer:** An `ArrayBuffer` holds bytes. Typed arrays interpret them as fixed-size elements, and overlapping views observe each other's writes. `DataView` can read different numeric types by byte offset and lets you specify byte order for multi-byte operations.

#### Q98. What is the order of own property keys?
- **Concepts Used:** Ordinary Objects, Array Indices, Symbols.
- **Answer:** For an ordinary object, array-index string keys come first in ascending numeric order, then other string keys in insertion order, then symbols in insertion order. `Reflect.ownKeys()` includes all three groups. `Object.keys()` includes enumerable own string keys.

#### Q99. How do you store arbitrary keys without inherited-property collisions?
- **Concepts Used:** `Map`, Null-Prototyped Objects, `Object.hasOwn()`.
- **Answer:** Use a `Map` for arbitrary values as keys or straightforward insertion-order iteration. Use `Object.create(null)` for a dictionary with string or symbol keys and no inherited properties. On ordinary objects, use `Object.hasOwn()` to distinguish stored entries from inherited names.

#### Q100. How do you test a JavaScript utility for edge cases?
- **Concepts Used:** Input Contracts, Assertions, Async Errors.
- **Answer:** State the input contract and cover typical, empty, boundary, and invalid cases. For array utilities, check holes, mutation, and output order when relevant. For async utilities, await the result and test both fulfillment and rejection. For a built-in reimplementation, compare behavior against the native method.

---

## Part 2: Predict the Output

Run each snippet independently. A question marked **sloppy script** uses non-strict script semantics. A question marked **ES module** uses module semantics. Outputs show values and error types. Hosts may format them differently.

### Section 2.1: Coercion, Types & Operators (Q1–Q15)

#### Q1.
```js
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
```
- **Concepts Used:** Left-to-Right Associativity, `+` Operator (Addition vs. String Concatenation).
- **Output:**
  ```
  "123"
  "33"
  ```
- **Explanation:** `+` evaluates left to right. In line 1, `1 + "2"` becomes `"12"`, then `"12" + 3` becomes `"123"`. In line 2, `1 + 2` is numeric `3`, then `3 + "3"` becomes `"33"`.

#### Q2.
```js
console.log("5" - 3);
console.log("5" * "2");
console.log("5" - "hello");
```
- **Concepts Used:** Numeric Coercion (`ToNumber`), `-` / `*` Operators, `NaN`.
- **Output:**
  ```
  2
  10
  NaN
  ```
- **Explanation:** Unlike `+`, `-` and `*` only do math, so JS coerces strings to numbers. `"hello"` cannot be parsed as a number, resulting in `NaN`.

#### Q3.
```js
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof typeof 1);
```
- **Concepts Used:** `typeof` Operator, Legacy `null` Bug, Return Type of `typeof`.
- **Output:**
  ```
  "object"
  "undefined"
  "number"
  "string"
  ```
- **Explanation:** `typeof` always returns a **string**. So `typeof 1` is `"number"`, and `typeof "number"` is `"string"`.

#### Q4.
```js
console.log(true + true);
console.log(true + "1");
console.log(false == 0);
console.log(false === 0);
```
- **Concepts Used:** Boolean-to-Number Coercion, Loose vs. Strict Equality.
- **Output:**
  ```
  2
  "true1"
  true
  false
  ```
- **Explanation:** In arithmetic, `true` coerces to `1` and `false` to `0`. With `"1"`, `+` triggers string concatenation (`"true1"`). `==` coerces `false` to `0`, whereas `===` checks types (`boolean !== number`).

#### Q5.
```js
console.log(null == undefined);
console.log(null === undefined);
console.log(null == 0);
console.log(null >= 0);
```
- **Concepts Used:** Abstract Equality (`==`) vs. Relational Comparison (`>=`), Spec Quirks.
- **Output:**
  ```
  true
  false
  false
  true
  ```
- **Explanation:** By spec, `null == undefined` is `true`, and `null` is **never** `==` to any number (`0`). However, relational operators (`>=`) convert `null` to `0` (`0 >= 0` → `true`)!

#### Q6.
```js
console.log([] == ![]);
```
- **Concepts Used:** Logical NOT (`!`), Truthiness of `[]`, Abstract Equality (`==`), `ToPrimitive`.
- **Output:**
  ```
  true
  ```
- **Explanation:** `![]` evaluates first: `[]` is truthy, so `![]` is `false`. Now we have `[] == false`. `false` coerces to `0`, `[]` coerces to `""` then `0`. `0 == 0` → `true`.

#### Q7.
```js
console.log(0.1 + 0.2 === 0.3);
console.log((0.1 + 0.2).toFixed(1) === "0.3");
```
- **Concepts Used:** IEEE 754 Binary Floating-Point Precision, `toFixed()`.
- **Output:**
  ```
  false
  true
  ```
- **Explanation:** `0.1 + 0.2` in binary floating point is `0.30000000000000004`, so `=== 0.3` is `false`. `toFixed(1)` rounds and returns the string `"0.3"`.

#### Q8.
```js
console.log(1 < 2 < 3);
console.log(3 > 2 > 1);
```
- **Concepts Used:** Operator Precedence & Left-to-Right Associativity, Boolean Coercion.
- **Output:**
  ```
  true
  false
  ```
- **Explanation:** `1 < 2` is `true`, then `true < 3` → `1 < 3` → `true`. In line 2, `3 > 2` is `true`, then `true > 1` → `1 > 1` → `false`.

#### Q9.
```js
console.log(+"10" + +"20");
console.log(+"abc");
console.log(-"5");
```
- **Concepts Used:** Unary Plus (`+`) and Unary Negation (`-`), `ToNumber`.
- **Output:**
  ```
  30
  NaN
  -5
  ```
- **Explanation:** Unary `+` and `-` convert operands to numbers before applying the sign.

#### Q10.
```js
console.log(0 || "hello");
console.log(0 ?? "hello");
console.log("" ?? "default");
console.log(undefined ?? "default");
```
- **Concepts Used:** Logical OR (`||`) vs. Nullish Coalescing (`??`), Falsy vs. Nullish.
- **Output:**
  ```
  "hello"
  0
  ""
  "default"
  ```
- **Explanation:** `||` falls back on any **falsy** value (`0`, `""`). `??` falls back **only** on `null` or `undefined`.

#### Q11.
```js
console.log([1, 2] + [3, 4]);
console.log({} + []);
```
- **Concepts Used:** `ToPrimitive`, `Array.prototype.toString()`, String Concatenation.
- **Output:**
  ```
  "1,23,4"
  "[object Object]"
  ```
- **Explanation:** `+` converts arrays via `.toString()` (`"1,2" + "3,4"` → `"1,23,4"`). Inside `console.log(...)`, `{}` is parsed as an object literal, whose `.toString()` is `"[object Object]"` + `""`.

#### Q12.
```js
let a = 1;
console.log(a++ + ++a);
console.log(a);
```
- **Concepts Used:** Post-increment (`a++`) vs. Pre-increment (`++a`).
- **Output:**
  ```
  4
  3
  ```
- **Explanation:** `a++` returns `1` (then `a` becomes `2`). `++a` increments `a` to `3` and returns `3`. `1 + 3 = 4`, and `a` is `3`.

#### Q13.
```js
console.log(NaN === NaN);
console.log(Object.is(NaN, NaN));
console.log(+0 === -0);
console.log(Object.is(+0, -0));
```
- **Concepts Used:** `===` vs. `Object.is()`, IEEE 754 Edge Cases.
- **Output:**
  ```
  false
  true
  true
  false
  ```
- **Explanation:** `Object.is` treats `NaN` as equal to `NaN` and distinguishes `+0` from `-0`.

#### Q14.
```js
const a = { x: 1 };
const b = { x: 1 };
console.log(a == b, a === b);
```
- **Concepts Used:** Reference Equality, Heap Object Comparison.
- **Output:**
  ```
  false false
  ```
- **Explanation:** Two distinct object literals occupy different memory addresses in the Heap. Objects are compared by reference, not by value.

#### Q15.
```js
console.log(Boolean([]), Boolean({}), Boolean(""), Boolean("0"));
```
- **Concepts Used:** Truthy vs. Falsy Values.
- **Output:**
  ```
  true true false true
  ```
- **Explanation:** Empty array `[]`, empty object `{}`, and non-empty string `"0"` are all truthy. Only `""` is falsy here.

---

### Section 2.2: Hoisting, Scope, TDZ & Closures (Q16–Q35)

#### Q16.
```js
console.log(a);
var a = 10;
```
- **Concepts Used:** `var` Hoisting, Creation Phase.
- **Output:**
  ```
  undefined
  ```
- **Explanation:** `var a` is hoisted to the top and initialized to `undefined` before `console.log(a)` runs.

#### Q17.
```js
console.log(b);
let b = 10;
```
- **Concepts Used:** `let` Hoisting, Temporal Dead Zone (TDZ).
- **Output:**
  ```
  ReferenceError: Cannot access 'b' before initialization
  ```
- **Explanation:** `b` is hoisted into the TDZ and uninitialized until `let b = 10` executes.

#### Q18.
```js
foo();
bar();
function foo() { console.log("foo"); }
var bar = function() { console.log("bar"); };
```
- **Concepts Used:** Function Declaration Hoisting vs. Function Expression Hoisting.
- **Output:**
  ```
  "foo"
  TypeError: bar is not a function
  ```
- **Explanation:** `foo` is fully hoisted. `var bar` is hoisted as `undefined`, so invoking `undefined()` throws `TypeError`.

#### Q19.
```js
var x = 1;
function test() {
  console.log(x);
  var x = 2;
}
test();
```
- **Concepts Used:** Function Scope, Local Hoisting, Variable Shadowing.
- **Output:**
  ```
  undefined
  ```
- **Explanation:** Inside `test()`, local `var x` is hoisted to the top of `test`, shadowing the outer `x = 1`, and is `undefined` at the `console.log` line.

#### Q20.
```js
let x = 1;
function test() {
  console.log(x);
  let x = 2;
}
test();
```
- **Concepts Used:** Lexical Shadowing, TDZ Inside Inner Scope.
- **Output:**
  ```
  ReferenceError: Cannot access 'x' before initialization
  ```
- **Explanation:** Because `let x = 2` exists inside `test()`, the inner `x` shadows the outer `x` for the entire function block and is in the TDZ at `console.log(x)`.

#### Q21.
```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```
- **Concepts Used:** `var` Function/Global Scope, Closures, Event Loop (`setTimeout`).
- **Output:**
  ```
  3
  3
  3
  ```
- **Explanation:** `var i` is shared across all 3 loop iterations. By the time the `setTimeout` callbacks run after the loop finishes, `i` is `3`.

#### Q22.
```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```
- **Concepts Used:** `let` Block Scope Per Iteration, Closures.
- **Output:**
  ```
  0
  1
  2
  ```
- **Explanation:** `let` creates a fresh lexical binding for `i` on every iteration, so each callback closes over its own `i`.

#### Q23.
```js
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 0);
  })(i);
}
```
- **Concepts Used:** IIFE, Pass-by-Value, Closure Capture.
- **Output:**
  ```
  0
  1
  2
  ```
- **Explanation:** The IIFE creates a new function scope per iteration, capturing `i` into parameter `j`.

#### Q24.
```js
let count = 0;
(function immediate() {
  if (count === 0) {
    let count = 1;
    console.log(count);
  }
  console.log(count);
})();
```
- **Concepts Used:** Block Scope, Variable Shadowing.
- **Output:**
  ```
  1
  0
  ```
- **Explanation:** `let count = 1` exists only inside the `if` block. The second `console.log` reads the outer `count` (`0`).

#### Q25.
```js
function outer() {
  let x = 10;
  return function inner() {
    x++;
    console.log(x);
  };
}
const fn1 = outer();
const fn2 = outer();
fn1();
fn1();
fn2();
```
- **Concepts Used:** Closures, Independent Lexical Environments.
- **Output:**
  ```
  11
  12
  11
  ```
- **Explanation:** Each call to `outer()` creates a brand-new closure with its own `x`. `fn1` and `fn2` do not share state.

#### Q26.
```js
function createFunctions() {
  const fns = [];
  for (var i = 0; i < 3; i++) {
    fns.push(() => i);
  }
  return fns;
}
const arr = createFunctions();
console.log(arr[0](), arr[1](), arr[2]());
```
- **Concepts Used:** Closure Over Reference, `var` Loop Trap.
- **Output:**
  ```
  3 3 3
  ```
- **Explanation:** All 3 arrow functions close over the exact same `var i`, which is `3` when the loop ends.

#### Q27.
```js
let a = 10;
function foo() {
  console.log(a);
}
function bar() {
  let a = 20;
  foo();
}
bar();
```
- **Concepts Used:** Lexical (Static) Scoping vs. Dynamic Scoping.
- **Output:**
  ```
  10
  ```
- **Explanation:** JS uses lexical scoping: `foo` was defined in the global scope where `a = 10`, not inside `bar`.

#### Q28.
```js
{
  var a = 1;
  let b = 2;
}
console.log(a);
console.log(b);
```
- **Concepts Used:** Block Scope (`let`) vs. No Block Scope (`var`).
- **Output:**
  ```
  1
  ReferenceError: b is not defined
  ```
- **Explanation:** `var` ignores `{}` blocks and leaks to the enclosing global/function scope; `let` is confined to `{}`.

#### Q29.
```js
function test(a, b = a) {
  console.log(a, b);
}
test(5);
```
- **Concepts Used:** Default Parameters, Left-to-Right Parameter Scope.
- **Output:**
  ```
  5 5
  ```
- **Explanation:** Default parameters can reference earlier parameters. (Referencing a *later* parameter like `(a = b, b = 5)` would throw a TDZ `ReferenceError`.)

#### Q30.
```js
var a = 1;
function fn() {
  a = 10;
  return;
  function a() {}
}
fn();
console.log(a);
```
- **Concepts Used:** Function Declaration Hoisting Inside Function Scope.
- **Output:**
  ```
  1
  ```
- **Explanation:** `function a() {}` is hoisted to the top of `fn()`, creating a **local** `a`. Thus `a = 10` mutates the local `a`, leaving the global `a = 1` untouched!

#### Q31.
```js
function sum(a) {
  return function(b) {
    return b ? sum(a + b) : a;
  };
}
console.log(sum(1)(2)(3)(4)());
```
- **Concepts Used:** Infinite Currying, Recursion, Closures.
- **Output:**
  ```
  10
  ```
- **Explanation:** Each call with a truthy `b` returns `sum(a + b)`; calling with no argument (`b` is `undefined`) hits the base case and returns `a`.

#### Q32.
```js
console.log(typeof undeclaredVar);
```
- **Concepts Used:** `typeof` Safety Guard, Undeclared Variables.
- **Output:**
  ```
  "undefined"
  ```
- **Explanation:** `typeof` is the only operator that does not throw `ReferenceError` on an undeclared identifier. (Note: `typeof` *will* still throw `ReferenceError` if the variable is declared later with `let`/`const` in the TDZ!)

#### Q33.
```js
const obj = { a: 1 };
obj.a = 2;
console.log(obj.a);
```
- **Concepts Used:** `const` Binding vs. Object Mutability.
- **Output:**
  ```
  2
  ```
- **Explanation:** `const` prevents reassigning the variable reference (`obj = ...`), not mutating the object's properties.

#### Q34.
```js
function foo(obj) {
  obj.x = 2;
  obj = { x: 3 };
}
const myObj = { x: 1 };
foo(myObj);
console.log(myObj.x);
```
- **Concepts Used:** Pass-by-Value of Reference, Mutation vs. Reassignment.
- **Output:**
  ```
  2
  ```
- **Explanation:** `obj.x = 2` mutates the shared heap object. `obj = { x: 3 }` only reassigns the local parameter `obj`, leaving `myObj` pointing to `{ x: 2 }`.

#### Q35.
**Sloppy script.**

```js
(function() {
  var a = b = 5;
})();
console.log(typeof a, typeof b);
```
- **Concepts Used:** Chained Assignment, Accidental Global Variable (Non-Strict Mode).
- **Output:**
  ```
  "undefined" "number"
  ```
- **Explanation:** `var a = b = 5` parses as `b = 5; var a = b;`. In sloppy mode, `b` becomes an accidental global variable (`5`), while `a` stays local to the IIFE.

---

### Section 2.3: `this`, Functions, Objects & Prototypes (Q36–Q50)

#### Q36.
```js
"use strict";
const user = {
  name: "Alice",
  greet() {
    console.log(this.name);
  }
};
const greet = user.greet;
user.greet();
greet();
```
- **Concepts Used:** Implicit and Default `this` Binding.
- **Output:**
  ```text
  "Alice"
  TypeError
  ```
- **Explanation:** `user.greet()` passes `user` as the receiver. The detached strict-mode call receives `undefined` as `this`, and reading its `name` throws.

#### Q37.
```js
function makeMethods() {
  return {
    name: "inner",
    regular() { return this.name; },
    arrow: () => this.name
  };
}
const obj = makeMethods.call({ name: "outer" });
console.log(obj.regular(), obj.arrow());
```
- **Concepts Used:** Arrow Functions, Lexical `this`.
- **Output:**
  ```text
  "inner" "outer"
  ```
- **Explanation:** The regular method receives its receiver at the call site. The arrow closes over `makeMethods`'s `this`.

#### Q38.
```js
const obj = {
  name: "Charlie",
  outer() {
    const inner = () => console.log(this.name);
    inner();
  }
};
obj.outer();
```
- **Concepts Used:** Arrow Function Inheriting `this` From Enclosing Method.
- **Output:**
  ```
  "Charlie"
  ```
- **Explanation:** `outer()` is called on `obj`, so its `this` is `obj`. `inner` is an arrow function inside `outer`, so it captures `outer`'s `this` (`obj`).

#### Q39.
```js
function greet() {
  console.log(this.name);
}
const bound = greet.bind({ name: "A" }).bind({ name: "B" });
bound();
```
- **Concepts Used:** Hard Binding, Double `.bind()` Behavior.
- **Output:**
  ```
  "A"
  ```
- **Explanation:** A bound function's `this` cannot be rebound by a second `.bind()`, `.call()`, or `.apply()`.

#### Q40.
```js
function Person(name) {
  this.name = name;
}
const BoundPerson = Person.bind({ name: "Ignored" });
const p = new BoundPerson("Alice");
console.log(p.name);
```
- **Concepts Used:** `new` Precedence Over `.bind()`.
- **Output:**
  ```
  "Alice"
  ```
- **Explanation:** `new` binding has higher precedence than explicit `.bind()`. `new` creates a fresh `this` and sets `this.name = "Alice"`.

#### Q41.
```js
function Foo() {
  this.a = 1;
  return { a: 2 };
}
function Bar() {
  this.a = 1;
  return 42;
}
console.log(new Foo().a, new Bar().a);
```
- **Concepts Used:** Constructor Return Value Rules.
- **Output:**
  ```
  2 1
  ```
- **Explanation:** If a constructor returns an **object**, `new` returns that object. If it returns a **primitive** (`42`), it is ignored and `this` is returned.

#### Q42.
```js
const obj = { a: 1, b: { c: 2 } };
const copy = { ...obj };
copy.a = 10;
copy.b.c = 20;
console.log(obj.a, obj.b.c);
```
- **Concepts Used:** Spread Operator Shallow Copy, Nested Reference Sharing.
- **Output:**
  ```
  1 20
  ```
- **Explanation:** `{ ...obj }` copies top-level `a` by value, but `b` still points to the same nested object `{ c: 2 }`.

#### Q43.
```js
const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123;
a[c] = 456;
console.log(a[b]);
```
- **Concepts Used:** Object Keys Coerced to Strings (`[object Object]`).
- **Output:**
  ```
  456
  ```
- **Explanation:** Ordinary object property keys are strings or symbols. These object-valued keys both convert to strings. Both `b.toString()` and `c.toString()` produce `"[object Object]"`, so `a[c]` overwrites `a[b]`.

#### Q44.
```js
const arr = [1, 2, 3];
arr[10] = 99;
console.log(arr.length);
console.log(arr[5]);
```
- **Concepts Used:** Sparse Arrays, `length` Property.
- **Output:**
  ```
  11
  undefined
  ```
- **Explanation:** Setting index `10` updates `length` to `11` (`maxIndex + 1`) and leaves indices `3–9` as empty slots (which read as `undefined`).

#### Q45.
```js
const nums = [10, 2, 1, 20];
console.log(nums.sort());
```
- **Concepts Used:** Default `Array.prototype.sort()` String Conversion.
- **Output:**
  ```
  [1, 10, 2, 20]
  ```
- **Explanation:** Without a comparator, `.sort()` converts elements to strings (`"1" < "10" < "2" < "20"`).

#### Q46.
```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function() { return this.name; };
const dog = new Animal("Rex");
console.log(Object.getPrototypeOf(dog) === Animal.prototype);
console.log(dog.hasOwnProperty("name"), dog.hasOwnProperty("speak"));
```
- **Concepts Used:** Prototype Chain, Own vs. Inherited Properties.
- **Output:**
  ```
  true
  true false
  ```
- **Explanation:** `name` is an own property on `dog`, while `speak` lives on `Animal.prototype`.

#### Q47.
```js
class Parent {
  static greet() { return "Hello"; }
}
class Child extends Parent {}
console.log(Child.greet());
console.log(new Child().greet);
```
- **Concepts Used:** Static Method Inheritance, Class vs. Instance.
- **Output:**
  ```
  "Hello"
  undefined
  ```
- **Explanation:** `extends` sets `Child.__proto__ = Parent`, so static methods are inherited on the class, not on instances.

#### Q48.
**Sloppy script.**

```js
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2;
obj.b = 3;
console.log(obj);
```
- **Concepts Used:** `Object.freeze()`, Silent Failure in Non-Strict Mode.
- **Output:**
  ```
  { a: 1 }
  ```
- **Explanation:** `Object.freeze` makes properties non-writable and non-configurable. In sloppy mode, mutations fail silently; in strict mode, they throw `TypeError`.

#### Q49.
```js
const map = new Map();
map.set(NaN, "not a number");
console.log(map.get(NaN));
console.log(map.get(Number("abc")));
```
- **Concepts Used:** `Map` Key Equality (SameValueZero), `NaN` as Key.
- **Output:**
  ```
  "not a number"
  "not a number"
  ```
- **Explanation:** Even though `NaN !== NaN`, `Map` and `Set` use the SameValueZero algorithm where `NaN` matches `NaN`.

#### Q50.
```js
const set = new Set([1, 2, 2, 3, "3"]);
console.log([...set]);
```
- **Concepts Used:** `Set` Uniqueness, No Type Coercion, Spread Operator.
- **Output:**
  ```
  [1, 2, 3, "3"]
  ```
- **Explanation:** `Set` uses SameValueZero, which performs no coercion, treats `NaN` as equal to itself, and treats `+0` and `-0` as equal.

### Section 2.4: Event Loop, Promises & Async/Await (Q51–Q75)

#### Q51.
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
```
- **Concepts Used:** Call Stack, Microtask Queue (`Promise.then`), Macrotask Queue (`setTimeout`).
- **Output:**
  ```
  1
  4
  3
  2
  ```
- **Explanation:** Synchronous logs (`1`, `4`) run first. Then the Event Loop drains the Microtask Queue (`3`) before running the Macrotask Queue (`2`).

#### Q52.
```js
const p = new Promise((resolve) => {
  console.log("A");
  resolve("B");
  console.log("C");
});
p.then((val) => console.log(val));
console.log("D");
```
- **Concepts Used:** Synchronous Promise Executor, Asynchronous `.then()`.
- **Output:**
  ```
  A
  C
  D
  B
  ```
- **Explanation:** The Promise executor function runs **synchronously** when `new Promise` is constructed. Only `.then()` callbacks are queued as microtasks.

#### Q53.
```js
Promise.resolve(1)
  .then((x) => x + 1)
  .then((x) => { throw new Error("fail"); })
  .then((x) => console.log("skipped", x))
  .catch((err) => {
    console.log(err.message);
    return 10;
  })
  .then((x) => console.log("recovered", x));
```
- **Concepts Used:** Promise Chaining, Error Propagation, `.catch()` Recovery.
- **Output:**
  ```
  "fail"
  "recovered" 10
  ```
- **Explanation:** Throwing inside `.then()` rejects the promise, skipping subsequent `.then()`s until `.catch()`. Returning `10` from `.catch()` resolves the chain again.

#### Q54.
```js
Promise.resolve(1)
  .finally(() => {
    console.log("finally");
    return 99;
  })
  .then((val) => console.log(val));
```
- **Concepts Used:** `Promise.prototype.finally()` Pass-Through Behavior.
- **Output:**
  ```
  "finally"
  1
  ```
- **Explanation:** `.finally()` ignores its normal return value (`99`) and passes through the original resolved value (`1`). (It only overrides if it throws or returns a rejected promise.)

#### Q55.
```js
async function foo() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}
console.log("3");
foo();
console.log("4");
```
- **Concepts Used:** `async/await` Execution Flow, Microtask Suspension.
- **Output:**
  ```
  3
  1
  4
  2
  ```
- **Explanation:** Code inside `foo()` before `await` runs synchronously (`1`). `await` suspends `foo()` and queues the rest (`2`) as a microtask, so `"4"` logs before `"2"`.

#### Q56.
```js
setTimeout(() => console.log("T1"), 0);
Promise.resolve().then(() => {
  console.log("P1");
  Promise.resolve().then(() => console.log("P2"));
});
Promise.resolve().then(() => console.log("P3"));
```
- **Concepts Used:** Nested Microtasks, Microtask Queue Draining.
- **Output:**
  ```
  P1
  P3
  P2
  T1
  ```
- **Explanation:** `P1` and `P3` are queued first. When `P1` runs, it queues `P2` at the back of the Microtask Queue. All microtasks (`P1`, `P3`, `P2`) drain before `T1`.

#### Q57.
```js
setTimeout(() => {
  console.log("T1");
  Promise.resolve().then(() => console.log("P1"));
}, 0);
setTimeout(() => console.log("T2"), 0);
```
- **Concepts Used:** Interleaved Macrotask & Microtask Drain Per Turn.
- **Output:**
  ```
  T1
  P1
  T2
  ```
- **Explanation:** After **each** macrotask (`T1`), the Event Loop drains the Microtask Queue (`P1`) before moving to the next macrotask (`T2`).

#### Q58.
```js
Promise.resolve(1)
  .then(2)
  .then(Promise.resolve(3))
  .then(console.log);
```
- **Concepts Used:** Promise Value Fallthrough (Non-Function Arguments in `.then()`).
- **Output:**
  ```
  1
  ```
- **Explanation:** Passing a non-function (`2` or a Promise object) to `.then()` is ignored by the spec, so the original value `1` falls through to `console.log`.

#### Q59.
```js
const p1 = new Promise((res) => setTimeout(() => res("one"), 100));
const p2 = new Promise((_, rej) => setTimeout(() => rej("err"), 50));
Promise.all([p1, p2])
  .then((res) => console.log("then", res))
  .catch((err) => console.log("catch", err));
```
- **Concepts Used:** `Promise.all()` Fail-Fast Rejection.
- **Output:**
  ```
  "catch" "err"
  ```
- **Explanation:** `Promise.all` rejects immediately as soon as the fastest rejection (`p2` at 50ms) occurs.

#### Q60.
```js
const p1 = Promise.reject("err1");
const p2 = new Promise((res) => setTimeout(() => res("ok"), 50));
Promise.any([p1, p2]).then(console.log);
```
- **Concepts Used:** `Promise.any()` First Fulfillment.
- **Output:**
  ```
  "ok"
  ```
- **Explanation:** `Promise.any` ignores `p1`'s rejection and resolves with the first fulfilled promise (`p2`).

#### Q61.
```js
const p1 = Promise.reject("err1");
const p2 = new Promise((res) => setTimeout(() => res("ok"), 50));
Promise.race([p1, p2])
  .then(console.log)
  .catch((e) => console.log("caught:", e));
```
- **Concepts Used:** `Promise.race()` First Settlement (Fulfill OR Reject).
- **Output:**
  ```
  "caught: err1"
  ```
- **Explanation:** `Promise.race` settles with whichever promise settles first, even if it's a rejection (`p1`).

#### Q62.
```js
async function test() {
  return await Promise.resolve("hello");
}
console.log(test());
```
- **Concepts Used:** `async` Function Always Returns a Promise.
- **Output:**
  ```
  Promise { <pending> }
  ```
- **Explanation:** An `async` function synchronously returns a `Promise` object, not `"hello"`.

#### Q63.
```js
async function f() {
  try {
    return Promise.reject("boom");
  } catch (e) {
    console.log("caught:", e);
  }
}
f().catch((e) => console.log("outer:", e));
```
- **Concepts Used:** `return promise` vs. `return await promise` Inside `try/catch`.
- **Output:**
  ```
  "outer: boom"
  ```
- **Explanation:** Returning an already rejected promise does not throw inside the `try`. Use `return await` there when the local `catch` must handle the rejection.

#### Q64.
```js
console.log("start");
queueMicrotask(() => console.log("micro1"));
Promise.resolve().then(() => console.log("promise1"));
queueMicrotask(() => console.log("micro2"));
console.log("end");
```
- **Concepts Used:** FIFO Order in Microtask Queue (`queueMicrotask` & `Promise.then`).
- **Output:**
  ```
  start
  end
  micro1
  promise1
  micro2
  ```
- **Explanation:** `queueMicrotask` and `Promise.then` share the same FIFO Microtask Queue in standard JS.

#### Q65.
```js
const thenable = {
  then(resolve) {
    console.log("thenable");
    resolve("value");
  }
};
Promise.resolve(thenable).then(console.log);
Promise.resolve().then(() => console.log("other reaction"));
console.log("sync");
```
- **Concepts Used:** Thenable Assimilation, Promise Jobs.
- **Output:**
  ```text
  sync
  thenable
  other reaction
  value
  ```
- **Explanation:** JavaScript queues a job to invoke the thenable's `then`. That job schedules the fulfillment reaction behind the already-queued `other reaction`.

#### Q66.
```js
let complete;
const inner = new Promise((resolve) => { complete = resolve; });
const outer = new Promise((resolve, reject) => {
  resolve(inner);
  reject("ignored");
});
outer.then(console.log);
complete("accepted");
console.log("sync");
```
- **Concepts Used:** Promise Resolution Lock-In, Adoption.
- **Output:**
  ```text
  sync
  accepted
  ```
- **Explanation:** Resolving with `inner` locks the eventual outcome to that promise. The later call to `reject` has no effect, and the fulfillment reaction runs asynchronously.

#### Q67.
```js
const p = new Promise((resolve, reject) => {
  resolve("first");
  reject("second");
  resolve("third");
});
p.then(console.log).catch(console.log);
```
- **Concepts Used:** Promise State Immutability.
- **Output:**
  ```
  "first"
  ```
- **Explanation:** Once a Promise settles (`resolve("first")`), subsequent `resolve` or `reject` calls are silently ignored.

#### Q68.
```js
async function a() {
  console.log("a1");
  await b();
  console.log("a2");
}
async function b() {
  console.log("b1");
}
a();
console.log("sync");
```
- **Concepts Used:** Nested `async` Calls, Synchronous Part Before `await`.
- **Output:**
  ```
  a1
  b1
  sync
  a2
  ```
- **Explanation:** `a()` logs `"a1"`, calls `b()` synchronously (`"b1"`), then `await` pauses `a()` and queues `"a2"` as a microtask. `"sync"` runs next, then `"a2"`.

#### Q69.
```js
Promise.all([]).then((res) => console.log("all:", res));
Promise.race([]).then((res) => console.log("race:", res));
```
- **Concepts Used:** Empty Iterable Edge Cases in `Promise.all` and `Promise.race`.
- **Output:**
  ```
  "all:" []
  ```
- **Explanation:** `Promise.all([])` resolves immediately with `[]`. `Promise.race([])` stays **pending forever** and never settles!

#### Q70.
```js
Promise.resolve()
  .then(() => {
    console.log(1);
    throw new Error("oops");
  })
  .then(() => console.log(2))
  .catch(() => console.log(3))
  .then(() => console.log(4));
```
- **Concepts Used:** Promise Chain Recovery After `.catch()`.
- **Output:**
  ```
  1
  3
  4
  ```
- **Explanation:** `.catch()` handles the error and returns `undefined` (a fulfilled promise), so `.then(() => console.log(4))` still executes.

#### Q71.
```js
let x = 0;
async function increment() {
  x += await 2;
  console.log(x);
}
increment();
x += 1;
console.log(x);
```
- **Concepts Used:** Evaluation Order Around `await` (Left-hand operand `x` captured before `await`!).
- **Output:**
  ```
  1
  2
  ```
- **Explanation:** `x += await 2` evaluates as `x = x + (await 2)`. The left-hand `x` (`0`) is read **before** `await` suspends! Then `x += 1` makes global `x = 1` and logs `1`. When `increment` resumes, it computes `0 + 2 = 2` and sets `x = 2`.

#### Q72.
```js
const delay = (ms) => new Promise((res) => setTimeout(res, ms));
async function run() {
  const start = Date.now();
  await Promise.all([delay(100), delay(100)]);
  // vs await delay(100); await delay(100);
  console.log("done", Date.now() - start);
}
run();
```
- **Concepts Used:** Concurrent vs. Sequential `await`.
- **Output:**
  ```
  done 100  (approximately, depending on scheduling)
  ```
- **Explanation:** Starting both `delay(100)` calls before `Promise.all` runs their timers concurrently.

#### Q73.
```js
Promise.reject("err")
  .finally(() => { throw new Error("finally err"); })
  .catch((e) => console.log(e.message));
```
- **Concepts Used:** `.finally()` Overriding Rejection When It Throws.
- **Output:**
  ```
  "finally err"
  ```
- **Explanation:** While `.finally()` normally passes through the previous rejection, throwing inside `.finally()` replaces the rejection reason with the new error.

#### Q74.
```js
const p = Promise.resolve("ok");
p.then(() => console.log("1"));
p.then(() => console.log("2"));
```
- **Concepts Used:** Multiple `.then()` Handlers on the Same Promise (Branching vs. Chaining).
- **Output:**
  ```
  1
  2
  ```
- **Explanation:** Attaching two `.then()` handlers to `p` queues both callbacks in registration order once `p` resolves.

#### Q75.
```js
new Promise((resolve) => {
  resolve(Promise.reject("inner error"));
}).then(
  () => console.log("fulfilled"),
  (err) => console.log("rejected:", err)
);
```
- **Concepts Used:** Promise Resolution Unwrapping (`resolve(rejectedPromise)`).
- **Output:**
  ```
  "rejected: inner error"
  ```
- **Explanation:** Calling `resolve(otherPromise)` adopts `otherPromise`'s state—it does **not** blindly fulfill if `otherPromise` rejects!

---

### Section 2.5: Advanced JS — Generators, Proxy, Destructuring, `class` & Quirks (Q76–Q100)

#### Q76.
```js
function* gen() {
  const x = yield 1;
  const y = yield x + 2;
  return y;
}
const it = gen();
console.log(it.next());
console.log(it.next(10));
console.log(it.next(20));
```
- **Concepts Used:** Generators, Two-Way Communication via `it.next(value)`.
- **Output:**
  ```
  { value: 1, done: false }
  { value: 12, done: false }
  { value: 20, done: true }
  ```
- **Explanation:** The first `next()` runs to `yield 1`. `next(10)` replaces the `yield 1` expression with `10`, so `x = 10` and `yield 10 + 2` yields `12`. `next(20)` sets `y = 20` and returns `{ value: 20, done: true }`.

#### Q77.
```js
function* g1() { yield 1; yield 2; }
function* g2() { yield* g1(); yield 3; }
console.log([...g2()]);
```
- **Concepts Used:** `yield*` Delegation, Spread on Generator Iterable.
- **Output:**
  ```
  [1, 2, 3]
  ```
- **Explanation:** `yield*` delegates iteration to another iterable/generator `g1()`.

#### Q78.
```js
const { a = 1, b = 2 } = { a: undefined, b: null };
console.log(a, b);
```
- **Concepts Used:** Destructuring Default Values (`undefined` vs. `null`).
- **Output:**
  ```
  1 null
  ```
- **Explanation:** Destructuring defaults trigger **only** when the property value is strictly `undefined`, never for `null`.

#### Q79.
```js
const { a: x = 10 } = { a: 5 };
console.log(x);
console.log(typeof a);
```
- **Concepts Used:** Destructuring Renaming (`prop: newName`) + Default Value.
- **Output:**
  ```
  5
  "undefined"
  ```
- **Explanation:** `a: x = 10` extracts property `a` into a variable named `x`; no variable `a` is declared.

#### Q80.
```js
const target = { count: 0 };
const proxy = new Proxy(target, {
  get(obj, prop) {
    return prop in obj ? obj[prop] : 42;
  }
});
console.log(proxy.count, proxy.missing);
```
- **Concepts Used:** `Proxy`, `get` Trap, `in` Operator.
- **Output:**
  ```
  0 42
  ```
- **Explanation:** The `get` trap intercepts property reads and returns `42` for missing properties.

#### Q81.
```js
const sym = Symbol("id");
const obj = { name: "JS", [sym]: 123 };
console.log(Object.keys(obj));
console.log(Reflect.ownKeys(obj));
```
- **Concepts Used:** `Symbol` Keys Hidden From `Object.keys()`, `Reflect.ownKeys()`.
- **Output:**
  ```
  ["name"]
  ["name", Symbol(id)]
  ```
- **Explanation:** `Symbol` keys are skipped by `Object.keys`, `for...in`, and `JSON.stringify`, but returned by `Reflect.ownKeys` and `Object.getOwnPropertySymbols`.

#### Q82.
```js
class Counter {
  #count = 0;
  inc() { return ++this.#count; }
}
const c = new Counter();
console.log(c.inc());
console.log(c["#count"]);
```
- **Concepts Used:** Private Class Fields (`#field`) vs. String Property Access.
- **Output:**
  ```
  1
  undefined
  ```
- **Explanation:** `#count` is a true private slot, not a string key named `"#count"`.

#### Q83.
```js
console.log([1, 2, 3].reduce((acc, cur) => acc + cur));
console.log([].reduce((acc, cur) => acc + cur, 0));
```
- **Concepts Used:** `Array.prototype.reduce()` With and Without Initial Value.
- **Output:**
  ```
  6
  0
  ```
- **Explanation:** Without an initial value, `reduce` uses the first present element and skips holes. It throws a `TypeError` if there is no present element.

#### Q84.
```js
const arr = [1, 2, 3].map((num) => {
  if (num > 1) return;
  return num * 2;
});
console.log(arr);
```
- **Concepts Used:** `Array.prototype.map()` Always Returns Same Length.
- **Output:**
  ```
  [2, undefined, undefined]
  ```
- **Explanation:** `return;` returns `undefined`, and `.map()` retains the original length, preserving holes in a sparse input (use `.filter()` or `.flatMap()` to omit items).

#### Q85.
```js
console.log(["1", "2", "3"].map(parseInt));
```
- **Concepts Used:** `map` Callback Arguments `(val, index, arr)`, `parseInt(str, radix)`.
- **Output:**
  ```
  [1, NaN, NaN]
  ```
- **Explanation:** `map` passes `(value, index)` to `parseInt`: `parseInt("1", 0)` → `1`, `parseInt("2", 1)` → `NaN` (invalid radix 1), `parseInt("3", 2)` → `NaN` (`"3"` is invalid in base 2).

#### Q86.
```js
const obj = { a: 1, b: undefined, c: () => {}, d: 2 };
console.log(JSON.stringify(obj));
```
- **Concepts Used:** `JSON.stringify()` Omission Rules.
- **Output:**
  ```
  '{"a":1,"d":2}'
  ```
- **Explanation:** `JSON.stringify` omits object properties whose values are `undefined`, functions, or `Symbol`s. (Inside an array, they become `null`.)

#### Q87.
```js
const user = {
  name: "Alice",
  toJSON() {
    return { custom: this.name };
  }
};
console.log(JSON.stringify(user));
```
- **Concepts Used:** `toJSON()` Hook in `JSON.stringify()`.
- **Output:**
  ```
  '{"custom":"Alice"}'
  ```
- **Explanation:** If an object has a `.toJSON()` method, `JSON.stringify` calls it and serializes its return value.

#### Q88.
**Sloppy script.**

```js
const obj = { a: 1 };
console.log(delete obj.a, delete obj.missing);
let x = 10;
console.log(delete x);
```
- **Concepts Used:** `delete` Operator Return Values, Non-Configurable Bindings.
- **Output:**
  ```
  true true
  false
  ```
- **Explanation:** `delete` returns `true` for configurable properties (even non-existent ones!), and `false` for `var`/`let`/`const` bindings in sloppy mode (throws `SyntaxError` in strict mode).

#### Q89.
**Sloppy script.**

```js
function sum(a, b) {
  a = 10;
  return arguments[0] + arguments[1];
}
console.log(sum(1, 2));
```
- **Concepts Used:** `arguments` Syncing in Non-Strict Mode.
- **Output:**
  ```
  12
  ```
- **Explanation:** In non-strict mode (without default/rest params), `arguments[0]` stays linked to parameter `a`. In `'use strict'`, `arguments[0]` remains `1` (output `3`).

#### Q90.
```js
const obj = {
  a: 1,
  b: 2
};
Object.defineProperty(obj, "c", { value: 3, enumerable: false });
console.log(Object.keys(obj));
console.log(obj.c);
```
- **Concepts Used:** `Object.defineProperty()` Default Attributes (`enumerable: false`).
- **Output:**
  ```
  ["a", "b"]
  3
  ```
- **Explanation:** Non-enumerable properties are accessible directly (`obj.c`) but hidden from `Object.keys()` and `for...in`.

#### Q91.
```js
const a = { x: 1 };
const b = Object.create(a);
b.y = 2;
delete b.x;
console.log(b.x, b.y);
```
- **Concepts Used:** `delete` Only Deletes Own Properties, Not Prototype Properties.
- **Output:**
  ```
  1 2
  ```
- **Explanation:** `delete b.x` does nothing because `x` is inherited from `a`, not an own property of `b`.

#### Q92.
```js
console.log(1..toString());
console.log((1).toString());
```
- **Concepts Used:** Number Literal Dot Parsing (Decimal Point vs. Member Access).
- **Output:**
  ```
  "1"
  "1"
  ```
- **Explanation:** `1.toString()` is a `SyntaxError` because the first `.` is parsed as a decimal point. `1..toString()` or `(1).toString()` works.

#### Q93.
```js
function add(a, b = 2, c) {}
console.log(add.length);
```
- **Concepts Used:** `Function.prototype.length` (Counts Params Before First Default).
- **Output:**
  ```
  1
  ```
- **Explanation:** `fn.length` counts parameters up to (but excluding) the first parameter with a default value or rest parameter.

#### Q94.
**ES module.**

```js
export {};
console.log(this, typeof globalThis);
```
- **Concepts Used:** Module Scope, Top-Level `this`, `globalThis`.
- **Output:**
  ```text
  undefined object
  ```
- **Explanation:** An ES module's top-level `this` is `undefined`. The separate `globalThis` binding still exposes the host's global `this` value.

#### Q95.
```js
const wm = new WeakMap();
let key = { id: 1 };
wm.set(key, "secret");
console.log(wm.has(key));
key = null;
// After GC, the entry is automatically removed
```
- **Concepts Used:** `WeakMap` Weak Key References, Garbage Collection.
- **Output:**
  ```
  true
  ```
- **Explanation:** While `key` is alive, `wm.has(key)` is `true`. Once `key = null` removes the only strong reference, GC can reclaim the key and its `WeakMap` entry.

#### Q96.
```js
const arr = [1, [2, [3, [4]]]];
console.log(arr.flat(2));
```
- **Concepts Used:** `Array.prototype.flat(depth)`.
- **Output:**
  ```
  [1, 2, 3, [4]]
  ```
- **Explanation:** `.flat(2)` flattens 2 levels deep; `[4]` remains nested at depth 3. Use `.flat(Infinity)` to flatten completely.

#### Q97.
**Sloppy script.**

```js
const str = "hello";
str[0] = "H";
console.log(str);
```
- **Concepts Used:** String Immutability.
- **Output:**
  ```
  "hello"
  ```
- **Explanation:** Strings are immutable primitives; character index assignment fails silently in sloppy mode (throws `TypeError` in strict mode).

#### Q98.
```js
console.log(Math.max());
console.log(Math.min());
```
- **Concepts Used:** `Math.max()` / `Math.min()` Identity Elements.
- **Output:**
  ```
  -Infinity
  Infinity
  ```
- **Explanation:** With zero arguments, `Math.max()` returns `-Infinity` (the identity for maximum) and `Math.min()` returns `Infinity`.

#### Q99.
```js
const obj = {
  a: 1,
  b: 2,
  a: 3
};
console.log(obj);
```
- **Concepts Used:** Duplicate Keys in Object Literals.
- **Output:**
  ```
  { a: 3, b: 2 }
  ```
- **Explanation:** Later duplicate keys overwrite earlier values while preserving the first key's position.

#### Q100.
```js
console.log(typeof (() => {}));
console.log(typeof class A {});
console.log(typeof []);
```
- **Concepts Used:** `typeof` on Functions, Classes, and Arrays.
- **Output:**
  ```
  "function"
  "function"
  "object"
  ```
- **Explanation:** Functions and ES6 `class`es (which are constructor functions under the hood) both return `"function"`. Arrays return `"object"` (use `Array.isArray()`).

---

## Part 3: Coding Exercises

### Section 3.1: Core Strings, Arrays & Logic (Q1–Q20)

#### Q1. Reverse a string by grapheme without using `reverse()`.
- **Concepts Used:** `Intl.Segmenter`, String Iteration.
```js
function reverseString(str) {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  const segments = Array.from(segmenter.segment(str), ({ segment }) => segment);
  const reversed = [];
  for (let i = segments.length - 1; i >= 0; i--) {
    reversed.push(segments[i]);
  }
  return reversed.join("");
}
```
- **Behavior:** This keeps combining sequences and joined emoji together, unlike reversing individual UTF-16 code units or code points.

#### Q2. Check whether a string is a palindrome, considering ASCII letters and digits and ignoring case.
- **Concepts Used:** Two Pointers, Regex, Case Normalization.
```js
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0, right = clean.length - 1;
  while (left < right) {
    if (clean[left++] !== clean[right--]) return false;
  }
  return true;
}
```

#### Q3. Remove duplicates from an array (preserving order).
- **Concepts Used:** `Set`, Spread Operator.
```js
const unique = (arr) => [...new Set(arr)];
```
- **Complexity:** Time `O(n)`, Space `O(n)`.

#### Q4. Count character/element frequencies in a string or array.
- **Concepts Used:** `Map` or Object, Frequency Counting.
```js
function countFrequency(items) {
  const map = new Map();
  for (const item of items) {
    map.set(item, (map.get(item) || 0) + 1);
  }
  return map;
}
```

#### Q5. Check if two strings are Anagrams.
- **Concepts Used:** Frequency Map, Early Exit, `O(n)` Time.
```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const counts = {};
  for (const ch of s) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of t) {
    if (!counts[ch]) return false;
    counts[ch]--;
  }
  return true;
}
```

#### Q6. Find the Two Sum indices (indices of two numbers adding up to `target`).
- **Concepts Used:** `Map`, Complement Lookup, `O(n)` Time.
```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (seen.has(diff)) return [seen.get(diff), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

#### Q7. Deeply flatten a nested array without `Array.prototype.flat()`.
- **Concepts Used:** Recursion, `Array.isArray()`, Stack/Accumulator.
```js
function flattenDeep(arr) {
  const res = [];
  for (const item of arr) {
    if (Array.isArray(item)) res.push(...flattenDeep(item));
    else res.push(item);
  }
  return res;
}
```

#### Q8. Split an array into chunks of size `n`.
- **Concepts Used:** `Array.prototype.slice()`, Loop Stepping.
```js
function chunk(arr, size) {
  if (!Number.isInteger(size) || size <= 0) throw new RangeError("Size must be a positive integer");
  const res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}
```

#### Q9. Find the intersection of two arrays (unique elements present in both).
- **Concepts Used:** `Set`, `Array.prototype.filter()`.
```js
function intersection(a, b) {
  const setB = new Set(b);
  return [...new Set(a)].filter((x) => setB.has(x));
}
```

#### Q10. Group an array of objects by a given property key (like `Object.groupBy`).
- **Concepts Used:** `Array.prototype.reduce()`, Dynamic Object Keys.
```js
function groupBy(arr, keyOrFn) {
  return arr.reduce((acc, item) => {
    const key = typeof keyOrFn === "function" ? keyOrFn(item) : item[keyOrFn];
    (acc[key] ??= []).push(item);
    return acc;
  }, Object.create(null));
}
```

#### Q11. Capitalize the first letter of every word in a sentence.
- **Concepts Used:** `split()`, `map()`, `slice()`, `join()`.
```js
const titleCase = (str) =>
  str
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
```

#### Q12. Find the second largest unique number in an array in a single pass.
- **Concepts Used:** Single-Pass Tracking, `-Infinity` Sentinel.
```js
function secondLargest(nums) {
  let first = -Infinity, second = -Infinity;
  for (const n of nums) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}
```

#### Q13. Move all zeroes to the end of an array in-place while preserving relative order.
- **Concepts Used:** Two Pointers (Read/Write Index), In-Place Mutation.
```js
function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}
```

#### Q14. Rotate an array to the right by `k` steps in-place (`O(1)` extra space).
- **Concepts Used:** Array Reversal Trick, Modulo Arithmetic.
```js
function rotate(nums, k) {
  const n = nums.length;
  if (n === 0) return nums;
  k = ((k % n) + n) % n;
  const rev = (l, r) => {
    while (l < r) [nums[l++], nums[r--]] = [nums[r], nums[l]];
  };
  rev(0, n - 1);
  rev(0, k - 1);
  rev(k, n - 1);
  return nums;
}
```

#### Q15. Find the missing number in an array containing `n` distinct numbers from `0` to `n`.
- **Concepts Used:** Gauss Sum Formula (or XOR), `O(n)` Time, `O(1)` Space.
```js
function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((a, b) => a + b, 0);
  return expected - actual;
}
```

#### Q16. Merge two sorted arrays into one sorted array.
- **Concepts Used:** Two Pointers, Merge Step of Merge Sort.
```js
function mergeSorted(a, b) {
  const res = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    res.push(a[i] <= b[j] ? a[i++] : b[j++]);
  }
  return res.concat(a.slice(i), b.slice(j));
}
```

#### Q17. Find the first non-repeating character in a string.
- **Concepts Used:** `Map` (Preserves Insertion Order), Two-Pass Frequency.
```js
function firstUniqueChar(str) {
  const freq = new Map();
  for (const ch of str) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (const [ch, count] of freq) {
    if (count === 1) return ch;
  }
  return null;
}
```

#### Q18. Implement FizzBuzz for `1..n`.
- **Concepts Used:** Modulo Operator, Clean Conditional Ordering.
```js
function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    let s = "";
    if (i % 3 === 0) s += "Fizz";
    if (i % 5 === 0) s += "Buzz";
    out.push(s || String(i));
  }
  return out;
}
```

#### Q19. Sort an array of objects by multiple keys (e.g., `age` asc, then `name` asc).
- **Concepts Used:** `Array.prototype.toSorted()`, `localeCompare()`, Comparator Chaining.
```js
function sortUsers(users) {
  return [...users].sort((a, b) => a.age - b.age || a.name.localeCompare(b.name));
}
```

#### Q20. Deduplicate an array of objects by a specific key (e.g., `id`).
- **Concepts Used:** `Map` Keyed by `id`, Preserving Last/First Occurrence.
```js
function uniqueBy(arr, key) {
  const seen = new Set();
  return arr.filter((item) => {
    if (seen.has(item[key])) return false;
    seen.add(item[key]);
    return true;
  });
}
```

---

### Section 3.2: Built-in Reimplementations (Q21–Q40)

These are interview implementations with the input contracts stated in each answer. Use the native methods in application code.

#### Q21. Reimplement `map()` for ordinary arrays.
- **Concepts Used:** Length Snapshot, Sparse Arrays, Callback Receiver.
```js
function myMap(array, callback, thisArg) {
  if (typeof callback !== "function") throw new TypeError("Expected a callback");
  const length = array.length;
  const result = new Array(length);
  for (let i = 0; i < length; i++) {
    if (i in array) result[i] = Reflect.apply(callback, thisArg, [array[i], i, array]);
  }
  return result;
}
```
- **Behavior:** Holes stay holes, and elements appended past the original length are ignored. This version assumes an ordinary array and returns an ordinary array.

#### Q22. Reimplement the common behavior of `Array.prototype.myFilter`.
- **Concepts Used:** `Array.prototype`, Predicate Filtering, `call(thisArg, ...)`.
```js
Array.prototype.myFilter = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError("Expected a callback");
  const length = this.length;
  const res = [];
  for (let i = 0; i < length; i++) {
    if (i in this && Reflect.apply(cb, thisArg, [this[i], i, this])) {
      res.push(this[i]);
    }
  }
  return res;
};
```

#### Q23. Reimplement the common behavior of `Array.prototype.myReduce`.
- **Concepts Used:** Accumulator Initialization, Empty Array Error Handling.
```js
Array.prototype.myReduce = function (cb, initialValue) {
  if (typeof cb !== "function") throw new TypeError("Expected a callback");
  const length = this.length;
  let hasInit = arguments.length >= 2;
  let acc = initialValue;
  let start = 0;

  if (!hasInit) {
    while (start < length && !(start in this)) start++;
    if (start >= length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[start++];
  }

  for (let i = start; i < length; i++) {
    if (i in this) acc = cb(acc, this[i], i, this);
  }
  return acc;
};
```

#### Q24. Reimplement the common behavior of `Array.prototype.myFlat(depth)`.
- **Concepts Used:** Recursion, Default Parameter `depth = 1`.
```js
Array.prototype.myFlat = function (depth = 1) {
  const res = [];
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;
    if (Array.isArray(this[i]) && depth > 0) {
      res.push(...this[i].myFlat(depth - 1));
    } else {
      res.push(this[i]);
    }
  }
  return res;
};
```

#### Q25. Reimplement `call()` using the language's reflection API.
- **Concepts Used:** `Reflect.apply()`, Receiver, Rest Parameters.
```js
function myCall(fn, receiver, ...args) {
  return Reflect.apply(fn, receiver, args);
}
```
- **Behavior:** The target function controls receiver coercion. A strict function receives the supplied value unchanged. The receiver object is never modified.

#### Q26. Reimplement `apply()` using the language's reflection API.
- **Concepts Used:** `Reflect.apply()`, Array-Like Arguments.
```js
function myApply(fn, receiver, args) {
  return Reflect.apply(fn, receiver, args ?? []);
}
```
- **Behavior:** The argument list may be array-like without being iterable. A nullish list supplies no arguments.

#### Q27. Implement a simplified binding helper for an ordinary constructor function.
- **Concepts Used:** Closures, Partial Application, `new.target`, `Reflect.construct()`.
```js
function myBind(target, receiver, ...boundArgs) {
  function bound(...callArgs) {
    const args = [...boundArgs, ...callArgs];
    if (new.target) {
      return Reflect.construct(target, args, new.target === bound ? target : new.target);
    }
    return Reflect.apply(target, receiver, args);
  }
  Object.defineProperty(bound, Symbol.hasInstance, {
    value(instance) {
      return instance instanceof target;
    }
  });
  return bound;
}
```
- **Behavior:** Calling the wrapper uses the bound receiver. Constructing it directly uses the target constructor. This exercise covers direct calls, direct construction, and instance checks. Native bound functions also have special metadata and constructor behavior.

#### Q28. Implement construction as a function `myNew(Constructor, ...args)`.
- **Concepts Used:** `Reflect.construct()`, Constructor Semantics.
```js
function myNew(Constructor, ...args) {
  return Reflect.construct(Constructor, args);
}
```
- **Behavior:** This calls the language's construction operation, so it supports classes, honors constructor return rules, and rejects non-constructors.

#### Q29. Implement `instanceof` as a function `myInstanceOf(obj, Constructor)`.
- **Concepts Used:** Prototype Chain Traversal, `Object.getPrototypeOf()`.
```js
function myInstanceOf(obj, Constructor) {
  if (obj == null || (typeof obj !== "object" && typeof obj !== "function")) return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Constructor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}
```

#### Q30. Create an object with a chosen prototype using `Reflect`.
- **Concepts Used:** Prototype Validation, Null Prototypes.
```js
function myObjectCreate(proto) {
  if (proto !== null && typeof proto !== "object" && typeof proto !== "function") {
    throw new TypeError("Expected an object or null as prototype");
  }
  const result = {};
  Reflect.setPrototypeOf(result, proto);
  return result;
}
```
- **Behavior:** This implements the one-argument form. Passing `null` produces an object with no inherited properties.

#### Q31. Reimplement the common behavior of `Object.assign(target, ...sources)`.
- **Concepts Used:** `Reflect.ownKeys()` / `Object.keys()`, Property Copying.
```js
function myObjectAssign(target, ...sources) {
  if (target == null) throw new TypeError("Cannot convert undefined or null to object");
  const to = Object(target);
  for (const src of sources) {
    if (src == null) continue;
    for (const key of Object.keys(src)) {
      to[key] = src[key];
    }
    for (const sym of Object.getOwnPropertySymbols(src)) {
      if (Object.getOwnPropertyDescriptor(src, sym).enumerable) {
        to[sym] = src[sym];
      }
    }
  }
  return to;
}
```

#### Q32. Reimplement `Promise.all()` for iterable inputs.
- **Concepts Used:** Iterable Consumption, Promise Adoption, Input Order, Fail-Fast Rejection.
```js
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const results = [];
    let pending = 1;
    let index = 0;

    for (const item of iterable) {
      const position = index++;
      pending++;
      Promise.resolve(item).then((value) => {
        results[position] = value;
        if (--pending === 0) resolve(results);
      }, reject);
    }

    if (--pending === 0) resolve(results);
  });
}
```
- **Behavior:** Empty input fulfills with `[]`. A rejected item or a thrown iterator error rejects the result. This version uses the built-in `Promise` constructor.

#### Q33. Reimplement `Promise.allSettled()` for iterable inputs.
- **Concepts Used:** Status Objects, Promise Adoption, Iterator Errors.
```js
async function promiseAllSettled(iterable) {
  const results = [];
  for (const item of iterable) {
    results.push(Promise.resolve(item).then(
      (value) => ({ status: "fulfilled", value }),
      (reason) => ({ status: "rejected", reason })
    ));
  }
  return Promise.all(results);
}
```
- **Behavior:** An input promise's rejection becomes a status object. A failure while iterating the input still rejects the result. The results preserve input order.

#### Q34. Reimplement the common behavior of `Promise.race(promises)`.
- **Concepts Used:** First Settlement Wins.
```js
function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    for (const item of iterable) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}
```

#### Q35. Reimplement `Promise.any()` for iterable inputs.
- **Concepts Used:** First Fulfillment, `AggregateError`, Error Order.
```js
function promiseAny(iterable) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let pending = 1;
    let index = 0;

    function countRejection() {
      if (--pending === 0) {
        reject(new AggregateError(errors, "All promises were rejected"));
      }
    }

    for (const item of iterable) {
      const position = index++;
      pending++;
      Promise.resolve(item).then(resolve, (error) => {
        errors[position] = error;
        countRejection();
      });
    }

    countRejection();
  });
}
```
- **Behavior:** The first fulfillment wins. If every item rejects, the aggregate lists the reasons in input order. Empty input rejects with an empty error list. A thrown iterator error rejects the result directly.

#### Q36. Implement a `sleep(ms)` helper function.
- **Concepts Used:** Promises, `setTimeout`.
```js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
```

#### Q37. Implement `once(fn)` so a function can only execute once (returning the first result on later calls).
- **Concepts Used:** Closures, State Flag, `apply(this, args)`.
```js
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
```

#### Q38. Reimplement the common behavior of `Array.prototype.myFind`.
- **Concepts Used:** Early Return on Match, `undefined` Fallback.
```js
Array.prototype.myFind = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError("Expected a callback");
  const length = this.length;
  for (let i = 0; i < length; i++) {
    const value = this[i];
    if (Reflect.apply(cb, thisArg, [value, i, this])) return value;
  }
  return undefined;
};
```

#### Q39. Reimplement the common behavior of `Array.prototype.myForEach`.
- **Concepts Used:** `Array.prototype`, Sparse Array Guard.
```js
Array.prototype.myForEach = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError("Expected a callback");
  const length = this.length;
  for (let i = 0; i < length; i++) {
    if (i in this) Reflect.apply(cb, thisArg, [this[i], i, this]);
  }
};
```

#### Q40. Reimplement the common behavior of `Object.is(a, b)`.
- **Concepts Used:** `NaN` Check (`a !== a`), `+0` vs `-0` Check (`1 / a === 1 / b`).
```js
function myObjectIs(a, b) {
  if (a === b) {
    return a !== 0 || 1 / a === 1 / b;
  }
  return a !== a && b !== b;
}
```

---

### Section 3.3: Closures, Functional Utilities & Async Patterns (Q41–Q60)

#### Q41. Implement `debounce(fn, delay)` with a `.cancel()` method.
- **Concepts Used:** Closures, `setTimeout`, `clearTimeout`, `this` Preservation.
```js
function debounce(fn, delay) {
  let timerId = null;
  function debounced(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = null;
      fn.apply(this, args);
    }, delay);
  }
  debounced.cancel = () => {
    clearTimeout(timerId);
    timerId = null;
  };
  return debounced;
}
```

#### Q42. Throttle a function with a leading call and an optional trailing call.
- **Concepts Used:** Closures, Timers, Receiver Preservation.
```js
function throttle(fn, interval) {
  let timer = null;
  let pending;

  function invoke(receiver, args) {
    timer = setTimeout(() => {
      timer = null;
      if (!pending) return;
      const { receiver, args } = pending;
      pending = undefined;
      invoke(receiver, args);
    }, interval);
    return Reflect.apply(fn, receiver, args);
  }

  return function (...args) {
    if (timer !== null) {
      pending = { receiver: this, args };
      return;
    }
    return invoke(this, args);
  };
}
```
- **Behavior:** A trailing call starts a new throttle window. Intermediate calls update the saved arguments and receiver.

#### Q43. Implement `memoize(fn)` supporting multiple arguments.
- **Concepts Used:** Closures, `Map`, Cache Key Serialization.
```js
function memoize(fn, keyResolver = (...args) => JSON.stringify(args)) {
  const cache = new Map();
  return function (...args) {
    const key = keyResolver(...args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```

#### Q44. Implement generic `curry(fn)` for a function with fixed arity (`fn.length`).
- **Concepts Used:** Closures, Recursion, `fn.length`, Partial Application.
```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}
```

#### Q45. Implement infinite currying `sum(1)(2)(3)()` and `sum(1, 2)(3)()`.
- **Concepts Used:** Rest Parameters, Recursion, Closures.
```js
function sum(...args) {
  const total = args.reduce((a, b) => a + b, 0);
  return (...next) => (next.length === 0 ? total : sum(total, ...next));
}
```

#### Q46. Implement `pipe(...fns)` and `compose(...fns)`.
- **Concepts Used:** Function Composition, `reduce`, `reduceRight`.
```js
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
```

#### Q47. Implement `retry(fn, retries, delay)` with Exponential Backoff.
- **Concepts Used:** `async/await`, `try/catch`, Exponential Backoff (`delay * 2 ** attempt`).
```js
async function retry(fn, retries = 3, delay = 200) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delay * 2 ** attempt));
      }
    }
  }
  throw lastErr;
}
```

#### Q48. Implement `withTimeout(promise, ms)` that rejects if `promise` takes longer than `ms`.
- **Concepts Used:** `Promise.race()`, Timer Cleanup (`finally`).
```js
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
```
- **Behavior:** The returned promise times out. The original operation continues unless it has its own cancellation mechanism.

#### Q49. Implement an Async Concurrency Pool `runWithConcurrency(tasks, limit)`.
- **Concepts Used:** Worker Pool Pattern, Shared Index, `Promise.all()`.
```js
async function runWithConcurrency(tasks, limit) {
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < tasks.length) {
      const idx = nextIndex++;
      results[idx] = await tasks[idx]();
    }
  }

  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError("Limit must be a positive integer");
  }
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}
```

#### Q50. Run an array of async task factories sequentially and collect their results.
- **Concepts Used:** `for...of` with `await` (or `reduce` Promise Chain).
```js
async function runSequential(tasks) {
  const results = [];
  for (const task of tasks) {
    results.push(await task());
  }
  return results;
}
```

#### Q51. Implement `promisify(fn)` to convert a error-first callback function to a Promise.
- **Concepts Used:** Error-First Callbacks `(err, result)`, `new Promise`, `apply()`.
```js
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}
```

#### Q52. Implement `deepEqual(a, b)` for acyclic arrays, plain objects, and primitives.
- **Concepts Used:** Recursion, `Object.is()`, `Object.keys()`, Type Guards.
```js
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && a.length !== b.length) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  return keysA.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}
```
- **Behavior:** This comparison covers enumerable own string keys. Arrays also compare their lengths so an empty array differs from one containing only holes.

#### Q53. Clone plain objects, arrays, dates, and regexes while preserving shared references and cycles.
- **Concepts Used:** `WeakMap` (Cycle Detection), Recursion, `Reflect.ownKeys()`.
```js
function deepClone(val, seen = new WeakMap()) {
  if (val === null || typeof val !== "object") return val;
  if (seen.has(val)) return seen.get(val);

  let clone;
  if (val instanceof Date) clone = new Date(val.getTime());
  else if (val instanceof RegExp) clone = new RegExp(val.source, val.flags);
  else if (Array.isArray(val)) clone = new Array(val.length);
  else clone = Object.create(Object.getPrototypeOf(val));
  seen.set(val, clone);

  for (const key of Reflect.ownKeys(val)) {
    const descriptor = Object.getOwnPropertyDescriptor(val, key);
    if (Object.hasOwn(descriptor, "value")) {
      descriptor.value = deepClone(descriptor.value, seen);
    }
    Object.defineProperty(clone, key, descriptor);
  }
  return clone;
}
```

#### Q54. Recursively freeze plain objects and arrays, including cyclic input.
- **Concepts Used:** `Object.freeze()`, Property Descriptors, `WeakSet`.
```js
function deepFreeze(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object" || seen.has(obj)) return obj;
  seen.add(obj);
  for (const key of Reflect.ownKeys(obj)) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);
    if (Object.hasOwn(descriptor, "value")) deepFreeze(descriptor.value, seen);
  }
  return Object.freeze(obj);
}
```

#### Q55. Flatten a nested object into dot-notation keys (`{ a: { b: 1 } }` → `{ "a.b": 1 }`).
- **Concepts Used:** Recursion, Path Prefixing, Null-Prototyped Dictionaries.
```js
function flattenObject(obj, prefix = "", res = Object.create(null)) {
  for (const [key, val] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      flattenObject(val, path, res);
    } else {
      res[path] = val;
    }
  }
  return res;
}
```
- **Behavior:** Assumes acyclic plain data objects with nonempty keys that contain no dots. Arrays remain leaf values.

#### Q56. Unflatten dot-separated paths into nested data objects.
- **Concepts Used:** Path Splitting, Null-Prototyped Objects, Conflict Detection.
```js
function unflattenObject(entries) {
  const root = Object.create(null);
  const branches = new WeakSet();

  for (const [path, value] of Object.entries(entries)) {
    const keys = path.split(".");
    if (keys.some((key) => key === "")) throw new TypeError("Empty path segment");

    let node = root;
    for (const key of keys.slice(0, -1)) {
      if (!Object.hasOwn(node, key)) {
        const child = Object.create(null);
        branches.add(child);
        node[key] = child;
      }
      if (!branches.has(node[key])) throw new TypeError("Conflicting paths");
      node = node[key];
    }

    const leaf = keys.at(-1);
    if (Object.hasOwn(node, leaf)) throw new TypeError("Conflicting paths");
    node[leaf] = value;
  }
  return root;
}
```
- **Behavior:** A record with both `"a"` and `"a.b"` is ambiguous and throws in either order. Output branches have no inherited properties.

#### Q57. Implement `pick(obj, keys)` and `omit(obj, keys)`.
- **Concepts Used:** `Object.hasOwn()`, `Set`, Immutability.
```js
function pick(obj, keys) {
  const res = {};
  for (const k of keys) {
    if (Object.hasOwn(obj, k)) res[k] = obj[k];
  }
  return res;
}

function omit(obj, keys) {
  const skip = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !skip.has(k)));
}
```

#### Q58. Implement `get(obj, path, defaultValue)` (like `lodash.get`).
- **Concepts Used:** String/Array Path Parsing, Nullish Safety.
```js
function get(obj, path, defaultValue = undefined) {
  const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let cur = obj;
  for (const k of keys) {
    if (cur == null) return defaultValue;
    cur = cur[k];
  }
  return cur === undefined ? defaultValue : cur;
}
```

#### Q59. Set an own nested property through an array of path segments.
- **Concepts Used:** Own Properties, Path Validation, Dynamic Property Access.
```js
function setOwnPath(object, keys, value) {
  const reserved = new Set(["__proto__", "constructor", "prototype"]);
  if (keys.length === 0 || keys.some((key) => typeof key !== "string" || reserved.has(key))) {
    throw new TypeError("Invalid path");
  }

  let current = object;
  for (const key of keys.slice(0, -1)) {
    let next = Object.hasOwn(current, key) ? current[key] : undefined;
    if (next === null || typeof next !== "object") {
      next = Object.create(null);
      Object.defineProperty(current, key, {
        value: next, writable: true, enumerable: true, configurable: true
      });
    }
    current = next;
  }

  Object.defineProperty(current, keys.at(-1), {
    value, writable: true, enumerable: true, configurable: true
  });
  return object;
}
```
- **Behavior:** Assumes mutable data objects with configurable data properties. It validates every path segment up front and follows only own properties.

#### Q60. Implement a `cancellableTimeout(fn, delay)` returning a cancel function.
- **Concepts Used:** Closures, `setTimeout`, Timer Cleanup.
```js
function cancellableTimeout(fn, delay) {
  const id = setTimeout(fn, delay);
  return () => clearTimeout(id);
}
```

---

### Section 3.4: Data Structures, Collections & Text Utilities (Q61–Q80)

#### Q61. Implement an `EventEmitter` class (`on`, `off`, `once`, `emit`).
- **Concepts Used:** Observer Pattern, `Map` of `Set`s, `once` Wrapper.
```js
class EventEmitter {
  #events = new Map();

  on(event, listener) {
    if (!this.#events.has(event)) this.#events.set(event, new Set());
    this.#events.get(event).add(listener);
    return () => this.off(event, listener);
  }

  off(event, listener) {
    this.#events.get(event)?.delete(listener);
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    const listeners = this.#events.get(event);
    if (!listeners) return false;
    for (const fn of [...listeners]) fn(...args);
    return true;
  }
}
```

#### Q62. Implement an `O(1)` `LRUCache(capacity)` using `Map`.
- **Concepts Used:** `Map` Insertion Order, Eviction Policy, `O(1)` `get`/`put`.
```js
class LRUCache {
  #capacity;
  #map = new Map();

  constructor(capacity) {
    this.#capacity = capacity;
  }

  get(key) {
    if (!this.#map.has(key)) return -1;
    const val = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, val);
    return val;
  }

  put(key, value) {
    if (this.#map.has(key)) this.#map.delete(key);
    else if (this.#map.size >= this.#capacity) {
      const oldestKey = this.#map.keys().next().value;
      this.#map.delete(oldestKey);
    }
    this.#map.set(key, value);
  }
}
```

#### Q63. Implement a `TTLCache` that removes expired entries when read.
- **Concepts Used:** `Map`, `Date.now()`, Lazy Expiration.
```js
class TTLCache {
  #store = new Map();

  set(key, value, ttlMs) {
    const expiresAt = ttlMs === undefined ? Infinity : Date.now() + ttlMs;
    this.#store.set(key, { value, expiresAt });
  }

  get(key) {
    const entry = this.#store.get(key);
    if (!entry) return undefined;
    if (Date.now() >= entry.expiresAt) {
      this.#store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  delete(key) {
    return this.#store.delete(key);
  }
}
```

#### Q64. Count occurrences by a derived key while preserving key identity.
- **Concepts Used:** `Map`, Iteration, Frequency Counting.
```js
function countBy(iterable, getKey) {
  const counts = new Map();
  for (const value of iterable) {
    const key = getKey(value);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}
```
- **Behavior:** Two distinct object keys remain separate even if their properties match.

#### Q65. Compute the symmetric difference of two sets.
- **Concepts Used:** `Set`, Membership, Iteration Order.
```js
function symmetricDifference(left, right) {
  const result = new Set();
  for (const value of left) {
    if (!right.has(value)) result.add(value);
  }
  for (const value of right) {
    if (!left.has(value)) result.add(value);
  }
  return result;
}
```
- **Behavior:** Values unique to the left set come first, followed by values unique to the right set.

#### Q66. Implement a `Queue` using two `Stack`s (amortized `O(1)`).
- **Concepts Used:** LIFO Stacks, Amortized Complexity, Lazy Transfer.
```js
class QueueWithStacks {
  #in = [];
  #out = [];

  enqueue(val) {
    this.#in.push(val);
  }

  dequeue() {
    if (this.#out.length === 0) {
      while (this.#in.length > 0) this.#out.push(this.#in.pop());
    }
    return this.#out.pop();
  }
}
```

#### Q67. Implement a `MinHeap` (Priority Queue) class.
- **Concepts Used:** Binary Heap Array Representation, Bubble Up / Sink Down (`O(log n)`).
```js
class MinHeap {
  #heap = [];

  push(val) {
    this.#heap.push(val);
    let i = this.#heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.#heap[p] <= this.#heap[i]) break;
      [this.#heap[p], this.#heap[i]] = [this.#heap[i], this.#heap[p]];
      i = p;
    }
  }

  pop() {
    if (this.#heap.length === 0) return undefined;
    const top = this.#heap[0];
    const last = this.#heap.pop();
    if (this.#heap.length > 0) {
      this.#heap[0] = last;
      let i = 0;
      while (true) {
        let smallest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < this.#heap.length && this.#heap[l] < this.#heap[smallest]) smallest = l;
        if (r < this.#heap.length && this.#heap[r] < this.#heap[smallest]) smallest = r;
        if (smallest === i) break;
        [this.#heap[i], this.#heap[smallest]] = [this.#heap[smallest], this.#heap[i]];
        i = smallest;
      }
    }
    return top;
  }
}
```

#### Q68. Implement a `Trie` (Prefix Tree) for `insert`, `search`, and `startsWith`.
- **Concepts Used:** Tree Data Structure, Nested Maps/Objects.
```js
class Trie {
  #root = { children: new Map(), isEnd: false };

  insert(word) {
    let node = this.#root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), isEnd: false });
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  #findNode(prefix) {
    let node = this.#root;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return null;
      node = node.children.get(ch);
    }
    return node;
  }

  search(word) {
    return Boolean(this.#findNode(word)?.isEnd);
  }

  startsWith(prefix) {
    return this.#findNode(prefix) !== null;
  }
}
```

#### Q69. Convert an object into a readable list of own data properties and accessors.
- **Concepts Used:** `Reflect.ownKeys()`, Property Descriptors.
```js
function describeProperties(object) {
  return Reflect.ownKeys(object).map((key) => {
    const descriptor = Object.getOwnPropertyDescriptor(object, key);
    return {
      key,
      kind: Object.hasOwn(descriptor, "value") ? "data" : "accessor",
      enumerable: descriptor.enumerable
    };
  });
}
```
- **Behavior:** Reading a descriptor for an ordinary object does not call the property's getter.

#### Q70. Share the same in-flight promise for calls with the same key.
- **Concepts Used:** `Map` of In-Flight Promises, `.finally()` Cleanup.
```js
function createDeduplicator(asyncFn) {
  const inflight = new Map();
  return function (key, ...args) {
    if (inflight.has(key)) return inflight.get(key);
    const promise = Promise.resolve().then(() => asyncFn(key, ...args)).finally(() => {
      inflight.delete(key);
    });
    inflight.set(key, promise);
    return promise;
  };
}
```

#### Q71. Implement a `PubSub` broker with topic subscriptions.
- **Concepts Used:** Publish-Subscribe Pattern, `Map`, `Set`.
```js
class PubSub {
  #topics = new Map();

  subscribe(topic, fn) {
    if (!this.#topics.has(topic)) this.#topics.set(topic, new Set());
    this.#topics.get(topic).add(fn);
    return () => this.#topics.get(topic)?.delete(fn);
  }

  publish(topic, payload) {
    this.#topics.get(topic)?.forEach((fn) => fn(payload));
  }
}
```

#### Q72. Implement a `TaskScheduler` that resolves dependencies using Topological Sort.
- **Concepts Used:** Directed Acyclic Graph (DAG), Kahn's Algorithm (In-Degree + Queue).
```js
function resolveTaskOrder(tasks, deps) {
  // deps: [[task, prerequisite], ...]
  const adj = new Map(tasks.map((t) => [t, []]));
  const inDegree = new Map(tasks.map((t) => [t, 0]));

  for (const [task, prereq] of deps) {
    adj.get(prereq).push(task);
    inDegree.set(task, inDegree.get(task) + 1);
  }

  const queue = tasks.filter((t) => inDegree.get(t) === 0);
  const order = [];
  while (queue.length) {
    const cur = queue.shift();
    order.push(cur);
    for (const next of adj.get(cur)) {
      inDegree.set(next, inDegree.get(next) - 1);
      if (inDegree.get(next) === 0) queue.push(next);
    }
  }
  if (order.length !== tasks.length) throw new Error("Cycle detected in dependencies");
  return order;
}
```

#### Q73. Build a dictionary from key-value pairs, grouping repeated keys.
- **Concepts Used:** Null-Prototyped Objects, Own Properties, Iterable Pairs.
```js
function collectPairs(pairs) {
  const result = Object.create(null);
  for (const [key, value] of pairs) {
    if (Object.hasOwn(result, key)) {
      result[key].push(value);
    } else {
      result[key] = [value];
    }
  }
  return result;
}
```
- **Behavior:** Keys are strings or symbols. Each key maps to an array, including keys seen only once.

#### Q74. Return every match and index from a regular expression.
- **Concepts Used:** `String.prototype.matchAll()`, Capturing Groups.
```js
function findMatches(input, pattern) {
  const flags = pattern.global ? pattern.flags : pattern.flags + "g";
  const search = new RegExp(pattern.source, flags);
  return Array.from(input.matchAll(search), (match) => ({
    value: match[0],
    index: match.index,
    groups: match.slice(1)
  }));
}
```
- **Behavior:** The copy starts at index zero and avoids changing the supplied regex's `lastIndex`.

#### Q75. Interpolate property paths into a plain string (`render("Hi {{user.name}}", data)`).
- **Concepts Used:** Regex Capture Groups, Nested Path Lookup.
```js
function renderTemplate(tpl, data) {
  return tpl.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, path) => {
    const val = path.split(".").reduce((acc, k) => acc?.[k], data);
    return val ?? "";
  });
}
```

#### Q76. Sort words using locale-aware comparison without changing the input.
- **Concepts Used:** `Intl.Collator`, `Array.prototype.toSorted()`.
```js
function sortWords(words, locale) {
  const collator = new Intl.Collator(locale, { sensitivity: "base" });
  return words.toSorted(collator.compare);
}
```
- **Behavior:** Specify the locale explicitly when the ordering needs to be reproducible. Equal items retain their original relative order.

#### Q77. Encode and decode unsigned 16-bit integers in a chosen byte order.
- **Concepts Used:** `ArrayBuffer`, `DataView`, Endianness.
```js
function encodeWords(values, littleEndian = false) {
  const view = new DataView(new ArrayBuffer(values.length * 2));
  values.forEach((value, index) => {
    if (!Number.isInteger(value) || value < 0 || value > 65535) {
      throw new RangeError("Expected an unsigned 16-bit integer");
    }
    view.setUint16(index * 2, value, littleEndian);
  });
  return view.buffer;
}

function decodeWords(buffer, littleEndian = false) {
  if (buffer.byteLength % 2 !== 0) throw new RangeError("Expected whole words");
  const view = new DataView(buffer);
  return Array.from({ length: view.byteLength / 2 }, (_, index) =>
    view.getUint16(index * 2, littleEndian)
  );
}
```
- **Behavior:** Pass a dense array of integers to the encoder and the same byte order to both functions.

#### Q78. Implement a simple `diffObjects(oldObj, newObj)` returning changed keys.
- **Concepts Used:** `Set` of Keys, `Object.is()`, Diffing.
```js
function diffObjects(oldObj, newObj) {
  const keys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);
  const diff = {};
  for (const k of keys) {
    if (!Object.is(oldObj[k], newObj[k])) {
      diff[k] = { from: oldObj[k], to: newObj[k] };
    }
  }
  return diff;
}
```

#### Q79. Validate balanced brackets `()[]{}` in a string.
- **Concepts Used:** Stack (`Array`), `Map`/Object Lookup.
```js
function isValidBrackets(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
```

#### Q80. Copy a byte range so future writes to the original do not affect it.
- **Concepts Used:** `Uint8Array`, Copying vs. Aliasing.
```js
function copyBytes(bytes, start, end) {
  return bytes.slice(start, end);
}
```
- **Behavior:** With a plain `Uint8Array`, `slice()` returns a copy. `subarray()` creates a view over the original buffer.

---

### Section 3.5: Advanced Patterns, Proxy, Generators & Internals (Q81–Q100)

#### Q81. Create a reactive `observable(target, onChange)` object using `Proxy`.
- **Concepts Used:** `Proxy`, `Reflect.set()`, Reactivity.
```js
function observable(target, onChange) {
  return new Proxy(target, {
    set(obj, prop, value, receiver) {
      const oldVal = obj[prop];
      const ok = Reflect.set(obj, prop, value, receiver);
      if (ok && !Object.is(oldVal, value)) onChange(prop, value, oldVal);
      return ok;
    }
  });
}
```

#### Q82. Support negative array indexing (`arr[-1]`) using `Proxy`.
- **Concepts Used:** `Proxy`, `get` Trap, `Reflect.get()`.
```js
function withNegativeIndex(arr) {
  return new Proxy(arr, {
    get(target, prop, receiver) {
      if (typeof prop === "string" && /^-\d+$/.test(prop)) {
        const idx = target.length + Number(prop);
        return Reflect.get(target, idx, receiver);
      }
      return Reflect.get(target, prop, receiver);
    }
  });
}
```

#### Q83. Implement a lazy `range(start, end, step)` Generator.
- **Concepts Used:** Generator Function (`function*`), `yield`, Lazy Iteration (`O(1)` Memory).
```js
function* range(start, end, step = 1) {
  if (!Number.isFinite(step) || step === 0) throw new RangeError("Expected a nonzero finite step");
  for (let i = start; step > 0 ? i < end : i > end; i += step) {
    yield i;
  }
}
```

#### Q84. Flatten asynchronously loaded pages into a lazy iterator.
- **Concepts Used:** Async Generators, `await`, `yield*`.
```js
async function* itemsFromPages(loadPage, initialCursor = null) {
  let cursor = initialCursor;
  do {
    const { items, nextCursor } = await loadPage(cursor);
    yield* items;
    cursor = nextCursor;
  } while (cursor != null);
}
```
- **Behavior:** A nullish next cursor marks the end. Other falsy values such as `0` or an empty string can be valid cursors.

#### Q85. Implement an `AsyncMutex` (Lock) so async critical sections run one at a time.
- **Concepts Used:** Promise Queue, Resource Locking.
```js
class AsyncMutex {
  #locked = false;
  #waiters = [];

  async acquire() {
    if (!this.#locked) {
      this.#locked = true;
      return;
    }
    await new Promise((resolve) => this.#waiters.push(resolve));
  }

  release() {
    if (this.#waiters.length > 0) {
      const next = this.#waiters.shift();
      next();
    } else {
      this.#locked = false;
    }
  }

  async runExclusive(fn) {
    await this.acquire();
    try {
      return await fn();
    } finally {
      this.release();
    }
  }
}
```

#### Q86. Group a lazy iterable into batches of at most `size` elements.
- **Concepts Used:** Generators, Bounded Buffer, Iteration.
```js
function* batches(iterable, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("Size must be a positive integer");
  }

  let batch = [];
  for (const item of iterable) {
    batch.push(item);
    if (batch.length === size) {
      yield batch;
      batch = [];
    }
  }

  if (batch.length > 0) yield batch;
}
```
- **Behavior:** Yields complete batches as they are requested and a final shorter batch, if present. It stores at most one batch at a time.

#### Q87. Build an educational Promise class that supports thenable adoption.
- **Concepts Used:** Settlement, Resolution, Thenables, Microtasks.
```js
class MyPromise {
  #state = "pending";
  #value;
  #handlers = [];

  constructor(executor) {
    if (typeof executor !== "function") throw new TypeError("Expected an executor");
    let used = false;
    const resolve = (value) => {
      if (used) return;
      used = true;
      this.#resolve(value);
    };
    const reject = (reason) => {
      if (used) return;
      used = true;
      this.#settle("rejected", reason);
    };
    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error);
    }
  }

  #resolve(value) {
    if (value === this) {
      this.#settle("rejected", new TypeError("Cannot resolve a promise with itself"));
      return;
    }

    if (value !== null && (typeof value === "object" || typeof value === "function")) {
      let then;
      try {
        then = value.then;
      } catch (error) {
        this.#settle("rejected", error);
        return;
      }

      if (typeof then === "function") {
        queueMicrotask(() => {
          let called = false;
          const resolve = (result) => {
            if (called) return;
            called = true;
            this.#resolve(result);
          };
          const reject = (reason) => {
            if (called) return;
            called = true;
            this.#settle("rejected", reason);
          };
          try {
            Reflect.apply(then, value, [resolve, reject]);
          } catch (error) {
            reject(error);
          }
        });
        return;
      }
    }

    this.#settle("fulfilled", value);
  }

  #settle(state, value) {
    this.#state = state;
    this.#value = value;
    for (const handler of this.#handlers) queueMicrotask(handler);
    this.#handlers = [];
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const handler = () => {
        const fulfilled = this.#state === "fulfilled";
        const callback = fulfilled ? onFulfilled : onRejected;
        if (typeof callback !== "function") {
          (fulfilled ? resolve : reject)(this.#value);
          return;
        }
        try {
          resolve(callback(this.#value));
        } catch (error) {
          reject(error);
        }
      };
      if (this.#state === "pending") this.#handlers.push(handler);
      else queueMicrotask(handler);
    });
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
}
```
- **Behavior:** This teaching implementation covers the executor, chaining, rejection recovery, and adoption of native promises and thenables. It omits host rejection tracking, subclassing behavior, and static combinators.

#### Q88. Deeply merge two plain records with a defined array policy.
- **Concepts Used:** Recursion, Own Enumerable Keys, Null-Prototyped Objects.
```js
function isPlainRecord(value) {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function mergeRecords(left, right) {
  const result = Object.assign(Object.create(null), left);
  for (const key of Object.keys(right)) {
    const previous = result[key];
    const next = right[key];
    result[key] = isPlainRecord(previous) && isPlainRecord(next)
      ? mergeRecords(previous, next)
      : next;
  }
  return result;
}
```
- **Behavior:** Assumes acyclic records with enumerable string-keyed data properties. Arrays and other non-record values are replaced by the right-hand value. Unmerged values can remain shared.

#### Q89. Implement an async function pipeline with a `next()` continuation.
- **Concepts Used:** Chain of Responsibility, Recursive `dispatch(i)` with `next()`.
```js
function createPipeline() {
  const middlewares = [];
  return {
    use(fn) { middlewares.push(fn); },
    run(ctx) {
      let idx = -1;
      const dispatch = async (i) => {
        if (i <= idx) throw new Error("next() called multiple times");
        idx = i;
        const fn = middlewares[i];
        if (!fn) return Promise.resolve();
        return Promise.resolve(fn(ctx, () => dispatch(i + 1)));
      };
      return dispatch(0);
    }
  };
}
```

#### Q90. Implement a `memoizeAsync(fn)` that caches Promises and evicts on rejection.
- **Concepts Used:** Async Caching, Error Eviction, Deduplication.
```js
function memoizeAsync(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const p = Promise.resolve(fn.apply(this, args)).catch((err) => {
      cache.delete(key);
      throw err;
    });
    cache.set(key, p);
    return p;
  };
}
```

#### Q91. Implement `retryWithJitter(fn, retries, baseDelay)` to prevent thundering herds.
- **Concepts Used:** Exponential Backoff + Full Jitter (`Math.random()`).
```js
async function retryWithJitter(fn, retries = 3, baseDelay = 100) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries) throw err;
      const cap = baseDelay * 2 ** i;
      const wait = Math.random() * cap;
      await new Promise((r) => setTimeout(r, wait));
    }
  }
}
```

#### Q92. Split iterable text chunks into lines across chunk boundaries.
- **Concepts Used:** Async Iteration, String Splitting, Remainder Buffer.
```js
async function* readLines(chunks) {
  let remainder = "";
  for await (const chunk of chunks) {
    const lines = (remainder + chunk).split(/\r?\n/);
    remainder = lines.pop();
    yield* lines;
  }
  if (remainder !== "") yield remainder;
}
```
- **Behavior:** The input yields strings rather than raw bytes. The helper supports LF and CRLF and does not emit a spurious extra line after a final newline.

#### Q93. Use `try`/`finally` to release an acquired resource after async work.
- **Concepts Used:** Async Functions, Cleanup, `finally`.
```js
async function withResource(acquire, work, release) {
  const resource = await acquire();
  try {
    return await work(resource);
  } finally {
    await release(resource);
  }
}
```
- **Behavior:** Cleanup runs only after successful acquisition and after the work settles. If cleanup also fails, its error takes precedence in this version.

#### Q94. Implement a simple Dependency Injection (IoC) Container.
- **Concepts Used:** `Map`, Factory Registration, Singleton Caching.
```js
class Container {
  #registry = new Map();
  #singletons = new Map();

  register(name, factory, { singleton = true } = {}) {
    this.#registry.set(name, { factory, singleton });
  }

  resolve(name) {
    if (this.#singletons.has(name)) return this.#singletons.get(name);
    const entry = this.#registry.get(name);
    if (!entry) throw new Error(`Unknown dependency: ${name}`);
    const instance = entry.factory(this);
    if (entry.singleton) this.#singletons.set(name, instance);
    return instance;
  }
}
```

#### Q95. Implement a Finite State Machine (`createMachine`).
- **Concepts Used:** State Transitions, Pure Transition Table.
```js
function createMachine(config) {
  let state = config.initial;
  return {
    getState: () => state,
    send(event) {
      const next = config.states[state]?.on?.[event];
      if (next) state = next;
      return state;
    }
  };
}
```

#### Q96. Implement `trampoline(fn)` to run deep recursion without Stack Overflow.
- **Concepts Used:** Thunks, `while` Loop, Avoiding Call Stack Growth.
```js
function trampoline(fn) {
  return function (...args) {
    let result = fn(...args);
    while (typeof result === "function") {
      result = result();
    }
    return result;
  };
}
// Usage: const sum = trampoline((n, acc = 0) => (n === 0 ? acc : () => sum(n - 1, acc + n)));
```

#### Q97. Create a countdown object that supports independent `for...of` loops.
- **Concepts Used:** `Symbol.iterator`, Generator Methods.
```js
function countdown(start) {
  return {
    *[Symbol.iterator]() {
      for (let value = start; value >= 0; value--) {
        yield value;
      }
    }
  };
}
```
- **Behavior:** Assumes a nonnegative integer start. Each call to the iterator method creates a new generator.

#### Q98. Implement a basic JSON serializer for primitives, plain arrays, and plain objects.
- **Concepts Used:** Recursion, JSON Escaping, Unsupported Values, Cycle Detection.
```js
function myJsonStringify(value) {
  const ancestors = new Set();

  function serialize(current) {
    if (current === null) return "null";
    switch (typeof current) {
      case "string": return JSON.stringify(current);
      case "boolean": return String(current);
      case "number": return Number.isFinite(current) ? String(current) : "null";
      case "bigint": throw new TypeError("BigInt requires explicit serialization");
      case "undefined":
      case "function":
      case "symbol": return undefined;
    }

    if (ancestors.has(current)) throw new TypeError("Circular reference");
    ancestors.add(current);

    let result;
    if (Array.isArray(current)) {
      const elements = [];
      for (let index = 0; index < current.length; index++) {
        elements.push(serialize(current[index]) ?? "null");
      }
      result = "[" + elements.join(",") + "]";
    } else {
      const properties = [];
      for (const key of Object.keys(current)) {
        const serialized = serialize(current[key]);
        if (serialized !== undefined) {
          properties.push(JSON.stringify(key) + ":" + serialized);
        }
      }
      result = "{" + properties.join(",") + "}";
    }

    ancestors.delete(current);
    return result;
  }

  return serialize(value);
}
```
- **Behavior:** Uses the native string escaper. This exercise covers plain data. It omits replacers, indentation, and custom `toJSON()` behavior.

#### Q99. Implement `zip(...arrays)` and `unzip(rows)`.
- **Concepts Used:** Array Transposition, Length Handling.
```js
function zip(...arrays) {
  if (arrays.length === 0) return [];
  const length = Math.min(...arrays.map((array) => array.length));
  return Array.from({ length }, (_, index) => arrays.map((array) => array[index]));
}

function unzip(rows) {
  if (rows.length === 0) return [];
  const width = rows[0].length;
  if (rows.some((row) => row.length !== width)) {
    throw new RangeError("Expected equally sized rows");
  }
  return Array.from({ length: width }, (_, index) => rows.map((row) => row[index]));
}
```
- **Behavior:** `zip` stops at the shortest input. `unzip` transposes a rectangular set of rows. Values dropped by `zip` cannot be recovered.

#### Q100. Implement a delay with an explicit `cancel()` function.
- **Concepts Used:** Promises, Timers, Cooperative Cancellation.
```js
function cancellableDelay(ms) {
  let timer;
  let rejectDelay;
  const promise = new Promise((resolve, reject) => {
    rejectDelay = reject;
    timer = setTimeout(() => {
      timer = undefined;
      resolve();
    }, ms);
  });

  function cancel() {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    rejectDelay(new Error("Delay cancelled"));
  }

  return { promise, cancel };
}
```
- **Behavior:** The consumer handles rejection when it cancels. Repeating cancellation or calling it after completion has no additional effect.

---

## Part 4: Scenario Questions

### Section 4.1: Values, Objects & Collections (Q1–Q10)

#### Q1. A nested settings object changes even though you copied its parent with spread. Why?
- **Concepts Used:** Shallow Copy, References.
- **Answer:** Object spread copies own enumerable properties one level deep. The original and copy still refer to the same nested object. Copy each changed level or use a copy routine whose supported types are defined.

#### Q2. A fallback replaces a valid zero, empty string, or false. How do you preserve those values?
- **Concepts Used:** `??`, `.
- **Answer:** |`, Nullish Values|Use `value ?? fallback` when absence means `null` or `undefined`. `||` falls back for every falsy value.

#### Q3. A numeric sort puts `100` before `20` and changes the original array. What happened?
- **Concepts Used:** Comparators, Mutation.
- **Answer:** The default sort compares string representations, and `sort()` mutates its receiver. Use `numbers.toSorted((a, b) => a - b)` for a sorted copy.

#### Q4. Two separate objects with identical properties appear twice after deduplication with `Set`. Why?
- **Concepts Used:** Object Identity, SameValueZero.
- **Answer:** A `Set` compares objects by identity. Use a stable business key when it represents equality, or define a structural equality contract before writing a comparison.

#### Q5. `0.1 + 0.2 === 0.3` is false. How should you compare calculated values?
- **Concepts Used:** Floating-Point Precision, Tolerance.
- **Answer:** Binary floating-point arithmetic introduces rounding. Choose a tolerance appropriate to the scale of measured values. For exact fixed-scale quantities, represent values in integer units and stay within the safe integer range or use `BigInt`.

#### Q6. A JSON round trip drops a field, turns a date into a string, or throws on a big integer. Why?
- **Concepts Used:** JSON Serialization, `toJSON()`, `BigInt`.
- **Answer:** Object properties holding `undefined` are omitted, `Date` normally serializes to a string through `toJSON()`, and `BigInt` throws by default. Define explicit serialization for values the data interchange needs to preserve.

#### Q7. Counting arbitrary strings in a plain object gives a surprising initial count. What would you use?
- **Concepts Used:** Inherited Properties, `Map`.
- **Answer:** Ordinary objects inherit properties. A `Map` is a straightforward frequency table. A null-prototype object is useful when you need a string-keyed object.

#### Q8. Someone passes a null-prototype object and your `obj.hasOwnProperty(key)` call throws. How do you fix it?
- **Concepts Used:** Own Properties, `Object.hasOwn()`.
- **Answer:** Use `Object.hasOwn(obj, key)`. It works on null-prototype objects and on objects with their own property named `hasOwnProperty`.

#### Q9. A loop over an array processes unexpected non-index keys. Why?
- **Concepts Used:** `for...in`, `for...of`.
- **Answer:** `for...in` enumerates enumerable string keys, including inherited keys. Use `for...of` for values, or use an index loop with an explicit presence check if holes matter.

#### Q10. A `const` settings object still changes, even after a shallow freeze. Why?
- **Concepts Used:** Bindings, `Object.freeze()`, Nested Objects.
- **Answer:** `const` prevents rebinding. `freeze()` freezes the object's own properties. Descendants remain mutable unless frozen separately. If deep-freezing data, define which object types you support and handle cycles.

### Section 4.2: Async JavaScript & Scheduling (Q11–Q25)

#### Q11. Independent async operations take the sum of their delays. How can you overlap them?
- **Concepts Used:** Concurrent Promises, `Promise.all()`.
- **Answer:** Call each operation before awaiting and aggregate the returned promises with `Promise.all()`. Keep sequential awaits for operations that depend on earlier results.

#### Q12. One rejected job hides the successful results from four independent jobs. How do you keep every outcome?
- **Concepts Used:** `Promise.allSettled()`, Input Order.
- **Answer:** Await `Promise.allSettled(jobs)` and inspect each result's `status`. It returns results in input order after every job settles.

#### Q13. Starting thousands of jobs at once uses too much memory. How do you limit concurrency?
- **Concepts Used:** Task Factories, Worker Pool.
- **Answer:** Keep jobs as functions that start work when called. Start a fixed number of workers, each of which takes the next job after finishing its current one. Decide how failures and output order should be handled.

#### Q14. A local catch block misses the rejection from `try { return load(); }`. Why?
- **Concepts Used:** `return await`, Error Propagation.
- **Answer:** A returned rejection propagates to the caller without throwing into the local `try`. Use `return await load()` if that function's own `catch` should handle a rejection.

#### Q15. Marking a CPU-heavy function `async` does not make other callbacks responsive. Why?
- **Concepts Used:** Synchronous Execution, Yielding, Host Tasks.
- **Answer:** An async function executes synchronously until it reaches an `await` that suspends it. Split a large loop into bounded chunks and yield through the host between chunks when responsiveness matters.

#### Q16. A self-rescheduling Promise chain prevents a timer from running. Why?
- **Concepts Used:** Microtask Starvation, Tasks.
- **Answer:** Each microtask adds another microtask. The host keeps draining microtasks, so the timer task cannot start. Stop scheduling when work is done and deliberately yield via a host task between batches.

#### Q17. You start work without awaiting it. How do you keep a rejection from going unobserved?
- **Concepts Used:** Background Promises, Rejection Handling.
- **Answer:** Attach a rejection handler when you launch the work or return the promise to code that handles it. Marking an expression with `void` discards its value and adds no error handling.

#### Q18. A retry helper repeats failures that cannot improve. How should it decide?
- **Concepts Used:** Error Handling, Backoff, Side Effects.
- **Answer:** Accept a predicate that decides which errors are retryable, bound the attempts, and delay between retries when appropriate. Consider whether calling the operation again repeats a side effect.

#### Q19. A promise timeout fires, yet the original operation still changes a value. Why?
- **Concepts Used:** `Promise.race()`, Cooperative Cancellation.
- **Answer:** A race controls the result returned to the caller. The original operation keeps running unless it has a cancellation mechanism. Guard any subsequent state update if only the current result should apply.

#### Q20. Two callers start the same async computation while its result is pending. How do you share the work?
- **Concepts Used:** In-Flight Promises, `Map`.
- **Answer:** Put the pending promise in a map keyed by the input. Have later callers reuse it, and remove the entry when the operation finishes.

#### Q21. An async callback inside `forEach` starts, but the loop appears to finish early. Why?
- **Concepts Used:** Returned Promises, Iteration Methods.
- **Answer:** `forEach` ignores callback return values. Use `for...of` with `await` for sequential work or await the promises created by `map` for concurrent work.

#### Q22. A method loses access to its object's fields when passed as a callback. How do you fix it?
- **Concepts Used:** Call-Site `this`, `bind()`.
- **Answer:** Passing a method supplies a function value. Its eventual call sets the receiver. Use `obj.method.bind(obj)` or an arrow wrapper that invokes `obj.method(...args)`.

#### Q23. A repeating timer starts another async operation before the previous one finishes. How can you avoid overlapping work?
- **Concepts Used:** Timers, Async Sequencing.
- **Answer:** Schedule the next timer after the current promise settles. Decide how to handle rejections and guard rescheduling when the loop is cancelled.

#### Q24. You only need the first three items from a large asynchronous sequence. How can you avoid reading the rest?
- **Concepts Used:** Async Iteration, Early Exit.
- **Answer:** Consume an async iterable with `for await...of` and break after three results. If the iterator supplies `return()`, early exit calls it so the producer can clean up.

#### Q25. An older result arrives after a newer result and overwrites it. How do you fix it?
- **Concepts Used:** Closures, Race Conditions, Version Checks.
- **Answer:** Assign each started operation an increasing version number. Apply a result only when its captured version still matches the latest version. Cancellation can save work when the underlying operation supports it.

### Section 4.3: Memory, Iteration & Data Representation (Q26–Q35)

#### Q26. A memoized function uses more memory after every new input. Why?
- **Concepts Used:** Strong References, Bounded Caches.
- **Answer:** An ordinary `Map` holds keys and values strongly. Use bounded eviction for an unbounded input space. A `WeakMap` can help when entries should follow the lifetime of object keys.

#### Q27. A closure holds much more data than it needs. How can you reduce retention?
- **Concepts Used:** Closures, Reachability.
- **Answer:** Extract the small value the callback actually needs where possible, and remove unused long-lived callbacks. Inspect retaining references to confirm which objects are being kept alive.

#### Q28. Processing a large sequence allocates several intermediate arrays. How can you keep memory down?
- **Concepts Used:** Iterators, Generators, Laziness.
- **Answer:** Use a single loop or compose lazy generator steps when intermediate collections are unnecessary. Measure if the input size makes the trade-off relevant.

#### Q29. An array contains a hole next to an explicit `undefined`. How do you tell them apart?
- **Concepts Used:** Sparse Arrays, Property Presence.
- **Answer:** Reading either index often returns `undefined`. `Object.hasOwn(array, index)` distinguishes an own element from a hole. Use `in` only when inherited indexed properties should count.

#### Q30. You need cached metadata per object, and entries should disappear when their keys become unreachable. What fits?
- **Concepts Used:** `WeakMap`, Object Keys.
- **Answer:** Use a `WeakMap`. Its entries do not keep their keys alive. Collection timing is unspecified, so a weak map has no observable size or enumeration.

#### Q31. A memoized function returns the same cached answer for different arguments. Why might this happen?
- **Concepts Used:** Cache Key Design, Identity, Serialization.
- **Answer:** JSON-based keys can collapse different values, including `undefined` and `null` inside arrays. Define value equality explicitly or use nested maps keyed directly by arguments if identity matters.

#### Q32. A recursive tree walk overflows the call stack. How can you make it handle much deeper structures?
- **Concepts Used:** Recursion, Explicit Stack.
- **Answer:** Convert it to a loop with an array as a stack. Push children in reverse order if traversal must match left-to-right recursive depth-first order.

#### Q33. A sorted result depends on the machine's language settings. How can you make the comparison intentional?
- **Concepts Used:** `Intl.Collator`, Locales.
- **Answer:** Supply a locale and explicit comparison options. If the requirement is fixed code-point or code-unit ordering, define that comparator instead of relying on localized ordering.

#### Q34. A binary parser returns `256` where it should return `1`. What should you check?
- **Concepts Used:** `DataView`, Endianness, Offsets.
- **Answer:** Check the byte order and offset first. A two-byte read interprets the same bytes differently depending on endianness.

#### Q35. Reversing a string breaks accented letters or joined emoji. Why?
- **Concepts Used:** Code Units, Code Points, Graphemes.
- **Answer:** Bracket indexing operates on UTF-16 code units, and spreading operates on code points. Use grapheme segmentation when the operation must preserve complete user-perceived characters.

### Section 4.4: Modules, Functions & Language Edge Cases (Q36–Q50)

#### Q36. An imported counter changes after a function in its original module runs. Why?
- **Concepts Used:** Live Bindings, ES Modules.
- **Answer:** An import refers to an exported binding. Updating that binding in the original module changes what importers observe, but importers cannot reassign it.

#### Q37. Two modules import each other, and one throws before initialization. What happened?
- **Concepts Used:** Circular Imports, Temporal Dead Zone.
- **Answer:** During evaluation, one module read an imported lexical binding before the exporting module initialized it. Defer that read or move the shared dependency to another module.

#### Q38. A module begins evaluating only after an imported module's async initialization completes. Why?
- **Concepts Used:** Top-Level `await`, Module Evaluation.
- **Answer:** Top-level `await` suspends the dependency's evaluation. Modules that depend on it wait for completion before their bodies run.

#### Q39. A regex gives a match the first time and fails the second time on the same string. Why?
- **Concepts Used:** Stateful Regular Expressions, `lastIndex`.
- **Answer:** Regular expressions with `g` or `y` retain a position between calls. Remove those flags for independent checks or reset `lastIndex` deliberately.

#### Q40. A proxy can observe assignment, but a nested object's changes bypass it. Why?
- **Concepts Used:** Proxy Traps, Object References.
- **Answer:** The outer proxy observes operations on itself. A returned nested object is still a separate object, so its writes bypass the outer trap unless nested objects are proxied too.

#### Q41. Two separate instances should share methods, while their data should stay separate. How would you design the class?
- **Concepts Used:** Prototypes, Instance Fields.
- **Answer:** Define shared methods on the class body so instances inherit them through the prototype. Initialize mutable per-instance data in fields or in the constructor.

#### Q42. A copied object unexpectedly invokes a getter. Why?
- **Concepts Used:** Property Access, Descriptors, Spread.
- **Answer:** Object spread reads each copied enumerable value. That can invoke getters and copies the resulting values. If preserving accessor behavior matters, copy descriptors with `Object.getOwnPropertyDescriptors()` and `Object.defineProperties()`.

#### Q43. Checking `value === undefined` cannot distinguish a missing key from a key set to `undefined`. What do you do?
- **Concepts Used:** Property Presence, `Object.hasOwn()`, `Map.has()`.
- **Answer:** Use `Object.hasOwn(obj, key)` for own keys or `map.has(key)` for a map. Value equality answers a different question from key presence.

#### Q44. Two typed views appear to change each other's data. Why?
- **Concepts Used:** Shared Buffers, `subarray()`, `slice()`.
- **Answer:** Views can point at overlapping bytes in the same buffer. Mutations are visible through both views. Copy the data with typed array `slice()` when isolation is required.

#### Q45. Two async increments lose an update, even though the JavaScript code runs on one agent. Why?
- **Concepts Used:** Interleaving, `await`, Critical Sections.
- **Answer:** Both operations can read the same value before an `await`, then write the same incremented value. Keep a pure read-modify-write sequence synchronous if possible, or serialize the full async operation with a shared queue.

#### Q46. Default function parameters do not kick in when the caller passes `null`. Why?
- **Concepts Used:** Default Parameters, Nullish Values.
- **Answer:** Defaults run when the argument is omitted or explicitly `undefined`. Handle `null` separately or use `??` inside the function if both should use the fallback.

#### Q47. Your deep equality function says a one-hole array equals an empty array. What is missing?
- **Concepts Used:** Array Length, Holes, Equality Contracts.
- **Answer:** Both arrays have no enumerable indexed own keys, but their lengths differ. Decide whether holes are distinct from explicit `undefined` and check array length and indexed presence separately.

#### Q48. A user sorts data using a comparator that returns only `true` and `false`. Why is the result unreliable?
- **Concepts Used:** Comparator Contract, Ordering.
- **Answer:** A comparator should return a negative number, zero, or a positive number. A Boolean comparator collapses one direction and equality to the same result. Use `(a, b) => a - b` for finite numbers.

#### Q49. Spreading a string and checking its `.length` produce different counts. Why?
- **Concepts Used:** UTF-16, String Iteration.
- **Answer:** A string's `length` counts UTF-16 code units. Spreading iterates code points, so a supplementary code point contributes two to string length and one to the spread array length.

#### Q50. How would you verify that your promise pool never exceeds its limit and preserves result order?
- **Concepts Used:** Concurrency Testing, Invariants, Deferred Promises.
- **Answer:** Use controlled promises and count active tasks as they start and settle. Release tasks in a different order from their input and assert that peak activity stays within the limit and returned results are still in input order. Add a rejection case and assert the intended failure behavior.

