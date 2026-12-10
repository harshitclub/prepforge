import { dArrow, dBox, dLabel, dWrapSvg } from "./diagram-helpers";
import type { FullGuide, GuideMeta } from "./guides";

export const DSA_TOPICS: GuideMeta[] = [
  {
    slug: "time-space-complexity",
    title: "Time & Space Complexity",
    badge: "Part 1",
    color: "purple",
    description:
      "Zero-math guide to counting steps, understanding logarithms, memory usage, and recursion stack space."
  },
  {
    slug: "asymptotic-notation",
    title: "Asymptotic Notation",
    badge: "O · Ω · Θ",
    color: "cyan",
    description:
      "Big O, Big Omega, and Big Theta explained with everyday stories, 4 golden rules, and practice Q&As."
  }
];

const TIME_SPACE_GUIDE: FullGuide = {
  meta: DSA_TOPICS[0],
  heroEyebrow: "DSA Foundations · Zero-Fear Math",
  heroTitle: "Time & Space Complexity — Explained So You Never Forget",
  heroSubtitle:
    "Forget scary math formulas. First learn how Time Complexity counts steps (not seconds), then master Space Complexity and Recursion Call Stacks with everyday stories, visual diagrams, and practice Q&As.",
  sections: [
    {
      id: "what-is-time-complexity",
      number: 1,
      title: "Part 1 · What is Time Complexity? (Steps, Not Seconds)",
      color: "purple",
      summary: "Why we never measure algorithm speed with a stopwatch, and how counting steps solves it forever",
      explanation:
        "Imagine two friends, **Maya** and **Rohan**, both run the exact same code to search a list of 1,000,000 names. Maya has a brand-new $3,000 MacBook Pro, so her code finishes in **0.02 seconds**. Rohan has a 10-year-old budget phone, so his takes **0.45 seconds**. Did Maya write a better algorithm? **No!** It is the exact same code—only the hardware changed.\n\nThat is why computer scientists **never** measure algorithm speed in seconds. Instead, **Time Complexity** counts **how many basic steps (operations) your code takes as the input size `n` grows**. Whether you run it on a supercomputer or a toaster, a loop over `n` items always takes `n` steps. When `n` doubles from 100 to 200, does your step count stay the same, double, or explode by 4x? **That growth rate is Time Complexity.**",
      keyTakeaway:
        "Time Complexity is NOT measured in seconds—it measures how fast the number of steps grows when the input size `n` grows.",
      diagram: {
        title: "Why We Count Steps Instead of Seconds",
        svg: dWrapSvg(
          760,
          225,
          `
          <rect x="20" y="20" width="340" height="185" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.5"/>
          ${dLabel(190, 42, "Measuring in Seconds (Unreliable)", "var(--c-orange)", 11.5)}
          ${dBox(38, 60, 140, 56, "Fast Laptop", "0.02 seconds", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(200, 60, 140, 56, "Old Phone", "0.45 seconds", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
          ${dBox(38, 132, 302, 54, "Same Code, Different Numbers!", "Changes with CPU, RAM, battery, OS load", "var(--border)", "var(--bg-muted)")}

          <rect x="395" y="20" width="345" height="185" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.5"/>
          ${dLabel(567, 42, "Counting Steps / Operations (Universal)", "var(--c-purple)", 11.5)}
          ${dBox(413, 60, 145, 56, "Fast Laptop", "1,000,000 steps", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dBox(578, 60, 145, 56, "Old Phone", "1,000,000 steps", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dBox(413, 132, 310, 54, "Same Code = Exact Same Step Count!", "Time Complexity compares growth as n grows", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          `
        )
      }
    },
    {
      id: "what-is-logarithm",
      number: 2,
      title: "What Does log(n) Actually Mean? (Zero-Math Guide)",
      color: "cyan",
      summary: "The single easiest trick to understand logarithms in 30 seconds without any high-school math",
      explanation:
        "If you ever froze when seeing `O(log n)`, forget everything from school math! In programming, **`log₂(n)`** simply asks one playful question: **\"How many times do I have to cut `n` in half until I reach 1?\"**\n\nLet's play a guessing game. I am thinking of a secret number between **1 and 1,000**. If you guess one by one (`1, 2, 3...`), it could take **1,000 guesses** (`O(n)`). Instead, you guess **500** (middle!). I say *'Too high.'* You immediately throw away 501–1,000! Next you guess **250**, then **125**, then **62**... You will **always** find the answer in at most **10 guesses** (`log₂(1000) ≈ 10`). Even with **1,000,000** numbers, cutting in half takes only **20 steps**!",
      keyTakeaway:
        "`log(n)` simply means: 'Every step cuts the remaining work in half.' 1,000 items = ~10 steps; 1,000,000 items = ~20 steps!",
      diagram: {
        title: "How log₂(n) Halves the Problem Every Single Step (n = 16 -> 4 Steps)",
        svg: dWrapSvg(
          760,
          210,
          `
          ${dBox(20, 72, 118, 60, "Start: 16 items", "Step 0", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          ${dBox(172, 72, 112, 60, "8 items left", "Step 1 (÷2)", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
          ${dBox(318, 72, 112, 60, "4 items left", "Step 2 (÷2)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(464, 72, 112, 60, "2 items left", "Step 3 (÷2)", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(610, 72, 128, 60, "1 item Found!", "Step 4 = log₂(16)", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

          ${dArrow(138, 102, 172, 102, "÷2", "var(--c-cyan)")}
          ${dArrow(284, 102, 318, 102, "÷2", "var(--c-green)")}
          ${dArrow(430, 102, 464, 102, "÷2", "var(--c-yellow)")}
          ${dArrow(576, 102, 610, 102, "÷2", "var(--c-purple)")}
          ${dLabel(380, 174, "Binary Search & Balanced Trees (B+Trees) use halving — turning millions of items into ~20 steps", "var(--text-muted)", 10)}
          `
        )
      }
    },
    {
      id: "speed-tiers",
      number: 3,
      title: "The 6 Common Speed Tiers (With Real-Life Stories)",
      color: "green",
      summary: "From instant O(1) lookup to slow O(n²) nested loops—memorize these 6 patterns forever",
      explanation:
        "Almost every algorithm you will ever write falls into one of these **6 speed tiers** (from fastest to slowest):\n\n1. **`O(1)` — Constant (Instant):** Checking the first element of an array `arr[0]` or looking up a key in a Hash Map. Whether the array has 5 items or 5 million items, it takes **1 step**.\n2. **`O(log n)` — Logarithmic (Super Fast):** Binary Search in a sorted array. Cutting the problem in half every step.\n3. **`O(n)` — Linear (Fair):** Reading every page of an `n`-page book once. If `n` doubles, time doubles.\n4. **`O(n log n)` — Linearithmic (Fast Sorting):** Merge Sort / Quick Sort. Doing a `log n` split-and-merge across `n` items.\n5. **`O(n²)` — Quadratic (Slow!):** Comparing every item against every other item—like checking 1,000 usernames against 1,000 usernames (`1,000 × 1,000 = 1,000,000` checks, a nested loop inside a loop!).\n6. **`O(2^n)` — Exponential (Explosive!):** Doubling at every step. For `n = 50`, `2^50` is over **1 quadrillion** steps—your server hangs!",
      keyTakeaway:
        "Aim for `O(1)`, `O(log n)`, `O(n)`, or `O(n log n)` in production; beware of `O(n²)` nested loops when `n` reaches 10,000+.",
      diagram: {
        title: "Step Count Explosion as Input Size n Grows",
        svg: dWrapSvg(
          760,
          245,
          `
          ${dBox(20, 24, 165, 44, "Complexity", "Story / Analogy", "var(--border)", "var(--bg-muted)")}
          ${dBox(195, 24, 130, 44, "n = 10", "Tiny input", "var(--border)", "var(--bg-muted)")}
          ${dBox(335, 24, 150, 44, "n = 1,000", "Medium list", "var(--border)", "var(--bg-muted)")}
          ${dBox(495, 24, 245, 44, "n = 1,000,000", "Production scale", "var(--border)", "var(--bg-muted)")}

          ${dBox(20, 78, 165, 36, "O(1) Constant", "Array index arr[0]", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(195, 78, 130, 36, "1 step", "", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(335, 78, 150, 36, "1 step", "", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(495, 78, 245, 36, "1 step (Instant!)", "", "var(--c-green)", "var(--c-green-soft)")}

          ${dBox(20, 120, 165, 36, "O(log n) Halving", "Binary Search", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
          ${dBox(195, 120, 130, 36, "~3 steps", "", "var(--c-cyan)", "var(--c-cyan-soft)")}
          ${dBox(335, 120, 150, 36, "~10 steps", "", "var(--c-cyan)", "var(--c-cyan-soft)")}
          ${dBox(495, 120, 245, 36, "~20 steps (Blazing fast!)", "", "var(--c-cyan)", "var(--c-cyan-soft)")}

          ${dBox(20, 162, 165, 36, "O(n) Linear", "One loop", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(195, 162, 130, 36, "10 steps", "", "var(--c-yellow)", "var(--c-yellow-soft)")}
          ${dBox(335, 162, 150, 36, "1,000 steps", "", "var(--c-yellow)", "var(--c-yellow-soft)")}
          ${dBox(495, 162, 245, 36, "1,000,000 steps (Still ~1ms)", "", "var(--c-yellow)", "var(--c-yellow-soft)")}

          ${dBox(20, 204, 165, 36, "O(n²) Quadratic", "Nested loop", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
          ${dBox(195, 204, 130, 36, "100 steps", "", "var(--c-red)", "var(--c-red-soft)")}
          ${dBox(335, 204, 150, 36, "1,000,000 steps", "", "var(--c-red)", "var(--c-red-soft)")}
          ${dBox(495, 204, 245, 36, "1,000,000,000,000 (TIMEOUT!)", "", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
          `
        )
      },
      qa: [
        {
          q: "What is the Time Complexity of checking the first and last element of an array of size n?",
          code: `function getEnds(arr) {\n  return [arr[0], arr[arr.length - 1]];\n}`,
          a: "**`O(1)` — Constant Time.**\n\nNo matter whether `arr` has 5 items or 50 million items, reading `arr[0]` and `arr[arr.length - 1]` takes the exact same 2 operations. There is no loop!"
        },
        {
          q: "What is the Time Complexity of two loops one after another (NOT nested)?",
          code: `for (let i = 0; i < n; i++) { console.log(i); }\nfor (let j = 0; j < n; j++) { console.log(j); }`,
          a: "**`O(n)` — Linear Time.**\n\nThe first loop runs `n` times and the second loop runs `n` times, so total steps = `n + n = 2n`. Since we drop constant multipliers (`2`), `O(2n)` simplifies to **`O(n)`**!"
        },
        {
          q: "What is the Time Complexity of a loop inside a loop, both going up to n?",
          code: `for (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    count++;\n  }\n}`,
          a: "**`O(n²)` — Quadratic Time.**\n\nFor *each* of the `n` steps of the outer loop `i`, the inner loop `j` runs `n` times. Total = `n × n = n²` steps."
        },
        {
          q: "Trick Question! What if the outer loop runs n times, and the inner loop ALWAYS runs 5 times?",
          code: `for (let i = 0; i < n; i++) {\n  for (let j = 0; j < 5; j++) {\n    count++;\n  }\n}`,
          a: "**`O(n)` — NOT `O(n²)`!**\n\nDon't let nested loops fool you! The inner loop runs a fixed `5` times (not `n` times). Total steps = `5 × n`. Drop the constant `5` -> **`O(n)`**."
        },
        {
          q: "What is the Time Complexity when a loop doubles `i` (`i = i * 2`) every iteration?",
          code: `for (let i = 1; i < n; i = i * 2) {\n  console.log(i);\n}`,
          a: "**`O(log n)` — Logarithmic Time.**\n\n`i` goes `1, 2, 4, 8, 16...` until it reaches `n`. How many times can you double `1` before passing `n`? Exactly `log₂(n)` times!"
        }
      ]
    },
    {
      id: "space-complexity",
      number: 4,
      title: "Part 2 · Space Complexity & Recursion Call Stack",
      color: "orange",
      summary: "How much extra RAM your algorithm creates—and the hidden memory cost of recursion",
      explanation:
        "Now that you understand Time Complexity, **Space Complexity** is the exact same idea—except instead of counting **steps**, we count **extra memory (RAM)** your algorithm allocates as input size `n` grows.\n\nImagine a chef cooking in a kitchen. The **groceries** the customer brings in are the **Input Space** (you don't get blamed for that—it already existed!). The **extra bowls, pans, and cutting boards** the chef pulls out to cook the dish are **Auxiliary Space** (extra memory). When interviewers ask for Space Complexity, they care about **Auxiliary Space** (variables, new arrays, hash maps) **PLUS** the **Call Stack** if you use recursion! Every recursive function call places a new frame (like stacking a dinner plate) in RAM until the recursion hits its base case and unwinds.",
      keyTakeaway:
        "Space Complexity = Extra data structures you create (`new Array`, `Map`, `Set`) + Recursion Call Stack depth.",
      diagram: {
        title: "Space Complexity: O(1) Variables vs O(n) Extra Array vs O(n) Call Stack",
        svg: dWrapSvg(
          760,
          230,
          `
          <rect x="18" y="20" width="225" height="190" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
          ${dLabel(130, 42, "O(1) Constant Space", "var(--c-green)", 11)}
          ${dBox(35, 58, 190, 46, "let sum = 0, i = 0", "Only 2 fixed variables", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(35, 114, 190, 78, "Input arr[n] already exists", "Whether n=10 or 1M, extra RAM is tiny!", "var(--border)", "var(--bg-muted)")}

          <rect x="265" y="20" width="230" height="190" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.5"/>
          ${dLabel(380, 42, "O(n) Extra Data Structure", "var(--c-orange)", 11)}
          ${dBox(282, 58, 196, 46, "const copy = [...arr]", "Or new Set() / new Map()", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(282, 114, 196, 78, "Grows linearly with n", "1M items = 1M extra slots in Heap RAM", "var(--border)", "var(--bg-muted)")}

          <rect x="515" y="20" width="225" height="190" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.5"/>
          ${dLabel(627, 42, "O(n) Recursion Call Stack", "var(--c-red)", 11)}
          ${dBox(540, 56, 175, 32, "countdown(1) -> base case", "", "var(--c-red)", "var(--c-red-soft)")}
          ${dBox(540, 94, 175, 32, "countdown(2) waiting...", "", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(540, 132, 175, 32, "countdown(n) waiting...", "", "var(--c-yellow)", "var(--c-yellow-soft)")}
          ${dLabel(627, 190, "Each nested call eats stack RAM!", "var(--text-muted)", 9.5)}
          `
        )
      },
      qa: [
        {
          q: "What is the Space Complexity of summing an array using a `total` variable?",
          code: `function sum(arr) {\n  let total = 0;\n  for (const x of arr) total += x;\n  return total;\n}`,
          a: "**`O(1)` — Constant Space.**\n\nWe only created `total` and `x`—two tiny variables. Even if `arr` has 10 million numbers, we do not allocate any new array or hash map."
        },
        {
          q: "What is the Space Complexity of building a doubled copy of an array?",
          code: `function doubleAll(arr) {\n  const out = [];\n  for (const x of arr) out.push(x * 2);\n  return out;\n}`,
          a: "**`O(n)` — Linear Space.**\n\nWe create a brand-new array `out` that stores `n` elements—directly proportional to the input size `n`."
        },
        {
          q: "Why does recursive factorial `fact(n)` use `O(n)` space even though it creates NO arrays?",
          code: `function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}`,
          a: "**`O(n)` — Call Stack Space.**\n\n`fact(5)` cannot finish until `fact(4)` finishes, which waits for `fact(3)`, `fact(2)`, `fact(1)`. All `n` stack frames stay alive in memory at the same time!"
        }
      ]
    }
  ]
};

const ASYMPTOTIC_GUIDE: FullGuide = {
  meta: DSA_TOPICS[1],
  heroEyebrow: "DSA Foundations · Part 2",
  heroTitle: "Asymptotic Notation (Big O, Omega & Theta) Made Simple",
  heroSubtitle:
    "What do O, Ω, and Θ actually mean in plain English, why interviewers care most about Big O, and the 4 Golden Rules to calculate Big O in 10 seconds without calculus.",
  sections: [
    {
      id: "airport-story",
      number: 1,
      title: "Part 3 · Big O, Big Omega & Big Theta (Airport Drive Story)",
      color: "cyan",
      summary: "Ceiling (worst case), Floor (best case), and Tight Sandwich (exact rate) explained in plain English",
      explanation:
        "Imagine a friend asks: *\"How long does it take to drive from home to the airport?\"* You don't give one random number—you think in three bounds:\n\n1. **Big O (`O`) — Upper Bound / Worst Case (\"At most...\"):** *\"Even with terrible rain and traffic jams, it will take **at most** 60 minutes.\"* It is a **ceiling** guarantee: your app will NEVER be slower than this.\n2. **Big Omega (`Ω`) — Lower Bound / Best Case (\"At least...\"):** *\"Even at 3 AM with every green light, it takes **at least** 15 minutes.\"* It is a **floor**: your code cannot possibly finish faster than this.\n3. **Big Theta (`Θ`) — Tight Bound / Exact Rate (\"Right around here...\"):** If a loop *always* prints every item in an array of size `n` (no early exit!), then both best case and worst case take `n` steps. When the floor (`Ω(n)`) and ceiling (`O(n)`) match, we write **`Θ(n)`**.\n\n*Note: Mathematically, `O`, `Ω`, and `Θ` are bounds (ceiling, floor, tight band) that can describe any case—though in interviews, engineers almost always use `O` for the worst-case ceiling.*",
      keyTakeaway:
        "Big O = Ceiling (at most / worst-case guarantee). Big Omega (Ω) = Floor (at least / best-case). Big Theta (Θ) = Both match (tight bound).",
      diagram: {
        title: "Visualizing Big O (Upper Ceiling), Big Theta (Tight Band) & Big Omega (Lower Floor)",
        svg: dWrapSvg(
          760,
          252,
          `
          ${dBox(20, 22, 225, 180, "", "", "var(--c-red)", "var(--bg-card)")}
          ${dLabel(132, 44, "Big O — O(g(n))", "var(--c-red)", 12)}
          ${dBox(36, 58, 193, 44, "Upper Bound (Ceiling)", "Runtime <= c * g(n)", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}
          ${dBox(36, 112, 193, 74, "'At most this slow'", "Protects you in worst case! Most used in interviews.", "var(--border)", "var(--bg-muted)")}

          ${dBox(267, 22, 225, 180, "", "", "var(--c-green)", "var(--bg-card)")}
          ${dLabel(380, 44, "Big Omega — Ω(g(n))", "var(--c-green)", 12)}
          ${dBox(283, 58, 193, 44, "Lower Bound (Floor)", "Runtime >= c * g(n)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(283, 112, 193, 74, "'Takes at least this long'", "Floor (e.g. lucky best case at index 0 -> Ω(1)).", "var(--border)", "var(--bg-muted)")}

          ${dBox(515, 22, 225, 180, "", "", "var(--c-purple)", "var(--bg-card)")}
          ${dLabel(627, 44, "Big Theta — Θ(g(n))", "var(--c-purple)", 12)}
          ${dBox(531, 58, 193, 44, "Tight Bound (Sandwich)", "c1*g(n) <= T(n) <= c2*g(n)", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dBox(531, 112, 193, 74, "'Always grows like g(n)'", "Best & worst match (e.g. summing all n items = Θ(n)).", "var(--border)", "var(--bg-muted)")}

          ${dLabel(380, 228, "T(n) = your code's steps  |  g(n) = simplified curve (n, n²)  |  c = any fixed constant multiplier", "var(--text-muted)", 10)}
          `
        )
      }
    },
    {
      id: "four-golden-rules",
      number: 2,
      title: "The 4 Golden Rules to Calculate Big O in 10 Seconds",
      color: "blue",
      summary: "No calculus, no limits—just 4 simple rules that simplify any step count into clean Big O",
      explanation:
        "Suppose you count every line of your function and get **`5n² + 20n + 100`** steps. Nobody says *'My code is O(5n² + 20n + 100)'*—instead, you apply **4 Golden Rules**:\n\n- **Rule 1 — Drop Constants:** `2n` -> `n`, `500` -> `1`, `5n²` -> `n²`. When `n` is 1,000,000, the shape (`n²`) matters infinitely more than multiplying by 5.\n- **Rule 2 — Keep Only the Fastest-Growing Term:** In `n² + 20n + 100`, when `n = 1,000`, `n²` is `1,000,000` while `20n` is tiny (`20,000`) and `100` is dust. Drop the smaller terms -> **`O(n²)`**!\n- **Rule 3 — Different Inputs = Different Letters:** Two separate arrays `a` (size `n`) and `b` (size `m`) looped one after another is **`O(n + m)`**, NOT `O(n)`! Nested over `a` and `b` is **`O(n * m)`**.\n- **Rule 4 — Always Plan for the Worst Case (Unless Stated):** If searching an unsorted array for `x`, it *might* be at index `0` (`Ω(1)`), or at the very end (`O(n)`). Engineers report `O(n)` because systems crash on worst-case traffic, not lucky days.",
      keyTakeaway:
        "Drop constants, keep only the dominant term, use separate letters (`n`, `m`) for separate inputs, and default to worst-case.",
      diagram: {
        title: "Simplifying 5n² + 20n + 100 Using the 4 Golden Rules",
        svg: dWrapSvg(
          760,
          200,
          `
          ${dBox(20, 65, 165, 62, "5n² + 20n + 100", "Exact step count", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
          ${dBox(225, 65, 155, 62, "5n² + 20n", "Drop constant +100", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(420, 65, 150, 62, "5n²", "Drop smaller +20n", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
          ${dBox(610, 65, 130, 62, "O(n²)", "Drop multiplier 5", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}

          ${dArrow(185, 96, 225, 96, "Rule 1", "var(--c-yellow)")}
          ${dArrow(380, 96, 420, 96, "Rule 2", "var(--c-cyan)")}
          ${dArrow(570, 96, 610, 96, "Rule 1", "var(--c-blue)")}
          ${dLabel(380, 166, "At n = 10,000: n² is 100,000,000 while 20n is only 200,000 — smaller terms vanish in significance!", "var(--text-muted)", 10)}
          `
        )
      },
      qa: [
        {
          q: "Simplify `O(3n³ + 500n² + 9999n + 42)` into clean Big O.",
          a: "**`O(n³)`**.\n\nKeep only the dominant (fastest-growing) term `3n³`, drop the smaller terms (`500n²`, `9999n`, `42`), and drop the leading constant `3`."
        },
        {
          q: "For Linear Search (`for (i = 0..n-1) if (arr[i] === target) return i`), what are `Ω`, `Θ`, and `O`?",
          a: "- **Best Case (`Ω(1)`):** `target` is the very first element (`arr[0]`).\n\n- **Worst Case (`O(n)`):** `target` is at the last index or not in the array at all.\n\n- **Why no single `Θ` for all inputs?** Because best case (`1`) and worst case (`n`) have different growth rates! (In the *average* case, checking half the array is `n/2` -> `Θ(n)`)."
        },
        {
          q: "Why is a function that sums all elements of an array `Θ(n)` AND also `O(n)`?",
          code: `let sum = 0;\nfor (let i = 0; i < n; i++) sum += arr[i];`,
          a: "Because there is **no early exit**—you MUST visit all `n` elements in both the best case and worst case! Since the floor is `Ω(n)` and the ceiling is `O(n)`, the exact tight bound is **`Θ(n)`** (and `Θ(n)` automatically implies `O(n)`)."
        },
        {
          q: "What is the Big O of looping over two DIFFERENT arrays `users` (length `n`) and `orders` (length `m`)?",
          code: `for (const u of users) { ... }\nfor (const o of orders) { ... }`,
          a: "**`O(n + m)`** — NOT `O(n)`!\n\nBecause `users` and `orders` are completely independent inputs (`users` could be 5 items while `orders` is 10 million items), you must keep both variables: **`O(n + m)`**."
        },
        {
          q: "If Algorithm A is `O(n)` and Algorithm B is `O(n log n)`, is Algorithm A ALWAYS faster for `n = 5`?",
          a: "**Not necessarily!** Big O hides **constant factors** and only describes what happens as `n` becomes **large** (asymptotic behavior).\n\nFor `n = 5`, an `O(n)` algorithm with 1,000 setup steps (`1000n`) takes 5,000 steps, while `O(n log n)` might take 12 steps! That's why real engines like V8 use Insertion Sort (`O(n²)`) for tiny arrays (< 10 items) and TimSort/MergeSort (`O(n log n)`) for large arrays."
        }
      ]
    }
  ]
};

export function getDsaGuideBySlug(slug: string): FullGuide | null {
  if (slug === "time-space-complexity") return TIME_SPACE_GUIDE;
  if (slug === "asymptotic-notation") return ASYMPTOTIC_GUIDE;
  return null;
}
