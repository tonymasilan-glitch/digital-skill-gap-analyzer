PRAGMA foreign_keys = ON;

-- 1. CAREERS (5 Predefined Paths)
INSERT OR IGNORE INTO careers (id, title, slug, description, icon) VALUES
(1, 'Full Stack Developer', 'full-stack-developer', 'Designs and builds complete end-to-end web applications covering responsive frontend interfaces, RESTful backend services, and relational databases.', 'bi-layers'),
(2, 'Frontend Developer', 'frontend-developer', 'Specializes in building accessible, responsive, and interactive user interfaces using modern HTML5, CSS3, JavaScript, and React.', 'bi-window-sidebar'),
(3, 'Backend Developer', 'backend-developer', 'Architects scalable server-side APIs, authentication security, database schemas, and high-throughput data processing services.', 'bi-hdd-network'),
(4, 'Python Developer', 'python-developer', 'Builds backend automation tools, REST APIs, data pipelines, and object-oriented software systems using Python.', 'bi-filetype-py'),
(5, 'Data Analyst', 'data-analyst', 'Transforms raw datasets into actionable business insights using SQL querying, Python data libraries, statistical analysis, and visualization.', 'bi-bar-chart-line');

-- 2. SKILLS (14 Core Technical Skills)
INSERT OR IGNORE INTO skills (id, name, category, description) VALUES
(1, 'HTML5 & CSS3', 'Frontend', 'Semantic markup, responsive Flexbox/Grid layouts, accessibility, and modern styling.'),
(2, 'JavaScript (ES6+)', 'Frontend', 'Asynchronous programming, closures, DOM manipulation, array methods, and modular JS.'),
(3, 'React.js', 'Frontend', 'Component architecture, hooks, state management, routing, and performance optimization.'),
(4, 'Node.js & Express', 'Backend', 'Event-driven server development, middleware pipelines, REST API design, and error handling.'),
(5, 'SQL & Relational Databases', 'Database', 'Schema normalization, complex joins, indexing, transactions, and query optimization.'),
(6, 'Git & Version Control', 'DevOps', 'Branching workflows, merge conflict resolution, rebasing, and collaborative repository hygiene.'),
(7, 'REST API Security', 'Security', 'Password hashing, session/token auth, CSRF/XSS prevention, input validation, and OWASP practices.'),
(8, 'UI/UX & Responsive Design', 'Frontend', 'Mobile-first grids, visual hierarchy, usability heuristics, and cross-browser compatibility.'),
(9, 'Python Core & OOP', 'Programming', 'Data structures, decorators, generators, object-oriented design, and exception handling.'),
(10, 'Python Web APIs', 'Backend', 'Building structured backend services, request validation, and ORM integration in Python.'),
(11, 'Data Analysis with Pandas', 'Data Science', 'Data cleaning, grouping, merging, time-series manipulation, and exploratory analysis.'),
(12, 'Data Visualization', 'Data Science', 'Selecting appropriate charts, storytelling with metrics, and dashboard clarity.'),
(13, 'Statistics & Probability', 'Data Science', 'Descriptive statistics, distributions, hypothesis testing, correlation, and regression basics.'),
(14, 'Automated Testing', 'Quality Assurance', 'Unit testing, integration testing, mocking, and test-driven development practices.');

-- 3. CAREER SKILLS MATRIX
INSERT OR IGNORE INTO career_skills (career_id, skill_id, required_proficiency, importance_weight, prerequisite_skill_id) VALUES
(1, 1, 80, 7, NULL), (1, 2, 80, 9, 1), (1, 3, 75, 9, 2), (1, 4, 75, 9, 2), (1, 5, 75, 8, NULL), (1, 6, 70, 6, NULL), (1, 7, 70, 8, 4),
(2, 1, 85, 9, NULL), (2, 2, 85, 10, 1), (2, 3, 80, 10, 2), (2, 8, 80, 8, 1), (2, 6, 70, 6, NULL), (2, 14, 65, 5, 2),
(3, 2, 75, 7, NULL), (3, 4, 85, 10, 2), (3, 5, 85, 10, NULL), (3, 7, 80, 9, 4), (3, 6, 75, 6, NULL), (3, 14, 70, 7, 4),
(4, 9, 85, 10, NULL), (4, 10, 80, 9, 9), (4, 5, 75, 8, NULL), (4, 6, 75, 6, NULL), (4, 14, 75, 7, 9), (4, 7, 70, 7, 10),
(5, 5, 85, 10, NULL), (5, 9, 75, 7, NULL), (5, 11, 85, 10, 9), (5, 12, 80, 8, 11), (5, 13, 80, 9, NULL);

-- 4. CHALLENGING ASSESSMENT QUESTIONS (8 Questions per Skill = 112 Questions)

-- Skill 1
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (1, 1, 'Which HTML5 semantic element should wrap the primary, unique content of a document, excluding repeated site-wide headers and sidebars?', 'mcq', 'beginner', '<main> represents the dominant, unique content of the <body> and allows assistive technologies to jump directly past repeated navigation.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (2, 1, 'In CSS Flexbox, when flex-direction is set to column, which property aligns flex items horizontally across the container?', 'technical', 'intermediate', 'When flex-direction is column, the main axis runs vertically and the cross axis runs horizontally, so align-items controls horizontal alignment.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (3, 1, 'A card grid overflows horizontally on 360px mobile screens when using repeat(auto-fit, minmax(320px, 1fr)). Which CSS Grid declaration prevents overflow at any narrow viewport?', 'scenario', 'advanced', 'Wrapping the minimum track size in min(100%, 280px) ensures tracks never exceed the container width on viewports narrower than 280px.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (4, 1, 'Which CSS property creates a new stacking context without altering visual opacity, transforms, or layout flow?', 'technical', 'advanced', 'isolation: isolate explicitly establishes a new stacking context without side effects on opacity, positioning, or 3D transforms.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (5, 1, 'What is the primary accessibility and UX effect of matching a <label for="emailInput"> attribute to <input id="emailInput">?', 'mcq', 'beginner', 'Explicitly associating label and input exposes an accessible name to screen readers and expands the clickable focus target to the label text.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (6, 1, 'A table header styled with position: sticky; top: 0; scrolls out of view instead of sticking to the viewport. What CSS rule on a parent wrapper typically causes this?', 'scenario', 'intermediate', 'Any ancestor element with overflow: hidden, scroll, or auto becomes the scrolling mechanism for sticky descendants, preventing viewport sticking.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (7, 1, 'Which CSS length unit always computes strictly relative to the root <html> element''s font-size regardless of nested parent font sizes?', 'mcq', 'beginner', 'rem (root em) resolves exclusively against the computed font-size of the root <html> element, avoiding nested compounding.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (8, 1, 'You render decorative Bootstrap Icons inside interactive buttons that already have descriptive text labels. How should you prevent screen readers from announcing the icon glyph?', 'scenario', 'intermediate', 'Adding aria-hidden="true" removes decorative icon elements from the accessibility tree while leaving the button''s text label intact.', 10);
-- Skill 2
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (9, 2, 'What does Array.prototype.reduce() return when called on an empty array [] WITH an initialValue argument provided?', 'technical', 'intermediate', 'When the array is empty and initialValue is supplied, reduce() immediately returns initialValue without invoking the callback function.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (10, 2, 'In the JavaScript event loop, in what exact order do synchronous code, Promise.then callbacks, and setTimeout(..., 0) execute?', 'technical', 'intermediate', 'Synchronous call stack code finishes first, followed by draining the entire microtask queue (Promises), before executing one macrotask (setTimeout).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (11, 2, 'You need to fire 4 independent API requests concurrently and receive the outcome of EVERY request regardless of whether some reject. Which Promise combinator fits best?', 'scenario', 'intermediate', 'Promise.allSettled() waits for all promises to settle and returns an array of { status, value | reason } objects without short-circuiting.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (12, 2, 'Why does `typeof null === ''object''` evaluate to true in JavaScript?', 'technical', 'intermediate', 'In the original 1995 JS implementation, values were stored with a 3-bit type tag where 0 represented object references and null was the NULL pointer (0x00).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (13, 2, 'Given `const count = 0;`, what is the difference between `count || 10` and `count ?? 10`?', 'technical', 'beginner', 'Logical OR (||) treats 0 as falsy and returns 10, whereas nullish coalescing (??) only falls back on null or undefined, returning 0.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (14, 2, 'A loop registers 5 click handlers using `var i = 0; i < 5; i++`, and clicking any button logs `5`. Why does changing `var` to `let` fix this?', 'scenario', 'intermediate', 'In a for-loop header, `let` allocates a fresh lexical environment binding per iteration so each closure captures its own value of `i`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (15, 2, 'What happens when you assign a nested property `user.address.city = ''Chennai''` after calling `Object.freeze(user)`?', 'technical', 'advanced', 'Object.freeze() is shallow: top-level properties on `user` cannot be reassigned, but nested objects like `user.address` remain mutable unless frozen recursively.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (16, 2, 'Which expression preserves insertion order while removing duplicate primitive values from an array `items`?', 'mcq', 'beginner', 'JavaScript Set objects iterate elements strictly in insertion order, so `[...new Set(items)]` deduplicates while preserving first-seen order.', 10);
-- Skill 3
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (17, 3, 'Why does mutating a nested array via `items.push(newItem); setItems(items);` fail to trigger a React re-render?', 'technical', 'beginner', 'React bails out of rendering when the new state reference is identical to the previous state under Object.is(prevState, nextState).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (18, 3, 'In React 18 StrictMode during development, why does a `useEffect(() => { ... }, [])` hook mount, unmount, and remount on initial load?', 'technical', 'intermediate', 'StrictMode intentionally double-invokes setup and cleanup on mount to surface missing cleanup logic (such as unclosed subscriptions or timers).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (19, 3, 'A memoized child (`React.memo(Child)`) still re-renders whenever its parent updates unrelated state because it receives `onSave={() => save()}`. How do you fix this?', 'scenario', 'advanced', 'Inline arrow functions get a new reference on every parent render; wrapping `onSave` in `useCallback` preserves referential equality across renders.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (20, 3, 'What bug occurs when using the array index (`key={index}`) on a list where users can delete items from the middle?', 'scenario', 'intermediate', 'Shifting indices causes React to associate existing stateful DOM inputs/components with the wrong shifted items.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (21, 3, 'When is `useLayoutEffect` preferred over standard `useEffect`?', 'technical', 'advanced', 'useLayoutEffect fires synchronously after DOM mutations but before the browser paints, preventing visual flicker when measuring layout or adjusting scroll/tooltips.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (22, 3, 'In controlled form components in React, what serves as the single source of truth for an input''s current value?', 'mcq', 'beginner', 'A controlled input binds `value={state}` and updates via `onChange`, making React component state the single source of truth.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (23, 3, 'You compute a derived filtered list from `items` and `searchQuery` during render. When should you wrap that calculation in `useMemo`?', 'scenario', 'intermediate', 'useMemo avoids recomputing expensive transformations on unrelated renders, while simple fast filters on small arrays don''t need memoization overhead.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (24, 3, 'What happens to all consumer components subscribed to a React Context when the Context Provider''s `value` prop changes reference?', 'technical', 'intermediate', 'Every component calling `useContext(MyContext)` re-renders whenever the Provider''s `value` prop changes under Object.is(), even if it only uses one field.', 10);
-- Skill 4
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (25, 4, 'What happens if an Express middleware neither sends a response (`res.send`/`res.json`) nor calls `next()`?', 'mcq', 'beginner', 'Without sending a response or invoking next(), the HTTP request stays open until the client or load balancer times out.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (26, 4, 'Why must Express error-handling middleware always declare four parameters `(err, req, res, next)` even if `next` is unused inside the body?', 'technical', 'intermediate', 'Express inspects `fn.length === 4` at registration time to distinguish error handlers from standard 3-argument `(req, res, next)` middleware.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (27, 4, 'An Express route runs a synchronous `for` loop hashing 50,000 items in memory, causing `/api/health` pings from other users to stall for 4 seconds. Why?', 'scenario', 'intermediate', 'JavaScript executes on Node''s single main event-loop thread, so synchronous CPU-bound loops prevent polling or serving any other concurrent requests.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (28, 4, 'What is the difference between `app.use(''/api'', router)` and `app.get(''/api'', handler)`?', 'technical', 'beginner', '`app.use` matches any HTTP method and any sub-path starting with `/api`, whereas `app.get` matches only HTTP GET requests to the exact `/api` path.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (29, 4, 'Inside a mounted router `app.use(''/api/users'', userRouter)`, what is `req.path` vs `req.originalUrl` when requesting `GET /api/users/42`?', 'technical', 'advanced', 'Express strips the mount prefix `/api/users` from `req.path` (leaving `/42`), while `req.originalUrl` preserves `/api/users/42`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (30, 4, 'An async Express 4 route handler throws an error inside `await dbQuery()` without a `try/catch` block. What happens by default?', 'scenario', 'intermediate', 'Express 4 does not automatically catch rejected promises from async handlers, resulting in an UnhandledPromiseRejection and a hanging request.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (31, 4, 'Why should `express.json({ limit: ''1mb'' })` specify a payload size limit on public REST endpoints?', 'technical', 'intermediate', 'Capping JSON body size protects server memory from denial-of-service attacks sending multi-hundred-megabyte payloads.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (32, 4, 'When returning a newly created resource from a `POST /api/assessments/start` endpoint, which HTTP status code and header convention follows REST standards?', 'mcq', 'beginner', 'HTTP 201 Created signals successful resource creation, optionally accompanied by a Location URI header.', 10);
-- Skill 5
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (33, 5, 'What is the difference between `PRIMARY KEY` and `UNIQUE` constraints in SQLite?', 'technical', 'beginner', 'Both enforce uniqueness, but a table can have only one PRIMARY KEY (which shouldn''t contain NULLs), whereas multiple UNIQUE columns are allowed and can hold NULLs.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (34, 5, 'In a `LEFT JOIN` between `careers` (left) and `career_skills` (right), what happens if you place `WHERE career_skills.required_proficiency > 80` instead of putting it in the `ON` clause?', 'technical', 'advanced', 'Filtering right-table columns in `WHERE` eliminates rows where right-table columns are NULL, effectively turning the `LEFT JOIN` into an `INNER JOIN`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (35, 5, 'A query `SELECT * FROM assessment_results WHERE user_id = 12 ORDER BY created_at DESC LIMIT 10` scans the whole table. Which index makes this an index-only/range lookup without a sort step?', 'scenario', 'intermediate', 'A composite index on `(user_id, created_at DESC)` locates `user_id = 12` and reads rows already ordered by `created_at`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (36, 5, 'Why does SQLite''s `PRAGMA journal_mode = WAL` (Write-Ahead Logging) improve concurrency for local web applications?', 'technical', 'intermediate', 'WAL mode allows concurrent readers to query the database without blocking a writer appending to the separate `-wal` file.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (37, 5, 'Which SQL clause filters aggregated groups AFTER `GROUP BY` has computed `COUNT(*)` or `AVG()`?', 'mcq', 'beginner', 'HAVING evaluates conditions on grouped aggregate results after GROUP BY, whereas WHERE filters individual rows beforehand.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (38, 5, 'In SQLite, you define `FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE`, yet deleting a user leaves orphan rows behind. What is the most common cause?', 'scenario', 'intermediate', 'SQLite requires `PRAGMA foreign_keys = ON;` to be executed on every new database connection; otherwise foreign keys are parsed but not enforced.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (39, 5, 'A `student_profiles` table stores `career_id` AND `career_title` redundantly, causing anomalies when a career title is updated. Which normal form resolves this transitive dependency?', 'scenario', 'intermediate', 'Third Normal Form (3NF) eliminates transitive dependencies where non-key attributes depend on another non-key attribute rather than the primary key.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (40, 5, 'What does `COALESCE(SUM(obtained_marks), 0)` return when a student has zero matching rows in `assessment_results`?', 'mcq', 'beginner', 'SUM() over an empty set returns NULL in SQL, and COALESCE(..., 0) converts that NULL into 0.', 10);
-- Skill 6
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (41, 6, 'What is the difference between `git reset --soft HEAD~1` and `git reset --hard HEAD~1`?', 'technical', 'intermediate', '`--soft` moves HEAD back one commit while keeping all changes staged in the index; `--hard` discards both staged and working directory changes.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (42, 6, 'When you run `git fetch origin`, why don''t the new remote commits immediately appear in your local working files?', 'technical', 'beginner', '`git fetch` updates remote-tracking branches (`origin/main`) without merging or modifying your checked-out local branch.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (43, 6, 'You already pushed a buggy commit to a shared `main` branch used by teammates. Which command safely undoes the bug without rewriting commit history?', 'scenario', 'intermediate', '`git revert <commit>` appends a new inverse commit that undoes the changes while preserving existing shared history.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (44, 6, 'Why does adding `node_modules/` to `.gitignore` NOT remove `node_modules/` if it was already committed in an earlier commit?', 'scenario', 'intermediate', '`.gitignore` only ignores untracked files; files already tracked in Git''s index stay tracked until removed with `git rm -r --cached node_modules`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (45, 6, 'What does `git diff --staged` (or `--cached`) compare?', 'technical', 'beginner', 'It shows differences between the staging area (index) and the last commit (`HEAD`), previewing what will be committed.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (46, 6, 'You switched to a branch and want to apply just ONE specific bug-fix commit (`a1b2c3d`) from another feature branch without merging the whole branch. Which command does this?', 'scenario', 'intermediate', '`git cherry-pick a1b2c3d` copies the changes introduced by that single commit onto your current branch.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (47, 6, 'What is a ''detached HEAD'' state in Git?', 'technical', 'intermediate', 'Detached HEAD means HEAD points directly to a specific commit hash rather than a named branch reference.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (48, 6, 'What does `git pull --rebase` do compared to a default merge `git pull`?', 'technical', 'intermediate', 'It fetches remote commits and replays your local unpushed commits cleanly on top of the updated remote branch, avoiding extra merge commits.', 10);
-- Skill 7
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (49, 7, 'Why does `bcrypt` remain resistant to fast GPU cracking even as hardware speeds increase?', 'technical', 'intermediate', 'bcrypt uses an exponential cost factor (work factor) that doubles key-stretching iterations per increment and embeds a unique 128-bit salt.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (50, 7, 'How do `HttpOnly` and `SameSite=Lax` cookie attributes protect session-based authentication differently?', 'technical', 'intermediate', '`HttpOnly` blocks `document.cookie` access (mitigating XSS token theft), while `SameSite=Lax` restricts cross-site cookie attachment (mitigating CSRF).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (51, 7, 'An attacker embeds `<img src="http://localhost:5000/api/profile" onload="...">` or auto-submits a hidden cross-origin POST form while a student is logged in. What defends the POST endpoint?', 'scenario', 'intermediate', 'Verifying a cryptographically random per-session `X-CSRF-Token` header ensures cross-origin forms cannot forge authenticated state changes.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (52, 7, 'Why is string interpolation like ``db.exec(`SELECT * FROM users WHERE email = ''${email}''`)`` vulnerable even if you escape single quotes?', 'technical', 'intermediate', 'Ad-hoc string escaping misses encoding edge cases and multi-statement injection; prepared statements bind parameters outside the SQL grammar.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (53, 7, 'What is a Session Fixation attack and how does `req.session.regenerate()` prevent it?', 'technical', 'intermediate', 'In Session Fixation, an attacker forces a known session ID onto a victim before login; regenerating creates a brand-new session ID upon authentication.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (54, 7, 'A student calls `PUT /api/roadmap/tasks/99` where task `99` belongs to another student, and the backend updates it because it only checked `req.session.userId` exists. What flaw is this?', 'scenario', 'intermediate', 'Broken Object Level Authorization (BOLA / IDOR) occurs when an endpoint verifies authentication but fails to verify ownership of the target resource ID.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (55, 7, 'When returning an error for `POST /api/auth/login` when an email does not exist vs. when the password is wrong, why return the exact same message `''Invalid email or password''`?', 'technical', 'beginner', 'Identical error messages prevent User Enumeration attacks where attackers probe which email addresses are registered.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (56, 7, 'What is the purpose of `helmet()` middleware in an Express.js application?', 'mcq', 'beginner', 'Helmet sets defensive HTTP response headers (such as X-Content-Type-Options, X-Frame-Options, and Referrer-Policy) to mitigate common browser attacks.', 10);
-- Skill 8
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (57, 8, 'Under WCAG 2.1 Level AA, why does large bold text (18pt / 24px) have a lower minimum contrast threshold (3:1) than normal body text (4.5:1)?', 'technical', 'intermediate', 'Larger stroke widths and character sizes are significantly easier for low-vision readers to resolve at 3:1 contrast than small body copy.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (58, 8, 'In mobile-first CSS, why is writing base styles for narrow viewports and scaling up with `@media (min-width: 768px)` preferred over desktop-first `max-width` overrides?', 'technical', 'intermediate', 'Mobile devices avoid downloading and overriding complex multi-column desktop rules, resulting in simpler CSS specificity and faster mobile rendering.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (59, 8, 'During usability testing, students frequently submit an assessment with 2 unanswered questions because the Submit button gives no feedback until an error banner appears. What UX design prevents this?', 'scenario', 'beginner', 'A visual Question Navigator showing answered vs. unanswered pills plus a live remaining-question counter gives immediate spatial feedback before submission.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (60, 8, 'Why should interactive form inputs never rely solely on `placeholder` text in place of a persistent `<label>`?', 'mcq', 'beginner', 'Placeholders disappear as soon as the user starts typing, hurting short-term memory, verification, and screen-reader accessibility.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (61, 8, 'What is Fitts''s Law in UI/UX interaction design, and how does it apply to primary action buttons?', 'technical', 'intermediate', 'Fitts''s Law states that acquisition time depends on target distance and size—making primary actions larger with clear padding reduces pointer/touch errors.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (62, 8, 'A table with 8 columns breaks horizontal layout on 375px smartphones. Which responsive pattern keeps the page free of body-level horizontal scroll?', 'scenario', 'beginner', 'Wrapping the table in an `overflow-x: auto` container (`.table-responsive`) confines horizontal scrolling strictly to the table while keeping page headers intact.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (63, 8, 'Why do high-contrast design systems pair a neutral off-white/cool-gray canvas (`#F3F4F6`) with pure white cards (`#FFFFFF`)?', 'technical', 'beginner', 'A subtle luminance difference between the page background and elevated white cards creates clear figure-ground separation without heavy dark borders.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (64, 8, 'When displaying ''Provisional Score'' badges alongside a Career Readiness percentage, why include an explanatory caption underneath?', 'mcq', 'beginner', 'Progressive disclosure explains *why* the score is provisional (incomplete skill coverage) and tells the student what action resolves it.', 10);
-- Skill 9
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (65, 9, 'What happens if you iterate over a Python generator object `(x * 2 for x in range(3))` a second time after exhausting it?', 'technical', 'intermediate', 'Generators are single-pass stateful iterators; once exhausted, subsequent iterations immediately raise StopIteration and yield zero items.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (66, 9, 'What is the key difference between `__str__` and `__repr__` when `print([obj])` is called on a list of custom objects?', 'technical', 'intermediate', 'Containers like `list` and `dict` call `__repr__` on their elements even when passed to `print()`, whereas `print(obj)` calls `__str__` first.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (67, 9, 'Why does `def append_tag(tag, tags=[]): tags.append(tag); return tags` retain tags from previous function calls?', 'scenario', 'intermediate', 'Default argument expressions are evaluated once when `def` executes and stored on `fn.__defaults__`, mutating the same list across calls.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (68, 9, 'Why can a Python `list` NOT be used as a dictionary key or added to a `set`?', 'technical', 'beginner', 'Lists are mutable and therefore unhashable (`__hash__ = None`), whereas dict keys and set elements require a constant hash value.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (69, 9, 'What does `@staticmethod` vs `@classmethod` receive as its implicit first argument?', 'technical', 'intermediate', '`@classmethod` receives the class (`cls`) as its first argument (supporting subclass inheritance), while `@staticmethod` receives no implicit first argument.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (70, 9, 'You write a custom context manager class to manage a database cursor. Which two dunder methods must it implement to work with a `with` statement?', 'scenario', 'intermediate', 'The context manager protocol requires `__enter__` (setup/resource return) and `__exit__(exc_type, exc_val, exc_tb)` (cleanup).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (71, 9, 'Given `a = [1, 2]; b = [1, 2]`, what do `a == b` and `a is b` evaluate to in Python?', 'mcq', 'beginner', '`a == b` is `True` because both lists have equal elements, while `a is b` is `False` because they are two distinct list objects in memory.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (72, 9, 'In `def func(a, *args, **kwargs):`, what types are `args` and `kwargs` inside the function body?', 'mcq', 'beginner', '`args` is packed into a `tuple` of extra positional arguments, and `kwargs` is packed into a `dict` of extra keyword arguments.', 10);
-- Skill 10
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (73, 10, 'Which HTTP status code should a REST API return when a request fails schema validation (e.g., invalid field types or missing required JSON keys)?', 'mcq', 'beginner', '400 Bad Request or 422 Unprocessable Entity indicates client-side syntax or schema validation errors.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (74, 10, 'How does Pydantic validate incoming JSON payloads in Python APIs?', 'technical', 'intermediate', 'Pydantic inspects Python type annotations at runtime, coerces compatible types, and raises structured ValidationError details for invalid fields.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (75, 10, 'An endpoint `GET /api/careers` executes 1 query to fetch 5 careers and then 5 separate queries inside a loop to fetch each career''s skills. How do you eliminate this N+1 bottleneck?', 'scenario', 'advanced', 'Eager loading (`joinedload` / `selectinload`) or a single SQL `JOIN` fetches careers and their related skills in 1–2 queries total.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (76, 10, 'Why is `Depends()` in FastAPI valuable for authentication and database session lifecycle management?', 'technical', 'intermediate', 'Dependencies execute per-request, support `yield` cleanup (closing DB sessions), and can be easily overridden during automated testing.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (77, 10, 'A student sends a valid session cookie, so the server knows who they are, but they attempt to access an endpoint restricted to another role. Which status code applies?', 'mcq', 'beginner', '401 Unauthorized indicates missing/invalid authentication; 403 Forbidden indicates authenticated identity lacking authorization.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (78, 10, 'Why is cursor-based (keyset) pagination often faster than high `OFFSET` pagination (`LIMIT 20 OFFSET 100000`) on large tables?', 'scenario', 'advanced', '`OFFSET 100000` still forces the database to scan and discard 100,000 rows, whereas keyset pagination (`WHERE id < last_id`) seeks directly via index.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (79, 10, 'Why does calling `time.sleep(5)` inside a Python `async def` endpoint block the entire event loop, whereas `await asyncio.sleep(5)` does not?', 'technical', 'intermediate', '`time.sleep()` is a synchronous blocking OS call that freezes the worker thread, while `await asyncio.sleep()` yields control back to the event loop.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (80, 10, 'Why are `PUT` and `DELETE` required to be idempotent in RESTful API design?', 'technical', 'intermediate', 'Idempotency ensures that if a network timeout causes a client to retry a `PUT` or `DELETE` request, the final server state remains identical.', 10);
-- Skill 11
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (81, 11, 'What is the difference between `df.dropna(how=''any'')` and `df.dropna(how=''all'')`?', 'mcq', 'beginner', '`how=''any''` drops rows containing at least one NaN, whereas `how=''all''` only drops rows where every single column is NaN.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (82, 11, 'In Pandas, what is the difference between `df.groupby(''dept'')[''sal''].mean()` and `df.groupby(''dept'')[''sal''].transform(''mean'')`?', 'technical', 'advanced', '`.mean()` aggregates into one row per group, while `.transform(''mean'')` broadcasts the group mean back to match the original DataFrame''s index length.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (83, 11, 'When merging `orders` and `customers` on `customer_id`, row count unexpectedly doubles because `customers` had duplicate IDs. Which `pd.merge()` parameter catches this immediately?', 'scenario', 'intermediate', 'Passing `validate=''many_to_one''` raises a `MergeError` if the right DataFrame (`customers`) contains duplicate merge keys.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (84, 11, 'Why is chained indexing like `df[df[''score''] > 80][''status''] = ''Met''` discouraged in Pandas (`SettingWithCopyWarning`)?', 'technical', 'intermediate', 'Chained indexing may operate on a temporary copy rather than the original DataFrame, causing assignments to silently fail; use `df.loc[mask, ''col''] = val`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (85, 11, 'Given a DataFrame indexed by custom string labels `[''s1'', ''s2'', ''s3'']`, what does `df.loc[''s1'':''s2'']` vs `df.iloc[0:2]` include?', 'technical', 'intermediate', 'Label slicing with `.loc` is inclusive of the end label (`''s2''`), whereas integer position slicing with `.iloc` excludes the stop index (`2`).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (86, 11, 'A numeric column contains `''85.5''`, `''90''`, and `''N/A''`. What happens when you run `pd.to_numeric(s, errors=''coerce'')`?', 'scenario', 'beginner', '`errors=''coerce''` converts valid numeric strings to float64 and turns unparseable strings like `''N/A''` into `NaN` instead of raising an exception.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (87, 11, 'By default, does `df[''category''].value_counts()` include `NaN` missing values in its frequency counts?', 'mcq', 'beginner', 'By default `dropna=True` excludes `NaN`; passing `dropna=False` includes missing values in the count.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (88, 11, 'When resampling daily revenue into monthly totals with `df.resample(''ME'').sum()`, what requirement must `df.index` satisfy?', 'technical', 'beginner', '`resample()` requires a datetime-like index (`DatetimeIndex`, `TimedeltaIndex`, or `PeriodIndex`).', 10);
-- Skill 12
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (89, 12, 'When comparing categorical values where category labels are long (e.g., `''SQL & Relational Databases''`, `''Data Analysis with Pandas''`), which chart layout maximizes readability?', 'mcq', 'beginner', 'A horizontal bar chart gives long text labels full horizontal space without rotating or truncating text.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (90, 12, 'Why do perceptual scientists rank bar charts higher than pie/doughnut charts for precise value comparison?', 'technical', 'intermediate', 'Cleveland & McGill''s visual perception hierarchy shows humans judge position along a common scale far more accurately than angles or arc areas.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (91, 12, 'A single chart plots ''Server Latency (ms: 10–50)'' and ''Daily Requests (100,000–500,000)'' on the same Y-axis, flattening latency to zero. What is the cleanest fix?', 'scenario', 'intermediate', 'Splitting metrics with incompatible units into separate aligned charts or small multiples avoids distorted dual-axis slopes.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (92, 12, 'What visual distortion occurs when a bar chart''s Y-axis starts at 75% instead of 0% for two scores of 76% and 80%?', 'technical', 'beginner', 'Starting at 75% makes the 80% bar appear 5 times taller than the 76% bar, exaggerating a 4-percentage-point difference.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (93, 12, 'Which chart type best visualizes the distribution, median, interquartile range (IQR), and outliers of exam scores across 5 college departments?', 'mcq', 'intermediate', 'Side-by-side box plots (or violin plots) summarize median, IQR spread, skewness, and outliers across multiple groups compactly.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (94, 12, 'In a Radar chart comparing Current Proficiency vs. Required Benchmark across 6 skills, why can the polygon area sometimes mislead viewers?', 'scenario', 'advanced', 'Reordering the axes around the circle changes the enclosed polygon area dramatically even when the underlying skill scores are identical.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (95, 12, 'According to Edward Tufte''s ''Data-Ink Ratio'' principle, how should gridlines and card borders be styled in analytical dashboards?', 'technical', 'beginner', 'Non-data ink (gridlines, borders) should be muted and minimal so the data bars, lines, and labels command primary visual attention.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (96, 12, 'Why is pairing color with shape, dash patterns (e.g., solid vs. dashed line), or direct badges essential in charts?', 'mcq', 'beginner', 'Redundant encoding ensures charts remain interpretable for color-blind users and when printed in grayscale PDFs.', 10);
-- Skill 13
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (97, 13, 'In a right-skewed distribution (such as salaries with a few executive outliers), how do the mean, median, and mode typically order?', 'technical', 'intermediate', 'Extreme high values pull the arithmetic mean to the right, yielding Mode < Median < Mean.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (98, 13, 'If two variables have a Pearson correlation of `r = 0.02`, does that guarantee there is NO relationship between them?', 'technical', 'intermediate', 'Pearson''s `r` only measures *linear* association; two variables can have a strong non-linear (e.g., quadratic/U-shaped) relationship with `r ≈ 0`.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (99, 13, 'An online course A/B test with 500,000 students finds a statistically significant improvement (`p = 0.004`), but completion rate rose from 40.00% to 40.08%. What should you conclude?', 'scenario', 'intermediate', 'Massive sample sizes give high statistical power to detect tiny differences (`p < 0.05`) that have negligible practical impact.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (100, 13, 'Why is the Interquartile Range (IQR) paired with the median rather than standard deviation when summarizing skewed data?', 'technical', 'beginner', 'Standard deviation squares deviations from the mean and inflates heavily under outliers, whereas IQR (Q3 - Q1) depends only on the middle 50%.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (101, 13, 'Ice cream sales and drowning incidents show a strong positive correlation (`r = 0.85`) over the year. What statistical concept explains this?', 'mcq', 'beginner', 'Warm summer weather is a confounding variable driving both ice cream consumption and swimming frequency independently.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (102, 13, 'In a normal distribution with mean μ = 70 and standard deviation σ = 10, approximately what percentage of scores fall above 90 (μ + 2σ)?', 'technical', 'intermediate', 'About 95% fall within ±2σ (50 to 90), leaving 5% in both tails combined—so ~2.5% fall above +2σ.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (103, 13, 'A diagnostic test has 98% sensitivity and 95% specificity, applied to a condition with 0.5% prevalence. Why is the Positive Predictive Value (probability a positive test is truly positive) below 10%?', 'scenario', 'advanced', 'Because 99.5% of the population is healthy, a 5% false-positive rate generates far more false alarms than the 0.5% true cases (Bayes'' theorem).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (104, 13, 'Increasing the sample size `n` in a hypothesis test while holding effect size and α = 0.05 constant has what effect on statistical power (1 - β)?', 'technical', 'intermediate', 'Larger sample sizes reduce standard error (`σ / √n`), increasing statistical power to detect true effects and reducing Type II (false negative) errors.', 10);
-- Skill 14
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (105, 14, 'Why should true unit tests avoid making real network requests or writing to production databases?', 'mcq', 'beginner', 'Isolating unit tests from external I/O keeps execution in milliseconds and prevents failures caused by network outages or dirty state.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (106, 14, 'What is the difference between a test stub and a mock object?', 'technical', 'advanced', 'A stub provides canned return values to indirect inputs, whereas a mock also verifies behavioral expectations (such as whether/how a method was called).', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (107, 14, 'A rounding edge case in `calculateCareerReadiness` caused a 0.01% discrepancy when all weights were zero. After fixing the bug, what test should you commit?', 'scenario', 'beginner', 'Adding a dedicated regression unit test for the zero-weight edge case ensures future refactors cannot silently reintroduce the bug.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (108, 14, 'In the Arrange-Act-Assert (AAA) pattern, why is having multiple unrelated ''Act'' and ''Assert'' phases inside one test discouraged?', 'technical', 'intermediate', 'When an early assertion fails, subsequent assertions never execute, obscuring which specific behavior broke.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (109, 14, 'Which boundary values should you test for a validation rule `graduationYear >= 2000 && graduationYear <= 2035` using Boundary Value Analysis?', 'scenario', 'intermediate', 'Boundary Value Analysis tests directly on and immediately outside the edges: 1999, 2000, 2035, and 2036.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (110, 14, 'Two tests pass individually (`node --test a.test.js` and `b.test.js`), but fail when run together because both write to the same global user row. What principle was violated?', 'scenario', 'intermediate', 'Test isolation requires each test to set up and tear down its own independent state so tests never interfere with each other.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (111, 14, 'A module achieves 100% statement coverage yet still ships a critical division-by-zero bug in `a / (b || c)`. Why?', 'technical', 'intermediate', 'Statement coverage only verifies every line ran at least once—not that all boolean branch combinations (`b = 0, c = 0`) were exercised.', 10);
INSERT OR IGNORE INTO questions (id, skill_id, question_text, question_type, difficulty, explanation, marks) VALUES (112, 14, 'In Test-Driven Development (TDD), why do you run the newly written test BEFORE writing the implementation code (''Red'' phase)?', 'mcq', 'beginner', 'Seeing the test fail first confirms the test actually exercises the missing behavior and wouldn''t pass falsely due to a broken assertion.', 10);

-- 5. QUESTION OPTIONS (Plausible Distractors, Balanced A/B/C/D)
INSERT OR IGNORE INTO question_options (question_id, option_text, is_correct) VALUES
(1, '<section>', 0),
(1, '<main>', 1),
(1, '<article>', 0),
(1, '<region>', 0),
(2, 'justify-content', 0),
(2, 'align-content', 0),
(2, 'align-items', 1),
(2, 'justify-items', 0),
(3, 'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))', 0),
(3, 'grid-template-columns: repeat(auto-fill, minmax(280px, auto))', 0),
(3, 'grid-template-columns: repeat(auto-fit, minmax(1fr, 280px))', 0),
(3, 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))', 1),
(4, 'isolation: isolate', 1),
(4, 'contain: layout', 0),
(4, 'z-index: 0', 0),
(4, 'will-change: auto', 0),
(5, 'It automatically triggers HTML5 constraint validation on blur', 0),
(5, 'It binds the accessible name for screen readers and focuses the input when clicked', 1),
(5, 'It links the label value into the form''s FormData submission payload', 0),
(5, 'It inherits :invalid pseudo-class styles onto the label element', 0),
(6, 'The parent wrapper uses display: grid instead of display: block', 0),
(6, 'The <table> element lacks border-collapse: separate', 0),
(6, 'An ancestor container has overflow: hidden or overflow: auto applied', 1),
(6, 'The <th> elements do not have an explicit width in pixels', 0),
(7, 'em', 0),
(7, 'ex', 0),
(7, 'ch', 0),
(7, 'rem', 1),
(8, 'Add aria-hidden="true" to the icon element', 1),
(8, 'Add role="presentation" and tabindex="0" to the icon', 0),
(8, 'Set alt="" on the <i> tag', 0),
(8, 'Wrap the icon in an aria-live="off" span', 0),
(9, 'Throws a TypeError: Reduce of empty array with no initial value', 0),
(9, 'Returns the provided initialValue without executing the callback', 1),
(9, 'Returns undefined after running the callback once', 0),
(9, 'Returns an empty array []', 0),
(10, 'Synchronous -> setTimeout -> Promise.then', 0),
(10, 'Promise.then -> Synchronous -> setTimeout', 0),
(10, 'Synchronous -> Promise.then -> setTimeout', 1),
(10, 'Synchronous -> setTimeout and Promise.then interleaved FIFO', 0),
(11, 'Promise.all(requests)', 0),
(11, 'Promise.any(requests)', 0),
(11, 'Promise.race(requests)', 0),
(11, 'Promise.allSettled(requests)', 1),
(12, 'A legacy type-tag artifact in the original JS engine where null shared the 0 object tag', 1),
(12, 'Because null inherits directly from Object.prototype', 0),
(12, 'Because JSON.parse converts null into an empty object wrapper', 0),
(12, 'Because strict equality coerces primitive null to Object', 0),
(13, 'Both evaluate to 10 because 0 is falsy', 0),
(13, '`count || 10` evaluates to 10, while `count ?? 10` evaluates to 0', 1),
(13, '`count || 10` evaluates to 0, while `count ?? 10` evaluates to 10', 0),
(13, 'Both evaluate to 0 because 0 is a defined number', 0),
(14, '`let` hoists the variable into the window object per function call', 0),
(14, '`let` converts the callback into an asynchronous microtask', 0),
(14, '`let` creates a new block-scoped binding for each loop iteration', 1),
(14, '`let` freezes the primitive value of `i` after assignment', 0),
(15, 'Throws a TypeError in strict mode and ignores the write silently otherwise', 0),
(15, 'Deletes the `address` key from `user`', 0),
(15, 'Clones `user` automatically before mutating `city`', 0),
(15, 'Succeeds and updates `city` because `Object.freeze()` only freezes top-level properties', 1),
(16, '[...new Set(items)]', 1),
(16, 'items.sort().filter((v, i, a) => v !== a[i - 1])', 0),
(16, 'Object.values(Object.fromEntries(items.map(v => [v, v])))', 0),
(16, 'Array.from(new WeakSet(items))', 0),
(17, 'React''s virtual DOM diffing ignores arrays longer than 10 items', 0),
(17, 'React compares state references with Object.is() and skips re-rendering when the reference is unchanged', 1),
(17, 'Array.prototype.push() is blocked inside React event handlers', 0),
(17, 'useState batches state updates only when spread syntax is used', 0),
(18, 'Because Vite hot-module replacement triggers two initial renders', 0),
(18, 'Because empty dependency arrays invalidate after every microtask', 0),
(18, 'To verify that effect cleanup functions properly tear down side effects on remount', 1),
(18, 'Because useState initializes asynchronously in React 18', 0),
(19, 'Wrap the inline arrow function inside `useMemo` returning void', 0),
(19, 'Pass `onSave` through a `useRef` without `.current`', 0),
(19, 'Add `shouldComponentUpdate` inside the functional child', 0),
(19, 'Stabilize the handler reference in the parent with `useCallback`', 1),
(20, 'Component state and uncontrolled input values shift onto the wrong remaining items', 1),
(20, 'React throws an invariant violation error and refuses to render the list', 0),
(20, 'Event listeners attached to list items fire twice per click', 0),
(20, 'CSS transitions run in reverse order', 0),
(21, 'Whenever fetching data from a REST API on mount', 0),
(21, 'When measuring DOM geometry or mutating layout synchronously before browser paint to prevent flicker', 1),
(21, 'When updating state inside an event handler', 0),
(21, 'Whenever a component has more than three useState hooks', 0),
(22, 'The native DOM `HTMLInputElement.value` property', 0),
(22, 'A `useRef` attached to the `<form>` element', 0),
(22, 'React component state passed into the `value` prop', 1),
(22, 'Browser `sessionStorage` synced on blur', 0),
(23, 'On every single variable declaration inside every component', 0),
(23, 'Only when the derived value is passed into `useEffect`', 0),
(23, 'Whenever the component uses React Router', 0),
(23, 'When the dataset is large/expensive to compute and unrelated state triggers frequent re-renders', 1),
(24, 'All consumers calling `useContext` for that context re-render, even if they only read an unchanged sub-property', 1),
(24, 'Only consumers that destructure the changed property re-render', 0),
(24, 'Consumers only re-render if wrapped in `React.memo`', 0),
(24, 'Context updates are ignored until the parent component unmounts', 0),
(25, 'Express automatically sends a 204 No Content response', 0),
(25, 'The client request hangs indefinitely until the connection times out', 1),
(25, 'Express advances to the next router after 100ms', 0),
(25, 'Node.js throws an unhandled promise rejection', 0),
(26, 'JavaScript strict mode requires 4 arguments for try/catch blocks', 0),
(26, 'The 4th parameter holds the HTTP status code automatically', 0),
(26, 'Express checks `Function.length === 4` to route errors passed to `next(err)`', 1),
(26, 'Removing `next` causes `err` to be undefined', 0),
(27, 'SQLite locks all Node.js network sockets during memory allocation', 0),
(27, 'Express processes HTTP requests strictly one TCP connection per 5 seconds', 0),
(27, 'Helmet middleware serializes incoming GET requests by IP', 0),
(27, 'Node.js runs JS on a single event-loop thread, blocking all concurrent I/O until the loop finishes', 1),
(28, '`app.use` matches all HTTP methods and path prefixes (`/api/*`), while `app.get` matches only exact GET `/api`', 1),
(28, '`app.get` mounts sub-routers, while `app.use` only serves static files', 0),
(28, '`app.use` runs after `app.get` regardless of declaration order', 0),
(28, 'There is no behavioral difference in Express 4', 0),
(29, 'Both equal `/api/users/42`', 0),
(29, '`req.path` is `/42`, whereas `req.originalUrl` is `/api/users/42`', 1),
(29, '`req.path` is `/api/users/42`, whereas `req.originalUrl` is `/42`', 0),
(29, '`req.path` includes query parameters while `req.originalUrl` strips them', 0),
(30, 'Express automatically forwards the rejection to the 4-argument error middleware', 0),
(30, 'Express immediately sends a 500 JSON response with the stack trace', 0),
(30, 'The promise rejection goes unhandled by Express 4 and the client request hangs', 1),
(30, 'Node.js retries the route handler three times', 0),
(31, 'To compress outgoing JSON responses with gzip', 0),
(31, 'To reject responses larger than 1MB from SQLite', 0),
(31, 'To convert multipart file uploads into JSON strings', 0),
(31, 'To prevent denial-of-service memory exhaustion from oversized request payloads', 1),
(32, '201 Created', 1),
(32, '200 Accepted', 0),
(32, '202 No Content', 0),
(32, '204 Created', 0),
(33, 'UNIQUE creates an index automatically while PRIMARY KEY does not', 0),
(33, 'A table can have multiple UNIQUE columns (allowing NULLs) but only one PRIMARY KEY', 1),
(33, 'PRIMARY KEY allows duplicate values if they are negative', 0),
(33, 'UNIQUE constraints cannot be referenced by foreign keys', 0),
(34, 'SQLite throws a syntax error because WHERE cannot reference joined tables', 0),
(34, 'It returns duplicate NULL rows for every career', 0),
(34, 'It filters out unmatched NULL rows, converting the LEFT JOIN into an INNER JOIN', 1),
(34, 'It improves index usage without changing the row count', 0),
(35, 'CREATE INDEX idx_created ON assessment_results(created_at)', 0),
(35, 'CREATE INDEX idx_user ON assessment_results(user_id)', 0),
(35, 'CREATE INDEX idx_prof ON assessment_results(proficiency_percentage, user_id)', 0),
(35, 'CREATE INDEX idx_user_created ON assessment_results(user_id, created_at DESC)', 1),
(36, 'Readers do not block writers and writers do not block readers', 1),
(36, 'It stores the entire database permanently in RAM without disk writes', 0),
(36, 'It disables transaction rollbacks to double insert speed', 0),
(36, 'It encrypts database pages with AES-256', 0),
(37, 'WHERE', 0),
(37, 'HAVING', 1),
(37, 'FILTER', 0),
(37, 'QUALIFY', 0),
(38, 'ON DELETE CASCADE only works on INTEGER PRIMARY KEY AUTOINCREMENT columns', 0),
(38, 'SQLite only enforces foreign keys inside explicit transactions', 0),
(38, '`PRAGMA foreign_keys = ON;` was not enabled on that database connection', 1),
(38, 'CASCADE requires a composite primary key', 0),
(39, 'First Normal Form (1NF)', 0),
(39, 'Second Normal Form (2NF)', 0),
(39, 'Domain-Key Normal Form', 0),
(39, 'Third Normal Form (3NF)', 1),
(40, '0', 1),
(40, 'NULL', 0),
(40, 'NaN', 0),
(40, 'Throws an empty-set aggregate error', 0),
(41, '`--soft` deletes untracked files; `--hard` preserves them', 0),
(41, '`--soft` keeps your changes staged in the index, whereas `--hard` discards commits and working-tree edits', 1),
(41, '`--hard` creates a revert commit; `--soft` rewrites remote history', 0),
(41, 'Both commands behave identically unless `--force` is passed', 0),
(42, '`git fetch` only downloads tags, not branch commits', 0),
(42, '`git fetch` stores commits in `.git/stash` until approved', 0),
(42, '`git fetch` updates remote-tracking refs (`origin/main`) without merging into your local branch', 1),
(42, '`git fetch` requires running `git status` to unpack objects', 0),
(43, '`git reset --hard HEAD~1 && git push --force`', 0),
(43, '`git commit --amend && git push`', 0),
(43, '`git checkout -- . && git clean -fd`', 0),
(43, '`git revert <commit-hash>` followed by `git push`', 1),
(44, '`.gitignore` only applies to untracked files; already-tracked files must be untrack-removed via `git rm --cached`', 1),
(44, '`.gitignore` ignores directories only if written without a trailing slash', 0),
(44, 'Git caches `.gitignore` rules until the repository is re-cloned', 0),
(44, 'Folder names containing underscores cannot be ignored', 0),
(45, 'Working directory vs. staging area', 0),
(45, 'Staging area (index) vs. last commit (`HEAD`)', 1),
(45, 'Local `main` vs. `origin/main`', 0),
(45, 'Last two commits (`HEAD~1` vs. `HEAD`)', 0),
(46, '`git rebase a1b2c3d`', 0),
(46, '`git merge --squash a1b2c3d`', 0),
(46, '`git cherry-pick a1b2c3d`', 1),
(46, '`git bisect a1b2c3d`', 0),
(47, 'The remote `origin` URL has been removed', 0),
(47, 'A merge conflict has corrupted `.git/HEAD`', 0),
(47, 'All local branches have been deleted', 0),
(47, 'HEAD points directly to a specific commit hash instead of a named branch', 1),
(48, 'Replays your local commits on top of the fetched remote branch for a linear history', 1),
(48, 'Discards all local commits that conflict with origin', 0),
(48, 'Pushes local branches to origin before pulling', 0),
(48, 'Creates an octopus merge commit across all branches', 0),
(49, 'It encrypts passwords using asymmetric RSA-4096 keys', 0),
(49, 'It uses a configurable exponential work factor (key stretching) plus a unique per-user salt', 1),
(49, 'It truncates passwords to 8 bytes before hashing', 0),
(49, 'It requires an active internet connection to verify hashes', 0),
(50, 'Both flags prevent SQL injection in query parameters', 0),
(50, '`HttpOnly` encrypts the cookie over HTTP; `SameSite` compresses headers', 0),
(50, '`HttpOnly` blocks JS access (XSS mitigation), while `SameSite=Lax` restricts cross-site requests (CSRF mitigation)', 1),
(50, '`SameSite=Lax` prevents XSS while `HttpOnly` prevents CSRF', 0),
(51, 'Checking that `req.body` is valid JSON', 0),
(51, 'Hashing the user''s email address with SHA-256', 0),
(51, 'Setting `Access-Control-Allow-Origin: *` on Express', 0),
(51, 'Validating a per-session `X-CSRF-Token` header on state-changing requests', 1),
(52, 'Prepared statements separate SQL code from parameter values at the parser level', 1),
(52, 'SQLite automatically executes JavaScript inside single quotes', 0),
(52, 'String templates bypass `PRAGMA foreign_keys`', 0),
(52, 'Escaping quotes converts strings into numeric IDs', 0),
(53, 'An attacker guesses a user''s bcrypt salt; regenerate() rotates the password', 0),
(53, 'An attacker presets a victim''s session ID before login; regenerate() issues a fresh ID upon authentication', 1),
(53, 'An attacker floods `/api/login`; regenerate() blocks the IP', 0),
(53, 'An attacker reads `localStorage`; regenerate() clears browser cache', 0),
(54, 'Server-Side Request Forgery (SSRF)', 0),
(54, 'Cross-Origin Resource Sharing (CORS) misconfiguration', 0),
(54, 'Broken Object Level Authorization (IDOR) — missing ownership check on resource ID', 1),
(54, 'Weak TLS cipher suite', 0),
(55, 'To reduce JSON payload bandwidth', 0),
(55, 'Because bcrypt cannot distinguish missing users from wrong hashes', 0),
(55, 'To satisfy HTTP 401 RFC header rules', 0),
(55, 'To prevent user enumeration attacks from revealing registered email addresses', 1),
(56, 'Configures defensive HTTP security headers like X-Frame-Options and X-Content-Type-Options', 1),
(56, 'Hashes user passwords automatically before saving to SQLite', 0),
(56, 'Generates JWT access tokens on login', 0),
(56, 'Blocks all traffic from non-localhost IP addresses', 0),
(57, 'Large text is always rendered in uppercase', 0),
(57, 'Larger character strokes remain legible at 3:1 contrast, whereas small text requires 4.5:1', 1),
(57, 'Browsers automatically apply bold font smoothing above 18pt', 0),
(57, 'WCAG AA only applies to navigation bars', 0),
(58, '`max-width` media queries are deprecated in CSS3', 0),
(58, 'Mobile browsers ignore `max-width` rules inside `<link>` stylesheets', 0),
(58, 'Mobile styles stay lean without undoing desktop layout rules, keeping specificity predictable', 1),
(58, '`min-width` automatically enables CSS Grid subgrid', 0),
(59, 'Auto-selecting Option A on any skipped question', 0),
(59, 'Hiding the Submit button until the browser is refreshed', 0),
(59, 'Disabling the Previous button so users cannot skip ahead', 0),
(59, 'Providing a visual question status navigator showing answered vs. unanswered items', 1),
(60, 'Placeholders vanish once typing begins, harming memory recall and accessibility', 1),
(60, 'HTML5 forms do not submit inputs that have placeholder attributes', 0),
(60, 'Placeholders cannot be styled with CSS', 0),
(60, 'Screen readers read placeholders twice on every keystroke', 0),
(61, 'Users abandon pages that load slower than 200ms', 0),
(61, 'Larger, well-spaced targets placed near the user''s focus area are faster and easier to click accurately', 1),
(61, 'Users only read the first three items in any dropdown menu', 0),
(61, 'Dark mode reduces eye strain by 50%', 0),
(62, 'Setting `white-space: nowrap` on `<body>`', 0),
(62, 'Hiding the last 5 columns permanently with `display: none`', 0),
(62, 'Wrapping the table in an `overflow-x: auto` container (`.table-responsive`)', 1),
(62, 'Reducing table font-size to 6px', 0),
(63, 'Because pure white (`#FFFFFF`) causes CSS rendering bugs on `<body>`', 0),
(63, 'To reduce OLED battery usage by 80%', 0),
(63, 'Because Chart.js requires `#F3F4F6` behind canvas elements', 0),
(63, 'To create clean figure-ground depth separation between cards and the page surface', 1),
(64, 'To explain that incomplete assessment coverage causes the provisional label and guide the next step', 1),
(64, 'To satisfy GDPR cookie consent rules', 0),
(64, 'To prevent Chart.js tooltips from overlapping text', 0),
(64, 'To increase keyword density for search engines', 0),
(65, 'It automatically restarts from `range(3)`', 0),
(65, 'It yields nothing (empty) because generators are single-pass iterators', 1),
(65, 'It raises a `RuntimeError: generator already closed`', 0),
(65, 'It returns the cached list from the first pass', 0),
(66, '`print([obj])` calls `__str__` on each element', 0),
(66, '`__repr__` is only called when an exception is raised', 0),
(66, 'Container types like `list` always format their elements using `__repr__`', 1),
(66, '`__str__` is deprecated in Python 3.12+', 0),
(67, 'Python lists are passed by global reference automatically', 0),
(67, 'The garbage collector skips local variables inside functions with return statements', 0),
(67, 'List `.append()` mutates the module namespace', 0),
(67, 'Default parameter values are evaluated once at function definition time and shared across calls', 1),
(68, 'Lists are mutable and unhashable (`__hash__ = None`)', 1),
(68, 'Dictionary keys must always be strings or integers', 0),
(68, 'Sets only store immutable tuples of length 2', 0),
(68, 'Lists do not implement `__eq__`', 0),
(69, '`@staticmethod` receives `self`; `@classmethod` receives `cls`', 0),
(69, '`@classmethod` receives `cls`; `@staticmethod` receives no implicit first argument', 1),
(69, 'Both receive `self` unless called on an instance', 0),
(69, '`@classmethod` receives the module object', 0),
(70, '`__init__` and `__del__`', 0),
(70, '`__iter__` and `__next__`', 0),
(70, '`__enter__` and `__exit__`', 1),
(70, '`__open__` and `__close__`', 0),
(71, '`True` and `True`', 0),
(71, '`False` and `True`', 0),
(71, '`False` and `False`', 0),
(71, '`True` and `False`', 1),
(72, '`tuple` and `dict`', 1),
(72, '`list` and `set`', 0),
(72, '`list` and `dict`', 0),
(72, '`tuple` and `list`', 0),
(73, '204 No Content', 0),
(73, '400 Bad Request (or 422 Unprocessable Entity)', 1),
(73, '403 Forbidden', 0),
(73, '503 Service Unavailable', 0),
(74, 'By generating SQLite CHECK constraints on every request', 0),
(74, 'By running static mypy checks before starting the server', 0),
(74, 'By enforcing runtime type hints, coercion, and structured error reporting', 1),
(74, 'By converting all fields into strings automatically', 0),
(75, 'Add an index on `careers.title`', 0),
(75, 'Wrap the `for` loop in an `async` coroutine', 0),
(75, 'Increase the database connection pool size to 50', 0),
(75, 'Use ORM eager loading (`selectinload`/`joinedload`) or a single SQL JOIN query', 1),
(76, 'It manages per-request setup/cleanup (`yield`) and lets tests swap dependencies cleanly', 1),
(76, 'It compiles Python functions into Cython extensions', 0),
(76, 'It caches all GET responses in Redis automatically', 0),
(76, 'It disables CORS preflight checks', 0),
(77, '401 Unauthorized', 0),
(77, '403 Forbidden', 1),
(77, '405 Method Not Allowed', 0),
(77, '409 Conflict', 0),
(78, '`OFFSET` is unsupported in SQLite and PostgreSQL', 0),
(78, 'Cursor pagination compresses JSON keys automatically', 0),
(78, 'High `OFFSET` scans and discards skipped rows, whereas keyset `WHERE id < ?` seeks directly via index', 1),
(78, 'Cursor pagination disables transaction isolation', 0),
(79, '`time.sleep()` only works in multi-threaded WSGI servers', 0),
(79, '`asyncio.sleep()` spawns a separate OS process', 0),
(79, '`time.sleep()` raises a RuntimeWarning inside coroutines', 0),
(79, '`time.sleep()` blocks the thread synchronously, whereas `await asyncio.sleep()` yields control to the event loop', 1),
(80, 'Safe automatic retries after network timeouts produce the exact same resource state', 1),
(80, 'Browsers block non-idempotent requests over HTTP', 0),
(80, 'SQLite locks tables unless requests are idempotent', 0),
(80, 'Idempotent routes do not require CSRF tokens', 0),
(81, '`how=''all''` drops the entire DataFrame if one NaN exists', 0),
(81, '`how=''any''` drops rows with >=1 NaN; `how=''all''` drops rows only if every value is NaN', 1),
(81, '`how=''any''` modifies `df` in-place by default', 0),
(81, 'Both behave identically unless `axis=1` is passed', 0),
(82, '`.transform()` sorts values descending while `.mean()` preserves order', 0),
(82, '`.mean()` ignores NaN values while `.transform()` propagates NaN', 0),
(82, '`.mean()` reduces to one row per group; `.transform(''mean'')` returns a Series aligned to the original rows', 1),
(82, '`.transform()` only works on integer columns', 0),
(83, '`indicator=True`', 0),
(83, '`suffixes=(''_x'', ''_y'')`', 0),
(83, '`sort=False`', 0),
(83, '`validate=''many_to_one''`', 1),
(84, 'It may mutate a temporary copy instead of the original DataFrame; `df.loc[mask, col]` should be used', 1),
(84, 'Boolean masks cannot be used inside square brackets', 0),
(84, 'String assignment requires `.astype(''category'')` first', 0),
(84, 'Chained indexing deletes unreferenced columns', 0),
(85, 'Both exclude the stop element', 0),
(85, '`.loc[''s1'':''s2'']` includes `''s2''`, whereas `.iloc[0:2]` excludes index `2`', 1),
(85, '`.iloc[0:2]` includes index `2`, whereas `.loc` excludes `''s2''`', 0),
(85, '`.loc` only accepts integer indices', 0),
(86, 'Raises a `ValueError` on `''N/A''`', 0),
(86, 'Replaces `''N/A''` with `0.0`', 0),
(86, 'Converts valid strings to floats and replaces `''N/A''` with `NaN`', 1),
(86, 'Drops the `''N/A''` row from the Series', 0),
(87, 'Yes, `NaN` is always counted first', 0),
(87, 'Yes, unless `normalize=True` is passed', 0),
(87, 'It raises a TypeError if `NaN` is present', 0),
(87, 'No, `NaN` is excluded unless `dropna=False` is specified', 1),
(88, 'The index must be a `DatetimeIndex` (or `PeriodIndex`/`TimedeltaIndex`)', 1),
(88, 'The index must be sorted in descending order', 0),
(88, 'All columns must be `float64` with no missing dates', 0),
(88, 'The DataFrame must have a MultiIndex', 0),
(89, 'Vertical column chart with 90-degree rotated labels', 0),
(89, 'Horizontal bar chart', 1),
(89, 'Multi-ring doughnut chart', 0),
(89, 'Stacked area chart', 0),
(90, 'Pie charts cannot render more than 3 colors', 0),
(90, 'Bar charts automatically sort categories alphabetically', 0),
(90, 'Human vision judges aligned length along a common baseline much more accurately than angles or areas', 1),
(90, 'Doughnut charts distort percentages logarithmically', 0),
(91, 'Add 100,000 to every latency data point', 0),
(91, 'Switch the chart type to a Radar chart', 0),
(91, 'Hide the Y-axis gridlines and numbers', 0),
(91, 'Separate the two metrics into distinct charts or small multiples with independent scales', 1),
(92, 'The 80% bar appears 5× taller than the 76% bar, visually exaggerating a small 4% difference', 1),
(92, 'Chart.js refuses to render bars below the minimum tick', 0),
(92, 'Negative gaps become invisible', 0),
(92, 'The X-axis labels shift to the top of the canvas', 0),
(93, 'Radar chart', 0),
(93, 'Box plot', 1),
(93, 'Pie chart', 0),
(93, 'Line chart', 0),
(94, 'Radar charts cannot plot values above 100', 0),
(94, 'Radar charts only work with 3 axes', 0),
(94, 'Changing the clockwise order of axes alters the polygon''s visual area without changing any data', 1),
(94, 'Tooltip hover events fail on overlapping polygons', 0),
(95, 'Use thick black gridlines behind every bar', 0),
(95, 'Add 3D drop shadows and gradient bevels to every chart slice', 0),
(95, 'Repeat exact data values in both the title, legend, and axis', 0),
(95, 'Keep gridlines subtle and muted so data marks carry the highest visual contrast', 1),
(96, 'It preserves legibility for color-blind readers and black-and-white PDF printouts', 1),
(96, 'Chart.js requires dashed borders on secondary datasets', 0),
(96, 'It reduces canvas GPU memory usage', 0),
(96, 'Solid lines cannot cross dashed lines in HTML5 Canvas', 0),
(97, 'Mean < Median < Mode', 0),
(97, 'Mode < Median < Mean', 1),
(97, 'Median < Mode < Mean', 0),
(97, 'Mean = Median = Mode', 0),
(98, 'Yes, `r ≈ 0` proves statistical independence', 0),
(98, 'Yes, unless the sample size is below 30', 0),
(98, 'No, because Pearson `r` only detects linear relationships and misses strong non-linear patterns', 1),
(98, 'No, because `r = 0.02` indicates a strong inverse curve', 0),
(99, 'The 0.08% lift is guaranteed to grow to 8% over time', 0),
(99, 'The p-value must be miscalculated because 0.08% cannot have p < 0.05', 0),
(99, 'We should fail to reject the null hypothesis because lift is under 1%', 0),
(99, 'The difference is statistically significant due to large sample size, but practically negligible', 1),
(100, 'Standard deviation is sensitive to extreme outliers, whereas IQR resists tail outliers', 1),
(100, 'Standard deviation cannot be computed on negative numbers', 0),
(100, 'IQR always equals half the range', 0),
(100, 'Median cannot be paired with variance mathematically', 0),
(101, 'Simpson''s Paradox', 0),
(101, 'Confounding variable (hidden third factor)', 1),
(101, 'Regression toward the mean', 0),
(101, 'Survivorship bias', 0),
(102, '16%', 0),
(102, '5%', 0),
(102, '2.5%', 1),
(102, '0.15%', 0),
(103, 'Sensitivity and specificity must sum to 200%', 0),
(103, 'False negatives outnumber true negatives', 0),
(103, 'The sample mean is skewed left', 0),
(103, 'Low prior prevalence causes false positives from the large healthy group to outnumber true positives', 1),
(104, 'Increases statistical power and reduces Type II error probability (β)', 1),
(104, 'Increases the Type I error rate (α) above 0.05', 0),
(104, 'Decreases statistical power because variance grows', 0),
(104, 'Leaves standard error unchanged', 0),
(105, 'Node''s test runner blocks socket connections during `node --test`', 0),
(105, 'External I/O makes tests slow, non-deterministic, and dependent on environment state', 1),
(105, 'SQLite databases cannot be opened inside test files', 0),
(105, 'Assertions only work on synchronous primitive values', 0),
(106, 'Stubs are used in frontend tests; mocks are only used in SQL tests', 0),
(106, 'Mocks return hardcoded data; stubs assert function call counts', 0),
(106, 'Stubs supply predetermined responses, while mocks verify interaction expectations (calls/arguments)', 1),
(106, 'There is no distinction in software testing literature', 0),
(107, 'Remove all existing tests for `calculateCareerReadiness`', 0),
(107, 'Add a console.log warning inside production code', 0),
(107, 'Skip the edge case using `test.skip()`', 0),
(107, 'Add a regression unit test asserting the exact output for the zero-weight edge case', 1),
(108, 'An early assertion failure aborts the test before later behaviors are checked, hiding root causes', 1),
(108, 'Test runners throw syntax errors when `assert` appears more than once', 0),
(108, 'Arrange blocks cannot initialize more than two variables', 0),
(108, 'Asynchronous functions cannot be awaited twice in one test', 0),
(109, '2005, 2015, 2025', 0),
(109, '1999, 2000, 2035, 2036', 1),
(109, '0, 2020, 9999', 0),
(109, '2000 and 2035 only', 0),
(110, 'Code coverage threshold', 0),
(110, 'Cyclomatic complexity limit', 0),
(110, 'Test isolation and state independence', 1),
(110, 'Mutational testing', 0),
(111, 'Statement coverage ignores `return` statements', 0),
(111, 'Division errors are caught silently by V8', 0),
(111, '100% statement coverage requires zero `if` statements', 0),
(111, 'Statement coverage does not guarantee full branch/condition combination coverage', 1),
(112, 'To verify the test accurately detects the missing feature and isn''t a false-positive test', 1),
(112, 'To warm up the Node.js JIT compiler before benchmarking', 0),
(112, 'To auto-generate the function signature in VS Code', 0),
(112, 'Because `assert.equal` requires one prior failure to initialize', 0);

-- 6. LEARNING RESOURCES (28 Curated Resources across all 14 skills)
INSERT OR IGNORE INTO learning_resources (skill_id, title, description, url, resource_type, difficulty, estimated_hours) VALUES
(1, 'MDN Web Docs: Semantic HTML5 & CSS Grid/Flexbox', 'Comprehensive reference and interactive guides on modern semantic markup and responsive layout systems.', 'https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout', 'Documentation', 'beginner', 6),
(1, 'Responsive Web Design Practice Labs', 'Hands-on exercises building mobile-first cards, navbars, and accessible forms.', 'https://web.dev/learn/css/', 'Practice', 'intermediate', 5),
(2, 'JavaScript.info: Modern ES6+ & Async Guide', 'Deep-dive tutorial covering closures, prototypes, promises, async/await, and event loop internals.', 'https://javascript.info/', 'Tutorial', 'intermediate', 10),
(2, 'MDN JavaScript Array & Promise Reference', 'Official documentation and examples for functional array transformations and concurrent promises.', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', 'Documentation', 'beginner', 4),
(3, 'React Official Documentation (Hooks & State)', 'Learn component composition, state immutability, useEffect lifecycles, and memoization patterns.', 'https://react.dev/learn', 'Documentation', 'intermediate', 12),
(3, 'Building Reusable React Dashboard Components', 'Guided course on custom hooks, context API, and chart integration in React.', 'https://react.dev/reference/react', 'Course', 'advanced', 8),
(4, 'Express.js Routing & Middleware Architecture', 'Official guide to modular Express routers, error-handling middleware, and REST conventions.', 'https://expressjs.com/en/guide/routing.html', 'Documentation', 'beginner', 6),
(4, 'Node.js Event Loop & Async Patterns', 'Deep dive into non-blocking I/O, streams, and structuring scalable REST services.', 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick', 'Tutorial', 'intermediate', 7),
(5, 'SQLite & Relational Schema Design Guide', 'Official documentation on foreign keys, composite indexing, transactions, and query planning.', 'https://www.sqlite.org/lang.html', 'Documentation', 'beginner', 6),
(5, 'SQLBolt Interactive Joins & Aggregation Exercises', 'Step-by-step SQL query drills covering INNER/LEFT JOIN, GROUP BY, and subqueries.', 'https://sqlbolt.com/', 'Practice', 'intermediate', 5),
(6, 'Pro Git Book: Branching & Reset Workflows', 'Complete reference for Git branching, rebasing, resolving conflicts, and undoing mistakes safely.', 'https://git-scm.com/book/en/v2', 'Documentation', 'beginner', 4),
(6, 'Learn Git Branching Interactive Sandbox', 'Visual exercises practicing cherry-pick, rebase, and collaborative feature-branch flows.', 'https://learngitbranching.js.org/', 'Practice', 'intermediate', 3),
(7, 'OWASP Top 10 & REST Security Cheat Sheet', 'Industry-standard defensive practices for password hashing, CSRF tokens, HttpOnly cookies, and SQLi prevention.', 'https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html', 'Documentation', 'intermediate', 6),
(7, 'Session Authentication & CSRF Hardening Lab', 'Practical walkthrough implementing bcrypt, secure cookies, and input validation in Express.', 'https://expressjs.com/en/advanced/best-practice-security.html', 'Tutorial', 'advanced', 5),
(8, 'Web.dev Responsive & Accessible UI Design', 'Practical principles for contrast ratios, typography scales, touch targets, and mobile-first grids.', 'https://web.dev/learn/design/', 'Course', 'beginner', 5),
(8, 'Refactoring UI: Visual Hierarchy Practice', 'Exercises improving dashboard spacing, card contrast, and form error UX.', 'https://www.w3.org/WAI/WCAG21/quickref/', 'Practice', 'intermediate', 4),
(9, 'Python Official Tutorial: Data Structures & OOP', 'Master list/generator expressions, classes, dunder methods, and clean exception handling.', 'https://docs.python.org/3/tutorial/', 'Documentation', 'beginner', 8),
(9, 'Fluent Python Patterns: Generators & Decorators', 'Intermediate exercises writing memory-efficient iterators and clean object-oriented modules.', 'https://docs.python.org/3/howto/functional.html', 'Tutorial', 'intermediate', 9),
(10, 'REST API Design & Schema Validation in Python', 'Structured tutorial on building validated HTTP endpoints, status codes, and ORM query optimization.', 'https://fastapi.tiangolo.com/tutorial/', 'Tutorial', 'intermediate', 8),
(10, 'SQLAlchemy Eager Loading & N+1 Prevention', 'Documentation and drills eliminating N+1 database bottlenecks in Python backends.', 'https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html', 'Documentation', 'advanced', 6),
(11, 'Pandas User Guide: Cleaning, Grouping & Merging', 'Official guide to handling missing values, groupby aggregations, and validated table merges.', 'https://pandas.pydata.org/docs/user_guide/index.html', 'Documentation', 'beginner', 8),
(11, 'Exploratory Data Analysis Practice Datasets', 'Hands-on exercises transforming messy CSV exports into clean analytical summaries.', 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html', 'Practice', 'intermediate', 7),
(12, 'Chart.js & Data Storytelling Fundamentals', 'Best practices for choosing line, bar, radar, and doughnut charts with honest axis scaling.', 'https://www.chartjs.org/docs/latest/', 'Documentation', 'beginner', 4),
(12, 'From Data to Viz: Chart Selection Guide', 'Visual decision framework and critique exercises for executive dashboards.', 'https://www.data-to-viz.com/', 'Tutorial', 'intermediate', 4),
(13, 'Think Stats: Descriptive Statistics & Hypothesis Testing', 'Applied probability, distributions, correlation, and A/B test interpretation for analysts.', 'https://greenteapress.com/wp/think-stats-2e/', 'Course', 'intermediate', 10),
(13, 'Statistical Significance vs Practical Impact Drills', 'Practice problems interpreting p-values, confidence intervals, and outliers.', 'https://www.khanacademy.org/math/statistics-probability', 'Practice', 'beginner', 6),
(14, 'Node.js Built-in Test Runner & Unit Testing Guide', 'Official documentation on writing fast unit tests, assertions, and mocking dependencies.', 'https://nodejs.org/api/test.html', 'Documentation', 'beginner', 4),
(14, 'Test-Driven Development & Regression Suite Practice', 'Practical exercises isolating business logic and preventing calculation regressions.', 'https://martinfowler.com/bliki/UnitTest.html', 'Practice', 'intermediate', 5);
