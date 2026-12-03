const STORAGE_KEY = 'dsga_project1_v2';

const CAREERS = [
  {
    id: 1,
    title: 'Full Stack Developer',
    slug: 'full-stack-developer',
    description: 'End-to-end web application engineering across modern frontend frameworks, REST APIs, relational databases, and Git workflows.',
    avg_salary: '₹6.5 – ₹14 LPA',
    demand_level: 'High',
    skills: [
      { id: 1, name: 'HTML5 & CSS3', category: 'Frontend', required_level: 80, weight: 1.0 },
      { id: 2, name: 'JavaScript (ES6+)', category: 'Frontend', required_level: 85, weight: 1.3 },
      { id: 3, name: 'React.js', category: 'Frontend', required_level: 80, weight: 1.2 },
      { id: 4, name: 'Node.js & Express', category: 'Backend', required_level: 80, weight: 1.2 },
      { id: 5, name: 'SQL & Relational DB', category: 'Database', required_level: 75, weight: 1.1 },
      { id: 6, name: 'Git & Version Control', category: 'DevOps', required_level: 75, weight: 0.9 }
    ]
  },
  {
    id: 2,
    title: 'Frontend Developer',
    slug: 'frontend-developer',
    description: 'Responsive UI architecture, accessible design systems, state management, and web performance optimization.',
    avg_salary: '₹5.0 – ₹11 LPA',
    demand_level: 'High',
    skills: [
      { id: 1, name: 'HTML5 & CSS3', category: 'Frontend', required_level: 90, weight: 1.2 },
      { id: 2, name: 'JavaScript (ES6+)', category: 'Frontend', required_level: 88, weight: 1.3 },
      { id: 3, name: 'React.js', category: 'Frontend', required_level: 85, weight: 1.3 },
      { id: 6, name: 'Git & Version Control', category: 'DevOps', required_level: 75, weight: 0.9 }
    ]
  },
  {
    id: 3,
    title: 'Backend Developer',
    slug: 'backend-developer',
    description: 'Scalable server architecture, RESTful API security, authentication, and database query optimization.',
    avg_salary: '₹6.0 – ₹13 LPA',
    demand_level: 'High',
    skills: [
      { id: 2, name: 'JavaScript (ES6+)', category: 'Language', required_level: 80, weight: 1.1 },
      { id: 4, name: 'Node.js & Express', category: 'Backend', required_level: 88, weight: 1.4 },
      { id: 5, name: 'SQL & Relational DB', category: 'Database', required_level: 85, weight: 1.3 },
      { id: 6, name: 'Git & Version Control', category: 'DevOps', required_level: 80, weight: 1.0 }
    ]
  },
  {
    id: 4,
    title: 'Python Developer',
    slug: 'python-developer',
    description: 'Backend automation, data processing pipelines, API development, and clean object-oriented Python software.',
    avg_salary: '₹5.5 – ₹12 LPA',
    demand_level: 'High',
    skills: [
      { id: 7, name: 'Python Programming', category: 'Language', required_level: 88, weight: 1.4 },
      { id: 5, name: 'SQL & Relational DB', category: 'Database', required_level: 80, weight: 1.2 },
      { id: 6, name: 'Git & Version Control', category: 'DevOps', required_level: 75, weight: 1.0 },
      { id: 8, name: 'Data Structures & Algorithms', category: 'Core CS', required_level: 80, weight: 1.2 }
    ]
  },
  {
    id: 5,
    title: 'Data Analyst',
    slug: 'data-analyst',
    description: 'Exploratory data analysis, SQL querying, statistical metrics, and actionable business intelligence reporting.',
    avg_salary: '₹5.0 – ₹10.5 LPA',
    demand_level: 'Very High',
    skills: [
      { id: 5, name: 'SQL & Relational DB', category: 'Database', required_level: 88, weight: 1.4 },
      { id: 7, name: 'Python Programming', category: 'Analytics', required_level: 80, weight: 1.2 },
      { id: 9, name: 'Statistics & Data Analysis', category: 'Analytics', required_level: 85, weight: 1.3 }
    ]
  }
];

const QUESTION_BANK = [
  // SKILL 1: HTML5 & CSS3
  {
    id: 101,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    difficulty: 'Intermediate',
    question: 'A child element has `position: absolute; z-index: 9999`, yet it renders behind a sibling container whose `z-index` is `2`. What is the most likely architectural reason?',
    options: [
      'The child element’s parent creates a new stacking context with a `z-index` lower than `2` (or via `opacity < 1` / `transform`)',
      '`z-index` values above `1000` overflow in CSS3 and wrap back to `0`',
      '`position: absolute` ignores `z-index` unless `display: flex` is set on the parent',
      'The sibling container uses `box-sizing: border-box`, which elevates its paint layer'
    ],
    correct_option: 0
  },
  {
    id: 102,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    difficulty: 'Advanced',
    question: 'In CSS Grid, what is the exact behavioral difference between `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr))` and `repeat(auto-fit, minmax(200px, 1fr))` when fewer items exist than fit in one row?',
    options: [
      '`auto-fit` collapses empty tracks to `0px` so existing items stretch to fill the row, whereas `auto-fill` preserves empty tracks at `200px`',
      '`auto-fill` collapses empty tracks to `0px` so existing items stretch, whereas `auto-fit` leaves trailing whitespace',
      '`auto-fit` forces items to wrap onto a second row once 50% width is reached, while `auto-fill` keeps a single row',
      'Both behave identically unless `grid-auto-flow: dense` is declared'
    ],
    correct_option: 0
  },
  {
    id: 103,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    difficulty: 'Intermediate',
    question: 'Which selector has the HIGHEST CSS specificity weight?',
    options: [
      '#nav .menu > li.active a[href^="https"]',
      'body #nav ul li.active a:hover',
      '#nav #primary-list a.active',
      'div#nav .menu li:nth-child(2) a'
    ],
    correct_option: 2
  },
  {
    id: 104,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    difficulty: 'Advanced',
    question: 'Why does placing `<script defer src="app.js"></script>` inside `<head>` generally outperform placing a standard `<script src="app.js"></script>` at the bottom of `<body>`?',
    options: [
      '`defer` downloads the script in parallel with HTML parsing and executes it in document order right before `DOMContentLoaded`',
      '`defer` executes the script immediately upon download completion, pausing HTML parsing only for variable hoisting',
      '`defer` caches the compiled bytecode in `sessionStorage` across page reloads',
      '`defer` runs the script inside a background Web Worker thread without blocking the main thread'
    ],
    correct_option: 0
  },

  // SKILL 2: JavaScript (ES6+)
  {
    id: 201,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    difficulty: 'Advanced',
    question: 'What is the exact console output order of:\n`console.log("1"); setTimeout(() => console.log("2"), 0); Promise.resolve().then(() => console.log("3")); console.log("4");`?',
    options: ['1, 4, 3, 2', '1, 4, 2, 3', '1, 3, 4, 2', '1, 2, 3, 4'],
    correct_option: 0
  },
  {
    id: 202,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    difficulty: 'Advanced',
    question: 'Consider:\n`const obj = { val: 10, getVal: () => this.val, regular() { return this.val; } };`\nIn non-strict browser global scope (where `window.val = 99`), what does `[obj.getVal(), obj.regular()]` evaluate to?',
    options: ['[99, 10]', '[10, 10]', '[undefined, 99]', '[10, undefined]'],
    correct_option: 0
  },
  {
    id: 203,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    difficulty: 'Intermediate',
    question: 'What is the key difference between `Promise.allSettled(promises)` and `Promise.all(promises)` when one promise in the input array rejects?',
    options: [
      '`Promise.allSettled` waits for every promise to finish and returns an array of `{ status, value | reason }` objects, whereas `Promise.all` short-circuits and rejects immediately',
      '`Promise.allSettled` retries rejected promises once before rejecting, whereas `Promise.all` fails immediately',
      '`Promise.allSettled` resolves with only the fulfilled values and silently drops rejections, whereas `Promise.all` throws',
      '`Promise.allSettled` executes promises sequentially one after another, whereas `Promise.all` runs them concurrently'
    ],
    correct_option: 0
  },
  {
    id: 204,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    difficulty: 'Advanced',
    question: 'Why does `structuredClone(obj)` succeed where `JSON.parse(JSON.stringify(obj))` fails or corrupts data?',
    options: [
      '`structuredClone` preserves `Date`, `Map`, `Set`, `RegExp`, and circular object references without throwing a TypeError',
      '`structuredClone` deep-clones class prototype methods and private `#fields` intact',
      '`structuredClone` serializes functions into executable strings and restores their closure scopes',
      '`structuredClone` performs copy-on-write shallow sharing for nested arrays to save memory'
    ],
    correct_option: 0
  },

  // SKILL 3: React.js
  {
    id: 301,
    skill_id: 3,
    skill_name: 'React.js',
    difficulty: 'Advanced',
    question: 'In a sortable, editable list of form inputs, why does using the array index as `key={index}` cause subtle state bugs when an item is inserted at index `0`?',
    options: [
      'React reuses the existing component instances at indices `0..n-1`, keeping stale uncontrolled DOM state aligned with the wrong data items',
      'React throws a runtime reconciliation warning and skips rendering the newly inserted element',
      '`useEffect` hooks inside list items fire infinitely because index keys invalidate memoization',
      'Virtual DOM diffing falls back to full document re-mounting whenever index `0` mutates'
    ],
    correct_option: 0
  },
  {
    id: 302,
    skill_id: 3,
    skill_name: 'React.js',
    difficulty: 'Advanced',
    question: 'Inside a component, `setCount(count + 1)` is called three times synchronously inside a single `onClick` handler (starting from `count = 0`). What is `count` on the next render, and why?',
    options: [
      '`1`, because `count` is captured as `0` in that render’s closure and React batches all three updates to `0 + 1`',
      '`3`, because React 18 automatic batching queues and increments the state value three times sequentially',
      '`0`, because synchronous state updates inside event handlers are ignored without `flushSync`',
      '`2`, because the first update triggers an immediate render and the remaining two merge'
    ],
    correct_option: 0
  },
  {
    id: 303,
    skill_id: 3,
    skill_name: 'React.js',
    difficulty: 'Intermediate',
    question: 'When does `useLayoutEffect` execute relative to `useEffect` and browser painting?',
    options: [
      '`useLayoutEffect` fires synchronously after DOM mutations but BEFORE the browser paints the screen, whereas `useEffect` runs asynchronously after paint',
      '`useLayoutEffect` runs before React commits changes to the real DOM, whereas `useEffect` runs during render',
      '`useLayoutEffect` only executes on initial mount, whereas `useEffect` executes on every dependency update',
      '`useLayoutEffect` runs inside a microtask before state batching, whereas `useEffect` runs in a macrotask'
    ],
    correct_option: 0
  },
  {
    id: 304,
    skill_id: 3,
    skill_name: 'React.js',
    difficulty: 'Advanced',
    question: 'Wrapping a child component in `React.memo(Child)` still results in `Child` re-rendering whenever `Parent` re-renders. Which cause is most common?',
    options: [
      '`Parent` passes an inline object literal (`style={{ color: "red" }}`) or un-memoized callback function whose reference changes on every render',
      '`React.memo` only compares primitive props when `useStrictMode` is disabled in `main.jsx`',
      '`Child` calls `useState` internally, which bypasses `React.memo` shallow prop comparison',
      '`React.memo` caches props for only one render cycle before expiring'
    ],
    correct_option: 0
  },

  // SKILL 4: Node.js & Express
  {
    id: 401,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    difficulty: 'Advanced',
    question: 'In Express.js, what makes an error-handling middleware function distinguishable from regular middleware at runtime?',
    options: [
      'It must be defined with exactly 4 parameters `(err, req, res, next)` so Express checks `fn.length === 4`',
      'It must be registered with `app.catch(...)` instead of `app.use(...)`',
      'It must return a rejected Promise or throw synchronously inside an `async` wrapper',
      'It must be mounted before all route definitions at the top of the middleware stack'
    ],
    correct_option: 0
  },
  {
    id: 402,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    difficulty: 'Advanced',
    question: 'When piping a fast `fs.createReadStream` into a slower HTTP response stream without `stream.pipe()` or `stream.pipeline()`, what happens if you ignore `res.write()` returning `false`?',
    options: [
      'Unbounded memory buffering occurs because the readable stream keeps pushing chunks faster than the socket drains (backpressure failure)',
      'Node.js automatically pauses the event loop until the TCP window size recovers',
      'The writable stream drops excess chunks silently and emits an `underflow` event',
      'The readable stream switches to synchronous `readFileSync` mode to throttle throughput'
    ],
    correct_option: 0
  },
  {
    id: 403,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    difficulty: 'Intermediate',
    question: 'Which Node.js asynchronous operation executes on the libuv worker thread pool rather than OS kernel non-blocking I/O primitives (epoll/kqueue/IOCP)?',
    options: [
      '`fs.readFile` and `crypto.pbkdf2`',
      '`http.createServer` incoming TCP socket connections',
      '`net.Socket` outbound TCP requests',
      '`process.nextTick` callbacks'
    ],
    correct_option: 0
  },
  {
    id: 404,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    difficulty: 'Intermediate',
    question: 'Why is `process.nextTick(fn)` capable of starving the Node.js I/O event loop if called recursively, unlike `setImmediate(fn)`?',
    options: [
      '`process.nextTick` drains its entire queue after the current operation before the event loop advances to the Poll (I/O) phase, whereas `setImmediate` runs in the Check phase after I/O',
      '`process.nextTick` runs on a higher-priority OS thread that preempts libuv file descriptors',
      '`setImmediate` is throttled to a minimum 4ms delay by V8, whereas `process.nextTick` has 0ms delay',
      '`process.nextTick` bypasses garbage collection until its queue is empty'
    ],
    correct_option: 0
  },

  // SKILL 5: SQL & Relational DB
  {
    id: 501,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    difficulty: 'Advanced',
    question: 'A query runs `SELECT * FROM orders WHERE customer_id = 42 AND status = "PAID"` using a composite B-tree index `(status, customer_id, created_at)`. Why is the index still effective, whereas filtering only on `customer_id = 42` would fail to use it efficiently?',
    options: [
      'B-tree composite indexes follow the leftmost-prefix rule; `status` is the leading column, whereas `customer_id` alone skips the leftmost key',
      'B-tree indexes can only evaluate equality predicates on `VARCHAR` columns before `INT` columns',
      'SQL optimizers ignore composite indexes unless all three indexed columns appear in the `WHERE` clause',
      'Filtering on `customer_id` alone triggers a hash join that disables B-tree traversal'
    ],
    correct_option: 0
  },
  {
    id: 502,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    difficulty: 'Advanced',
    question: 'In a `LEFT JOIN` between `students s` and `submissions sub` on `s.id = sub.student_id`, moving `sub.score >= 80` from the `ON` clause to the `WHERE` clause changes the result because:',
    options: [
      'Putting `sub.score >= 80` in `WHERE` filters out `NULL` rows produced for students without submissions, effectively turning it into an `INNER JOIN`',
      'Putting conditions in `ON` forces a Cartesian product before filtering, whereas `WHERE` uses indexes',
      '`WHERE` evaluates before `JOIN` execution in SQL logical query processing order',
      '`ON` clauses in SQL only support primary-key to foreign-key equality comparisons'
    ],
    correct_option: 0
  },
  {
    id: 503,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    difficulty: 'Advanced',
    question: 'Which transaction isolation anomaly occurs when Transaction A reads a set of rows matching a `WHERE` condition, Transaction B inserts a new matching row and commits, and Transaction A re-runs the same query and sees the new row?',
    options: [
      'Phantom Read (prevented under `SERIALIZABLE` isolation)',
      'Dirty Read (prevented under `READ UNCOMMITTED` isolation)',
      'Lost Update (prevented by `AUTOCOMMIT` mode)',
      'Write Skew (prevented by `READ COMMITTED` isolation)'
    ],
    correct_option: 0
  },
  {
    id: 504,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    difficulty: 'Intermediate',
    question: 'What is the logical execution order of clauses in a standard SQL `SELECT` query?',
    options: [
      '`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`',
      '`SELECT` -> `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `ORDER BY` -> `DISTINCT` -> `LIMIT`',
      '`FROM` -> `WHERE` -> `SELECT` -> `GROUP BY` -> `HAVING` -> `ORDER BY` -> `LIMIT`',
      '`FROM` -> `GROUP BY` -> `WHERE` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`'
    ],
    correct_option: 0
  },

  // SKILL 6: Git & Version Control
  {
    id: 601,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    difficulty: 'Advanced',
    question: 'What is the fundamental difference between `git reset --soft HEAD~1` and `git revert HEAD` on a shared branch?',
    options: [
      '`git reset --soft` moves the branch pointer backward and keeps changes staged (rewriting history), whereas `git revert` creates a new inverse commit preserving history',
      '`git reset --soft` discards working directory edits permanently, whereas `git revert` moves them to the stash',
      '`git revert` rewrites commit SHAs back to the common ancestor, whereas `git reset --soft` creates a merge commit',
      'Both commands produce identical commit graphs unless `--force` is passed'
    ],
    correct_option: 0
  },
  {
    id: 602,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    difficulty: 'Intermediate',
    question: 'During `git rebase main` on a feature branch, a merge conflict occurs. After resolving the file and running `git add <file>`, what command continues applying the remaining commits?',
    options: [
      '`git rebase --continue` (without running `git commit` manually)',
      '`git commit -m "resolve"` followed by `git merge --continue`',
      '`git cherry-pick --continue`',
      '`git pull --rebase origin main`'
    ],
    correct_option: 0
  },
  {
    id: 603,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    difficulty: 'Advanced',
    question: 'You accidentally ran `git reset --hard HEAD~3` and lost three local commits that were never pushed. How can you recover them in Git?',
    options: [
      'Run `git reflog` to find the pre-reset commit SHA and run `git checkout -b recovery <sha>`',
      'Run `git fsck --full` and `git pull --ff-only` from origin',
      'Run `git revert ORIG_HEAD~3` to replay the garbage-collected blobs',
      'Run `git stash pop --index` to restore the dropped tree objects'
    ],
    correct_option: 0
  },
  {
    id: 604,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    difficulty: 'Intermediate',
    question: 'Why is `git push --force-with-lease` safer than `git push --force` when collaborating on a feature branch?',
    options: [
      'It aborts the push if the remote branch has new commits that your local remote-tracking ref (`origin/branch`) has not fetched yet',
      'It automatically creates a backup tag on the remote server before overwriting commits',
      'It converts non-fast-forward commits into a merge commit instead of rewriting remote SHAs',
      'It locks the remote branch against other contributors for 60 seconds'
    ],
    correct_option: 0
  },

  // SKILL 7: Python Programming
  {
    id: 701,
    skill_id: 7,
    skill_name: 'Python Programming',
    difficulty: 'Advanced',
    question: 'Consider:\n`def add_item(val, bucket=[]): bucket.append(val); return bucket`\nWhat does `print(add_item(1), add_item(2))` output in Python?',
    options: [
      '`[1, 2] [1, 2]` — default mutable arguments are evaluated once at function definition time and shared across calls',
      '`[1] [2]` — Python creates a fresh empty list frame on every function invocation',
      '`[1] [1, 2]` — the first print evaluates before the second call mutates the shared list',
      '`TypeError` — mutable objects are disallowed as default parameter values in Python 3'
    ],
    correct_option: 0
  },
  {
    id: 702,
    skill_id: 7,
    skill_name: 'Python Programming',
    difficulty: 'Intermediate',
    question: 'What is the primary memory and performance advantage of a generator expression `(x * x for x in range(10**7))` over a list comprehension `[x * x for x in range(10**7)]`?',
    options: [
      'The generator computes and yields one item lazily on demand (`O(1)` memory), whereas the list materializes all 10 million integers in RAM upfront',
      'The generator compiles the loop to native C machine code via `ctypes`, making iteration 10x faster',
      'The generator caches yielded items in a hash table so repeated iterations take `O(1)` time',
      'The generator automatically distributes iterations across multiple CPU cores bypassing the GIL'
    ],
    correct_option: 0
  },
  {
    id: 703,
    skill_id: 7,
    skill_name: 'Python Programming',
    difficulty: 'Advanced',
    question: 'In CPython, why does the Global Interpreter Lock (GIL) limit CPU-bound `threading.Thread` parallelism while still allowing I/O-bound threads to achieve high concurrency?',
    options: [
      'CPython releases the GIL during blocking OS I/O syscalls (sockets, disk reads), whereas CPU-bound bytecode execution requires holding the single interpreter lock',
      'The GIL locks individual dictionary and list objects rather than the interpreter, causing contention only on shared variables',
      'I/O-bound threads automatically spawn separate OS processes under the hood in `threading`',
      'CPython disables the GIL whenever more than two threads are active in `asyncio`'
    ],
    correct_option: 0
  },
  {
    id: 704,
    skill_id: 7,
    skill_name: 'Python Programming',
    difficulty: 'Intermediate',
    question: 'In Python, what is the difference between `a == b` and `a is b` when `a = [1, 2]` and `b = [1, 2]`?',
    options: [
      '`a == b` evaluates to `True` (value equality via `__eq__`), while `a is b` evaluates to `False` (different memory object identities)',
      '`a == b` evaluates to `False` and `a is b` evaluates to `True` because small lists are interned',
      'Both evaluate to `True` because identical list literals share the same `id()` in CPython',
      'Both evaluate to `False` because lists do not implement structural equality'
    ],
    correct_option: 0
  },

  // SKILL 8: Data Structures & Algorithms
  {
    id: 801,
    skill_id: 8,
    skill_name: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    question: 'Why can Dijkstra’s shortest-path algorithm produce an INCORRECT shortest path on a directed graph containing negative-weight edges (even with no negative cycles)?',
    options: [
      'Dijkstra greedily finalizes a vertex’s shortest distance once popped from the min-heap, assuming future paths through positive edges can never decrease it',
      'A binary min-heap cannot store negative priority keys without violating heap-order invariants',
      'Dijkstra’s algorithm enters an infinite loop whenever any edge weight is less than zero',
      'Adjacency lists cannot represent negative weights without converting to an adjacency matrix'
    ],
    correct_option: 0
  },
  {
    id: 802,
    skill_id: 8,
    skill_name: 'Data Structures & Algorithms',
    difficulty: 'Intermediate',
    question: 'What are the worst-case time complexities of QuickSort and MergeSort respectively, and what causes QuickSort’s worst case?',
    options: [
      'QuickSort is `O(n²)` (when pivots consistently partition into `0` and `n-1` elements, e.g., already sorted input with first/last pivot), while MergeSort is always `O(n log n)`',
      'QuickSort is `O(n log n)` and MergeSort is `O(n²)` when input keys contain duplicates',
      'Both are `O(n²)` in the worst case unless an auxiliary hash map is used',
      'QuickSort is `O(n log n)` worst-case and MergeSort is `O(n)` best-case'
    ],
    correct_option: 0
  },
  {
    id: 803,
    skill_id: 8,
    skill_name: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    question: 'In a Hash Table using separate chaining with `n` keys and `m` buckets (load factor `α = n/m`), what happens to lookup time if all `n` keys collide into the same bucket?',
    options: [
      'Lookup degrades from `O(1)` expected time to `O(n)` linear scan (or `O(log n)` if the bucket uses a balanced BST as in Java 8+ `HashMap`)',
      'Lookup remains `O(1)` because separate chaining hashes secondary keys automatically',
      'Lookup degrades to `O(m log m)` due to quadratic probing across empty buckets',
      'The hash table throws a `CollisionOverflowError` once `α > 0.75`'
    ],
    correct_option: 0
  },
  {
    id: 804,
    skill_id: 8,
    skill_name: 'Data Structures & Algorithms',
    difficulty: 'Intermediate',
    question: 'Which traversal order of a valid Binary Search Tree (BST) visits every node in strictly ascending sorted order?',
    options: [
      'In-order traversal (`Left -> Root -> Right`)',
      'Pre-order traversal (`Root -> Left -> Right`)',
      'Post-order traversal (`Left -> Right -> Root`)',
      'Level-order breadth-first traversal'
    ],
    correct_option: 0
  },

  // SKILL 9: Statistics & Data Analysis
  {
    id: 901,
    skill_id: 9,
    skill_name: 'Statistics & Data Analysis',
    difficulty: 'Advanced',
    question: 'In an A/B test, you obtain `p = 0.03` at significance level `α = 0.05`. Which interpretation of `p = 0.03` is statistically accurate?',
    options: [
      'Assuming the null hypothesis is true, there is a 3% probability of observing a test statistic at least as extreme as the sample result',
      'There is a 97% probability that the new feature improves conversion rate',
      'There is a 3% probability that the null hypothesis is true given the observed data',
      'The effect size between variant A and variant B is 3%'
    ],
    correct_option: 0
  },
  {
    id: 902,
    skill_id: 9,
    skill_name: 'Statistics & Data Analysis',
    difficulty: 'Advanced',
    question: 'In multiple linear regression, two predictor variables `X1` and `X2` have a Variance Inflation Factor (VIF) of `14.5`. What problem does this indicate and how does it affect the model?',
    options: [
      'Severe multicollinearity: coefficient estimates have inflated standard errors and unstable signs, even though overall `R²` may remain high',
      'Heteroscedasticity: residuals have non-constant variance, biasing predicted `Y` values downward',
      'Autocorrelation: adjacent observations are correlated, making `R²` artificially equal to `0`',
      'Underfitting: the model lacks polynomial interaction terms and fails to capture linear trends'
    ],
    correct_option: 0
  },
  {
    id: 903,
    skill_id: 9,
    skill_name: 'Statistics & Data Analysis',
    difficulty: 'Intermediate',
    question: 'When evaluating a fraud-detection classifier where only `0.5%` of transactions are fraudulent, why is `Accuracy = 99.5%` misleading compared to `Precision-Recall AUC`?',
    options: [
      'A trivial model that predicts "Not Fraud" for every transaction achieves 99.5% accuracy while catching 0% of actual fraud cases (Recall = 0)',
      'Accuracy cannot be computed when class labels are binary (`0` and `1`)',
      'Precision-Recall AUC ignores false positives, whereas Accuracy penalizes false negatives exponentially',
      'Accuracy always equals `0.50` on imbalanced datasets'
    ],
    correct_option: 0
  },
  {
    id: 904,
    skill_id: 9,
    skill_name: 'Statistics & Data Analysis',
    difficulty: 'Intermediate',
    question: 'In a strongly right-skewed income distribution, what is the typical ordering of the Mean, Median, and Mode from smallest to largest?',
    options: [
      '`Mode < Median < Mean`',
      '`Mean < Median < Mode`',
      '`Median < Mode < Mean`',
      '`Mean = Median = Mode`'
    ],
    correct_option: 0
  }
];

const RESOURCES_BANK = [
  // Skill 1: HTML5 & CSS3
  {
    id: 101,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    title: 'MDN Web Docs: Stacking Contexts, CSS Grid & Specificity',
    provider: 'MDN Web Docs',
    type: 'Documentation',
    duration: '3 hrs',
    level: 'Intermediate',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context',
    description: 'Deep dive into CSS stacking contexts, `auto-fit` vs `auto-fill` Grid tracks, and selector specificity rules.'
  },
  {
    id: 102,
    skill_id: 1,
    skill_name: 'HTML5 & CSS3',
    title: 'web.dev: Learn Responsive Design & Critical Rendering Path',
    provider: 'Google web.dev',
    type: 'Interactive Course',
    duration: '4 hrs',
    level: 'Intermediate',
    url: 'https://web.dev/learn/design',
    description: 'Master semantic HTML5 landmarks, `<script defer>` loading performance, and fluid container layouts.'
  },
  // Skill 2: JavaScript (ES6+)
  {
    id: 201,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    title: 'JavaScript.info: Event Loop, Microtasks & Closures',
    provider: 'JavaScript.info',
    type: 'Interactive Course',
    duration: '6 hrs',
    level: 'Advanced',
    url: 'https://javascript.info/event-loop',
    description: 'Master macrotasks vs microtask queues, lexical `this` binding in arrow functions, and `Promise.allSettled`.'
  },
  {
    id: 202,
    skill_id: 2,
    skill_name: 'JavaScript (ES6+)',
    title: 'MDN Guide: Working with Promises & structuredClone()',
    provider: 'MDN Web Docs',
    type: 'Documentation',
    duration: '3.5 hrs',
    level: 'Intermediate',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone',
    description: 'Deep cloning complex objects safely and handling concurrent async workflows without unhandled rejections.'
  },
  // Skill 3: React.js
  {
    id: 301,
    skill_id: 3,
    skill_name: 'React.js',
    title: 'React Official Docs: Reconciliation, Batching & Memoization',
    provider: 'React.dev',
    type: 'Documentation',
    duration: '5 hrs',
    level: 'Intermediate',
    url: 'https://react.dev/learn/preserving-and-resetting-state',
    description: 'Understand Virtual DOM key reconciliation, state update batching, `useLayoutEffect`, and `React.memo`.'
  },
  {
    id: 302,
    skill_id: 3,
    skill_name: 'React.js',
    title: 'React Performance Optimization: useMemo, useCallback & Keys',
    provider: 'React.dev',
    type: 'Guide',
    duration: '3.5 hrs',
    level: 'Advanced',
    url: 'https://react.dev/reference/react/memo',
    description: 'Eliminate unnecessary child re-renders caused by unstable object/function references.'
  },
  // Skill 4: Node.js & Express
  {
    id: 401,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    title: 'Node.js Internals: Event Loop Phases, Streams & Backpressure',
    provider: 'Node.js Official',
    type: 'Guide',
    duration: '4.5 hrs',
    level: 'Advanced',
    url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick',
    description: 'Understand `process.nextTick` vs `setImmediate`, libuv worker pools, and stream `pipeline()` backpressure.'
  },
  {
    id: 402,
    skill_id: 4,
    skill_name: 'Node.js & Express',
    title: 'Express.js Official: Error-Handling Middleware Architecture',
    provider: 'ExpressJS',
    type: 'Documentation',
    duration: '3 hrs',
    level: 'Intermediate',
    url: 'https://expressjs.com/en/guide/error-handling.html',
    description: 'Build production-grade 4-argument `(err, req, res, next)` middleware pipelines and async error wrappers.'
  },
  // Skill 5: SQL & Relational DB
  {
    id: 501,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    title: 'Use The Index, Luke: B-Tree Indexes, Joins & Isolation Levels',
    provider: 'Use The Index, Luke',
    type: 'Practice Lab',
    duration: '5 hrs',
    level: 'Intermediate',
    url: 'https://use-the-index-luke.com/',
    description: 'Master composite index leftmost-prefix rules, `LEFT JOIN` `ON` vs `WHERE` semantics, and Phantom Reads.'
  },
  {
    id: 502,
    skill_id: 5,
    skill_name: 'SQL & Relational DB',
    title: 'PostgreSQL Docs: Transaction Isolation & Query Execution Order',
    provider: 'PostgreSQL',
    type: 'Documentation',
    duration: '4 hrs',
    level: 'Advanced',
    url: 'https://www.postgresql.org/docs/current/transaction-iso.html',
    description: 'Compare Read Committed, Repeatable Read, and Serializable isolation levels under concurrent writes.'
  },
  // Skill 6: Git & Version Control
  {
    id: 601,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    title: 'Pro Git: Rebase, Reflog Recovery & History Management',
    provider: 'Git SCM',
    type: 'Book / Guide',
    duration: '3 hrs',
    level: 'Intermediate',
    url: 'https://git-scm.com/book/en/v2/Git-Branching-Rebasing',
    description: 'Master `git reset --soft` vs `git revert`, conflict resolution during `git rebase`, and `git reflog` recovery.'
  },
  {
    id: 602,
    skill_id: 6,
    skill_name: 'Git & Version Control',
    title: 'Atlassian Git Tutorials: Safe Force-With-Lease & Workflows',
    provider: 'Atlassian',
    type: 'Interactive Guide',
    duration: '2.5 hrs',
    level: 'Intermediate',
    url: 'https://www.atlassian.com/git/tutorials/rewriting-history',
    description: 'Collaborate cleanly on feature branches without overwriting teammate commits on remote.'
  },
  // Skill 7: Python Programming
  {
    id: 701,
    skill_id: 7,
    skill_name: 'Python Programming',
    title: 'CPython Internals: Memory Model, Generators & the GIL',
    provider: 'Python Docs',
    type: 'Documentation',
    duration: '5 hrs',
    level: 'Intermediate',
    url: 'https://docs.python.org/3/howto/functional.html#generators',
    description: 'Avoid mutable default argument traps, stream large datasets with `O(1)` generators, and understand the GIL.'
  },
  // Skill 8: Data Structures & Algorithms
  {
    id: 801,
    skill_id: 8,
    skill_name: 'Data Structures & Algorithms',
    title: 'Algorithm Design: Graph Shortest Paths, Hashing & Trees',
    provider: 'CP-Algorithms',
    type: 'Problem Set',
    duration: '8 hrs',
    level: 'Advanced',
    url: 'https://cp-algorithms.com/graph/dijkstra.html',
    description: 'Analyze Dijkstra edge cases, QuickSort vs MergeSort bounds, hash collision chaining, and BST traversals.'
  },
  // Skill 9: Statistics & Data Analysis
  {
    id: 901,
    skill_id: 9,
    skill_name: 'Statistics & Data Analysis',
    title: 'Applied Statistics: Hypothesis Testing, VIF & Imbalanced Metrics',
    provider: 'PennState STAT',
    type: 'Course',
    duration: '5 hrs',
    level: 'Intermediate',
    url: 'https://online.stat.psu.edu/stat462/node/180/',
    description: 'Interpret p-values accurately, diagnose multicollinearity via VIF, and evaluate imbalanced classifiers.'
  }
];

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        results: Array.isArray(parsed.results) ? parsed.results : [],
        completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
        stepProgress: parsed.stepProgress && typeof parsed.stepProgress === 'object' ? parsed.stepProgress : {}
      };
    }
  } catch {
    // ignore corrupt storage
  }
  const initial = {
    users: [],
    results: [],
    completedSteps: [],
    stepProgress: {}
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function enrichUserWithCareer(userObj) {
  const career = CAREERS.find((c) => c.id === Number(userObj.selected_career_id)) || CAREERS[0];
  return {
    ...userObj,
    selected_career_id: career.id,
    selected_career_title: career.title,
    career_title: career.title
  };
}

function getActiveUser(db) {
  let active = null;
  try {
    const saved = JSON.parse(localStorage.getItem('user') || 'null');
    if (saved && saved.id) {
      active = db.users.find((u) => u.id === saved.id) || saved;
    }
  } catch {
    // ignore
  }
  if (!active) {
    active = db.users[0] || {
      id: 1,
      full_name: 'Student User',
      email: 'student@college.edu',
      college_name: "St. Joseph's College",
      degree: 'BCA',
      graduation_year: 2027,
      selected_career_id: 1
    };
  }
  return enrichUserWithCareer(active);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareRandomizedQuestions(rawQuestions) {
  return shuffleArray(rawQuestions).map((q) => {
    const taggedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correct_option
    }));
    const shuffledOptions = shuffleArray(taggedOptions);
    const { correct_option, ...publicFields } = q;
    return {
      ...publicFields,
      options: shuffledOptions.map((o) => o.text),
      _option_order: shuffledOptions.map((o) => (o.isCorrect ? 1 : 0))
    };
  });
}

function computeSkillGap(user, db) {
  const career = CAREERS.find((c) => c.id === Number(user.selected_career_id)) || CAREERS[0];
  const userResults = db.results.filter((r) => r.user_id === user.id && Number(r.career_id) === Number(career.id));
  const fallbackResults = userResults.length > 0 ? userResults : db.results.filter((r) => r.user_id === user.id);
  const latestResult = fallbackResults[fallbackResults.length - 1] || null;

  const skillsAnalysis = career.skills.map((skill) => {
    const isAssessed = Boolean(latestResult && latestResult.skill_scores && latestResult.skill_scores[skill.id] !== undefined);
    const currentScore = isAssessed ? (latestResult.skill_scores[skill.id] ?? 0) : 0;
    const required = skill.required_level;
    const gap = Math.max(0, required - currentScore);
    const weightOutOfTen = Math.min(10, Math.max(1, Math.round(skill.weight * 7)));
    const priorityScore = Math.round(gap * (weightOutOfTen / 10));

    let status = 'Strong';
    if (!isAssessed) status = 'Not Assessed';
    else if (gap >= 30) status = 'Critical Gap';
    else if (gap > 0) status = 'Moderate Gap';

    return {
      id: skill.id,
      skill_id: skill.id,
      name: skill.name,
      skill_name: skill.name,
      category: skill.category,
      weight: weightOutOfTen,
      importance_weight: weightOutOfTen,
      required_level: required,
      required_proficiency: required,
      required_percentage: required,
      required_score: required,
      is_assessed: isAssessed,
      current_score: currentScore,
      current_proficiency: isAssessed ? currentScore : null,
      current_percentage: currentScore,
      achieved_score: currentScore,
      gap,
      skill_gap: gap,
      gap_percentage: gap,
      priority: status,
      status,
      priority_score: priorityScore
    };
  });

  const totalRequired = skillsAnalysis.reduce((acc, s) => acc + s.required_level * s.weight, 0);
  const totalAchieved = skillsAnalysis.reduce(
    (acc, s) => acc + Math.min(s.current_score, s.required_level) * s.weight,
    0
  );
  const readinessScore = totalRequired > 0 ? Math.round((totalAchieved / totalRequired) * 100) : 0;

  return {
    career,
    target_career: career,
    readiness_score: readinessScore,
    overall_readiness: readinessScore,
    has_assessment: Boolean(latestResult),
    latest_result: latestResult,
    skills: skillsAnalysis,
    skill_gaps: skillsAnalysis,
    matrix: skillsAnalysis
  };
}

function buildRoadmap(gapData, db) {
  const gaps = [...gapData.skills]
    .filter((s) => s.gap > 0 || !gapData.has_assessment)
    .sort((a, b) => b.gap - a.gap);

  const today = new Date();
  let cumulativeDays = 0;

  return gaps.map((item, idx) => {
    const stepId = `${gapData.career.id}-${item.skill_id}`;
    const skillResources = RESOURCES_BANK.filter((r) => r.skill_id === item.skill_id);
    const primaryResource = skillResources[0];
    const estHours = Math.max(4, Math.round((item.gap || 45) * 0.2));
    const estDays = Math.max(3, Math.ceil(estHours / 1.5));

    const startDate = new Date(today);
    startDate.setDate(today.getDate() + cumulativeDays);
    const targetDate = new Date(startDate);
    targetDate.setDate(startDate.getDate() + estDays);
    cumulativeDays += estDays;

    const savedPct = db.stepProgress?.[stepId];
    const isDone = db.completedSteps.includes(stepId) || savedPct === 100;
    const pct = isDone ? 100 : (typeof savedPct === 'number' ? savedPct : 0);

    return {
      id: stepId,
      step_number: idx + 1,
      order: idx + 1,
      skill_id: item.skill_id,
      skill_name: item.skill_name,
      category: item.category,
      current_score: item.current_score,
      target_score: item.required_level,
      gap: item.gap,
      priority: item.priority === 'Not Assessed' ? 'Recommended' : item.priority,
      estimated_hours: estHours,
      duration_hours: estHours,
      start_date: startDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      target_date: targetDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      completed: isDone,
      status: isDone ? 'completed' : pct > 0 ? 'in_progress' : 'pending',
      progress_percentage: pct,
      completion_percentage: pct,
      resource_title: primaryResource ? primaryResource.title : `${item.skill_name} Practical Guide`,
      resource_provider: primaryResource ? primaryResource.provider : 'Official Docs',
      resource_type: primaryResource ? primaryResource.type : 'Guide',
      resource_url: primaryResource ? primaryResource.url : `https://www.google.com/search?q=${encodeURIComponent(item.skill_name + ' documentation')}`,
      resources: skillResources,
      tasks: [
        `Study ${primaryResource ? primaryResource.title : item.skill_name}`,
        `Complete hands-on exercises and mini-project tasks for ${item.skill_name}`,
        `Retake the ${item.skill_name} assessment to reach ${item.required_level}% proficiency`
      ]
    };
  });
}

export async function apiRequest(endpoint, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const [rawPath, queryString] = endpoint.split('?');
  const path = rawPath.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(queryString || '');
  const body = options.body ? JSON.parse(options.body) : {};
  const db = loadDB();

  if (path === '/api/careers' && method === 'GET') {
    return { success: true, data: CAREERS };
  }
  if (path.startsWith('/api/careers/') && method === 'GET') {
    const id = Number(path.split('/').pop());
    const career = CAREERS.find((c) => c.id === id) || CAREERS[0];
    return { success: true, data: career };
  }

  if (path === '/api/auth/register' && method === 'POST') {
    const existing = db.users.find((u) => u.email.toLowerCase() === String(body.email || '').toLowerCase());
    if (existing) {
      throw new Error('An account with this email already exists. Please sign in.');
    }
    const newUser = {
      id: Date.now(),
      full_name: body.full_name || 'Student',
      email: body.email,
      password: body.password,
      college_name: body.college_name || "St. Joseph's College",
      degree: body.degree || 'BCA',
      graduation_year: Number(body.graduation_year) || 2027,
      selected_career_id: Number(body.selected_career_id) || 1
    };
    db.users.push(newUser);
    saveDB(db);
    const { password, ...rawSafe } = newUser;
    const safeUser = enrichUserWithCareer(rawSafe);
    return { success: true, data: { token: `local-jwt-${newUser.id}`, user: safeUser } };
  }

  if (path === '/api/auth/login' && method === 'POST') {
    const found = db.users.find(
      (u) => u.email.toLowerCase() === String(body.email || '').toLowerCase() && u.password === body.password
    );
    if (!found) {
      throw new Error('Invalid email or password.');
    }
    const { password, ...rawSafe } = found;
    const safeUser = enrichUserWithCareer(rawSafe);
    return { success: true, data: { token: `local-jwt-${found.id}`, user: safeUser } };
  }

  if (path === '/api/auth/me' && method === 'GET') {
    const user = getActiveUser(db);
    const { password, ...safeUser } = user;
    return { success: true, data: safeUser };
  }

  if (path === '/api/profile' && method === 'PUT') {
    const active = getActiveUser(db);
    const idx = db.users.findIndex((u) => u.id === active.id);
    const updated = enrichUserWithCareer({ ...active, ...body });
    if (idx >= 0) db.users[idx] = updated;
    else db.users.push(updated);
    saveDB(db);
    const { password, ...safeUser } = updated;
    localStorage.setItem('user', JSON.stringify(safeUser));
    return { success: true, data: safeUser };
  }

  if ((path === '/api/assessments' || path === '/api/assessment' || path === '/api/questions') && method === 'GET') {
    const user = getActiveUser(db);
    const careerId = Number(params.get('careerId')) || Number(user.selected_career_id) || 1;
    const career = CAREERS.find((c) => c.id === careerId) || CAREERS[0];
    const skillIds = career.skills.map((s) => s.id);
    const filtered = QUESTION_BANK.filter((q) => skillIds.includes(q.skill_id));
    const questions = prepareRandomizedQuestions(filtered);

    sessionStorage.setItem('active_quiz_key', JSON.stringify(
      questions.reduce((acc, q) => {
        acc[q.id] = q._option_order;
        return acc;
      }, {})
    ));

    const cleanQuestions = questions.map(({ _option_order, ...rest }) => rest);

    return {
      success: true,
      data: {
        career,
        questions: cleanQuestions,
        total_questions: cleanQuestions.length
      }
    };
  }

  if ((path === '/api/assessments/submit' || path === '/api/assessment/submit') && method === 'POST') {
    const user = getActiveUser(db);
    const careerId = Number(body.career_id) || Number(user.selected_career_id) || 1;
    const career = CAREERS.find((c) => c.id === careerId) || CAREERS[0];
    const answers = body.answers || {};

    let activeKey = {};
    try {
      activeKey = JSON.parse(sessionStorage.getItem('active_quiz_key') || '{}');
    } catch {
      activeKey = {};
    }

    const skillTotals = {};
    const skillCorrect = {};
    let totalQuestions = 0;
    let totalCorrect = 0;

    career.skills.forEach((s) => {
      skillTotals[s.id] = 0;
      skillCorrect[s.id] = 0;
    });

    const careerSkillIds = career.skills.map((s) => s.id);
    const careerQuestions = QUESTION_BANK.filter((q) => careerSkillIds.includes(q.skill_id));

    careerQuestions.forEach((q) => {
      totalQuestions += 1;
      skillTotals[q.skill_id] = (skillTotals[q.skill_id] || 0) + 1;
      const selectedIdx = answers[q.id];
      if (selectedIdx === undefined || selectedIdx === null) return;

      const shuffledKey = activeKey[q.id];
      const isRight = Array.isArray(shuffledKey)
        ? shuffledKey[Number(selectedIdx)] === 1
        : Number(selectedIdx) === q.correct_option;

      if (isRight) {
        totalCorrect += 1;
        skillCorrect[q.skill_id] = (skillCorrect[q.skill_id] || 0) + 1;
      }
    });

    const skill_scores = {};
    career.skills.forEach((s) => {
      const tot = skillTotals[s.id] || 0;
      const cor = skillCorrect[s.id] || 0;
      skill_scores[s.id] = tot > 0 ? Math.round((cor / tot) * 100) : 0;
    });

    const overall_score = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const resultRecord = {
      id: Date.now(),
      user_id: user.id,
      career_id: career.id,
      career_title: career.title,
      skills_evaluated: career.skills.length,
      overall_score,
      total_questions: totalQuestions,
      correct_answers: totalCorrect,
      skill_scores,
      submitted_at: new Date().toISOString()
    };

    db.results.push(resultRecord);
    saveDB(db);
    return { success: true, data: resultRecord };
  }

  if (path === '/api/assessments/history' && method === 'GET') {
    const user = getActiveUser(db);
    const history = db.results.filter((r) => r.user_id === user.id).reverse();
    return { success: true, data: history };
  }

  if (path.startsWith('/api/assessments/results/') && method === 'GET') {
    const id = Number(path.split('/').pop());
    const result = db.results.find((r) => r.id === id) || db.results[db.results.length - 1] || null;
    return { success: true, data: result };
  }

  if (path === '/api/skill-gap' && method === 'GET') {
    const user = getActiveUser(db);
    return { success: true, data: computeSkillGap(user, db) };
  }

  if (path === '/api/roadmap' && method === 'GET') {
    const user = getActiveUser(db);
    const gapData = computeSkillGap(user, db);
    const steps = buildRoadmap(gapData, db);
    const completedCount = steps.filter((s) => s.completed).length;
    const totalCount = steps.length;
    const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return {
      success: true,
      data: {
        career: gapData.career,
        readiness_score: gapData.readiness_score,
        steps,
        tasks: steps,
        roadmap: steps,
        summary: {
          total_tasks: totalCount,
          completed_tasks: completedCount,
          pending_tasks: Math.max(0, totalCount - completedCount),
          completion_percentage: completionPct,
          estimated_total_hours: steps.reduce((sum, s) => sum + (s.estimated_hours || 0), 0)
        }
      }
    };
  }

  if (path.startsWith('/api/roadmap/') && method === 'PUT') {
    const stepId = path.replace('/api/roadmap/', '');
    let nextPct = 0;
    if (typeof body.progress_percentage === 'number') {
      nextPct = Math.min(100, Math.max(0, body.progress_percentage));
    } else if (body.status === 'completed' || body.completed === true) {
      nextPct = 100;
    } else if (body.status === 'in_progress') {
      nextPct = Math.max(25, db.stepProgress?.[stepId] || 25);
    } else {
      nextPct = 0;
    }

    db.stepProgress = db.stepProgress || {};
    db.stepProgress[stepId] = nextPct;

    if (nextPct >= 100) {
      if (!db.completedSteps.includes(stepId)) db.completedSteps.push(stepId);
    } else {
      db.completedSteps = db.completedSteps.filter((id) => id !== stepId);
    }
    saveDB(db);
    return {
      success: true,
      data: {
        id: stepId,
        completed: nextPct >= 100,
        progress_percentage: nextPct,
        status: nextPct >= 100 ? 'completed' : nextPct > 0 ? 'in_progress' : 'pending'
      }
    };
  }

  if (path === '/api/resources' && method === 'GET') {
    const user = getActiveUser(db);
    const careerId = Number(params.get('careerId')) || Number(user.selected_career_id) || 1;
    const career = CAREERS.find((c) => c.id === careerId) || CAREERS[0];
    const allowedSkillIds = career.skills.map((s) => s.id);
    const skillId = Number(params.get('skillId'));

    let list = RESOURCES_BANK.filter((r) => allowedSkillIds.includes(r.skill_id));
    if (skillId) {
      list = list.filter((r) => r.skill_id === skillId);
    }
    return { success: true, data: list };
  }

  if (path === '/api/progress' && method === 'GET') {
    const user = getActiveUser(db);
    const gapData = computeSkillGap(user, db);
    const steps = buildRoadmap(gapData, db);
    const completedCount = steps.filter((s) => s.completed).length;
    const totalCount = steps.length;
    const history = db.results.filter((r) => r.user_id === user.id);

    return {
      success: true,
      data: {
        readiness_score: gapData.readiness_score,
        assessments_taken: history.length,
        roadmap_total: totalCount,
        roadmap_completed: completedCount,
        summary: {
          total_tasks: totalCount,
          completed_tasks: completedCount,
          pending_tasks: Math.max(0, totalCount - completedCount),
          completion_percentage: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
        },
        history,
        skills: gapData.skills
      }
    };
  }

  if (path === '/api/report' && method === 'GET') {
    const user = getActiveUser(db);
    const gapData = computeSkillGap(user, db);
    const steps = buildRoadmap(gapData, db);
    const completedCount = steps.filter((s) => s.completed).length;

    return {
      success: true,
      data: {
        student: user,
        generated_at: new Date().toISOString(),
        ...gapData,
        roadmap: steps,
        summary: {
          total_tasks: steps.length,
          completed_tasks: completedCount,
          pending_tasks: Math.max(0, steps.length - completedCount),
          completion_percentage: steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0
        }
      }
    };
  }

  throw new Error(`Endpoint not handled: ${method} ${path}`);
}