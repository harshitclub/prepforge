# Python + DSA for Backend Engineering Interviews

**Level:** Beginner → Intermediate | **Pace:** Self-Paced (No Deadline) | **Audience:** JavaScript / TypeScript developers

A simple, confidence-building **DSA & Python Syllabus** built specifically for **JavaScript / TypeScript developers** starting DSA from zero. Every module teaches the **core concepts** first, then gives you **curated Basic → Intermediate practice questions (without solutions)** so you build real problem-solving muscle at your own pace.

---

## How to Use This Syllabus

Aim for one or two new problems per session, with time for revision. Move to the next module only when you feel comfortable—there is no rush or deadline.

1. **Follow Modules in Order:** Do not skip Phase 0 or jump to Graphs/DP on Day 1. Every module builds on the previous one.
2. **The 20-15-10 Rule (Max 45 Mins per Problem):**
   - **0–20 mins:** Read the problem, draw 2 examples on paper, and try coding a brute-force or pattern solution yourself (**no AI auto-complete!**).
   - **20–35 mins:** If stuck at 20 mins, watch/read the explanation (e.g., NeetCode) to learn the *pattern*.
   - **35–45 mins:** Close the explanation and **re-code it from scratch** in Python.
3. **Spaced Repetition:** Re-solve any problem you needed help on **3 days later** and **7 days later** without looking.
4. **Always State Complexity:** After solving, write down the **Time** and **Space** complexity at the top of your code.

---

## Practice Overview

- **108 listed DSA problems**, including optional stretch questions.
- **15 Python syntax drills**, plus data structure and algorithm implementation exercises.
- No solutions included; use the problem titles and IDs to find each question.

## Learning Path Overview

| Phase | Focus | Goal |
| :--- | :--- | :--- |
| **Phase 0** | Python for JS/TS & Big-O | Complete the 15 syntax drills and understand complexity |
| **Phase 1** | Sorting, Arrays, Hashing, Sliding Window, Stacks & Queues | Master core linear patterns and data structure internals |
| **Phase 2** | Binary Search, Linked Lists, Recursion & Trees | Master `//` mid-point math, dummy nodes, LRU Cache, DFS & BFS |
| **Phase 3** | Heaps, Graphs, Backtracking & Intro 1D DP | Master `heapq`, Topological Sort, backtracking & memoization |
| **Phase 4** | Greedy, Intervals & Optional Stretch Patterns | Practice scheduling, interval merging & timed mocks |

---

## Phase 0: Python for JS/TS Developers (DSA-Only Essentials)

*Goal: Stop translating in your head slowly—map your existing JS/TS knowledge directly to Python.*

### Module 0.1: JS/TS → Python Side-by-Side Translation
- **What to Learn:**
  - [ ] Indentation (`4 spaces`) instead of `{}` braces, `:` before blocks
  - [ ] Variables need no `let`/`const`: `x = 10`, multiple assignment `a, b = 0, n - 1` (great for swapping: `a, b = b, a`!)
  - [ ] Booleans & Null: `True`, `False`, `None` (check `if x is None:` / `if x is not None:`)
  - [ ] Logical operators: `and`, `or`, `not` (instead of `&&`, `||`, `!`)
  - [ ] Integer division: `5 // 2 == 2` (unlike JS `5 / 2 === 2.5`; use `//` for Binary Search `mid = (l + r) // 2`!)
  - [ ] Loops: `for i in range(n):`, `for i in range(n - 1, -1, -1):` (reverse), `for i, val in enumerate(nums):`, `for a, b in zip(arr1, arr2):`
  - [ ] Length & Strings: `len(arr)`, `len(s)`, f-strings `f"{a}:{b}"`, `ord('a')` / `chr(97)` (ASCII math!)
  - [ ] Slicing: `arr[1:4]`, `arr[::-1]` (reversed copy), `s[::-1]`

### Module 0.2: Python Core Collections & Big-O Costs
- **What to Learn:**
  - [ ] **`list` (JS `Array`):**
    - `arr.append(x)` → amortized `O(1)` | `arr.pop()` → `O(1)`
    - `arr.pop(0)` / `arr.insert(0, x)` → **`O(n)`** *(never use as a Queue!)*
    - `arr.sort()` (sorts numbers properly in-place!) | `sorted(arr)` (new copy) | `arr.sort(key=lambda x: x[1], reverse=True)`
    - `x in arr` → **`O(n)`**
  - [ ] **`dict` (JS `Map`):**
    - `d = {}`, `d[k] = v`, `d.get(k, 0)` (avoids `KeyError`!)
    - `k in d` → **`O(1)`** average
    - `from collections import defaultdict, Counter`: `freq = Counter(s)` counts all characters in 1 line!
  - [ ] **`set` (JS `Set`):**
    - `s = set()`, `s.add(x)`, `s.remove(x)` (or `.discard(x)` safely), `x in s` → **`O(1)`** average
  - [ ] **`tuple` (Immutable; hashable if all elements are hashable):**
    - `(row, col)` — can be put inside a `set` or used as a `dict` key (unlike `list`!)

### Module 0.3: Python DSA Superpowers
- **What to Learn:**
  - [ ] **`collections.deque` (`O(1)` Queue):** `q = deque([start])`, `q.append(x)`, `q.popleft()` (`O(1)`!)
  - [ ] **`heapq` (MinHeap):** `heapq.heappush(h, val)`, `heapq.heappop(h)`, `h[0]` (peek min). *MaxHeap trick:* push `-val` and negate when popping!
  - [ ] **Infinity:** `float('inf')` and `float('-inf')` (like JS `Infinity` / `-Infinity`)
  - [ ] **`@cache` (`from functools import cache`):** Automatic 1-line memoization for recursion/DP!

### Module 0.4: Functions, Classes & 15 Python Warm-Up Drills (Do Before LeetCode!)
- **What to Learn:**
  - [ ] `def solve(nums: list[int]) -> int:` (type hints optional, very clean!)
  - [ ] `nonlocal count` inside nested helper functions (Python's equivalent of mutating an outer closure variable)
  - [ ] `class ListNode:` (`self.val`, `self.next`) and `class TreeNode:` (`self.val`, `self.left`, `self.right`)
- **15 Mini Syntax Drills (Write & Run Locally With `python3`):**
  - [ ] 1. Swap two elements in a list in one line without a temp variable
  - [ ] 2. Print index + value of a list using `enumerate()`
  - [ ] 3. Loop backwards from `n - 1` down to `0`
  - [ ] 4. Reverse a string using slicing (`[::-1]`)
  - [ ] 5. Count character frequencies in `"banana"` using a plain `dict` (`.get()`), then using `Counter`
  - [ ] 6. Group words by length using `defaultdict(list)`
  - [ ] 7. Create a `2D` grid of `rows × cols` zeroes safely (`[[0] * cols for _ in range(rows)]` — learn why `[[0] * cols] * rows` is a trap!)
  - [ ] 8. Sort a list of `[start, end]` intervals by `start`, then `end`
  - [ ] 9. Use a `set` of `(r, c)` tuples to track visited grid cells
  - [ ] 10. Push 3 items into `deque` and pop from left in `O(1)`
  - [ ] 11. Push `[5, 1, 3]` into `heapq` and pop smallest
  - [ ] 12. Simulate a MaxHeap using `heapq` with negative numbers
  - [ ] 13. Compute middle index `(l + r) // 2` using integer division (Python integers do not have fixed-width overflow)
  - [ ] 14. Convert `'c'` to `0`-indexed alphabet position (`ord('c') - ord('a')`)
  - [ ] 15. Write a nested recursive helper inside a function that updates an outer `res` using `nonlocal`

---

## Phase 1: Core Linear Patterns

### Module 1A: Sorting Algorithms
- **Concepts to Master:**
  - [ ] Bubble, selection and insertion sort: basic quadratic algorithms
  - [ ] Merge sort and quicksort: divide and conquer
  - [ ] Best, average and worst-case time and auxiliary space complexity
  - [ ] Stable vs. unstable sorting; in-place vs. out-of-place sorting
  - [ ] Python `sorted()` and `list.sort()` with custom keys
- **Implementation Drills (no solutions):**
  - [ ] Implement bubble sort, selection sort and insertion sort
  - [ ] Implement merge sort and quicksort; explain their complexity
- **Practice Questions:**
  - [ ] 1. Merge Sorted Array *(LeetCode 88 — Easy)*
  - [ ] 2. Sort an Array *(LeetCode 912 — Medium)*

### Module 1: Complexity + Arrays, Hashing & Prefix Sums
- **Concepts to Master:**
  - [ ] Time & Space Complexity (`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n^2)`)
  - [ ] Amortized, average and worst-case complexity; recursion stack space
  - [ ] Hash table internals: hash functions, collisions, separate chaining, open addressing, load factor and resizing
  - [ ] Implementation drill: build a simple hash table with insert, lookup and delete using separate chaining
  - [ ] Trading Space (`dict` / `set`) for Speed (`O(n^2)` → `O(n)`)
  - [ ] Frequency Maps (`Counter`), Grouping Keys, Prefix & Suffix Products/Sums
- **Practice Questions (Solve in Order — Basic → Intermediate):**
  - [ ] 1. Contains Duplicate *(LeetCode 217 — Easy)*
  - [ ] 2. Valid Anagram *(LeetCode 242 — Easy)*
  - [ ] 3. Two Sum *(LeetCode 1 — Easy)*
  - [ ] 4. Majority Element *(LeetCode 169 — Easy)*
  - [ ] 5. Find All Numbers Disappeared in an Array *(LeetCode 448 — Easy)*
  - [ ] 6. Group Anagrams *(LeetCode 49 — Medium)*
  - [ ] 7. Top K Frequent Elements *(LeetCode 347 — Medium)*
  - [ ] 8. Product of Array Except Self *(LeetCode 238 — Medium)*
  - [ ] 9. Longest Consecutive Sequence *(LeetCode 128 — Medium)*
  - [ ] 10. Subarray Sum Equals K *(LeetCode 560 — Medium — Prefix Sum + HashMap)*
  - [ ] 11. Encode and Decode Strings *(LeetCode 271 / NeetCode — Medium)*
  - [ ] 12. Valid Sudoku *(LeetCode 36 — Medium — HashSet per row/col/box)*

### Module 2: Two Pointers
- **Concepts to Master:**
  - [ ] Opposite-ends pointers (`left = 0`, `right = n - 1`) on sorted/palindromic data
  - [ ] Same-direction read/write pointers (`slow` / `fast`) for in-place array updates
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Reverse String *(LeetCode 344 — Easy)*
  - [ ] 2. Valid Palindrome *(LeetCode 125 — Easy)*
  - [ ] 3. Move Zeroes *(LeetCode 283 — Easy)*
  - [ ] 4. Remove Duplicates from Sorted Array *(LeetCode 26 — Easy)*
  - [ ] 5. Two Sum II — Input Array Is Sorted *(LeetCode 167 — Medium)*
  - [ ] 6. Container With Most Water *(LeetCode 11 — Medium)*
  - [ ] 7. 3Sum *(LeetCode 15 — Medium)*
  - [ ] 8. Sort Colors *(LeetCode 75 — Medium — Dutch National Flag)*

### Module 3: Sliding Window (Fixed & Variable)
- **Concepts to Master:**
  - [ ] Fixed-size window (add right, remove `left = right - k`)
  - [ ] Variable-size window (expand `right`, shrink `left` while window is invalid)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Best Time to Buy and Sell Stock *(LeetCode 121 — Easy)*
  - [ ] 2. Maximum Average Subarray I *(LeetCode 643 — Easy — Fixed Window)*
  - [ ] 3. Contains Duplicate II *(LeetCode 219 — Easy)*
  - [ ] 4. Longest Substring Without Repeating Characters *(LeetCode 3 — Medium)*
  - [ ] 5. Longest Repeating Character Replacement *(LeetCode 424 — Medium)*
  - [ ] 6. Minimum Size Subarray Sum *(LeetCode 209 — Medium)*
  - [ ] 7. Permutation in String *(LeetCode 567 — Medium)*
  - [ ] 8. Max Consecutive Ones III *(LeetCode 1004 — Medium)*

### Module 4: Stacks, Queues & Monotonic Stacks
- **Concepts to Master:**
  - [ ] FIFO queues, deque operations, and array-based circular queues
  - [ ] Implementation drill: build a stack and a circular queue
  - [ ] LIFO Stack matching (brackets, expressions, undo)
  - [ ] Monotonic Increasing/Decreasing Stack (finding "next greater / next warmer" in `O(n)`)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Valid Parentheses *(LeetCode 20 — Easy)*
  - [ ] 2. Baseball Game *(LeetCode 682 — Easy)*
  - [ ] 3. Implement Queue using Stacks *(LeetCode 232 — Easy)*
  - [ ] 4. Min Stack *(LeetCode 155 — Medium)*
  - [ ] 5. Evaluate Reverse Polish Notation *(LeetCode 150 — Medium)*
  - [ ] 6. Daily Temperatures *(LeetCode 739 — Medium — Monotonic Stack)*
  - [ ] 7. Car Fleet *(LeetCode 853 — Medium)*
  - [ ] 8. Asteroid Collision *(LeetCode 735 — Medium)*
  - [ ] 9. Implement Stack using Queues *(LeetCode 225 — Easy)*

---

## Phase 2: Searching, Linked Lists & Trees

### Module 5: Binary Search
- **Concepts to Master:**
  - [ ] Standard `l <= r` loop with `mid = (l + r) // 2` (`O(log n)`)
  - [ ] Lower/Upper bound (`bisect_left` / `bisect_right` concept)
  - [ ] **Binary Search on Answer** (searching a range of possible speeds/capacities)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Binary Search *(LeetCode 704 — Easy)*
  - [ ] 2. Search Insert Position *(LeetCode 35 — Easy)*
  - [ ] 3. First Bad Version *(LeetCode 278 — Easy)*
  - [ ] 4. Sqrt(x) *(LeetCode 69 — Easy)*
  - [ ] 5. Search a 2D Matrix *(LeetCode 74 — Medium)*
  - [ ] 6. Find Minimum in Rotated Sorted Array *(LeetCode 153 — Medium)*
  - [ ] 7. Search in Rotated Sorted Array *(LeetCode 33 — Medium)*
  - [ ] 8. Koko Eating Bananas *(LeetCode 875 — Medium — Binary Search on Answer)*

### Module 6: Linked Lists
- **Concepts to Master:**
  - [ ] Pointer manipulation (`curr.next`, `prev`, `nxt`) without losing the rest of the list
  - [ ] **Dummy Node (`dummy = ListNode()`)** to eliminate head edge-case bugs
  - [ ] **Fast & Slow Pointers** (Tortoise & Hare for middle/cycle)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Reverse Linked List *(LeetCode 206 — Easy)*
  - [ ] 2. Merge Two Sorted Lists *(LeetCode 21 — Easy)*
  - [ ] 3. Linked List Cycle *(LeetCode 141 — Easy)*
  - [ ] 4. Middle of the Linked List *(LeetCode 876 — Easy)*
  - [ ] 5. Remove Nth Node From End of List *(LeetCode 19 — Medium)*
  - [ ] 6. Reorder List *(LeetCode 143 — Medium)*
  - [ ] 7. Add Two Numbers *(LeetCode 2 — Medium)*
  - [ ] 8. **LRU Cache** *(LeetCode 146 — Medium — Doubly Linked List + Dict; must-know for backend!)*

### Module 7: Recursion, Binary Trees & Binary Search Trees (BST)
- **Concepts to Master:**
  - [ ] Recursion call stack, base cases, iterative alternatives and Python recursion depth limits
  - [ ] Thinking recursively: **Base Case** (`if not root: return ...`) + **Subproblem** (`left`, `right`)
  - [ ] **DFS:** Preorder (`root, left, right`), Inorder (`left, root, right` → sorted in BST!), Postorder (`left, right, root`)
  - [ ] **BFS (Level Order):** Using `collections.deque` (`for _ in range(len(q)):`)
  - [ ] **BST Property:** All left descendants < `root.val` < all right descendants
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Invert Binary Tree *(LeetCode 226 — Easy)*
  - [ ] 2. Maximum Depth of Binary Tree *(LeetCode 104 — Easy)*
  - [ ] 3. Same Tree *(LeetCode 100 — Easy)*
  - [ ] 4. Subtree of Another Tree *(LeetCode 572 — Easy)*
  - [ ] 5. Diameter of Binary Tree *(LeetCode 543 — Easy)*
  - [ ] 6. Balanced Binary Tree *(LeetCode 110 — Easy)*
  - [ ] 7. Binary Tree Level Order Traversal *(LeetCode 102 — Medium — BFS)*
  - [ ] 8. Binary Tree Right Side View *(LeetCode 199 — Medium — BFS)*
  - [ ] 9. Count Good Nodes in Binary Tree *(LeetCode 1448 — Medium — DFS)*
  - [ ] 10. Validate Binary Search Tree *(LeetCode 98 — Medium)*
  - [ ] 11. Lowest Common Ancestor of a BST *(LeetCode 235 — Medium)*
  - [ ] 12. Kth Smallest Element in a BST *(LeetCode 230 — Medium)*

---

## Phase 3: Heaps, Graphs, Backtracking & Intro 1D DP

### Module 8: Heaps / Priority Queues (`heapq`)
- **Concepts to Master:**
  - [ ] Min-Heap vs. Max-Heap (`-val` trick in Python `heapq`)
  - [ ] Top-K pattern (keep a MinHeap of size `k` in `O(n log k)`)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Kth Largest Element in a Stream *(LeetCode 703 — Easy)*
  - [ ] 2. Last Stone Weight *(LeetCode 1046 — Easy)*
  - [ ] 3. K Closest Points to Origin *(LeetCode 973 — Medium)*
  - [ ] 4. Kth Largest Element in an Array *(LeetCode 215 — Medium)*
  - [ ] 5. Task Scheduler *(LeetCode 621 — Medium)*
  - [ ] 6. Design Twitter *(LeetCode 355 — Medium)*
  - [ ] 7. Merge K Sorted Lists *(LeetCode 23 — Hard — optional stretch problem, not required)*

### Module 9: Graphs, Grids & Topological Sort
- **Concepts to Master:**
  - [ ] Directed vs. undirected graphs, BFS/DFS complexity `O(V + E)` for adjacency lists, and shortest paths in unweighted graphs
  - [ ] Graph representations: **Adjacency List** (`defaultdict(list)`) vs. **2D Grid** (`4` directions `[(1,0), (-1,0), (0,1), (0,-1)]`)
  - [ ] Tracking `visited = set()` so you never loop infinitely
  - [ ] **Cycle Detection** & **Topological Sort** (dependency resolution / Kahn's BFS with `in_degree`)
- **Practice Questions (Intermediate):**
  - [ ] 1. Flood Fill *(LeetCode 733 — Easy)*
  - [ ] 2. Find if Path Exists in Graph *(LeetCode 1971 — Easy)*
  - [ ] 3. Number of Islands *(LeetCode 200 — Medium — Grid DFS/BFS)*
  - [ ] 4. Max Area of Island *(LeetCode 695 — Medium)*
  - [ ] 5. Clone Graph *(LeetCode 133 — Medium)*
  - [ ] 6. Rotting Oranges *(LeetCode 994 — Medium — Multi-Source BFS)*
  - [ ] 7. Pacific Atlantic Water Flow *(LeetCode 417 — Medium)*
  - [ ] 8. Course Schedule *(LeetCode 207 — Medium — Cycle Detection / Topological Sort)*
  - [ ] 9. Course Schedule II *(LeetCode 210 — Medium — Topological Order)*
  - [ ] 10. Number of Connected Components in an Undirected Graph *(LeetCode 323 / NeetCode — Medium)*

### Module 10: Backtracking (Simple Decision-Tree Pattern)
- **Concepts to Master:**
  - [ ] The 3-Step Template: **Choose** (`path.append`) → **Explore** (`dfs(...)`) → **Un-choose** (`path.pop()`)
  - [ ] Knowing when to pass `index` (combinations/subsets) vs. `used` set (permutations)
- **Practice Questions (Intermediate):**
  - [ ] 1. Subsets *(LeetCode 78 — Medium)*
  - [ ] 2. Subsets II *(LeetCode 90 — Medium)*
  - [ ] 3. Combination Sum *(LeetCode 39 — Medium)*
  - [ ] 4. Permutations *(LeetCode 46 — Medium)*
  - [ ] 5. Word Search *(LeetCode 79 — Medium — Grid Backtracking)*
  - [ ] 6. Letter Combinations of a Phone Number *(LeetCode 17 — Medium)*

### Module 11: Intro 1D Dynamic Programming
- **Concepts to Master:**
  - [ ] Spotting overlapping subproblems (why naive recursion can have exponential complexity)
  - [ ] **Top-Down Memoization:** Recursion + `@cache` / `memo = {}`
  - [ ] **Bottom-Up Tabulation:** Iterative `dp` array (often optimizable to `O(1)` variables!)
- **Practice Questions (Basic → Intermediate):**
  - [ ] 1. Climbing Stairs *(LeetCode 70 — Easy)*
  - [ ] 2. Min Cost Climbing Stairs *(LeetCode 746 — Easy)*
  - [ ] 3. House Robber *(LeetCode 198 — Medium)*
  - [ ] 4. House Robber II *(LeetCode 213 — Medium)*
  - [ ] 5. Coin Change *(LeetCode 322 — Medium)*
  - [ ] 6. Word Break *(LeetCode 139 — Medium)*
  - [ ] 7. Longest Increasing Subsequence *(LeetCode 300 — Medium)*
  - [ ] 8. Decode Ways *(LeetCode 91 — Medium)*

---

## Phase 4: Additional Interview Patterns

### Module 12: Greedy Algorithms and Kadane's Algorithm
- **Concepts to Master:**
  - [ ] Making locally optimal choices; recognizing when a greedy choice is valid
  - [ ] Running best and global best in Kadane's algorithm (also expressible as 1D DP)
  - [ ] Sorting as a preprocessing step for greedy decisions
- **Practice Questions:**
  - [ ] 1. Assign Cookies *(LeetCode 455 — Easy)*
  - [ ] 2. Maximum Subarray *(LeetCode 53 — Medium — Kadane)*
  - [ ] 3. Jump Game *(LeetCode 55 — Medium)*
  - [ ] 4. Gas Station *(LeetCode 134 — Medium)*

### Module 13: Intervals
- **Concepts to Master:**
  - [ ] Sorting intervals by start or end time
  - [ ] Detecting overlaps, merging intervals and handling endpoint boundaries
  - [ ] Using a heap for concurrent meeting or resource scheduling
- **Practice Questions:**
  - [ ] 1. Meeting Rooms *(LeetCode 252 / NeetCode — Easy)*
  - [ ] 2. Merge Intervals *(LeetCode 56 — Medium)*
  - [ ] 3. Insert Interval *(LeetCode 57 — Medium)*
  - [ ] 4. Meeting Rooms II *(LeetCode 253 / NeetCode — Medium)*
  - [ ] 5. Non-overlapping Intervals *(LeetCode 435 — Medium)*

### Module 14: Tries (Optional)
- **Concepts to Learn:**
  - [ ] Trie nodes, character edges, end-of-word markers
  - [ ] Insert, search and prefix search; complexity based on word length
  - [ ] Applications: autocomplete and prefix matching
- **Practice Question:**
  - [ ] 1. Implement Trie (Prefix Tree) *(LeetCode 208 — Medium — optional)*

---

## Backend-Focused Practical Exercises (Optional)

- [ ] Implement a fixed-capacity LRU cache with a dictionary and doubly linked list.
- [ ] Implement a sliding-window request counter with a deque; explain why an in-memory version is not a distributed rate limiter.
- [ ] Implement an in-memory priority job queue with `heapq`.
- [ ] Produce a dependency execution order using topological sort and detect cycles.
- [ ] Merge overlapping booking intervals and detect scheduling conflicts.

## Topics to Defer

Advanced dynamic programming, segment trees, Fenwick trees, advanced graph algorithms, competitive programming mathematics, advanced bit manipulation, AVL/red-black tree implementations and advanced string matching. Revisit only if target interviews demand them.

---

## Interview Readiness Checklist (Before Applying / Taking OAs)

- [ ] Can I write `dict`, `set`, `deque`, and `heapq` in Python cleanly without AI or Googling syntax?
- [ ] Can I select an appropriate pattern based on the constraints and explain why it works?
- [ ] Can I write Tree DFS (recursive) and Tree/Grid BFS (`deque`) from memory in under 10 minutes?
- [ ] Have I re-solved **LRU Cache (`146`)**, **Number of Islands (`200`)**, **Course Schedule (`207`)**, and **Coin Change (`322`)** at least twice?
- [ ] Do I always explain my **brute force first**, **optimal pattern second**, and **Time + Space complexity** at the end?

- [ ] Can I handle empty inputs, duplicates, boundary indices and other edge cases?
- [ ] Can I solve familiar-pattern Easy problems in 10–20 minutes and Medium problems in 25–40 minutes?
- [ ] Have I completed five timed mock coding interviews, including explaining my reasoning aloud?

## Practice Resources

- [LeetCode problemset](https://leetcode.com/problemset/)
- [NeetCode practice roadmap](https://neetcode.io/roadmap) — useful for alternatives to premium questions.
- [Python documentation](https://docs.python.org/3/)

This syllabus is a foundation for backend coding interviews, not a guarantee of passing every company’s process. Continue preparing SQL, databases, backend fundamentals and system design alongside DSA.
