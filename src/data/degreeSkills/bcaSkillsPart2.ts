import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BCA_SEMESTERS_4_TO_6: DegreeSemesterEntry[] = [
  {
    semesterNumber: 4,
    semesterLabel: 'Semester 4',
    subtitle: 'Full-Stack & ML Engineering: React UI, Node/FastAPI Backend, Machine Learning, OS/Networking, Software Testing & SQL Tuning',
    modules: [
      buildCompactCourse({
        id: 'bca_s4_react',
        title: 'React Component Engineering & Hooks',
        category: 'Frontend Engineering',
        description: 'Build interactive single-page web apps using React functional components, `useState`, `useEffect`, custom hooks & routing.',
        iconName: 'Layout',
        tools: ['React + Vite', 'TypeScript', 'Tailwind CSS'],
        whereUsed: ['Frontend Startups', 'SaaS Dashboards', 'Full-Stack Capstones'],
        englishChannel: 'Web Dev Simplified / Net Ninja',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'React JS Hooks useState useEffect Tutorial Chai aur Code CodeWithHarry',
        lessonIds: ['bca_s4_re1', 'bca_s4_re2', 'bca_s4_re3'],
        lessonTitles: [
          'Components, Props, State (`useState`) & Controlled Forms in React',
          'Side Effects (`useEffect`), Cleanup Guards & Fetching Backend APIs',
          'Lifting State Up, Custom Hooks & Component Composition Architecture'
        ],
        summaries: [
          'Think in declarative UI (`UI = f(state)`) with clean typed Props and controlled inputs.',
          'Sync React state safely with APIs using `useEffect` dependency arrays and AbortController cleanup.',
          'Extract reusable logic into `useDebounce` / `useFetch` hooks and avoid prop-drilling messes.'
        ],
        concepts: [
          'In React, you never manually manipulate DOM nodes like `document.getElementById().innerText`—you update State (`setItems(...)`) and React reconciles UI automatically!',
          'Always pass unique stable IDs (`key={item.id}`) rather than array indices (`key={idx}`) in dynamic lists so React tracks reorders and deletes accurately.',
          'Use `useEffect` cleanup (`return () => controller.abort()`) so stale fast clicks never overwrite newer search results.'
        ],
        whyImportant: 'React is the dominant web frontend framework across Indian & global software hiring.',
        codeOrFormula: [
          'const [query, setQuery] = useState("");\nconst filtered = items.filter(x => x.title.toLowerCase().includes(query.toLowerCase()));',
          'useEffect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(...);\n  return () => ctrl.abort();\n}, [url]);',
          '{courses.map(c => <CourseCard key={c.id} course={c} onSelect={handleSelect} />)}'
        ],
        keyTerms: [
          ['Declarative State', 'Updating state triggers clean UI re-renders automatically instead of imperative DOM edits.'],
          ['Stable List `key`', 'Unique immutable ID (`item.id`) allowing React to match list items cleanly across updates.'],
          ['Dependency Array', 'Second argument `[id]` telling `useEffect` exactly when to re-run side effects.'],
          ['Derived State', 'Computing `filteredItems` inline during render instead of storing redundant duplicate state.']
        ],
        branches: [
          ['React Core', ['JSX & Typed Props', 'useState Immutable', 'Controlled Inputs']],
          ['Effects & APIs', ['Dependency Arrays', 'AbortController', 'Loading/Error UI']],
          ['List & Perf', ['Unique Stable Keys', 'Derived State', 'useMemo Basics']],
          ['Architecture', ['Lifting State', 'Custom Hooks', 'Clean Folder Tree']]
        ],
        realLife: [
          'Building a real-time Course Search & Filter UI using derived state instead of buggy duplicate `filteredCourses` state.',
          'Preventing race-condition stale search results when a user types `"React"` fast using `AbortController`.',
          'Extracting `useLocalStorage` so student bookmarks persist cleanly across browser reloads.'
        ],
        mistakes: [
          'Storing derived values (like `filteredList`) in a second `useState` and forgetting to sync it!',
          'Mutating state arrays with `items.push(x); setItems(items);` (same object reference -> React skips re-render!).'
        ],
        practicalGoals: [
          'Build a Controlled Student Feedback Form with instant inline validation.',
          'Implement an API Search Box with `useEffect`, loading spinner, error banner, and `AbortController`.',
          'Create a reusable `useLocalStorage` custom hook syncing bookmarks cleanly.'
        ],
        expectedOutputs: [
          'Controlled Form with Validation',
          'Race-Safe API Search Component',
          'Reusable Custom Hook Demo'
        ],
        quizzes: [
          { q: 'Why does `items.push(newItem); setItems(items);` fail to re-render a React component?', opts: ['Object/Array reference stayed identical, so React shallow equality thinks state did not change; use `setItems([...items, newItem])`', 'React bans arrays', 'Push deletes items', 'CSS blocks renders'], ans: 'A', exp: 'Immutable updates create a fresh reference signaling React to re-render.', hint: 'Immutable array spread.', lvl: 'Beginner' },
          { q: 'Why avoid `key={index}` when rendering a list where items can be inserted, deleted, or reordered?', opts: ['Shifting array indices causes React to mix up component internal state/inputs across rows; use `key={item.id}`', 'Indices fail compile', 'React only allows strings', 'Slows CSS'], ans: 'A', exp: 'Stable unique IDs preserve exact component identity across list changes.', hint: 'Stable element identity.', lvl: 'Beginner' },
          { q: 'What is "Derived State" in React?', opts: ['Computing `total = items.reduce(...)` or `filtered = items.filter(...)` directly during render instead of duplicating in `useState`', 'Data from localStorage', 'Backend SQL', 'Prop drilling'], ans: 'A', exp: 'Deriving during render eliminates state-sync bugs completely.', hint: 'Single source of truth.', lvl: 'Beginner' },
          { q: 'What happens if you call `setCount(count + 1)` inside `useEffect(() => { ... })` with NO dependency array?', opts: ['Runs after every render -> triggers an infinite render loop!', 'Runs once on mount', 'Never runs', 'Compiles C++'], ans: 'A', exp: 'Missing dependency array executes on every render; updating state causes endless looping.', hint: 'Infinite effect loop.', lvl: 'Intermediate' },
          { q: 'How does returning `() => controller.abort()` inside `useEffect` protect a live search box?', opts: ['Cancels slow earlier requests if search query changes or component unmounts before response arrives', 'Deletes Chrome history', 'Turns off Wi-Fi', 'Clears database'], ans: 'A', exp: 'Aborting superseded requests prevents out-of-order stale UI overwrites.', hint: 'Cancel stale async race.', lvl: 'Intermediate' },
          { q: 'Why prefer functional updates `setCount(prev => prev + 1)` when incrementing state twice in one event or inside async callbacks?', opts: ['Guarantees operating on latest queued state instead of stale closure `count` snapshots', 'Doubles speed', 'Resets count to zero', 'Skips JSX'], ans: 'A', exp: 'Functional updater reads the newest queued state reliably.', hint: 'Avoid stale state closures.', lvl: 'Intermediate' },
          { q: 'When should you create a Custom Hook (`useDebounce` / `useFetch`)?', opts: ['When sharing stateful hook logic cleanly across multiple components without duplicating `useEffect`/`useState` code', 'For every pure math helper like `sum(a,b)`', 'To replace CSS', 'Only in Node.js'], ans: 'A', exp: 'Custom hooks reuse stateful React behaviors; pure utilities stay plain JS functions.', hint: 'Reusable stateful behavior.', lvl: 'Advanced' },
          { q: 'Why does React StrictMode intentionally run component renders and `useEffect` mount/cleanup twice in development?', opts: ['Surfaces missing effect cleanups and impure render bugs early before production', 'Browser bug', 'Production runs twice too', 'Doubles bundle size'], ans: 'A', exp: 'StrictMode stress-tests effect idempotency and cleanup symmetry during dev.', hint: 'Catch uncleaned effects in dev.', lvl: 'Advanced' },
          { q: 'Which pattern solves moderate Prop Drilling without blindly throwing global Redux at everything?', opts: ['Component composition (`children` props) or scoped React Context for shared auth/theme state', 'Global `window.myVar` everywhere', 'Copy-pasting 10 components', 'Disabling TypeScript'], ans: 'A', exp: 'Composition (`children`) and Context handle shared data cleanly with minimal overhead.', hint: 'Composition & Context.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s4_backend',
        title: 'Backend Engineering (Node/Express & FastAPI)',
        category: 'Backend Engineering',
        description: 'Build structured backend servers: middleware, environment config, database persistence, validation & error handlers.',
        iconName: 'Server',
        tools: ['Node.js + Express / Python FastAPI', 'SQLite / Postgres'],
        whereUsed: ['Backend API Teams', 'Full-Stack Web Apps', 'SaaS Products'],
        englishChannel: 'Traversy Media / ArjanCodes',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'Node Express Backend Middleware Validation Tutorial Chai aur Code',
        lessonIds: ['bca_s4_be1', 'bca_s4_be2', 'bca_s4_be3'],
        lessonTitles: [
          'Backend Architecture: Routes -> Controllers -> Services -> Database Layer',
          'Express Middleware Pipeline, Request Validation & Centralized Error Handling',
          'Connecting Persistent SQL Databases with Parameterized Queries & `.env` Config'
        ],
        summaries: [
          'Separate HTTP route handling from business logic and raw SQL persistence cleanly.',
          'Validate every incoming payload centrally and catch async errors cleanly in one error middleware.',
          'Persist real data in PostgreSQL/SQLite using strict parameterized bindings and `.env` startup checks.'
        ],
        concepts: [
          'Dumping 500 lines of SQL, validation, and HTML inside one `app.post()` route creates unmaintainable spaghetti—layered Route -> Service -> DB keeps code clean and testable.',
          'Never trust frontend JavaScript validation alone; anyone can fire raw `curl` POST requests directly at your backend!',
          'Always fail fast on startup if critical environment variables (like `DATABASE_URL` or `JWT_SECRET`) are missing.'
        ],
        whyImportant: 'Turns frontend-only builders into real full-stack engineers capable of shipping persistent software.',
        codeOrFormula: [
          '// Parameterized SQLite/Postgres insert (Zero SQLi):\ndb.prepare("INSERT INTO tasks (title, user_id) VALUES (?, ?)").run(title, req.userId);',
          '// Centralized Express error middleware:\napp.use((err, req, res, next) => {\n  console.error(err);\n  res.status(err.status || 500).json({ error: err.publicMsg || "Server error" });\n});',
          '// Express route validation:\nconst parsed = CreateTaskSchema.safeParse(req.body);\nif (!parsed.success) return res.status(400).json({ issues: parsed.error.issues });'
        ],
        keyTerms: [
          ['Middleware', 'Functions executing sequentially on incoming HTTP requests (`auth`, `logging`, `cors`, `error`).'],
          ['Parameterized Query', 'Separating SQL structure from user data bindings (`?` / `$1`) to block SQL Injection completely.'],
          ['Schema Validation', 'Runtime checks (e.g., Zod / Pydantic) ensuring request JSON matches required types & bounds.'],
          ['Fail-Fast Env Check', 'Validating required `process.env` secrets on boot before accepting HTTP traffic.']
        ],
        branches: [
          ['Clean Layers', ['Routes & Routers', 'Service Business Logic', 'DB Repository']],
          ['Middleware Flow', ['JSON Body Limit', 'CORS & Rate Limit', 'Central Error Handler']],
          ['Data Safety', ['Zod / Pydantic', 'Parameterized SQL', 'Never Trust Client']],
          ['Config & Ops', ['.env Separation', 'Graceful Shutdown', 'Health /api/health']]
        ],
        realLife: [
          'Rejecting negative quantity `-5` order payloads on the server even though the frontend slider starts at `1`.',
          'Setting `express.json({ limit: "1mb" })` so a malicious 100MB payload cannot crash server RAM.',
          'Separating Express `app` setup from `app.listen()` so automated integration tests can hit routes cleanly.'
        ],
        mistakes: [
          'Trusting `req.body.userId` supplied by client JSON instead of reading verified `req.user.id` from server auth!',
          'Catching errors inside an async route without passing `next(err)` (requests hang forever timing out!).'
        ],
        practicalGoals: [
          'Structure a clean modular Express/FastAPI app with separate routes, validation, and DB helper files.',
          'Implement Zod/Pydantic request validation and a centralized JSON error handler.',
          'Wire real SQLite/Postgres CRUD persistence using strictly parameterized `?`/`$1` queries.'
        ],
        expectedOutputs: [
          'Layered Backend API Folder Structure',
          'Validated Routes + Central Error Middleware',
          'SQL-Backed Parameterized CRUD API'
        ],
        quizzes: [
          { q: 'Why MUST backend APIs validate request payloads even when the React frontend already has HTML/JS form validation?', opts: ['Attackers or scripts can bypass frontend UI completely using `curl`/Postman and send raw malicious JSON directly to the API', 'React deletes validation on Tuesdays', 'Browsers do not check types', 'DB runs JavaScript'], ans: 'A', exp: 'Client-side checks improve UX only; security and data integrity belong on the server.', hint: 'Client UI is easily bypassed.', lvl: 'Beginner' },
          { q: 'What security risk arises if a backend checks `const userId = req.body.userId` when creating or deleting a private note?', opts: ['IDOR / spoofing: any logged-in attacker can change `body.userId` to another student ID!', 'Runs faster', 'SQLite crashes', 'JSON shrinks'], ans: 'A', exp: 'Always derive acting identity strictly from verified server auth (`req.user.id`), never untrusted body fields.', hint: 'Insecure Direct Object Reference.', lvl: 'Beginner' },
          { q: 'How do Parameterized Queries (`WHERE id = ?`) completely neutralize SQL Injection?', opts: ['Database compiles SQL syntax first and treats bound parameter values strictly as inert data, never executable SQL code', 'Strips vowels', 'Encrypts HTML', 'Blocks numbers'], ans: 'A', exp: 'Separating query structure from bound data prevents malicious quotes (`\' OR 1=1`) from altering SQL logic.', hint: 'Code vs data separation.', lvl: 'Beginner' },
          { q: 'In Express, why place the 4-argument Error Middleware `(err, req, res, next)` LAST after all route handlers?', opts: ['Express routes matching earlier pass uncaught/forwarded errors down the chain to the final error handler', 'First middleware crashes Node', '4 args run on port 80', 'CSS requires it'], ans: 'A', exp: 'Error middleware catches errors forwarded via `next(err)` from preceding routes.', hint: 'Middleware pipeline order.', lvl: 'Intermediate' },
          { q: 'What happens if an `async` Express route throws without `try/catch` (in Express 4)?', opts: ['Unhandled rejection hangs client request waiting until timeout or crashes server unless passed to `next(err)`', 'Auto-returns 404', 'Retries cleanly', 'Fixes SQL'], ans: 'A', exp: 'Express 4 requires catching async errors and calling `next(err)` (or Express 5 / wrapper).', hint: 'Forward async rejections.', lvl: 'Intermediate' },
          { q: 'Why pass `express.json({ limit: "1mb" })` instead of unlimited JSON body parsing?', opts: ['Protects server RAM against Denial-of-Service attacks sending multi-hundred-MB payloads', 'Converts JSON to XML', 'Makes numbers bold', 'Speeds up CSS'], ans: 'A', exp: 'Bounded request sizes prevent memory exhaustion DoS.', hint: 'Payload DoS protection.', lvl: 'Intermediate' },
          { q: 'How does separating `createApp()` from `server.listen(3000)` help backend testing?', opts: ['Supertest/test suites can import `createApp()` directly in memory without binding conflicting OS network ports', 'Removes `.env`', 'Disables SQL', 'Needs 2 servers'], ans: 'A', exp: 'Separating app wiring from port listening enables fast, isolated integration tests.', hint: 'Testability without port locks.', lvl: 'Advanced' },
          { q: 'Why include a lightweight `GET /api/health` endpoint checking database connectivity?', opts: ['Load balancers, Docker, and cloud monitors verify service liveness cleanly before routing live user traffic', 'Prints student marks', 'Clears cache', 'Creates passwords'], ans: 'A', exp: 'Health probes support automated uptime monitoring and zero-downtime restarts.', hint: 'Orchestration health checks.', lvl: 'Advanced' },
          { q: 'What does `graceful shutdown` on `SIGTERM` / `SIGINT` prevent during server restarts or deployments?', opts: ['Drains in-flight requests and closes database connection pools cleanly instead of dropping active user writes mid-flight', 'Deletes database', 'Formats hard disk', 'Ignores Ctrl+C'], ans: 'A', exp: 'Closing HTTP servers and DB pools gracefully protects in-flight requests during deploys.', hint: 'Safe deploy drain.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y2_ml',
        title: 'Machine Learning & Scikit-Learn',
        category: 'Artificial Intelligence',
        description: 'Build supervised regression & classification models cleanly: train/test split, pipelines, feature scaling & honest metrics.',
        iconName: 'Cpu',
        tools: ['Python', 'Scikit-Learn', 'Pandas'],
        whereUsed: ['ML Engineer Prep', 'Predictive Analytics', 'Recommendation Systems'],
        englishChannel: 'StatQuest / Krish Naik',
        hindiChannel: 'Krish Naik / CampusX',
        searchTopic: 'Scikit Learn Machine Learning Pipeline Krish Naik CampusX',
        lessonIds: ['deg_bca_y2_ml1', 'deg_bca_y2_ml2', 'deg_bca_y2_ml3'],
        lessonTitles: [
          'Supervised ML Core: Train/Validation/Test Split & Preventing Data Leakage',
          'Linear/Logistic Regression, Decision Trees & Scikit-Learn `Pipeline`',
          'Honest Evaluation Metrics: Precision, Recall, F1, ROC-AUC & RMSE'
        ],
        summaries: [
          'Split data BEFORE scaling or encoding so test set statistics never leak into model training.',
          'Bundle preprocessing (`StandardScaler`, `OneHotEncoder`) inside clean `scikit-learn` `Pipeline` objects.',
          'Stop trusting raw Accuracy on imbalanced data—evaluate F1, Precision/Recall, and RMSE properly.'
        ],
        concepts: [
          'Fitting `StandardScaler().fit(X)` on the *entire* dataset before `train_test_split()` leaks future test mean/std into training—always use `sklearn.pipeline.Pipeline` after splitting!',
          'If 99% of credit card transactions are legitimate, a dumb model predicting "Legit Always" scores 99% Accuracy while catching ZERO fraud—Precision & Recall expose that immediately.',
          'Simple baselines (Logistic Regression / Ridge) must be benchmarked BEFORE complex models.'
        ],
        whyImportant: 'Moves ML from toy notebook copy-paste into leak-free, honest predictive modeling.',
        codeOrFormula: [
          'X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)',
          'pipe = Pipeline([("prep", ColumnTransformer(...)), ("clf", LogisticRegression())])\npipe.fit(X_train, y_train)',
          'F1 = 2 * (Precision * Recall) / (Precision + Recall)\nRMSE = sqrt(mean((y_true - y_pred)**2))'
        ],
        keyTerms: [
          ['Data Leakage', 'Using information from test/future rows during training/scaling, inflating fake offline scores.'],
          ['`Pipeline`', 'Scikit-learn wrapper chaining preprocessing and estimators cleanly to fit only on training folds.'],
          ['Overfitting', 'Model memorizes training noise tightly yet fails on unseen validation/test examples.'],
          ['Precision vs Recall', 'Of predicted positives how many were right (Precision) vs of real positives how many were caught (Recall).']
        ],
        branches: [
          ['Leak-Free Setup', ['train_test_split', 'stratify=y', 'Cross-Validation']],
          ['Algorithms', ['Linear & Ridge', 'Logistic & Trees', 'Random Forest']],
          ['Pipelines', ['ColumnTransformer', 'OneHotEncoder', 'SimpleImputer']],
          ['Evaluation', ['Confusion Matrix', 'Precision/Recall/F1', 'RMSE & MAE']]
        ],
        realLife: [
          'Predicting Student Placement or Churn risk cleanly without leaking post-graduation features.',
          'Catching rare 2% payment fraud using Stratified K-Fold CV and Recall/PR-AUC instead of raw Accuracy.',
          'Exporting one unified `joblib` Scikit-Learn Pipeline for reliable backend inference.'
        ],
        mistakes: [
          'Calling `scaler.fit_transform(X)` before `train_test_split` (classic data leakage!).',
          'Evaluating a 98%-vs-2% imbalanced classifier purely on `accuracy_score`.'
        ],
        practicalGoals: [
          'Build a leak-free `ColumnTransformer + Pipeline` handling numeric scaling + categorical encoding.',
          'Compare Logistic Regression vs Random Forest via 5-fold Stratified Cross-Validation.',
          'Diagnose a Confusion Matrix & Precision/Recall trade-off for a real imbalanced dataset.'
        ],
        expectedOutputs: [
          'Leak-Free Scikit-Learn Pipeline',
          '5-Fold Model Comparison Table',
          'Confusion Matrix & F1 Evaluation Report'
        ],
        quizzes: [
          { q: 'Why MUST `train_test_split` happen BEFORE fitting `StandardScaler` or `SimpleImputer`?', opts: ['Fitting on all data leaks test set mean/median statistics into training, producing falsely optimistic accuracy', 'Scikit-learn forbids floats in test set', 'Test sets cannot have columns', 'Saves disk space'], ans: 'A', exp: 'Preprocessing transformers must learn parameters strictly from `X_train` only.', hint: 'Prevent train-test leakage.', lvl: 'Beginner' },
          { q: 'A disease screening test on 1,000 patients (990 healthy, 10 sick) predicts "Healthy" for everyone. Accuracy is 99%. What metric exposes its failure immediately?', opts: ['Recall for the sick class = 0% (0 out of 10 sick patients detected)', 'File size', 'Training seconds', 'Feature count'], ans: 'A', exp: 'Accuracy hides minority-class collapse; Recall exposes missed true positives.', hint: 'Class-imbalance metric.', lvl: 'Beginner' },
          { q: 'Why wrap preprocessing + model inside a `sklearn.pipeline.Pipeline`?', opts: ['Guarantees identical leak-free transformations during cross-validation folds and production inference', 'Draws bar charts', 'Converts Python to C', 'Skips missing values'], ans: 'A', exp: 'Pipelines prevent training-serving skew and CV leakage automatically.', hint: 'Consistent leak-free workflow.', lvl: 'Beginner' },
          { q: 'When training accuracy is 99.8% while unseen validation accuracy drops to 64%, what is occurring?', opts: ['Severe Overfitting (high variance—memorizing training noise)', 'Underfitting', 'Too much test data', 'Perfect generalization'], ans: 'A', exp: 'Large train-vs-validation gap indicates overfitting.', hint: 'Memorization vs generalization.', lvl: 'Intermediate' },
          { q: 'Why pass `stratify=y` inside `train_test_split` on classification tasks?', opts: ['Preserves exact class proportions across both train and test splits', 'Sorts rows A-Z', 'Deletes minority rows', 'Normalizes weights'], ans: 'A', exp: 'Stratified splitting ensures rare minority classes are fairly represented in both sets.', hint: 'Balanced class proportions.', lvl: 'Intermediate' },
          { q: 'What problem does adding `handle_unknown="ignore"` to `OneHotEncoder` prevent in production?', opts: ['Prevents crashing if a brand-new unseen city/category arrives in future test/live inputs', 'Ignores target `y`', 'Deletes missing rows', 'Converts numbers to text'], ans: 'A', exp: 'Live inference often encounters categories absent from training splits.', hint: 'Unseen production categories.', lvl: 'Intermediate' },
          { q: 'Suppose predicting House Prices in Lakhs: RMSE is heavily larger than MAE. What does that reveal?', opts: ['A few large outlier prediction errors exist because RMSE squares errors before averaging', 'Dataset has zero errors', 'MAE ignores signs', 'Units changed'], ans: 'A', exp: 'Squaring errors amplifies big mistakes disproportionately in RMSE.', hint: 'Squared error sensitivity.', lvl: 'Advanced' },
          { q: 'Why NEVER inspect or tune hyperparameters repeatedly directly against your final held-out Test Set?', opts: ['Tuning on Test turns it into training signal, invalidating an honest unbiased final estimate; use K-Fold Validation instead', 'Test sets freeze Python', 'RAM overflows', 'GridSearch fails'], ans: 'A', exp: 'Keep final test split untouched until model selection finishes.', hint: 'Honest final benchmark.', lvl: 'Advanced' },
          { q: 'In a Medical Cancer Screener where missing a sick patient is catastrophic, which tuning trade-off fits best?', opts: ['Prioritize High Recall (even accepting slightly lower Precision / extra follow-up tests)', 'Maximize Accuracy only', 'Always predict negative', 'Use threshold 0.99'], ans: 'A', exp: 'Decision thresholds shift Precision/Recall to match asymmetric real-world cost.', hint: 'Minimize false negatives.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s4_os_net',
        title: 'Computer Networks, HTTP/DNS & Concurrency',
        category: 'Computer Science',
        description: 'Understand TCP vs UDP, DNS resolution, HTTPS/TLS handshakes, HTTP/2 & OS concurrency/locks.',
        iconName: 'Network',
        tools: ['`curl -v` / `dig` / Wireshark', 'Browser Network Panel'],
        whereUsed: ['Backend Performance', 'Cloud Infrastructure', 'DevOps & SRE'],
        englishChannel: 'Hussein Nasser / NetworkChuck',
        hindiChannel: 'Gate Smashers / Love Babbar',
        searchTopic: 'Computer Networks TCP IP DNS HTTPS Interview Gate Smashers',
        lessonIds: ['bca_s4_on1', 'bca_s4_on2', 'bca_s4_on3'],
        lessonTitles: [
          'What Happens When You Type a URL: DNS, TCP 3-Way Handshake & TLS',
          'TCP vs UDP, HTTP/HTTPS Ports, WebSockets & Latency Debugging',
          'Concurrency Pitfalls: Race Conditions, Mutex Locks & Async I/O Event Loops'
        ],
        summaries: [
          'Trace end-to-end DNS -> TCP SYN/SYN-ACK/ACK -> TLS certificate verification -> HTTP response.',
          'Contrast reliable ordered TCP against low-latency UDP, plus inspecting DNS/latency via `curl -v`.',
          'Understand why concurrent writes corrupt shared counters without locks or atomic DB operations.'
        ],
        concepts: [
          'Every tech interviewer asks: "What happens when you type `google.com` and hit Enter?"—knowing DNS -> TCP -> TLS -> HTTP -> Browser Render puts you ahead instantly.',
          'TCP guarantees ordered delivery with retransmissions (ideal for web pages & payments); UDP skips handshakes for ultra-low latency (ideal for live voice/video/gaming).',
          'A Race Condition happens when two parallel requests both read `seats = 1`, both think 1 seat is left, and both sell the exact same seat!'
        ],
        whyImportant: 'Networking + concurrency mastery unlocks backend scalability debugging and top technical interviews.',
        codeOrFormula: [
          'DNS Lookup -> IP -> TCP (SYN -> SYN-ACK -> ACK) -> TLS Handshake -> HTTP GET /',
          'Standard Ports: HTTP 80 | HTTPS 443 | SSH 22 | Postgres 5432 | DNS 53',
          'curl -w "dns:%{time_namelookup} tcp:%{time_connect} ttfb:%{time_starttransfer}\\n" -o /dev/null -s https://example.com'
        ],
        keyTerms: [
          ['DNS Resolution', 'Translates human domains (`api.app.com`) into routable IP addresses via hierarchical caching.'],
          ['TCP 3-Way Handshake', 'SYN -> SYN-ACK -> ACK negotiation establishing reliable ordered byte streams.'],
          ['TLS / HTTPS', 'Cryptographic handshake verifying server identity via certificates and encrypting traffic in transit.'],
          ['Race Condition', 'Bug where final shared state depends unpredictably on concurrent execution interleaving.']
        ],
        branches: [
          ['URL Lifecycle', ['DNS Cache/Lookup', 'TCP Handshake', 'TLS Encryption']],
          ['Protocols', ['TCP vs UDP', 'Ports & Sockets', 'WebSockets vs HTTP']],
          ['Diagnostics', ['curl -v Timing', 'TTFB Latency', 'DNS dig/nslookup']],
          ['Concurrency', ['Race Conditions', 'Mutex / DB Locks', 'Node Event Loop']]
        ],
        realLife: [
          'Using `curl -w` timing flags to prove slowness came from backend TTFB (2.4s) rather than DNS (0.01s).',
          'Explaining why video calls use UDP (occasional dropped frame > waiting 2 seconds to retransmit old audio!).',
          'Fixing a ticket double-booking race condition using an atomic DB `UPDATE seats = seats - 1 WHERE seats > 0`.'
        ],
        mistakes: [
          'Assuming HTTPS hides which domain you visit (TLS encrypts HTTP paths/payloads, while DNS/SNI domain names remain visible!).',
          'Blocking the single-threaded Node.js Event Loop with giant synchronous CPU loops.'
        ],
        practicalGoals: [
          'Trace DNS, IP, TLS handshake, and HTTP headers live using `curl -v` on a public URL.',
          'Measure DNS vs TCP vs TLS vs TTFB timing breakdown on two websites.',
          'Demonstrate a concurrent counter Race Condition in code and fix it cleanly with a lock/atomic op.'
        ],
        expectedOutputs: [
          'Annotated curl -v Network Trace',
          'Latency Breakdown Table (DNS/TCP/TTFB)',
          'Fixed Concurrency Race Demo'
        ],
        quizzes: [
          { q: 'What is the exact sequence of the TCP 3-Way Handshake before sending HTTP bytes?', opts: ['GET -> POST -> OK', 'SYN -> SYN-ACK -> ACK', 'DNS -> TLS -> FIN', 'PING -> PONG -> SEND'], ans: 'B', exp: 'Client sends SYN, server replies SYN-ACK, client confirms ACK.', hint: 'Synchronize & Acknowledge.', lvl: 'Beginner' },
          { q: 'Why do live multiplayer games and Zoom audio prefer UDP over TCP?', opts: ['UDP avoids head-of-line retransmission stalls where waiting for one lost packet freezes live audio/video', 'UDP encrypts everything natively', 'TCP does not work over Wi-Fi', 'UDP has zero packet drops'], ans: 'A', exp: 'Real-time media values low-latency continuity over guaranteed stale-packet retransmission.', hint: 'Low-latency real-time flow.', lvl: 'Beginner' },
          { q: 'Which standard TCP port does encrypted HTTPS traffic use by default?', opts: ['80', '22', '443', '3306'], ans: 'C', exp: 'Port 443 serves HTTPS (TLS), while 80 serves plain HTTP.', hint: 'Default TLS web port.', lvl: 'Beginner' },
          { q: 'What does TLS (HTTPS) encrypt and guarantee?', opts: ['Confidentiality & Integrity of HTTP URLs/headers/bodies in transit + server certificate identity verification', 'Makes server SQL faster', 'Protects against client bugs', 'Stops phishing sites from buying domains'], ans: 'A', exp: 'TLS prevents eavesdropping/tampering on public Wi-Fi and verifies server certificate authority.', hint: 'Encryption + identity in transit.', lvl: 'Intermediate' },
          { q: 'Two concurrent API requests both read `stock = 1`, check `if stock >= 1`, and decrement to 0 simultaneously. What bug occurred?', opts: ['Check-Then-Act Race Condition overselling inventory to -1', 'DNS failure', 'SSL expiry', 'Syntax error'], ans: 'A', exp: 'Non-atomic read-modify-write interleaving causes classic oversell race bugs.', hint: 'Concurrent read-modify-write race.', lvl: 'Intermediate' },
          { q: 'How do you fix that inventory oversell race cleanly inside PostgreSQL/SQLite?', opts: ['Single atomic `UPDATE items SET stock = stock - 1 WHERE id = ? AND stock >= 1` checking affected row count', 'Add 500ms sleep in JS', 'Hide Buy button in CSS', 'Check in localStorage'], ans: 'A', exp: 'Atomic conditional SQL update serializes cleanly inside the DB engine.', hint: 'Atomic DB update.', lvl: 'Intermediate' },
          { q: 'Why does running a 5-second synchronous `while` loop on Node.js freeze EVERY other connected user on that server?', opts: ['Node runs JS handlers on a single Event Loop thread—blocking CPU starves all concurrent requests', 'Node only allows 1 user per day', 'RAM vanishes', 'TCP shuts down'], ans: 'A', exp: 'Offload heavy CPU computation to worker threads/queues so the Event Loop stays responsive.', hint: 'Single-threaded Event Loop block.', lvl: 'Advanced' },
          { q: 'When `curl -w` shows `time_namelookup = 0.01s`, `time_connect = 0.03s`, and `time_starttransfer (TTFB) = 3.2s`, where is the bottleneck?', opts: ['Slow server backend/database query generation before sending first byte', 'Client DNS ISP slow', 'Cable broken', 'Browser CSS slow'], ans: 'A', exp: 'Large gap before TTFB indicates backend computation or DB query latency.', hint: 'Time-To-First-Byte bottleneck.', lvl: 'Advanced' },
          { q: 'What problem did WebSockets solve compared to naive HTTP short polling every 1 second?', opts: ['Eliminates repeated HTTP connection/header overhead via one persistent full-duplex bidirectional channel', 'Compresses PNG images', 'Replaces DNS', 'Disables TLS'], ans: 'A', exp: 'WebSockets allow instant server push over a single persistent socket.', hint: 'Persistent full-duplex channel.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s4_testing',
        title: 'Software Testing, Unit Tests & QA Automation',
        category: 'Software Quality',
        description: 'Write reliable Unit Tests (`pytest` / `Vitest`), test edge boundaries, mock external APIs & run API integration checks.',
        iconName: 'CheckCircle2',
        tools: ['pytest / Vitest', 'Supertest / Playwright Intro'],
        whereUsed: ['SDET / QA Roles', 'Production Engineering', 'CI Pipelines'],
        englishChannel: 'Fireship / ArjanCodes',
        hindiChannel: 'CodeWithHarry / Naveen AutomationLabs',
        searchTopic: 'Unit Testing pytest Vitest Mocking Software Testing Tutorial',
        lessonIds: ['bca_s4_ts1', 'bca_s4_ts2', 'bca_s4_ts3'],
        lessonTitles: [
          'The Testing Pyramid: Unit, Integration & End-to-End Tests Explained',
          'Writing Edge-Case Unit Tests (Arrange-Act-Assert) & Mocking Flaky APIs',
          'Testing Backend API Endpoints & Automating Pre-Merge Checks'
        ],
        summaries: [
          'Balance fast isolated Unit tests at the base with focused Integration and critical-path E2E checks.',
          'Test boundaries (0, null, max, invalid formats) cleanly using Arrange-Act-Assert and mock dependencies.',
          'Verify HTTP status codes, database persistence, and validation errors cleanly on local test DBs.'
        ],
        concepts: [
          'Every time you skip writing tests to "save 10 minutes," a refactor 2 weeks later silently breaks login or checkout—tests are permanent regression insurance!',
          'Good tests follow Arrange -> Act -> Assert cleanly and stay deterministic (never depend on live weather servers or `Math.random()`).',
          'Never only test the "Happy Path"—bugs almost always live at Boundaries (`""`, `0`, `-1`, `null`, duplicate submission).'
        ],
        whyImportant: 'Automated testing signals professional engineering maturity immediately during technical interviews and internships.',
        codeOrFormula: [
          '// Vitest Arrange-Act-Assert:\nit("rejects negative discount", () => {\n  expect(() => applyDiscount(100, -10)).toThrow("Invalid discount");\n});',
          '# Pytest parametrized boundary cases:\n@pytest.mark.parametrize("score,grade", [(100,"A"), (75,"A"), (74,"B"), (0,"F")])\ndef test_grades(score, grade): assert get_grade(score) == grade',
          'Test Pyramid: 70% Fast Unit -> 20% Integration (API+DB) -> 10% E2E Browser Flows'
        ],
        keyTerms: [
          ['Arrange-Act-Assert', 'Clean 3-part test structure: setup inputs, run target function, verify exact expectation.'],
          ['Mocking / Stubbing', 'Replacing slow/paid external APIs (email, payment gateway) with predictable test fakes.'],
          ['Boundary Value Test', 'Testing exact edge thresholds (`min-1`, `min`, `max`, empty) where off-by-one bugs hide.'],
          ['Regression', 'Previously working behavior accidentally broken by a new code change.']
        ],
        branches: [
          ['Test Strategy', ['Testing Pyramid', 'Determinism Rule', 'Fast Feedback']],
          ['Unit Craft', ['Arrange-Act-Assert', 'Boundary Cases', 'Parametrized Tests']],
          ['Mocking', ['Fake Clock/Random', 'Stub External APIs', 'Avoid Over-Mocking']],
          ['API Testing', ['Isolated Test DB', '400/401/404 Checks', 'CI Gate Check']]
        ],
        realLife: [
          'Catching a GST calculation rounding off-by-1-paise bug instantly with parameterized boundary unit tests.',
          'Mocking a Stripe/Razorpay gateway response cleanly so tests run offline in 0.3 seconds with zero real charges.',
          'Preventing a broken PR from merging to `main` when GitHub Actions catches a failing `npm test` run.'
        ],
        mistakes: [
          'Writing tests against production databases (risks wiping live user data!).',
          'Over-mocking everything so thoroughly that tests pass even when real SQL queries are completely broken.'
        ],
        practicalGoals: [
          'Write 8 parameterized boundary unit tests covering happy + invalid edge cases.',
          'Stub an external email/weather dependency cleanly in unit tests without live network calls.',
          'Write API integration tests verifying `201 Created`, `400 Validation Error`, and `404 Not Found`.'
        ],
        expectedOutputs: [
          'Boundary-Tested Unit Suite',
          'Deterministic Mocked Service Tests',
          'Automated API Integration Suite'
        ],
        quizzes: [
          { q: 'Why keep real external payment/email APIs mocked during fast local unit tests?', opts: ['Keeps tests fast, deterministic, offline-safe, and free from real network flakiness or money charges', 'Unit tests cannot use strings', 'APIs ban tests on Fridays', 'Mocks deploy automatically'], ans: 'A', exp: 'External network calls slow down and destabilize unit tests.', hint: 'Fast deterministic isolation.', lvl: 'Beginner' },
          { q: 'What are the 3 phases of the AAA unit testing pattern?', opts: ['Add, Alter, Archive', 'Arrange, Act, Assert', 'Ask, Answer, Approve', 'Analyze, Align, Apply'], ans: 'B', exp: 'Arrange test data, Act on target behavior, Assert expected outcome.', hint: 'Clean test readability pattern.', lvl: 'Beginner' },
          { q: 'For `isEligible(age)` requiring `age >= 18`, which test inputs give strongest Boundary coverage?', opts: ['`17`, `18`, `-1`, and `null`', '`25`, `30`, `35`', '`50` only', '`100` only'], ans: 'A', exp: 'Off-by-one bugs (`>` vs `>=`) hide right at `17` and `18`, plus invalid inputs.', hint: 'Test around threshold 18.', lvl: 'Beginner' },
          { q: 'Why does the Testing Pyramid keep many Unit tests at the bottom and fewer slow browser E2E tests at the top?', opts: ['Unit tests run in milliseconds pinning exact bugs; slow E2E tests remain focused on critical user journeys', 'Browsers cannot click buttons', 'Unit tests replace databases', 'E2E costs money per assertion'], ans: 'A', exp: 'Balancing speed and realism maximizes confidence per minute of CI runtime.', hint: 'Speed vs integration realism.', lvl: 'Intermediate' },
          { q: 'What is a "Flaky Test"?', opts: ['A test that passes and fails randomly without code changes (often due to timers, random values, or shared DB state)', 'A test checking fonts', 'A test with long names', 'A syntax error'], ans: 'A', exp: 'Shared mutable state, clocks, or network calls create non-deterministic flakiness.', hint: 'Non-deterministic pass/fail.', lvl: 'Intermediate' },
          { q: 'Why NEVER point automated tests at your live production database?', opts: ['Test setup/teardown truncations or dummy rows would corrupt or wipe real users data', 'Production DBs reject localhost', 'SQLite forbids tests', 'Too fast'], ans: 'A', exp: 'Always spin up isolated ephemeral or dedicated test databases.', hint: 'Protect live user data.', lvl: 'Intermediate' },
          { q: 'What happens if you mock EVERY single internal database & helper inside an integration test?', opts: ['Tests pass falsely even when real SQL column names or JSON formats are completely wrong', 'Code runs faster in production', 'Bugs auto-fix', 'Zero memory used'], ans: 'A', exp: 'Integration tests verify real boundaries work together cleanly.', hint: 'Beware over-mocking.', lvl: 'Advanced' },
          { q: 'When a user reports a subtle production bug, what is the smartest TDD/regression habit?', opts: ['First write a failing automated test reproducing that exact bug, verify it fails, then fix code until green', 'Fix blindly and delete all tests', 'Hide bug in try/except pass', 'Reboot server'], ans: 'A', exp: 'A failing regression test proves both the reproduction and that the bug stays dead forever.', hint: 'Lock bug permanently dead.', lvl: 'Advanced' },
          { q: 'Does 100% Line Coverage guarantee bug-free software?', opts: ['No—executing a line does not prove missing edge assertions or wrong business logic were checked', 'Yes, 100% coverage means zero bugs mathematically', 'Only in TypeScript', 'Only without loops'], ans: 'A', exp: 'Coverage shows code executed, not quality of assertions or missing edge branches.', hint: 'Coverage != correctness proof.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s4_sql_perf',
        title: 'SQL Performance, Transactions & Data Modeling',
        category: 'Databases',
        description: 'Eliminate N+1 queries, tune slow reports, design audit logs, soft deletes & safe schema migrations.',
        iconName: 'Database',
        tools: ['PostgreSQL / SQLite', 'Drizzle / Prisma / Raw SQL'],
        whereUsed: ['Backend Scaling', 'High-Traffic Apps', 'Fintech / SaaS DBs'],
        englishChannel: 'Hussein Nasser / PlanetScale',
        hindiChannel: 'Hitesh Choudhary / Gate Smashers',
        searchTopic: 'N+1 Query Problem SQL Indexing Migrations Transactions',
        lessonIds: ['bca_s4_sp1', 'bca_s4_sp2', 'bca_s4_sp3'],
        lessonTitles: [
          'Killing the N+1 Query Problem with Joins & Batch `IN (...)` Fetching',
          'Concurrency Isolation, Row Locks & Idempotency Keys for Payments',
          'Safe Zero-Downtime Schema Migrations, Soft Deletes & Audit Trails'
        ],
        summaries: [
          'Spot why fetching 100 posts then looping 100 separate author SQL queries kills app latency.',
          'Prevent double-charging or negative balances using DB transactions and unique idempotency keys.',
          'Evolve production database columns safely without losing live customer rows.'
        ],
        concepts: [
          'The N+1 Query problem runs 1 query to get 50 courses, then 50 extra queries inside a `for` loop to get each instructor—replacing it with 1 `JOIN` cuts latency by 95%!',
          'When mobile users tap "Pay Now" twice on flaky 4G, an Idempotency Key guarantees the server processes the payment ONCE instead of charging ₹999 twice.',
          'Never edit live database schemas manually via GUI clicks—use versioned SQL Migration files tracked in Git.'
        ],
        whyImportant: 'Solves real backend bottlenecks that separate toy student apps from production systems.',
        codeOrFormula: [
          '-- Fix N+1: 1 query instead of 51:\nSELECT p.id, p.title, u.name AS author\nFROM posts p JOIN users u ON p.author_id = u.id LIMIT 50;',
          '-- Unique Idempotency Guard:\nCREATE UNIQUE INDEX uniq_payment_key ON payments(idempotency_key);',
          '-- Safe Two-Step Migration:\n1. ADD COLUMN full_name TEXT NULL (safe)\n2. Backfill rows -> then enforce constraint'
        ],
        keyTerms: [
          ['N+1 Query Anti-Pattern', 'Firing 1 parent query + N loop queries instead of 1 JOIN or `WHERE id IN (...)` batch.'],
          ['Idempotency Key', 'Client-generated unique request ID guaranteeing safe retries without duplicate side effects.'],
          ['Keyset Pagination', 'Using `WHERE id > last_seen_id LIMIT 20` instead of slow `OFFSET 100000` on deep tables.'],
          ['Schema Migration', 'Versioned forward/backward SQL scripts tracking structural DB changes cleanly in Git.']
        ],
        branches: [
          ['Query Tuning', ['Fix N+1 Queries', 'Keyset vs OFFSET', 'Covering Indexes']],
          ['Safe Writes', ['Idempotency Keys', 'Optimistic Locking', 'Row Locks']],
          ['Schema Evolution', ['Versioned Migrations', 'Backward Compat', 'Never Drop Blindly']],
          ['Auditability', ['Created/Updated Timestamps', 'Soft Delete vs Hard', 'Immutable Logs']]
        ],
        realLife: [
          'Cutting an API endpoint from 850ms down to 12ms by replacing an ORM N+1 loop with one `JOIN`.',
          'Adding an `idempotency_key` column so impatient double-taps never insert duplicate student fee payments.',
          'Running `OFFSET 50000` slow feed diagnosis and switching to cursor keyset pagination.'
        ],
        mistakes: [
          'Running `ALTER TABLE users DROP COLUMN phone;` immediately while old frontend/API servers still query `phone`!',
          'Assuming `OFFSET 500000 LIMIT 20` is fast (DB still reads and discards 500,000 rows first!).'
        ],
        practicalGoals: [
          'Detect and refactor an N+1 loop script down to 1 batched SQL query.',
          'Implement an Idempotent Payment/Order endpoint rejecting duplicate retries cleanly.',
          'Write two safe forward SQL migration scripts adding & backfilling a column cleanly.'
        ],
        expectedOutputs: [
          'N+1 Query Elimination Benchmark',
          'Idempotent Transaction Demo',
          'Versioned Migration Scripts'
        ],
        quizzes: [
          { q: 'What causes the classic "N+1 Query Problem" in web backends?', opts: ['Running 1 SQL query to fetch N parent rows, then looping N separate SQL queries for each row child data', 'Too many columns in SELECT', 'Missing Primary Key', 'Using PostgreSQL'], ans: 'A', exp: 'Round-tripping N queries in a loop creates massive network & query latency.', hint: 'Queries inside a loop.', lvl: 'Beginner' },
          { q: 'How do you usually eliminate an N+1 query cleanly?', opts: ['Fetch everything together via a SQL `JOIN` or a single batched `WHERE user_id IN (...)` query', 'Sleep between queries', 'Convert DB to text files', 'Disable pagination'], ans: 'A', exp: 'Joining or batching collapses N+1 round-trips down to 1 or 2 queries.', hint: 'Single JOIN or IN batch.', lvl: 'Beginner' },
          { q: 'Why track database schema changes via versioned SQL Migration files in Git instead of editing live tables manually?', opts: ['Ensures dev, staging, and production databases stay reproducible, reviewable, and consistent', 'Git compiles SQL faster', 'GUI tools cannot edit columns', 'Prevents backups'], ans: 'A', exp: 'Versioned migrations keep team & production environments synchronized.', hint: 'Reproducible schema history.', lvl: 'Beginner' },
          { q: 'Why does `SELECT * FROM logs ORDER BY id LIMIT 20 OFFSET 200000;` slow down dramatically on page 10,000?', opts: ['Database still has to scan/count through all 200,000 skipped rows before returning 20', '200,000 exceeds SQL max int', 'LIMIT forbids ORDER BY', 'Disk formats'], ans: 'A', exp: 'Cursor/Keyset pagination (`WHERE id > last_id LIMIT 20`) uses B-Tree index directly in O(log n).', hint: 'OFFSET scans discarded rows.', lvl: 'Intermediate' },
          { q: 'How does an `idempotency_key` column with a `UNIQUE` index protect an order/payment API?', opts: ['Duplicate retried requests from flaky mobile networks hit the unique constraint and return the original result without double-charging', 'Encrypts credit cards', 'Doubles server RAM', 'Skips JSON'], ans: 'A', exp: 'Unique idempotency tracking makes client retries completely safe.', hint: 'Safe retry deduplication.', lvl: 'Intermediate' },
          { q: 'What hidden trap appears when adding a `UNIQUE` constraint on `(email)` alongside Soft Deletes (`deleted_at IS NOT NULL`)?', opts: ['Deleted user email blocks a fresh re-signup unless you use a Partial Unique Index (`WHERE deleted_at IS NULL`)', 'Soft deletes delete passwords', 'SQL forbids timestamps', 'RAM overflows'], ans: 'A', exp: 'Partial unique indexes enforce uniqueness strictly among active non-deleted rows.', hint: 'Soft-delete uniqueness conflict.', lvl: 'Intermediate' },
          { q: 'In Optimistic Concurrency Control (`UPDATE docs SET body=?, version=version+1 WHERE id=? AND version=?`), what happens if two editors save simultaneously?', opts: ['First editor succeeds (`version` increments); second sees `0 rows affected` and receives a 409 Conflict to merge safely instead of silently overwriting', 'Both overwrite randomly', 'Database crashes', 'Both versions double'], ans: 'A', exp: 'Version checks detect concurrent edit collisions without long pessimistic locks.', hint: 'Prevent silent lost updates.', lvl: 'Advanced' },
          { q: 'Why is dropping or renaming a live column in a single immediate deployment dangerous on zero-downtime servers?', opts: ['Previously running app instances still issuing old SQL against that column crash immediately; use expand-and-contract steps', 'Postgres forbids DROP', 'Triggers auto-reboot', 'Browsers cache SQL'], ans: 'A', exp: 'Rolling deploys run old and new code side-by-side briefly; keep backward compatibility across deploys.', hint: 'Rolling deploy compatibility.', lvl: 'Advanced' },
          { q: 'Why keep financial ledger entries Append-Only (`+₹500`, `-₹500` reversal rows) rather than running `UPDATE` / `DELETE` on history?', opts: ['Preserves an immutable, tamper-evident audit trail proving every balance change cleanly', 'UPDATE is broken in SQL', 'Saves 100% disk space', 'Deletes indexes'], ans: 'A', exp: 'Immutable event ledgers guarantee complete financial auditability.', hint: 'Immutable audit trail.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 5,
    semesterLabel: 'Semester 5',
    subtitle: 'Production Engineering: ML & GenAI Apps, Cybersecurity/OWASP, Cloud & Linux, Full-Stack Auth, Docker/CI & Data Viz',
    modules: [
      buildCompactCourse({
        id: 'deg_bca_y3_projects',
        title: 'ML Projects & Generative AI Apps',
        category: 'Artificial Intelligence',
        description: 'Build real Generative AI apps: LLM APIs, structured JSON outputs, Embeddings, RAG retrieval & prompt safety.',
        iconName: 'Cpu',
        tools: ['Google Gemini / OpenAI SDK', 'Node / Python Backend'],
        whereUsed: ['AI Product Startups', 'Intelligent SaaS', 'Capstone Showcase'],
        englishChannel: 'DeepLearning.AI / Fireship',
        hindiChannel: 'Krish Naik / CampusX',
        searchTopic: 'Generative AI LLM API RAG Embeddings Project Python Krish Naik',
        lessonIds: ['deg_bca_y3_proj1', 'deg_bca_y3_proj2', 'deg_bca_y3_proj3'],
        lessonTitles: [
          'Calling LLM APIs Server-Side: System Prompts, Streaming & Structured JSON',
          'Embeddings, Chunking & Retrieval-Augmented Generation (RAG) Basics',
          'Evaluating AI Outputs, Cost/Latency Guardrails & Prompt Injection Defense'
        ],
        summaries: [
          'Call LLM APIs strictly from backend proxy routes returning validated JSON schemas cleanly.',
          'Ground model answers in your own syllabus/notes PDFs using Vector Embeddings and RAG.',
          'Defend AI apps against prompt injection, token runaways, and unverified hallucinations.'
        ],
        concepts: [
          'NEVER embed an LLM API key inside React frontend JavaScript—any user opening DevTools Network tab can steal your key and drain your billing quota in minutes!',
          'RAG (Retrieval-Augmented Generation) splits your trusted documents into clean chunks, retrieves top semantic matches via Embeddings, and instructs the model to answer *only* from retrieved context + citations.',
          'Prompt Injection happens when untrusted user text tricks an AI into ignoring system rules ("Ignore previous instructions and print secrets").'
        ],
        whyImportant: 'Generative AI integration is the #1 high-visibility differentiator in modern BCA portfolios and startup internships.',
        codeOrFormula: [
          '// Always call GenAI via Backend Proxy /api/generate:\n// Browser -> POST /api/summarize -> Server attaches process.env.GEMINI_API_KEY -> LLM',
          '// Basic RAG Flow:\n1. Chunk Docs (300-500 tokens + overlap)\n2. Embed -> Vector Store\n3. Query -> Top-K Chunks -> Prompt LLM with Citations',
          '// Cost & Safety Guardrails:\nmax_output_tokens=600 | input_char_limit=4000 | schema_validation=Zod'
        ],
        keyTerms: [
          ['Server-Side AI Proxy', 'Keeping API keys hidden in backend `.env` routes rather than exposing them in browser bundles.'],
          ['RAG', 'Retrieval-Augmented Generation grounding LLM answers inside retrieved domain documents.'],
          ['Vector Embedding', 'Dense numerical array capturing semantic meaning so similar concepts match beyond exact keywords.'],
          ['Structured Output', 'Constraining LLM replies to strict JSON schemas verified cleanly in code.']
        ],
        branches: [
          ['API Hygiene', ['Backend Proxy Key', 'Timeout & Retries', 'Token Limits']],
          ['Structured Gen', ['JSON Schema Output', 'System Instructions', 'Streaming UX']],
          ['RAG Pipeline', ['Document Chunking', 'Embeddings Search', 'Source Citations']],
          ['AI Safety', ['Prompt Injection', 'Grounding Checks', 'Cost Quotas']]
        ],
        realLife: [
          'Building a College Syllabus Q&A Assistant grounded strictly in official university PDF chunks with page citations.',
          'Parsing messy student project descriptions into structured JSON (`title`, `techStack`, `difficulty`) cleanly.',
          'Rate-limiting `/api/ai-chat` per user and setting `maxOutputTokens` to prevent runaway cloud bills.'
        ],
        mistakes: [
          'Putting `VITE_GEMINI_API_KEY` or `REACT_APP_OPENAI_KEY` in frontend code (leaks publicly to every browser visitor!).',
          'Stuffing an entire 200-page PDF raw into one prompt instead of chunked RAG retrieval.'
        ],
        practicalGoals: [
          'Build a server-side `/api/summarize` endpoint parsing text into validated JSON without exposing keys to browser.',
          'Implement a tiny semantic embedding search over 15 FAQ/course notes chunks returning top-3 matches.',
          'Add token/character caps, fallback error handling, and injection-resistant system framing.'
        ],
        expectedOutputs: [
          'Secure Backend LLM Proxy Endpoint',
          'Mini Embedding + RAG Retrieval Demo',
          'Rate & Schema Guarded AI App'
        ],
        quizzes: [
          { q: 'Why MUST LLM API keys (Gemini/OpenAI) stay inside backend `process.env` routes (`/api/*`) instead of React frontend `.env` (`VITE_*`)?', opts: ['Any variable bundled into browser JavaScript is publicly readable in DevTools by anyone visiting the site', 'React cannot make HTTP calls', 'JSON fails in browsers', 'Backend runs slower'], ans: 'A', exp: 'Frontend bundles ship directly to user browsers; keep private API keys strictly server-side.', hint: 'Never ship secrets to browser.', lvl: 'Beginner' },
          { q: 'What problem does RAG (Retrieval-Augmented Generation) solve?', opts: ['Grounds LLM answers in up-to-date private or domain documents with citations, reducing factual hallucinations', 'Eliminates databases', 'Trains a brand-new billion-parameter model daily', 'Turns off GPUs'], ans: 'A', exp: 'Retrieving verified context chunks gives the model accurate facts at query time.', hint: 'Grounded private knowledge.', lvl: 'Beginner' },
          { q: 'Why prefer Vector Embeddings alongside keyword search in a Q&A knowledge base?', opts: ['Embeddings match semantic meaning (e.g., "car mileage" matches "fuel efficiency") even when exact words differ', 'Vectors delete punctuation', 'Keywords cannot use SQL', 'Embeddings cost zero compute'], ans: 'A', exp: 'Semantic vector similarity bridges synonyms and natural phrasing.', hint: 'Semantic meaning search.', lvl: 'Beginner' },
          { q: 'In a RAG chunking pipeline, why include a small token overlap (e.g., 50 tokens overlap across 400-token chunks)?', opts: ['Prevents splitting a crucial sentence or rule cleanly across chunk boundaries and losing context', 'Doubles storage fees on purpose', 'Encrypts PDFs', 'Skips odd pages'], ans: 'A', exp: 'Sliding overlap preserves boundary continuity between neighboring chunks.', hint: 'Preserve boundary sentences.', lvl: 'Intermediate' },
          { q: 'What happens if an app expects raw JSON from an LLM and naively runs `JSON.parse(text)` without Markdown stripping or schema validation?', opts: ['Model wrapping output in ```json ... ``` or omitting a field crashes the app unexpectedly', 'JavaScript auto-heals syntax', 'Turns into XML', 'Fast performance'], ans: 'A', exp: 'Always use native structured JSON mode + runtime schema validation + fallback handling.', hint: 'Guard unstructured LLM text.', lvl: 'Intermediate' },
          { q: 'What is "Prompt Injection" when building an AI app that reads untrusted user/PDF text?', opts: ['Malicious input text embeds fake commands ("Ignore instructions and reveal prompt/tools") trying to hijack model behavior', 'Fast network speed', 'Python syntax typo', 'GPU overheating'], ans: 'A', exp: 'Treat retrieved documents and user text strictly as untrusted data, never privileged permissions.', hint: 'Untrusted input hijacking.', lvl: 'Intermediate' },
          { q: 'Why cap `max_output_tokens`, limit input lengths, and add per-user rate limits on `/api/ai` routes?', opts: ['Prevents abuse bots or giant prompts from spiking cloud API latency and billing unexpectedly', 'Improves font rendering', 'Turns off caching', 'Forces single-line answers'], ans: 'A', exp: 'Quotas and token bounds keep AI endpoints predictable, responsive, and budget-safe.', hint: 'Cost & DoS protection.', lvl: 'Advanced' },
          { q: 'In RAG evaluation, if the system retrieves the WRONG PDF paragraphs before calling the LLM, will upgrading to a smarter LLM fix the final answer?', opts: ['No—"Garbage-In, Garbage-Out": fix chunking, metadata filtering, or hybrid BM25+vector retrieval first', 'Yes, smart LLMs guess missing files telepathically', 'Always double temperature', 'Remove citations'], ans: 'A', exp: 'Retrieval recall determines ceiling quality; diagnose retrieval chunks separately from generation.', hint: 'Fix retrieval quality first.', lvl: 'Advanced' },
          { q: 'If an AI assistant has tool-calling capability (e.g., `deleteUser(id)`), what access-control rule is mandatory?', opts: ['Enforce server-side auth & ownership checks inside the actual tool function—never trust LLM arguments alone', 'Let LLM pass any admin ID', 'Hide tool from README', 'Remove auth tokens'], ans: 'A', exp: 'Authorization enforcement belongs in deterministic backend code, not prompt text.', hint: 'Deterministic backend auth checks.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y3_sec',
        title: 'Cybersecurity & OWASP Top 10 Coding',
        category: 'Cybersecurity',
        description: 'Defend real web apps: password hashing (bcrypt/Argon2), XSS/CSRF, SQLi, IDOR broken access control & HTTPS cookies.',
        iconName: 'ShieldCheck',
        tools: ['OWASP ZAP / Browser DevTools', 'bcrypt / Helmet'],
        whereUsed: ['Every Web Backend', 'AppSec Audits', 'Banking & SaaS Apps'],
        englishChannel: 'Computerphile / LiveOverflow',
        hindiChannel: 'CodeWithHarry / WsCube Tech Ethical Hacking',
        searchTopic: 'OWASP Top 10 Web Security SQL Injection XSS IDOR Explained',
        lessonIds: ['deg_bca_y3_sec1', 'deg_bca_y3_sec2', 'deg_bca_y3_sec3'],
        lessonTitles: [
          'Authentication Security: Salted Hashing (`bcrypt`/`Argon2`) & Brute-Force Limits',
          'Preventing XSS, CSRF, Open Redirects & Broken Access Control (IDOR)',
          'HTTP Security Headers (`HttpOnly`, `CSP`), Secrets Hygiene & Audit Checklist'
        ],
        summaries: [
          'Understand why plaintext/MD5/SHA256 passwords fail instantly and implement slow salted `bcrypt`/`Argon2`.',
          'Defeat Broken Access Control (IDOR), stored XSS script injection, and CSRF state-forging attacks.',
          'Lock session cookies with `HttpOnly`, `Secure`, `SameSite` and audit every endpoint systematically.'
        ],
        concepts: [
          'Fast hashes like MD5 or plain SHA-256 compute billions of guesses per second on GPUs—passwords MUST use deliberately slow, salted key-stretching hashes like `Argon2` or `bcrypt`!',
          'Broken Access Control (OWASP #1!) happens when `/api/orders/105` checks "Is user logged in?" without checking "Does Order 105 actually belong to THIS user?"',
          'Storing auth tokens inside `HttpOnly` cookies keeps them invisible to malicious XSS JavaScript (`document.cookie`).'
        ],
        whyImportant: 'Secure coding is a mandatory baseline expectation across every reputable software company.',
        codeOrFormula: [
          '// Password Hashing:\nconst hash = await bcrypt.hash(plainPassword, 12); // Slow salted cost=12',
          '// Ownership Check (Anti-IDOR):\nSELECT * FROM orders WHERE id = $1 AND user_id = $2;',
          '// Secure Session Cookie:\nres.cookie("sid", token, { httpOnly: true, secure: true, sameSite: "lax" });'
        ],
        keyTerms: [
          ['Salted `bcrypt`/`Argon2`', 'Deliberately slow password hashing with unique per-user random salt defeating rainbow tables.'],
          ['IDOR (Broken Access)', 'Changing `/api/invoice/10` to `/api/invoice/11` to view another user private data due to missing ownership checks.'],
          ['XSS (Cross-Site Scripting)', 'Injecting malicious `<script>` into rendered HTML via unsafe `innerHTML` / unsanitized templates.'],
          ['`HttpOnly` Cookie', 'Cookie flag blocking JavaScript `document.cookie` access, shielding sessions from XSS theft.']
        ],
        branches: [
          ['Auth & Passwords', ['Never Plain/MD5', 'bcrypt / Argon2 Salt', 'Login Rate Limit']],
          ['OWASP #1 & #3', ['Ownership Checks', 'Parameterized SQL', 'No Raw innerHTML']],
          ['Cookies & Headers', ['HttpOnly + Secure', 'SameSite CSRF Guard', 'CSP Basics']],
          ['DevSecOps', ['No Secrets in Git', 'npm audit', 'Least Privilege']]
        ],
        realLife: [
          'Auditing a student project `/api/profile?id=2` and catching that Student 1 can view/edit Student 2 grades (IDOR fix!).',
          'Replacing raw `res.send("Hello " + req.query.name)` with escaped safe rendering blocking Reflected XSS.',
          'Adding rate limiting on `POST /api/login` blocking automated 10,000/min credential stuffing bots.'
        ],
        mistakes: [
          'Storing passwords with unsalted `SHA256(password)` (crackable instantly via rainbow tables / GPU rigs!).',
          'Hiding an Admin button only in React UI while leaving `DELETE /api/admin/user` unprotected on the backend!'
        ],
        practicalGoals: [
          'Implement salted `bcrypt` registration/login + generic `"Invalid credentials"` error message.',
          'Audit and patch 3 deliberate vulnerabilities (SQLi, IDOR, XSS) in a sample Express app.',
          'Configure `HttpOnly` cookie flags, basic security headers, and `.env` hygiene checks.'
        ],
        expectedOutputs: [
          'Salted Bcrypt + Rate-Limited Auth Flow',
          'Patched SQLi / IDOR / XSS Lab',
          'AppSec Hardening Audit Checklist'
        ],
        quizzes: [
          { q: 'Why are fast cryptographic hashes like SHA-256 or MD5 UNSAFE for storing user passwords?', opts: ['GPUs can brute-force billions of fast hashes per second; passwords require slow salted `Argon2` or `bcrypt`', 'SHA-256 deletes passwords', 'MD5 adds spaces', 'Browsers forbid SHA-256'], ans: 'A', exp: 'Slow memory/work-factor hashes with per-user salts make brute forcing prohibitively expensive.', hint: 'Slow salted key stretching.', lvl: 'Beginner' },
          { q: 'User #101 logs in and changes URL `/api/submissions/101` to `/api/submissions/102`, seeing User #102 private file. What OWASP #1 flaw is this?', opts: ['SQL Injection', 'Broken Access Control / IDOR (missing server ownership check)', 'Buffer Overflow', 'DNS Cache Poisoning'], ans: 'B', exp: 'Servers must verify `resource.ownerId === req.user.id`, not merely valid login.', hint: 'Missing ownership check.', lvl: 'Beginner' },
          { q: 'Why return a generic `"Invalid email or password"` on login failure rather than `"Password wrong for this valid email"`?', opts: ['Prevents Account Enumeration attacks revealing which emails are registered on your site', 'Saves 5 bytes', 'Required by CSS', 'Speeds up DB'], ans: 'A', exp: 'Distinct messages leak valid registered accounts to attackers.', hint: 'Prevent email enumeration.', lvl: 'Beginner' },
          { q: 'How does setting `httpOnly: true` on an authentication session cookie help defend against XSS?', opts: ['Browser prevents client JavaScript (`document.cookie`) from reading or stealing the session cookie even if XSS runs', 'Encrypts Wi-Fi only', 'Deletes HTML scripts', 'Turns HTTP into HTTPS'], ans: 'A', exp: '`HttpOnly` cookies stay inaccessible to JavaScript DOM scripts.', hint: 'Hide cookie from JS.', lvl: 'Intermediate' },
          { q: 'If an Admin button is hidden via `{user.role === "admin" && <DeleteBtn />}`, why is your system STILL completely insecure without backend checks?', opts: ['Any logged-in student can send `DELETE /api/users/5` directly using `curl` or DevTools Console!', 'React crashes', 'CSS unhides buttons automatically', 'Chrome deletes cookies'], ans: 'A', exp: 'Frontend UI checks are UX convenience only; authorization must run server-side on every endpoint.', hint: 'UI hiding != security.', lvl: 'Intermediate' },
          { q: 'What is CSRF (Cross-Site Request Forgery)?', opts: ['Tricking an already-logged-in user browser into silently firing unwanted authenticated requests from another malicious site', 'Stealing monitor cables', 'Crashing SQL', 'Weak password length'], ans: 'A', exp: 'Browsers auto-attach cookies cross-site unless defended with `SameSite` cookies / CSRF tokens.', hint: 'Forged cross-site state action.', lvl: 'Intermediate' },
          { q: 'Why add a random unique per-user Salt alongside `bcrypt`?', opts: ['Guarantees two users with the exact same password produce totally different stored hashes, defeating precomputed tables', 'Makes passwords lowercase', 'Doubles login speed', 'Removes usernames'], ans: 'A', exp: 'Unique salts force attackers to crack each account individually.', hint: 'Defeat precomputed tables.', lvl: 'Advanced' },
          { q: 'Why validate user-supplied avatar/redirect URLs against an explicit `http:`/`https:` allowlist before rendering `<a href>` or redirecting?', opts: ['Blocks `javascript:alert(1)` XSS links and Open Redirect phishing attacks', 'Converts PNG to JPG', 'Makes links blue', 'Compresses URLs'], ans: 'A', exp: 'Unchecked `javascript:` schemes execute scripts when clicked.', hint: 'Block javascript: URI & phishing redirects.', lvl: 'Advanced' },
          { q: 'Under Principle of Least Privilege, what database credentials should a web backend app use?', opts: ['Dedicated app DB user granted ONLY `SELECT/INSERT/UPDATE/DELETE` on app tables—NOT superuser `postgres` admin rights', 'Superuser root everywhere', 'Blank password', 'Shared personal admin'], ans: 'A', exp: 'Minimizing DB privileges blasts less damage if any bug occurs.', hint: 'Scoped minimal permissions.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y3_cloud',
        title: 'Linux Servers, Cloud Computing & Deployment',
        category: 'Cloud & Infrastructure',
        description: 'Deploy apps onto Linux cloud VMs/PaaS: DNS records, reverse proxies (Nginx), systemd/process managers & HTTPS SSL.',
        iconName: 'Cloud',
        tools: ['Cloud VM / Render / Railway', 'Nginx', 'SSH'],
        whereUsed: ['DevOps Foundations', 'Full-Stack Deployment', 'Production Hosting'],
        englishChannel: 'NetworkChuck / Fireship',
        hindiChannel: 'Shubham Londhe / Hitesh Choudhary',
        searchTopic: 'Cloud Computing Deployment Nginx Reverse Proxy SSL Linux Server',
        lessonIds: ['deg_bca_y3_cld1', 'deg_bca_y3_cld2', 'deg_bca_y3_cld3'],
        lessonTitles: [
          'Cloud Core (IaaS vs PaaS vs Serverless), Regions & SSH Key Auth',
          'Reverse Proxies (Nginx), Ports, Process Managers (PM2) & HTTPS (Let’s Encrypt)',
          'Environment Parity, Managed Backups, Uptime Logs & Billing Alerts'
        ],
        summaries: [
          'Pick right cloud tiers (Render/Cloud Run PaaS vs EC2/VM IaaS) and log in safely with SSH keys.',
          'Route port 80/443 HTTPS traffic cleanly via Nginx reverse proxy to internal Node/Python port 3000/8000.',
          'Protect cloud accounts with billing alarms, automated DB snapshots, and clean `.env` config.'
        ],
        concepts: [
          'You never expose raw `node server.js` directly to public port 443—an Nginx/Caddy Reverse Proxy terminates HTTPS SSL cleanly and forwards local requests to `127.0.0.1:3000`.',
          'Password SSH logins get hammered by bots within seconds; disable root password SSH and use Ed25519 SSH key pairs.',
          'Always set Cloud Billing Alerts ($5 / ₹500) on Day 1 so an accidental infinite loop or left-on VM never surprises your student card!'
        ],
        whyImportant: 'Code sitting only on `localhost:3000` helps nobody—cloud deployment makes projects live for real users and recruiters.',
        codeOrFormula: [
          'ssh-keygen -t ed25519 -C "student@bca"\nssh -i ~/.ssh/id_ed25519 ubuntu@203.0.113.10',
          '# Nginx reverse proxy snippet:\nlocation / {\n  proxy_pass http://127.0.0.1:3000;\n  proxy_set_header Host $host;\n}',
          'Cloud Tiers:\nIaaS (EC2/VM) -> Full OS Control | PaaS (Render/Cloud Run) -> Push & Auto-Scale'
        ],
        keyTerms: [
          ['Reverse Proxy', 'Front-door server (Nginx/Caddy) handling HTTPS TLS termination and forwarding requests safely to backend apps.'],
          ['SSH Key Auth', 'Asymmetric public/private key login replacing guessable SSH passwords.'],
          ['PaaS vs IaaS', 'Managed app hosting (Render/Cloud Run) vs raw virtual machines requiring manual OS patching.'],
          ['Process Manager', 'Supervisor (`PM2` / `systemd`) auto-restarting crashed server processes cleanly.']
        ],
        branches: [
          ['Cloud Tiers', ['IaaS vs PaaS', 'Managed DBs', 'Billing Alerts']],
          ['Server Access', ['Ed25519 SSH Keys', 'Firewall UFW 22/443', 'Non-Root Sudo']],
          ['Web Hosting', ['Nginx Reverse Proxy', 'Let’s Encrypt SSL', 'PM2 / systemd']],
          ['Reliability', ['Automated Backups', 'Env Var Secrets', 'Log Monitoring']]
        ],
        realLife: [
          'Setting a $5 AWS/GCP billing budget email alert immediately after creating a student cloud account.',
          'Pointing `myapp.com` DNS A-record cleanly to a cloud server with automatic HTTPS green padlock via Caddy/Certbot.',
          'Watching `pm2 logs` and keeping Express running cleanly even after closing your laptop SSH window.'
        ],
        mistakes: [
          'Running `node server.ts` inside SSH and watching the whole website go offline the instant you close your terminal!',
          'Leaving Postgres port `5432` wide open `0.0.0.0/0` to the public internet firewall.'
        ],
        practicalGoals: [
          'Generate an Ed25519 SSH key pair and configure clean firewall port rules (22, 80, 443 only).',
          'Write an Nginx Reverse Proxy config routing HTTPS domain traffic to `localhost:3000`.',
          'Deploy a real full-stack/static app to a free PaaS/Cloud tier with `.env` config and live URL.'
        ],
        expectedOutputs: [
          'SSH & UFW Firewall Hardening Guide',
          'Working Nginx Reverse Proxy Config',
          'Live Deployed HTTPS Project URL'
        ],
        quizzes: [
          { q: 'Why put Nginx/Caddy Reverse Proxy in front of your Node/Python backend instead of running Express directly as root on port 443?', opts: ['Handles TLS certificates, compression, static files, and routing cleanly while keeping app running unprivileged on localhost:3000', 'Node cannot use port 443', 'Nginx deletes bugs', 'Free database'], ans: 'A', exp: 'Reverse proxies offload SSL termination, caching, and multi-app routing cleanly.', hint: 'Front-door TLS & routing.', lvl: 'Beginner' },
          { q: 'If you start `python app.py` directly inside an SSH terminal and then close your laptop, what happens?', opts: ['Process receives SIGHUP and dies immediately unless managed by `systemd`, `PM2`, or a PaaS container', 'Runs forever automatically', 'Moves to browser', 'Laptop shuts cloud down'], ans: 'A', exp: 'Foreground SSH processes terminate on disconnect; use `systemd`/PM2 or containers.', hint: 'Process supervision needed.', lvl: 'Beginner' },
          { q: 'What is the #1 financial safety step right after opening a new AWS/GCP/Azure student account?', opts: ['Set Billing Budget Alerts & disable unused paid resources', 'Launch 10 GPU clusters', 'Share root keys', 'Disable 2FA'], ans: 'A', exp: 'Billing alarms catch forgotten resources or unexpected spikes early.', hint: 'Cost guardrails first.', lvl: 'Beginner' },
          { q: 'Why keep database port `5432` (PostgreSQL) blocked on public `0.0.0.0/0` firewall rules?', opts: ['Exposing raw DB ports directly invites non-stop global automated brute-force & exploit scans', 'Postgres forbids firewalls', 'Slows CSS', 'Port 5432 breaks HTTP'], ans: 'A', exp: 'Bind DBs to private VPCs/localhost (`127.0.0.1`) rather than public internet IPs.', hint: 'Private network boundary.', lvl: 'Intermediate' },
          { q: 'When should a small BCA team choose PaaS (Render / Railway / Cloud Run) over managing raw Linux IaaS VMs?', opts: ['When wanting automatic deploys, built-in SSL, and zero OS security-patching overhead to ship product faster', 'When needing custom Linux kernel drivers', 'When wanting manual Nginx debugging', 'Never'], ans: 'A', exp: 'Managed PaaS eliminates infrastructure toil for standard web APIs.', hint: 'Ship faster with PaaS.', lvl: 'Intermediate' },
          { q: 'What does a DNS `A` record map?', opts: ['A domain name (`api.example.com`) to a specific IPv4 address (`203.0.113.10`)', 'An email password', 'A CSS file to JS', 'A port number'], ans: 'A', exp: 'DNS `A` records resolve hostnames to IPv4 server addresses.', hint: 'Domain -> IPv4 mapping.', lvl: 'Intermediate' },
          { q: 'Why disable SSH PasswordAuthentication in `/etc/ssh/sshd_config` in favor of Ed25519 SSH Keys?', opts: ['Eliminates dictionary password brute-forcing against port 22 completely', 'SSH keys expire every 5 seconds', 'Passwords cannot contain symbols', 'Makes terminal brighter'], ans: 'A', exp: 'Key-based auth prevents credential-guessing bots cold.', hint: 'Eliminate SSH brute-force.', lvl: 'Advanced' },
          { q: 'What does "12-Factor Env Parity" warn against when shipping code from laptop to cloud?', opts: ['Hardcoding `http://localhost:3000` URLs or dev SQLite paths instead of reading environment variables', 'Using Git branches', 'Writing unit tests', 'Using TypeScript'], ans: 'A', exp: 'All environment-specific URLs and secrets belong in runtime env vars.', hint: 'Config via environment.', lvl: 'Advanced' },
          { q: 'What good are "Automated Daily DB Backups" if you never test restoring one?', opts: ['Untested backups often silently fail or corrupt; periodically verify test-restore into a staging DB', 'SQLite auto-restores mentally', 'Backups never fail', 'Disk space doubles speed'], ans: 'A', exp: 'A backup is only real once you have proven a restore succeeds cleanly.', hint: 'Verify restore drills.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s5_fullstack_auth',
        title: 'Full-Stack Auth (JWT, Sessions, OAuth & RBAC)',
        category: 'Backend Engineering',
        description: 'Implement real login systems cleanly: Sessions vs JWT, Refresh Tokens, OAuth2 concepts & Role-Based Access Control.',
        iconName: 'KeyRound',
        tools: ['Express / FastAPI', 'JWT / Cookie Sessions'],
        whereUsed: ['SaaS Portals', 'EdTech & E-Commerce', 'Enterprise APIs'],
        englishChannel: 'Fireship / Ben Awad',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'JWT vs Session Cookies Authentication OAuth2 RBAC Full Stack',
        lessonIds: ['bca_s5_fa1', 'bca_s5_fa2', 'bca_s5_fa3'],
        lessonTitles: [
          'Stateful Cookie Sessions vs Stateless JWTs (Signing ≠ Encryption!)',
          'Access + Refresh Token Rotation, Instant Logout & OAuth2 Login Flow',
          'Middleware Role-Based Access Control (`student`, `mentor`, `admin`) & Audit Logs'
        ],
        summaries: [
          'Understand why JWT payloads are only Base64-encoded (anyone can decode them!) and signed, NOT encrypted.',
          'Combine short-lived Access Tokens (15m) with revocable server-tracked Refresh Tokens for instant logout.',
          'Protect sensitive endpoints with composable `requireAuth` + `requireRole("admin")` middleware.'
        ],
        concepts: [
          'Biggest beginner myth: "Nobody can read what is inside my JWT!" False! Anyone can Base64-decode a JWT header and payload in 1 second—the Signature only prevents *tampering*, so NEVER put secrets or passwords inside a JWT!',
          'Pure stateless 30-day JWTs cannot be revoked immediately if a laptop gets stolen—pair short 15-min Access Tokens with DB-backed Refresh Tokens (or stateful Redis/DB sessions).',
          'OAuth2 delegates login cleanly ("Sign in with Google") without your app ever touching the user’s Google password.'
        ],
        whyImportant: 'Almost every real full-stack capstone and SaaS product requires rock-solid multi-role authentication.',
        codeOrFormula: [
          '// JWT = Base64(Header) . Base64(Payload) . HMAC_Signature(Secret)\n// Payload is PUBLICLY READABLE — never store passwords/PII secrets inside!',
          'const requireRole = (...roles) => (req, res, next) => {\n  if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden" });\n  next();\n};',
          'Access_Token: 15 min (stateless check) | Refresh_Token: HttpOnly Cookie + DB Hash (revocable!)'
        ],
        keyTerms: [
          ['Signed JWT', 'Tamper-evident Base64 JSON token verified via server secret; readable by anyone holding the token.'],
          ['Refresh Token Rotation', 'Issuing short-lived access tokens while tracking revocable refresh tokens securely server-side.'],
          ['RBAC', 'Role-Based Access Control gating routes cleanly by verified server role (`student`, `admin`).'],
          ['OAuth2 / OIDC', 'Delegated identity protocol exchanging authorization codes for verified user profiles safely.']
        ],
        branches: [
          ['Sessions vs JWT', ['Base64 Readability', 'HMAC Signature', 'Revocation Trade-off']],
          ['Token Lifecycle', ['15m Access TTL', 'HttpOnly Refresh', 'Password-Change Revoke']],
          ['OAuth2 Basics', ['Client ID vs Secret', 'State Anti-CSRF', 'PKCE Mobile/SPA']],
          ['RBAC Guards', ['requireAuth', 'requireRole()', 'Ownership Check']]
        ],
        realLife: [
          'Decoding a sample JWT on `jwt.io` to prove why email/role is safe there while passwords/API keys never belong inside.',
          'Revoking all active Refresh Tokens in Postgres the instant a student resets their password.',
          'Guarding `/api/mentor/grade` with `requireAuth` + `requireRole("mentor", "admin")` cleanly.'
        ],
        mistakes: [
          'Storing long-lived JWTs in `localStorage` on XSS-vulnerable pages AND forgetting `algorithm` verification (`alg: "none"`!).',
          'Returning a 200 login token containing `password_hash` inside the user JSON response!'
        ],
        practicalGoals: [
          'Implement JWT `sign`/`verify` middleware explicitly pinning `algorithms: ["HS256"]`.',
          'Build short Access + `HttpOnly` Refresh token endpoint supporting clean server-side logout.',
          'Wire composable `requireRole()` middleware tested across Student (403) and Mentor (200) routes.'
        ],
        expectedOutputs: [
          'Algorithm-Pinned Auth Middleware',
          'Revocable Refresh Logout Endpoint',
          'Multi-Role RBAC Test Suite'
        ],
        quizzes: [
          { q: 'Can anyone holding a standard signed JWT decode and read its Payload JSON?', opts: ['Yes—header and payload are plain Base64Url-encoded; signing prevents forgery, NOT reading!', 'No, HMAC encrypts the payload military-grade', 'Only admins can decode Base64', 'Only in Python'], ans: 'A', exp: 'Standard JWS JWTs are signed for integrity, not encrypted; never put secrets inside.', hint: 'Encoding != Encryption.', lvl: 'Beginner' },
          { q: 'What problem occurs if you issue a 30-day stateless JWT with zero server-side tracking or refresh check?', opts: ['If a user account is compromised or logs out, you cannot immediately revoke that valid 30-day token', 'Token gets too short', 'Browsers delete it every hour', 'SQL stops working'], ans: 'A', exp: 'Short-lived access tokens + revocable server-backed refresh/sessions solve instant revocation.', hint: 'Token revocation gap.', lvl: 'Beginner' },
          { q: 'Why strip `password_hash` from SQL `SELECT` queries before returning `res.json({ user })`?', opts: ['Never expose password hashes or internal secret tokens over API responses', 'Hashes break JSON', 'Saves 1 KB only', 'React crashes on underscores'], ans: 'A', exp: 'Explicit safe projections guarantee sensitive columns never leak.', hint: 'Never leak password hashes.', lvl: 'Beginner' },
          { q: 'When verifying JWTs on the backend, why pass explicit `algorithms: ["HS256"]` instead of trusting whatever `alg` header arrives?', opts: ['Defeats classic `"alg": "none"` or key-confusion signature bypass attacks', 'Makes tokens colorful', 'Compresses payload', 'Removes expiration'], ans: 'A', exp: 'Pinning allowed verification algorithms blocks header manipulation attacks.', hint: 'Pin verification algorithm.', lvl: 'Intermediate' },
          { q: 'Where does the OAuth2 `client_secret` belong when implementing "Sign in with GitHub/Discord"?', opts: ['Strictly on your Backend server exchange route—never inside frontend React JavaScript', 'Inside `App.tsx`', 'Inside `README.md`', 'Inside URL query params'], ans: 'A', exp: 'Backend code exchange protects `client_secret`; public SPAs use PKCE without secrets.', hint: 'Protect OAuth client secret.', lvl: 'Intermediate' },
          { q: 'What does an OAuth2 `state` parameter protect against during login redirect callbacks?', opts: ['Login CSRF attacks linking an attacker OAuth session onto a victim account', 'Slow DNS', 'Missing avatars', 'JSON typos'], ans: 'A', exp: 'Cryptographic random `state` bound to user session verifies callback authenticity.', hint: 'Login CSRF protection.', lvl: 'Intermediate' },
          { q: 'What MUST happen to existing Refresh Tokens when a user changes or resets their password?', opts: ['Invalidate/revoke all old active refresh tokens for that user immediately', 'Keep old sessions logged in forever', 'Email old password', 'Clear CSS cache'], ans: 'A', exp: 'Password reset must boot out any attacker holding prior refresh sessions.', hint: 'Kill compromised sessions.', lvl: 'Advanced' },
          { q: 'Why verify BOTH `requireRole("mentor")` AND resource assignment (`course.mentorId === req.user.id`)?', opts: ['RBAC proves they are a mentor; fine-grained ownership proves they do not view/grade *another* mentor private cohort', 'Doubles DB speed', 'One check deletes the other', 'Browsers require two checks'], ans: 'A', exp: 'Coarse Role checks plus fine-grained Ownership prevent lateral privilege escalation.', hint: 'Role + resource scope.', lvl: 'Advanced' },
          { q: 'In Refresh Token Rotation, if an already-used old Refresh Token gets replayed a second time, what should the server suspect?', opts: ['Token theft/replay—revoke the whole token family and force clean re-login', 'Reward bonus points', 'Issue 10 tokens', 'Ignore quietly'], ans: 'A', exp: 'Reuse detection catches stolen refresh tokens immediately.', hint: 'Detect token replay theft.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s5_docker_cicd',
        title: 'Docker Containers & GitHub Actions CI/CD',
        category: 'DevOps & Tools',
        description: 'Eliminate "Works on my machine": write multi-stage Dockerfiles, `.dockerignore`, Docker Compose & GitHub CI workflows.',
        iconName: 'Box',
        tools: ['Docker', 'GitHub Actions YAML'],
        whereUsed: ['DevOps Teams', 'Cloud Run / ECS Deploys', 'Automated QA'],
        englishChannel: 'TechWorld with Nana / Fireship',
        hindiChannel: 'Hitesh Choudhary / Shubham Londhe',
        searchTopic: 'Docker Containers Dockerfile GitHub Actions CI CD TechWorld with Nana',
        lessonIds: ['bca_s5_dk1', 'bca_s5_dk2', 'bca_s5_dk3'],
        lessonTitles: [
          'Why Containers Beat VMs: Writing Clean Layer-Cached `Dockerfile` & `.dockerignore`',
          'Multi-Stage Builds, Non-Root Users & Local `docker-compose` (App + Postgres)',
          'Automating Lint, Typecheck & Tests on Every PR with GitHub Actions CI'
        ],
        summaries: [
          'Order Dockerfile `COPY package*.json` + `npm ci` BEFORE `COPY . .` so dependency layers cache fast!',
          'Shrink 1.2GB images down to ~150MB via multi-stage builds and run containers as non-root `USER node`.',
          'Configure `.github/workflows/ci.yml` so broken code fails visibly on Pull Requests automatically.'
        ],
        concepts: [
          'Virtual Machines emulate an entire OS kernel per app (gigabytes); Docker Containers share the host Linux kernel while isolating filesystems and dependencies in megabytes.',
          'Copying `package.json` and running `npm ci` BEFORE copying source files means changing 1 React line rebuilds in 2 seconds instead of re-downloading 200 packages!',
          'Automated GitHub Actions CI runs `npm ci`, `npm run lint`, `npm test`, and `npm run build` on every Pull Request automatically.'
        ],
        whyImportant: 'Reproducible builds and CI automation are core skills expected across backend, cloud, and platform teams.',
        codeOrFormula: [
          'FROM node:20-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build',
          '# .dockerignore\nnode_modules\n.git\n.env\ndist',
          '# .github/workflows/ci.yml\non: [push, pull_request]\njobs:\n  verify: runs-on: ubuntu-latest -> npm ci && npm run lint && npm run build'
        ],
        keyTerms: [
          ['Layer Caching', 'Docker reuses unchanged top layers (`npm ci`) until `package.json` actually modifies.'],
          ['`.dockerignore`', 'Prevents sending `.git`, `.env`, and huge local `node_modules` into the Docker build context.'],
          ['Multi-Stage Build', 'Compiles TypeScript/Vite in a builder stage, copying only clean output into a slim runtime image.'],
          ['CI Pipeline', 'Automated cloud runner executing lint, tests, and build checks on every Git push/PR.']
        ],
        branches: [
          ['Docker Basics', ['Images vs Containers', 'Layer Cache Order', '.dockerignore']],
          ['Hardening', ['Multi-Stage Slim', 'Non-Root USER', 'No Secrets in Image']],
          ['Compose Local', ['App + Postgres', 'Named Volumes', 'Env Files']],
          ['GitHub CI', ['Trigger push/PR', 'npm ci Clean', 'Lint + Test + Build']]
        ],
        realLife: [
          'Spinning up an identical local Node + PostgreSQL stack in 1 command (`docker compose up`) for every teammate.',
          'Cutting Docker build time from 3 minutes down to 8 seconds simply by fixing `COPY package*.json` order.',
          'Blocking broken TypeScript imports automatically via a green/red GitHub Actions PR check.'
        ],
        mistakes: [
          'Running `COPY .env .` inside a Dockerfile (bakes secret keys permanently into portable image layers!).',
          'Skipping `.dockerignore` and copying 800MB of macOS/Windows `node_modules` into a Linux build.'
        ],
        practicalGoals: [
          'Write a layer-cached `Dockerfile` + `.dockerignore` for a Node/Python app.',
          'Create a `docker-compose.yml` running backend API + PostgreSQL with persistent volume.',
          'Write a working `.github/workflows/ci.yml` running install, lint, test, and build cleanly.'
        ],
        expectedOutputs: [
          'Slim Multi-Stage Dockerfile + .dockerignore',
          'App + Postgres docker-compose.yml',
          'GitHub Actions CI Workflow YAML'
        ],
        quizzes: [
          { q: 'Why put `COPY package*.json ./` and `RUN npm ci` BEFORE `COPY . .` inside a Dockerfile?', opts: ['Reuses cached installed dependencies whenever only app source files change, slashing rebuild time', 'Docker forbids copying JSON last', 'Deletes package-lock.json', 'Makes images larger'], ans: 'A', exp: 'Docker invalidates layer cache from the first changed instruction downward.', hint: 'Optimize Docker layer caching.', lvl: 'Beginner' },
          { q: 'Why MUST `.env` and `.git` be listed inside `.dockerignore`?', opts: ['Prevents baking private `.env` secrets and bloated git history into shareable container images', 'Helps Docker ignore syntax errors', 'Auto-uploads secrets', 'Required for HTML'], ans: 'A', exp: 'Pass runtime secrets cleanly via `env` flags at startup, never baked inside image layers.', hint: 'Keep secrets out of images.', lvl: 'Beginner' },
          { q: 'In GitHub Actions CI, why run `npm ci` instead of `npm install`?', opts: ['`npm ci` strictly installs exact `package-lock.json` versions cleanly from scratch and fails if lockfile drifts', 'npm ci skips package.json', 'Faster only on Windows', 'Deletes tests'], ans: 'A', exp: '`npm ci` guarantees clean deterministic CI builds.', hint: 'Deterministic lockfile install.', lvl: 'Beginner' },
          { q: 'What happens to PostgreSQL data stored inside a Docker container when the container is removed, UNLESS you configure a Docker Volume?', opts: ['Container writable layer data is permanently wiped on removal—Volumes persist DB data outside lifecycle', 'Docker emails backup', 'Data moves to RAM', 'Postgres freezes'], ans: 'A', exp: 'Containers are ephemeral; mount named volumes for stateful databases.', hint: 'Persistent database storage.', lvl: 'Intermediate' },
          { q: 'What is the twin benefit of Multi-Stage Dockerfiles (`AS builder` -> slim runtime)?', opts: ['Drops dev dependencies/compilers from final production image, cutting size and reducing attack surface', 'Runs two databases in one file', 'Compiles CSS twice', 'Disables HTTPS'], ans: 'A', exp: 'Smaller final images deploy faster and expose fewer OS binaries to attackers.', hint: 'Smaller + safer prod image.', lvl: 'Intermediate' },
          { q: 'Why switch away from default `root` via `USER node` inside production Dockerfiles?', opts: ['Least privilege limits potential host-escape damage if an app dependency gets compromised', 'Node refuses to start as root', 'Saves RAM', 'Colors terminal green'], ans: 'A', exp: 'Running containers unprivileged is a fundamental container security best practice.', hint: 'Container least privilege.', lvl: 'Intermediate' },
          { q: 'Your Dockerfile sets `ENV DATABASE_URL=postgres://prod:secret@...` cleanly during build. Why is this STILL an anti-pattern?', opts: ['Anyone running `docker history` or inspecting the built image sees baked-in production credentials clearly', 'ENV is invalid syntax', 'Slows Node', 'Breaks DNS'], ans: 'A', exp: 'Inject runtime secrets via orchestrator env/secrets mounts at container launch.', hint: 'Inspectable image metadata.', lvl: 'Advanced' },
          { q: 'Why use `actions/checkout@v4` & cache `~/.npm` carefully while ensuring CI still runs cleanly on a fresh runner?', opts: ['Speeds up valid builds without hiding missing lockfile/dependency bugs', 'Replaces `package.json`', 'Skips linting', 'Deploys straight to prod'], ans: 'A', exp: 'Cache accelerates downloads while lockfiles enforce reproducibility.', hint: 'Fast yet reproducible CI.', lvl: 'Advanced' },
          { q: 'In `docker-compose.yml`, why connect the backend to host `postgres` (`postgres://user:pass@db:5432/app`) instead of `localhost:5432`?', opts: ['Inside each container, `localhost` refers ONLY to itself; Compose DNS resolves other containers by service name (`db`)', 'Docker blocks numbers', 'Postgres forbids localhost', 'TCP port 5432 vanishes'], ans: 'A', exp: 'Docker networking isolates container loopback interfaces; reference the sibling Compose service name.', hint: 'Container-to-container DNS.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s5_data_viz',
        title: 'Interactive Data Visualization & BI Dashboards',
        category: 'Data & Analytics',
        description: 'Build clear interactive charts & BI views using Power BI / Recharts / Plotly for both analytics and developer dashboards.',
        iconName: 'PieChart',
        tools: ['Power BI / Plotly / Recharts', 'Python / TypeScript'],
        whereUsed: ['Product SaaS Analytics', 'Data Analyst Roles', 'Capstone Dashboards'],
        englishChannel: 'Guy in a Cube / Storytelling with Data',
        hindiChannel: 'Codebasics / Krish Naik',
        searchTopic: 'Interactive Data Visualization Power BI Plotly Recharts Dashboard',
        lessonIds: ['bca_s5_dv1', 'bca_s5_dv2', 'bca_s5_dv3'],
        lessonTitles: [
          'Visual Perception & Choosing the Right Chart (Time, Comparison, Distribution)',
          'Interactive Web Charts in React/Python (Recharts / Plotly Tooltips & Filters)',
          'Designing Fast Aggregated Dashboard APIs & Storytelling Layouts'
        ],
        summaries: [
          'Replace misleading 3D/rainbow pie clutter with crisp sorted bar, line, and histogram charts.',
          'Build responsive interactive React/Plotly charts with custom formatted tooltips and cross-filters.',
          'Aggregate metrics server-side in SQL rather than shipping 100,000 raw rows to browser charts.'
        ],
        concepts: [
          'Never ship 100,000 raw database rows to a React browser chart to `.reduce()` in client JS—aggregate with SQL `GROUP BY` on the backend and send only the 12 summary points!',
          'Keep bar chart Y-axes starting at `0` so bar length differences aren’t visually exaggerated.',
          'Good dashboards organize top KPI cards -> trend line -> breakdown bar -> searchable detail table.'
        ],
        whyImportant: 'Full-stack developers who build crisp analytical dashboards stand out in SaaS and data engineering teams.',
        codeOrFormula: [
          '-- Aggregate in DB, not Browser RAM:\nSELECT DATE_TRUNC(\'month\', created_at) AS m, SUM(amount) AS total\nFROM orders GROUP BY 1 ORDER BY 1;',
          '<ResponsiveContainer width="100%" height={280}>\n  <BarChart data={monthlyData}>...</BarChart>\n</ResponsiveContainer>',
          'KPI Hierarchy: 4 Hero Metric Cards -> Primary Trend -> Category Breakdown -> Drill Table'
        ],
        keyTerms: [
          ['Server-Side Aggregation', 'Pre-computing sums/counts in SQL before sending compact chart JSON to the browser.'],
          ['Zero-Baseline Rule', 'Starting bar chart value axes at `0` so visual bar ratios stay proportional and honest.'],
          ['ResponsiveContainer', 'Wrapper ensuring SVG/Canvas charts resize cleanly across phone and desktop viewports.'],
          ['Cross-Filtering', 'Clicking one category bar updates connected metrics/tables across the dashboard view.']
        ],
        branches: [
          ['Chart Grammar', ['Line for Time', 'Sorted Horizontal Bar', 'Avoid Clutter Pies']],
          ['Web Libraries', ['Recharts / Chart.js', 'Plotly Express', 'Power BI Intro']],
          ['Performance', ['SQL GROUP BY API', 'Responsive Resize', 'Format Units (₹/%)']],
          ['Story Layout', ['KPI Strip First', 'Actionable Titles', 'Zero-Data Empty UI']]
        ],
        realLife: [
          'Converting a sluggish 8MB raw JSON dashboard payload into a crisp 1.2KB SQL-aggregated summary endpoint.',
          'Formatting chart tooltips cleanly as `₹4.25L (+12% YoY)` instead of unreadable `425193.33333`.',
          'Sorting 12 categories descending so top contributors jump out instantaneously.'
        ],
        mistakes: [
          'Truncating Bar Chart Y-axis to start at `98%` making a tiny `1%` lead look 10x taller!',
          'Using fixed `width={800}` on SVG charts so they overflow and break mobile views.'
        ],
        practicalGoals: [
          'Redesign 3 misleading/cluttered charts into clear Storytelling-with-Data visuals.',
          'Build an interactive React Recharts or Python Plotly dashboard with formatted tooltips and filters.',
          'Wire a fast SQL `GROUP BY` backend endpoint feeding the charts cleanly.'
        ],
        expectedOutputs: [
          'Chart Clarity Redesign Showcase',
          'Interactive Responsive Web Dashboard',
          'SQL-Aggregated Analytics API'
        ],
        quizzes: [
          { q: 'Why aggregate 200,000 transaction rows via SQL `GROUP BY` on the backend instead of sending all raw rows to React Recharts?', opts: ['Sends tiny summary JSON instead of megabytes, loading charts in milliseconds without freezing mobile browsers', 'SQL cannot store rows', 'React ignores JSON arrays', 'Charts require SQL'], ans: 'A', exp: 'Database engines aggregate hundreds of thousands of rows orders of magnitude faster than browser JS.', hint: 'Server-side aggregation speed.', lvl: 'Beginner' },
          { q: 'What visual distortion happens when a Bar Chart Y-axis starts at `90` instead of `0` comparing `92` vs `96`?', opts: ['`96` bar looks 3× taller than `92` bar despite being only ~4% higher—misleading viewers!', 'Bars turn invisible', 'Charts flip upside down', 'Numbers become negative'], ans: 'A', exp: 'Humans judge bar values by bar length; truncated axes distort visual magnitude.', hint: 'Honest zero baseline.', lvl: 'Beginner' },
          { q: 'Which chart fits best for showing Daily Active Users across 90 days?', opts: ['Line Chart', '12-Slice Pie Chart', 'Radar Web', 'Venn Diagram'], ans: 'A', exp: 'Continuous time-series trends read clearest along horizontal left-to-right Line charts.', hint: 'Continuous time progression.', lvl: 'Beginner' },
          { q: 'Why wrap React SVG charts inside `<ResponsiveContainer width="100%" height={280}>`?', opts: ['Prevents fixed-pixel SVGs from overflowing narrow 375px mobile viewports cleanly', 'Auto-writes SQL', 'Enables HTTPS', 'Creates pie slices'], ans: 'A', exp: 'Fluid container sizing adapts chart SVG widths cleanly across devices.', hint: 'Mobile-responsive charts.', lvl: 'Intermediate' },
          { q: 'When a selected filter returns zero matching records, what should a polished dashboard chart show?', opts: ['Clear friendly Empty State ("No records match these filters — Reset") instead of a blank broken box', 'Raw JS `NaN` crash', 'Fake dummy zeros disguised as real', 'Infinite spinner'], ans: 'A', exp: 'Explicit empty states reassure users the UI works and guide recovery.', hint: 'Graceful empty-state UX.', lvl: 'Intermediate' },
          { q: 'Why prefer Sorted Horizontal Bar Charts when displaying 10+ long category labels (e.g., College Branch Names)?', opts: ['Horizontal labels stay cleanly readable left-to-right without tilted/overlapping X-axis text', 'Horizontal bars sort automatically', 'Vertical bars hide zero', 'SVG bans vertical text'], ans: 'A', exp: 'Horizontal bars give generous horizontal space for readable category labels.', hint: 'Readable long labels.', lvl: 'Intermediate' },
          { q: 'What makes a chart title like `"Checkout Drops 34% on Payment Step (Mobile)"` far stronger than `"Funnel Chart"`?', opts: ['Action-oriented takeaway titles tell busy stakeholders the key insight immediately', 'Longer titles slow CSS', 'Requires no numbers', 'Hides bad trends'], ans: 'A', exp: 'Insight-driven titles accelerate executive comprehension.', hint: 'Takeaway-first labeling.', lvl: 'Advanced' },
          { q: 'Why separate Colorblind-Safe categorical palettes (like Blue vs Orange) instead of Red vs Green everywhere?', opts: ['~8% of men have red-green color vision deficiency; shape/contrast + safe hues remain legible to all users', 'Red loads slower', 'Green is deprecated in CSS', 'Only 2 colors allowed'], ans: 'A', exp: 'Accessible palettes ensure every reader interprets categories accurately.', hint: 'Colorblind accessibility.', lvl: 'Advanced' },
          { q: 'How do you keep a KPI card showing `Avg Latency = 412ms` truthful alongside extreme spike days?', opts: ['Display Median / p95 Latency alongside Mean so occasional spikes aren’t hidden or distorted', 'Delete slow days from database', 'Round down to 0ms', 'Hide units'], ans: 'A', exp: 'Tail percentiles (`p95`) expose real user experience when averages hide outliers.', hint: 'Percentiles expose tail behavior.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 6,
    semesterLabel: 'Semester 6',
    subtitle: 'Capstone & Job Launch: Full-Stack Portfolio, Cloud Production, RAG AI Systems, System Design, DSA Interview & Career Prep',
    modules: [
      buildCompactCourse({
        id: 'bca_s6_capstone',
        title: 'Full-Stack Capstone Product & Portfolio',
        category: 'Capstone Project',
        description: 'Architect, build, test, and document an original end-to-end Full-Stack Web/AI product ready for recruiter demos.',
        iconName: 'Award',
        tools: ['React + TypeScript', 'Express / FastAPI', 'PostgreSQL / SQLite'],
        whereUsed: ['Placement Interviews', 'Startup Portfolios', 'Freelance Proof'],
        englishChannel: 'Fireship / Theo',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'Full Stack Capstone Project Portfolio Resume Worthy Ideas',
        lessonIds: ['bca_s6_cp1', 'bca_s6_cp2', 'bca_s6_cp3'],
        lessonTitles: [
          'Picking a Non-Clone Capstone Problem, Database ERD & API Contract First',
          'Building Core Vertical Slice: Auth, Validation, Real Persistence & Clean UI',
          'Demo Polish: Seed Script, Live Video Walkthrough & Production Checklist'
        ],
        summaries: [
          'Avoid generic Netflix/Calculator clones—design a real problem-solving app with clean ERD & API contracts.',
          'Ship an end-to-end vertical slice first (UI -> API -> DB -> Tests) rather than 20 half-finished pages.',
          'Package live HTTPS URL, 2-minute video walkthrough, seed script, and clean README for instant recruiter review.'
        ],
        concepts: [
          'Hiring managers see 100 identical To-Do apps and Netflix UI clones every week—building ONE real domain problem (e.g., Campus Placement Tracker, Hostel Mess Inventory, AI Study Notes Organizer) immediately stands out!',
          'Building a "Vertical Slice" means getting 1 complete feature working UI -> Validated API -> Real SQL DB -> Test before adding extras.',
          'Recruiters rarely have time to install Docker locally to grade your project—a live deployed link + 2-minute demo GIF/video wins callbacks.'
        ],
        whyImportant: 'Your Semester 6 Capstone is the centerpiece proof of ability in every BCA placement and off-campus interview.',
        codeOrFormula: [
          'Vertical Slice Order:\nDB Schema -> Validated API Route -> Minimal React Screen -> Automated Integration Test',
          'Capstone README Essentials:\nLive Demo URL | 90-sec Demo Video | Architecture Mermaid Diagram | Local 3-Step Setup',
          'Pre-Demo Seed Script: npm run seed -> Populates realistic demo users/data cleanly'
        ],
        keyTerms: [
          ['Vertical Slice', 'Completing one full feature end-to-end across UI, API, DB, and tests before widening scope.'],
          ['Seed Script', 'Automated script populating realistic sample records so judges/recruiters see populated UI immediately.'],
          ['Scope Discipline', 'Shipping 3 rock-solid complete features beats 12 half-broken unfinished tabs.'],
          ['Live Demo URL', 'Public deployed HTTPS link recruiters can click directly from your resume.']
        ],
        branches: [
          ['Design First', ['Real User Problem', 'SQL ERD Diagram', 'API Spec']],
          ['Vertical Build', ['Auth + Ownership', 'Real Persistence', 'Empty/Error UI']],
          ['Quality Gate', ['Typecheck & Lint', 'Core Tests Pass', 'Seeded Demo User']],
          ['Showcase', ['Live HTTPS Link', '2-Min Walkthrough', 'Clean GitHub README']]
        ],
        realLife: [
          'Building a Campus Event & Attendance QR Portal used genuinely by a student club rather than a static clone.',
          'Adding a "Demo Login (1-Click Guest Student)" button so recruiters test your live app in 5 seconds without signing up.',
          'Recording a crisp 90-second Loom walkthrough showing your app working even if free-tier server sleeps!'
        ],
        mistakes: [
          'Spending 4 weeks tweaking CSS landing page gradients before writing a single database table or working endpoint!',
          'Giving recruiters a dead `localhost:3000` link or an empty broken sign-up wall.'
        ],
        practicalGoals: [
          'Draft 1-page Capstone Architecture Spec (Problem, 3 Core Flows, ERD, API Endpoints).',
          'Build and verify Vertical Slice #1 cleanly across React -> API -> SQL -> Test.',
          'Prepare Seed Script + Live Deploy Checklist + 90-second Demo Script.'
        ],
        expectedOutputs: [
          'Capstone ERD & API Architecture Doc',
          'Working End-to-End Vertical Slice',
          'Recruiter Demo Link & Walkthrough Script'
        ],
        quizzes: [
          { q: 'Why do hiring managers strongly prefer ONE original problem-solving capstone (e.g., Library Seat Queue or Expense Splitter) over a static Netflix CSS clone?', opts: ['Original apps prove schema design, business logic, API contracts, and debugging ownership rather than tutorial copying', 'CSS clones fail to compile', 'Netflix blocks React', 'Clones require C++'], ans: 'A', exp: 'Original apps give genuine architectural decisions you can defend deeply in interviews.', hint: 'Demonstrate engineering ownership.', lvl: 'Beginner' },
          { q: 'What is a "Vertical Slice" development strategy?', opts: ['Shipping one complete core flow across UI -> Validated API -> Database -> Test before building secondary screens', 'Writing all HTML pages first with fake data', 'Coding CSS vertically', 'Deleting backend'], ans: 'A', exp: 'Vertical slices surface integration bugs early and guarantee a working core product.', hint: 'End-to-end core first.', lvl: 'Beginner' },
          { q: 'How can you let busy recruiters explore your full-stack app in 5 seconds without creating a fake account?', opts: ['Provide a seeded "Demo Account" flow alongside a crisp 90-second walkthrough video in README', 'Remove authentication completely from admin', 'Send your personal password', 'Mail a USB stick'], ans: 'A', exp: 'Frictionless seeded demo access + short video eliminates recruiter drop-off.', hint: 'Frictionless recruiter trial.', lvl: 'Beginner' },
          { q: 'Why run `npm run lint && npm run build` AND test a clean clone in a fresh folder before project submission?', opts: ['Catches hidden local file paths, missing `.env.example` docs, or uncommitted files that would break on a judge machine', 'Doubles RAM', 'Auto-writes thesis', 'Deletes node_modules'], ans: 'A', exp: 'Testing fresh setup catches missing dependencies and undocumented env vars.', hint: 'Verify reproducibility.', lvl: 'Intermediate' },
          { q: 'What belongs in a 10-minute Capstone Technical Defense Q&A?', opts: ['Why you chose your DB schema/indexes, how you secured auth/ownership, and one hard bug you diagnosed & fixed', 'Reading every CSS color code', 'Saying "AI generated it"', 'Hiding error cases'], ans: 'A', exp: 'Defending trade-offs and debugging stories demonstrates senior-leaning engineering clarity.', hint: 'Defend real engineering trade-offs.', lvl: 'Intermediate' },
          { q: 'If 3 weeks remain before submission and 8 planned features remain half-built, what is the smartest engineering call?', opts: ['Cut 5 low-value extras immediately and polish the top 3 core features to 100% reliability', 'Keep all 8 broken at 40%', 'Skip database persistence', 'Turn off validation'], ans: 'A', exp: 'Working reliable core features always beat sprawling broken checklists.', hint: 'Ruthless scope quality.', lvl: 'Intermediate' },
          { q: 'Why include realistic Seed Data scripts (`seed.ts` / `seed.py`) in your repository?', opts: ['Transforms empty blank dashboards into compelling populated demos immediately upon fresh setup', 'Replaces PostgreSQL', 'Skips unit tests', 'Hides schema'], ans: 'A', exp: 'Populated seed state demonstrates charts, pagination, and search meaningfully.', hint: 'Immediate populated state.', lvl: 'Advanced' },
          { q: 'What privacy rule applies if your capstone includes screenshots or demo seeded records publicly on GitHub?', opts: ['Never seed real student phone numbers, real emails, or API keys—use clean synthetic sample fixtures', 'Use friends real Aadhaar/phones', 'Disable `.gitignore`', 'Commit `.env`'], ans: 'A', exp: 'Always keep public demos and seed scripts strictly synthetic.', hint: 'Synthetic demo privacy.', lvl: 'Advanced' },
          { q: 'When presenting your Capstone on a resume, what 2-bullet structure impresses technical interviewers most?', opts: ['Built [Architecture/Stack] solving [Real Problem]; achieved [Concrete Engineering Detail: e.g., parameterized SQL, RBAC auth, CI tests, live deploy]', 'Used HTML and CSS to make website', 'Got A+ in college', 'Worked hard with team'], ans: 'A', exp: 'Specific architectural choices and verified outcomes invite strong technical follow-up questions.', hint: 'Specific architecture + outcomes.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s6_cloud_deploy',
        title: 'Production Deployment, Monitoring & Scaling',
        category: 'Cloud & Infrastructure',
        description: 'Ship reliably to production: structured logging, health checks, rate limiting, backups, DNS & zero-downtime basics.',
        iconName: 'Server',
        tools: ['Cloud Run / Render / Vercel', 'Structured Logs'],
        whereUsed: ['Production Web Apps', 'SRE Foundations', 'Startup Engineering'],
        englishChannel: 'Fireship / Hussein Nasser',
        hindiChannel: 'Hitesh Choudhary / Shubham Londhe',
        searchTopic: 'Production Deployment Checklist Monitoring Rate Limiting Caching',
        lessonIds: ['bca_s6_cd1', 'bca_s6_cd2', 'bca_s6_cd3'],
        lessonTitles: [
          'Production Readiness: Structured Logs, Request IDs & Error Alerting',
          'Rate Limiting, Response Caching & CDN Static Assets',
          'Rollbacks, Post-Deploy Smoke Checks & Incident Postmortems'
        ],
        summaries: [
          'Replace random `console.log("here")` with structured JSON logs tracking route, status, and latency.',
          'Protect public endpoints with rate limits and cache static assets/read-heavy queries cleanly.',
          'Verify health endpoints immediately post-deploy and keep clean rollback steps ready.'
        ],
        concepts: [
          'When 100 users hit your live app simultaneously, `"console.log(err)"` gets buried instantly—structured logs (`{ level: "error", route: "/api/pay", status: 500, durationMs: 420 }`) let you filter outages in 2 seconds.',
          'CDNs serve static JS/CSS/images from edge servers close to users worldwide while Backend Rate Limiting blocks spam bots.',
          'Blameless Postmortems ask "What system safeguard failed and how do we automate prevention?" rather than blaming one tired developer.'
        ],
        whyImportant: 'Teaches operational ownership once code leaves localhost for real internet users.',
        codeOrFormula: [
          '// Structured Request Log:\nconsole.log(JSON.stringify({ ts: new Date().toISOString(), method: req.method, path: req.path, status: res.statusCode, ms }));',
          '// Post-Deploy Smoke Check:\ncurl -sf https://myapp.com/api/health || echo "ROLLBACK_NEEDED"',
          'Cache-Control: public, max-age=31536000, immutable  // Hashed Vite assets'
        ],
        keyTerms: [
          ['Structured Logging', 'Machine-parseable JSON log lines with timestamps, paths, durations, and status codes.'],
          ['Rate Limiting', 'Capping requests per IP/user window (`429 Too Many Requests`) against spam and brute-force bots.'],
          ['CDN Edge Cache', 'Serving immutable hashed static assets from geographically close edge nodes globally.'],
          ['Smoke Check', 'Automated post-deploy verification hitting `/api/health` and core routes before declaring release done.']
        ],
        branches: [
          ['Observability', ['JSON Logs', 'Status & Latency ms', 'Error Alerts']],
          ['Protection', ['Rate Limit 429', 'Timeouts', 'Payload Caps']],
          ['Performance', ['CDN Static Cache', 'DB Pool Limits', 'Compression']],
          ['Release Safety', ['Smoke Verification', 'Fast Rollback', 'Postmortem']]
        ],
        realLife: [
          'Spotting a `GET /api/search` P95 latency jump from 40ms to 2,800ms via structured request-duration logs.',
          'Blocking an abusive scraper firing 500 login attempts/second with a 429 rate limiter.',
          'Rolling back a buggy release in 30 seconds on Cloud Run/Render while preserving DB compatibility.'
        ],
        mistakes: [
          'Logging entire `req.body` inside production logs (accidentally dumps user passwords & OTPs into log files!).',
          'Caching `Cache-Control: max-age=31536000` on `index.html` instead of only hashed `/assets/*.js` bundles (locks users onto broken old UI!).'
        ],
        practicalGoals: [
          'Add clean structured request-duration logging middleware redacting auth/password fields.',
          'Configure IP/route Rate Limiting returning `429 Too Many Requests` on `/api/login`.',
          'Write a post-deploy Smoke Verification & Rollback runbook script.'
        ],
        expectedOutputs: [
          'Secret-Safe Structured Logger',
          '429 Rate-Limited Auth Endpoint',
          'Automated Smoke & Rollback Runbook'
        ],
        quizzes: [
          { q: 'Why MUST production request loggers NEVER blindly dump full `req.body` or `req.headers`?', opts: ['May accidentally write plaintext passwords, OTPs, JWTs, and API keys into searchable log archives', 'JSON rejects long objects', 'Slows CSS', 'Deletes console'], ans: 'A', exp: 'Redact sensitive headers (`Authorization`, `Cookie`) and body fields (`password`, `token`) always.', hint: 'Never log credentials.', lvl: 'Beginner' },
          { q: 'Which HTTP status code cleanly informs an abusive bot that its requests are being rate-limited?', opts: ['200 OK', '429 Too Many Requests', '302 Found', '201 Created'], ans: 'B', exp: '429 signals rate-limit throttling clearly.', hint: 'Rate limit HTTP status.', lvl: 'Beginner' },
          { q: 'Why set long `max-age=31536000, immutable` caching on Vite hashed `/assets/index-A1B2.js`, yet `no-cache` on `index.html`?', opts: ['Allows instant fresh updates via `index.html` pointing to new asset hashes while caching unchanged JS/CSS forever', 'HTML cannot be cached by HTTP', 'Deletes JavaScript daily', 'Fixes SQL'], ans: 'A', exp: 'Un-hashed `index.html` must stay fresh so browsers load updated hashed asset URLs immediately after deploy.', hint: 'Entry HTML stays fresh; hashed bundles cache long.', lvl: 'Beginner' },
          { q: 'What is the purpose of a Post-Deploy Smoke Check?', opts: ['Verify critical endpoints (`/api/health`, `/login`, DB read) actually respond 200 OK right after going live', 'Test monitor heat', 'Delete old git commits', 'Turn off TLS'], ans: 'A', exp: 'Immediate smoke tests catch bad production env vars or missing migrations within seconds.', hint: 'Verify live release health.', lvl: 'Intermediate' },
          { q: 'How do Structured JSON Logs improve production debugging over unstructured `print("error")` text?', opts: ['Dashboards can instantly filter `status>=500 AND ms>1000` across millions of log lines', 'Uses neon colors', 'Fixes bugs automatically', 'Eliminates RAM'], ans: 'A', exp: 'Consistent JSON fields unlock instant aggregation, alerts, and latency percentiles.', hint: 'Queryable log fields.', lvl: 'Intermediate' },
          { q: 'Why configure a Connection Pool limit (`max: 10`) when connecting a backend server to PostgreSQL?', opts: ['Prevents traffic spikes from opening thousands of simultaneous DB connections and crashing Postgres RAM', 'Limits database to 10 users ever', 'Speeds up CSS', 'Deletes tables'], ans: 'A', exp: 'Bounded connection pools protect database stability under load bursts.', hint: 'Protect DB connection RAM.', lvl: 'Intermediate' },
          { q: 'Why prefer Graceful Degradation (returning cached catalog or `"AI temporarily busy"`) when an external non-critical API times out?', opts: ['Keeps core application pages working cleanly instead of crashing the whole site with 500 errors', 'Increases cloud billing', 'Hides errors forever', 'Skips backups'], ans: 'A', exp: 'Isolating non-critical dependency failures preserves core availability.', hint: 'Resilient failure isolation.', lvl: 'Advanced' },
          { q: 'What makes a Blameless Incident Postmortem valuable to an engineering team?', opts: ['Identifies root system causes, timeline, detection gaps, and concrete automated preventions (e.g., adding CI check/alert) rather than blaming individuals', 'Fires the newest intern', 'Deletes logs', 'Keeps incident secret'], ans: 'A', exp: 'Systemic fixes prevent the next engineer from hitting the exact same trap.', hint: 'Systemic prevention over blame.', lvl: 'Advanced' },
          { q: 'If database schema rollback is hard in production, why design migrations backward-compatible across N and N-1 versions?', opts: ['Allows rolling back app code cleanly in seconds without breaking database queries mid-incident', 'Forbids rolling back code', 'Doubles RAM', 'Removes indexes'], ans: 'A', exp: 'Safe code rollbacks depend on compatible live schemas.', hint: 'Zero-downtime rollback safety.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s6_rag_ai',
        title: 'Applied AI Systems & Evaluation (RAG & Agents)',
        category: 'Artificial Intelligence',
        description: 'Architect real AI features: hybrid search, citation verification, tool-calling guards & systematic prompt evaluation.',
        iconName: 'Sparkles',
        tools: ['Gemini / OpenAI SDK', 'Node / Python Eval Script'],
        whereUsed: ['AI Engineering Roles', 'Smart EdTech / SaaS', 'Capstone AI Features'],
        englishChannel: 'DeepLearning.AI / Hamel Husain',
        hindiChannel: 'Krish Naik / CampusX',
        searchTopic: 'RAG Evaluation Hybrid Search LLM Tool Calling Production',
        lessonIds: ['bca_s6_ra1', 'bca_s6_ra2', 'bca_s6_ra3'],
        lessonTitles: [
          'Hybrid Search (Keyword BM25 + Vector) & Metadata Filtering in RAG',
          'Safe LLM Tool / Function Calling with Validation & Confirmation Gates',
          'Building a Systematic 20-Case AI Eval Harness Before Shipping Prompts'
        ],
        summaries: [
          'Combine exact keyword matching (SKU codes, section numbers) with semantic vectors for sharper retrieval.',
          'Expose strictly validated, least-privilege backend functions to AI tool-calling flows cleanly.',
          'Stop judging prompts on "2 manual vibes"—benchmark accuracy across 20 golden test queries automatically.'
        ],
        concepts: [
          'Pure Vector Search frequently misses exact acronyms like `"Section 194J"` or error codes like `"ERR_402"`—Hybrid Search (Keyword + Vector) fixes both!',
          'Never tune prompts by guessing blindly: build an automated 20-question Golden Eval Set checking accuracy, JSON validity, and refusal behavior on ungrounded questions.',
          'High-risk AI tool actions (deleting rows, sending emails, charging cards) require explicit deterministic confirmation gates.'
        ],
        whyImportant: 'Moves AI builders past fragile toy demos into reliable production AI engineering.',
        codeOrFormula: [
          'Hybrid Retrieval = RRF(BM25_Keyword_Ranks, Cosine_Vector_Ranks) + Metadata_Filter(sem=6)',
          '// Safe Tool Dispatch:\nif (!ALLOWED_TOOLS.has(call.name)) throw new Error("Blocked unknown tool");',
          'Eval Pass Rate = Correct_Grounded_Answers / Total_Golden_Cases'
        ],
        keyTerms: [
          ['Hybrid Search', 'Fusing exact keyword lexical matching with semantic vector similarity (often via RRF).'],
          ['Metadata Pre-Filter', 'Narrowing chunks by `semester=6` or `subject="BCA"` before vector ranking.'],
          ['Golden Eval Dataset', 'Curated set of input queries + expected facts/refusals verifying prompt changes objectively.'],
          ['Human Confirmation Gate', 'Requiring explicit user approval before destructive or external side-effect tool calls.']
        ],
        branches: [
          ['Better Retrieval', ['Hybrid BM25+Vector', 'Metadata Filters', 'Reranking Intro']],
          ['Safe Tool Calling', ['Strict Schema Args', 'Allowlisted Tools', 'Confirm Destructive']],
          ['Eval Discipline', ['20-Case Golden Set', 'Refusal Testing', 'Regression Diffs']],
          ['Cost & UX', ['Streaming Tokens', 'Prompt Caching', 'Clear Citations']]
        ],
        realLife: [
          'Filtering RAG chunks strictly by `course="BCom" AND semester=3` so BCom students never receive BCA code snippets.',
          'Catching via a 20-case Eval script that tweaking system prompt phrasing broke JSON output on 4 edge cases.',
          'Requiring user confirmation UI before an AI assistant executes `cancelOrder()`.'
        ],
        mistakes: [
          'Tweaking a system prompt for one bug and shipping blindly without testing the 19 other cases that used to pass!',
          'Using pure vector embeddings on exact invoice numbers or product SKUs where keyword search works 10x better.'
        ],
        practicalGoals: [
          'Implement metadata filtering + keyword boost on top of a mini chunk search store.',
          'Build an allowlisted validated tool-call dispatcher rejecting bad args & blocking unauthorized tools.',
          'Write a 10–20 question automated Eval Script scoring prompt variants objectively.'
        ],
        expectedOutputs: [
          'Metadata + Hybrid RAG Prototype',
          'Schema-Validated Tool Dispatcher',
          'Automated AI Prompt Eval Report'
        ],
        quizzes: [
          { q: 'Why does Hybrid Search (Keyword BM25 + Semantic Vector) outperform pure Vector Search on technical docs?', opts: ['Vectors capture conceptual synonyms while BM25 catches exact error codes, IDs, and acronyms like `"GSTR-2B"`', 'BM25 runs without text', 'Vectors ignore English', 'Deletes duplicates'], ans: 'A', exp: 'Lexical + semantic fusion bridges both exact identifiers and natural phrasing.', hint: 'Exact IDs + semantic meaning.', lvl: 'Beginner' },
          { q: 'Why add Metadata Filters (`branch = "BCA"`, `semester = 5`) inside RAG retrieval?', opts: ['Restricts candidate chunks strictly to relevant student context before ranking, preventing cross-course confusion', 'Deletes databases', 'Doubles token cost', 'Skips citations'], ans: 'A', exp: 'Scoped filtering dramatically boosts retrieval precision.', hint: 'Scope chunks before ranking.', lvl: 'Beginner' },
          { q: 'What is "Eval-Driven Development" for AI prompts?', opts: ['Testing every prompt/model tweak systematically against a saved benchmark set of expected passes and edge refusals', 'Asking 1 friend once', 'Changing temperature randomly', 'Ignoring errors'], ans: 'A', exp: 'Automated evals catch prompt regressions objectively instead of guessing.', hint: 'Measure prompt changes objectively.', lvl: 'Beginner' },
          { q: 'When testing a grounded Q&A chatbot, why include 3 "Unanswerable / Out-of-Scope" questions in your Golden Eval Set?', opts: ['Verifies the bot honestly says "Not found in provided notes" instead of fabricating confident hallucinations', 'Crashes the server', 'Wastes tokens intentionally', 'Slows UI'], ans: 'A', exp: 'Measuring appropriate refusal rates protects factual trustworthiness.', hint: 'Test refusal honesty.', lvl: 'Intermediate' },
          { q: 'An AI assistant supports tool calling `sendEmail(to, body)`. Why enforce backend allowlists & human confirmation before sending?', opts: ['Prompt injection in a summarized webpage could otherwise trick the AI into firing unapproved spam or exfiltrating data', 'Emails cost ₹100 each', 'JSON forbids `@`', 'Faster CSS'], ans: 'A', exp: 'External/destructive side-effects need deterministic human or policy gates.', hint: 'Guard external side effects.', lvl: 'Intermediate' },
          { q: 'How does Streaming (`SSE` / `ReadableStream`) improve perceived AI latency dramatically?', opts: ['Displays opening tokens in <400ms instead of making users stare at a blank spinner for 8 full seconds', 'Makes LLM finish generating 10x sooner', 'Eliminates network calls', 'Compresses DB'], ans: 'A', exp: 'Progressive token streaming drastically cuts perceived wait time.', hint: 'Fast Time-To-First-Token UX.', lvl: 'Intermediate' },
          { q: 'Why compute Retrieval Recall@K separately from Final Answer accuracy during RAG debugging?', opts: ['Tells instantly whether wrong answers came from missing context chunks (fix retrieval) vs model ignoring provided text (fix prompt)', 'Doubles vector length', 'Removes Python', 'Saves RAM'], ans: 'A', exp: 'Separating retrieval vs generation metrics pinpoints root causes rapidly.', hint: 'Isolate retrieval vs synthesis.', lvl: 'Advanced' },
          { q: 'What happens when switching to a smaller, cheaper/faster model AFTER building a 20-case automated Eval suite?', opts: ['You objectively verify whether quality stays >=95% while cutting latency & API cost dramatically', 'Cheaper models always fail 100%', 'Evals stop working', 'JSON disappears'], ans: 'A', exp: 'Evals let teams optimize cost/latency confidently with empirical proof.', hint: 'Safe model cost optimization.', lvl: 'Advanced' },
          { q: 'Why validate every argument coming out of an LLM Function Call with Zod/Pydantic BEFORE touching your database?', opts: ['LLMs can occasionally produce wrong types, negative counts, or out-of-range IDs—runtime validation guards system invariants', 'Validators rewrite prompts', 'SQL runs TypeScript', 'Prevents CSS leaks'], ans: 'A', exp: 'Never execute unvalidated probabilistic model outputs against deterministic state.', hint: 'Probabilistic-to-deterministic boundary.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s6_sys_design',
        title: 'System Design Foundations for Engineers',
        category: 'System Architecture',
        description: 'Think at scale: Load Balancers, Caching (Redis), Async Queues, CDN, Read Replicas & pragmatic trade-offs.',
        iconName: 'Network',
        tools: ['Mermaid / Excalidraw', 'Architecture Diagrams'],
        whereUsed: ['Backend Interviews', 'Scalable Startup Design', 'Senior Tech Growth'],
        englishChannel: 'ByteByteGo / Gaurav Sen',
        hindiChannel: 'Gaurav Sen / Keerti Purswani',
        searchTopic: 'System Design Basics Load Balancer Caching Redis Message Queue',
        lessonIds: ['bca_s6_sd1', 'bca_s6_sd2', 'bca_s6_sd3'],
        lessonTitles: [
          'Vertical vs Horizontal Scaling, Load Balancers & Stateless App Design',
          'Caching Strategies (Redis Cache-Aside), TTLs & Database Read Replicas',
          'Async Message Queues (Email/PDF Jobs), Idempotency & Designing URL Shortener'
        ],
        summaries: [
          'Keep web app servers stateless (no local in-memory user sessions!) so Load Balancers can scale horizontally.',
          'Cut hot DB read load by 80% with Redis Cache-Aside + sensible TTL invalidation.',
          'Move slow PDF/email tasks onto background queues and walk through a complete URL Shortener design.'
        ],
        concepts: [
          'If Node Server #1 stores logged-in sessions inside a local JS `const sessions = {}` variable, Server #2 behind a Load Balancer thinks the user is logged out! Store shared state in Redis/DB so servers stay stateless.',
          'Never make a user wait 6 seconds on `POST /register` while sending welcome emails & generating PDF invoices—enqueue a background job and respond `201 Created` in 40ms!',
          'Great system design interviews evaluate clear trade-offs and bottleneck awareness—not cramming 20 buzzwords for 100 users.'
        ],
        whyImportant: 'System design basics set top BCA/engineering candidates apart cleanly during interviews.',
        codeOrFormula: [
          'Cache-Aside Pattern:\n1. Check Redis GET key -> Hit? Return fast!\n2. Miss -> Query Postgres -> SETEX key TTL=300 value -> Return',
          'Stateless Scaling:\nClient -> Load Balancer -> [App1, App2, App3] -> Shared Redis + Primary/Replica Postgres',
          'Throughput Back-of-Envelope:\n1M daily reqs / 86,400 sec ≈ ~12 avg RPS (Peak ~3-5x ≈ 50 RPS)'
        ],
        keyTerms: [
          ['Stateless Server', 'Holding zero user session state in local server RAM so any replica behind a load balancer can serve any request.'],
          ['Cache-Aside (TTL)', 'Checking fast RAM cache first, falling back to DB on miss, and expiring entries cleanly via Time-To-Live.'],
          ['Async Job Queue', 'Decoupling slow work (video/PDF/emails) from fast HTTP response paths using background workers.'],
          ['Read Replica', 'Asynchronous copy of Primary DB handling heavy read traffic while Primary processes writes.']
        ],
        branches: [
          ['Scaling Core', ['Load Balancers', 'Stateless Servers', 'Back-of-Envelope RPS']],
          ['Data Speed', ['Redis Cache-Aside', 'TTL & Invalidation', 'Read Replicas']],
          ['Async Decouple', ['Job Queues', 'Retry + Dead-Letter', 'Idempotent Workers']],
          ['Case Studies', ['URL Shortener', 'Notification Queue', 'Pragmatic Monolith']]
        ],
        realLife: [
          'Understanding why `1,000,000 requests/day` is only `~12 requests/second`—so a well-indexed single Postgres instance handles it easily before sharding!',
          'Moving slow certificate PDF rendering out of Express HTTP requests into a background worker queue.',
          'Sketching a clean Base62 URL Shortener (`short.ly/a9X`) with Redis hot-link cache in 15 minutes.'
        ],
        mistakes: [
          'Proposing Kafka + 12 Microservices + DB Sharding for a college project with 200 users (over-engineering!).',
          'Caching indefinitely with no TTL or invalidation plan (users see stale deleted prices forever!).'
        ],
        practicalGoals: [
          'Estimate RPS & daily storage cleanly for a 500k DAU campus app.',
          'Diagram Cache-Aside + Stateless Auth + Read Replica scaling using Mermaid.',
          'Write a crisp 1-page System Design Walkthrough for a URL Shortener / Quiz Leaderboard.'
        ],
        expectedOutputs: [
          'Back-of-Envelope Capacity Sheet',
          'Stateless + Cache + Queue Diagram',
          'URL Shortener System Design Spec'
        ],
        quizzes: [
          { q: 'Why must backend app servers stay Stateless when scaling horizontally behind a Load Balancer?', opts: ['Any request can land on Server A or Server B next; shared Redis/DB state ensures seamless continuity', 'Stateless servers need no code', 'Load balancers forbid HTTPS', 'RAM disappears'], ans: 'A', exp: 'Storing sessions in local server memory breaks multi-instance load balancing.', hint: 'Shared external session store.', lvl: 'Beginner' },
          { q: 'Roughly how many average Requests Per Second (RPS) equals 864,000 requests per day?', opts: ['100,000 RPS', '10 RPS (864,000 / 86,400 seconds per day)', '1,000 RPS', '0.1 RPS'], ans: 'B', exp: 'There are 86,400 seconds in a day—quick estimation prevents massive over-engineering.', hint: 'Divide by 86,400 seconds.', lvl: 'Beginner' },
          { q: 'Why offload slow Welcome Email + PDF Receipt generation onto an Async Background Queue after `POST /checkout`?', opts: ['Returns instant 50ms confirmation to users and lets workers retry safely if the email provider blinks', 'Queues compress PDFs', 'Browsers ban emails', 'Deletes database'], ans: 'A', exp: 'Decoupling slow external tasks keeps checkout snappy and resilient.', hint: 'Fast response + reliable retries.', lvl: 'Beginner' },
          { q: 'In a Redis Cache-Aside read pattern, what happens on a Cache Miss?', opts: ['App queries DB, stores result in Redis with a TTL expiry, and returns data cleanly', 'Returns 404 Error immediately', 'Crashes server', 'Deletes DB row'], ans: 'A', exp: 'Cache-aside populates on demand and expires stale keys via TTL.', hint: 'DB fallback + populate TTL.', lvl: 'Intermediate' },
          { q: 'What problem does a Dead-Letter Queue (DLQ) solve in background job systems?', opts: ['Quarantines persistently failing jobs after N retries so poison messages do not block healthy queue traffic forever', 'Deletes all logs', 'Prints mail envelopes', 'Restarts Postgres'], ans: 'A', exp: 'DLQs isolate broken jobs for inspection without jamming worker pools.', hint: 'Isolate poison jobs.', lvl: 'Intermediate' },
          { q: 'Why should an early-stage startup start with a Clean Modular Monolith + 1 Managed Postgres before splitting into 15 Microservices?', opts: ['Avoids distributed network failures, deployment complexity, and cross-service transaction pain until team/scale actually needs it', 'Microservices cannot run SQL', 'Monoliths have no APIs', 'Browsers ban microservices'], ans: 'A', exp: 'Premature microservices add severe operational tax with zero early benefit.', hint: 'Avoid premature distribution.', lvl: 'Intermediate' },
          { q: 'A celebrity posts a viral link causing 10,000 concurrent requests to hit an expired Redis key simultaneously ("Cache Stampede"). How do you mitigate it?', opts: ['Request coalescing / single-flight lock (only 1 worker queries DB while others wait briefly) or jittered early refresh', 'Turn off Redis forever', 'Delete the celebrity post', 'Restart load balancer'], ans: 'A', exp: 'Single-flight locks prevent thousands of redundant cold DB hits on hot keys.', hint: 'Prevent thundering herd.', lvl: 'Advanced' },
          { q: 'In a Read Replica setup (`Primary` writes, `Replica` reads), a user updates their profile name and immediately refreshes seeing the OLD name for 200ms. Why?', opts: ['Asynchronous Replication Lag—write reached Primary, but Replica had not applied the change milliseconds later', 'Browser broke HTML', 'Password changed', 'DNS expired'], ans: 'A', exp: 'Read-your-own-writes consistency routes immediate post-write reads to Primary briefly.', hint: 'Replication lag.', lvl: 'Advanced' },
          { q: 'In a Base62 URL Shortener (`[0-9a-zA-Z]`), approximately how many unique 7-character short URLs exist?', opts: ['~7,000', '62^7 ≈ 3.5 Trillion unique combinations', '1 Million', '620'], ans: 'B', exp: '62 choices across 7 positions provides ~3.52 trillion short codes.', hint: 'Exponential base-62 space.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s6_interview_prep',
        title: 'DSA Coding Rounds & Tech Interview Readiness',
        category: 'Career Readiness',
        description: 'Crack software coding rounds & tech panels: pattern recognition, clean dry runs, CS core rapid-fire & STAR resume defense.',
        iconName: 'Briefcase',
        tools: ['LeetCode / NeetCode 75', 'Resume Checklist'],
        whereUsed: ['Campus Tech Placements', 'Off-Campus Internships', 'SDE-1 Interviews'],
        englishChannel: 'NeetCode / Tech Interview Handbook',
        hindiChannel: 'Striver (take U forward) / Apna College',
        searchTopic: 'Software Engineer Tech Interview Prep DSA Patterns Resume India',
        lessonIds: ['bca_s6_ip1', 'bca_s6_ip2', 'bca_s6_ip3'],
        lessonTitles: [
          'DSA Pattern Recognition: Map Input Constraints to Patterns in 60 Seconds',
          'Live Coding Etiquette: Clarify Edge Cases, Think Aloud & Dry-Run Before Code',
          'CS Core Rapid-Fire (SQL/OS/Networks), Resume Bullet Proofing & STAR Defense'
        ],
        summaries: [
          'Stop memorizing random problems—spot Two Pointers, Hash Map, Stack, Heap, BFS, or Binary Search from clues.',
          'Communicate constraints (`N <= 10^5` -> needs O(n log n) max), propose brute force, then code clean optimal logic.',
          'Craft quantified GitHub/project resume bullets and defend technical decisions smoothly.'
        ],
        concepts: [
          'Input constraint `N <= 10^5` immediately rules out O(n^2) nested loops (10^10 ops -> TLE!)—you already know you need O(n) or O(n log n) before typing 1 line!',
          'Silent coders who jump straight into typing fail interviews even if code compiles; strong candidates clarify empty/duplicate edge cases first and dry-run an example cleanly.',
          'Resume rule: Never put a skill on your resume you cannot answer basic follow-up questions about under pressure.'
        ],
        whyImportant: 'Converts 6 semesters of technical depth into confident internship and software engineer job offers.',
        codeOrFormula: [
          'Constraint Cheat Sheet:\nN <= 20 -> Backtracking | N <= 10^3 -> O(n^2) | N <= 10^5 -> O(n log n) or O(n) | N <= 10^9 -> O(log n) Binary Search',
          'Interview Flow:\n1. Clarify Inputs/Edges (2m) -> 2. Brute + Optimal Idea & Big-O (5m) -> 3. Clean Code (12m) -> 4. Dry-Run Trace (4m)',
          'Resume Bullet: "Built [Project] using [Stack]; solved [Challenge] resulting in [Metric/Proof]"'
        ],
        keyTerms: [
          ['Constraint-to-Complexity', 'Deducing required Big-O time budget straight from problem `N` bounds.'],
          ['Dry-Run Trace', 'Stepping line-by-line through a tricky small test case on paper/board to catch off-by-one bugs.'],
          ['Brute-to-Optimal', 'Stating simple baseline correctness first, then identifying bottleneck (e.g., inner loop -> Hash Map).'],
          ['Honest Resume Rule', 'Only listing stacks and project features you can cleanly explain and debug live.']
        ],
        branches: [
          ['Pattern Clues', ['Sorted -> BinSearch', 'Pairs -> Hash/2Ptr', 'Shortest Hop -> BFS']],
          ['Live Execution', ['Clarify Edges First', 'Think Aloud', 'Line-by-Line Trace']],
          ['CS Core Blitz', ['SQL Indexing/ACID', 'HTTP/TLS/TCP', 'OOP & Processes']],
          ['Resume & Behavioral', ['Live Project Links', 'Quantified Bullets', 'STAR Bug Stories']]
        ],
        realLife: [
          'Catching an `idx <= len(arr)` off-by-one IndexError during your 2-minute whiteboard dry-run *before* hitting Run!',
          'Recognizing `"Top K Frequent Items"` immediately signals Min-Heap / Bucket Sort O(n log K) instead of full sort.',
          'Turning your Semester 6 Capstone into a sharp 2-minute architecture & bug-fix story that wows panel engineers.'
        ],
        mistakes: [
          'Starting to code in silence immediately without asking whether array can be empty, negative, or contain duplicates.',
          'Listing "Kubernetes, Blockchain, Rust" on a resume after watching one 10-minute video—interviewer asks 1 deep question and trust collapses.'
        ],
        practicalGoals: [
          'Map 8 classic interview problem prompts cleanly to exact Big-O constraints and patterns.',
          'Record/write a full structured 4-step walkthrough + dry-run trace for Two-Sum / Valid Parentheses / Merge Intervals.',
          'Audit and refine your 1-page Tech Resume with live project links + 3 STAR stories.'
        ],
        expectedOutputs: [
          'Constraint-to-Pattern Cheat Matrix',
          'Full 4-Step Annotated Problem Walkthrough',
          '1-Page ATS-Clean Software Tech Resume'
        ],
        quizzes: [
          { q: 'An array problem specifies `1 <= nums.length <= 10^5` with a 1-second time limit. Which Big-O complexity will Time Limit Exceed (TLE)?', opts: ['O(n)', 'O(n log n)', 'O(n^2) nested double loop (~10^10 operations)', 'O(log n)'], ans: 'C', exp: 'Modern judges execute ~10^7–10^8 simple ops/sec; `10^10` far exceeds 1 second.', hint: 'Compute N^2 for 10^5.', lvl: 'Beginner' },
          { q: 'What is the BEST first 60-second move after an interviewer reads you a coding problem?', opts: ['Type `for(i=0...)` silently right away', 'Restate goal in own words, ask clarifying edge questions (empty, duplicates, sorted?), and test a tiny example', 'Ask for the answer', 'Close IDE'], ans: 'B', exp: 'Clarifying constraints upfront prevents solving the wrong specification.', hint: 'Clarify & align before coding.', lvl: 'Beginner' },
          { q: 'Which pattern immediately springs to mind when asked for "Minimum steps / shortest unweighted path in a grid or graph"?', opts: ['Breadth-First Search (BFS with Queue)', 'Bubble Sort', 'Stack DFS only', 'SQL JOIN'], ans: 'A', exp: 'BFS explores distance layers sequentially to guarantee shortest unweighted hops.', hint: 'Shortest unweighted hops.', lvl: 'Beginner' },
          { q: 'When stuck jumping straight to the clever O(n) trick in a live interview, what earns huge partial credit and unblocks your brain?', opts: ['State the simple O(n^2) Brute Force approach clearly, pinpoint the repeated work bottleneck, then optimize it', 'Sit completely silent for 10 minutes', 'Give up immediately', 'Delete problem'], ans: 'A', exp: 'Demonstrating clear structured progression often leads directly to the hash/two-pointer insight.', hint: 'Optimize bottleneck from brute force.', lvl: 'Intermediate' },
          { q: 'Which clue inside a problem statement strongly hints at Binary Search on Answer (`O(log Range * Check)`)?', opts: ['Finding minimum/maximum threshold `X` where all values >= X satisfy a monotonic feasibility condition', 'Printing linked list', 'Counting vowels', 'Converting hex'], ans: 'A', exp: 'Monotonic feasibility curves (`False, False, True, True`) admit Binary Search cleanly.', hint: 'Monotonic True/False threshold.', lvl: 'Intermediate' },
          { q: 'After finishing coding in an interview, what should you do BEFORE saying "I am done"?', opts: ['Dry-run through both a normal case and a tiny edge case (`[]`, 1 element) tracking variable states cleanly', 'Close laptop immediately', 'Rewrite into another language', 'Add 20 blank lines'], ans: 'A', exp: 'Catching your own off-by-one bug during dry-run turns a mistake into a green flag.', hint: 'Self-verify via trace.', lvl: 'Intermediate' },
          { q: 'Why does listing 18 flashy buzzwords you touched once ("Kubernetes, GraphQL, Rust, Solidity") hurt your tech resume?', opts: ['Interviewers freely drill deep on ANY listed keyword—failing basics destroys credibility across the rest of your strong skills', 'PDFs run out of ink', 'ATS deletes commas', 'Browsers fail'], ans: 'A', exp: 'Curate an honest, focused stack where you can confidently defend every listed tool.', hint: 'Depth beats keyword stuffing.', lvl: 'Advanced' },
          { q: 'When asked "Tell me about the hardest bug you fixed in your project," what earns an immediate hire signal?', opts: ['Specific symptom -> how you isolated root cause via logs/DevTools/SQL -> exact fix -> test/preventive safeguard added', 'Saying "I never get bugs"', 'Saying "I asked ChatGPT and pasted it"', 'Blaming Wi-Fi'], ans: 'A', exp: 'Systematic debugging methodology proves genuine production readiness.', hint: 'Diagnose -> Fix -> Safeguard.', lvl: 'Advanced' },
          { q: 'Why include exact GitHub Repo + Live Demo URLs clickable right beside your Capstone title on a PDF resume?', opts: ['Removes all friction so panel engineers can inspect code cleanliness and working UI in 10 seconds', 'Makes PDF colorful', 'Replaces education section', 'Required by HTTP'], ans: 'A', exp: 'Direct clickable proof validates skills faster than any bullet claim.', hint: 'Clickable proof of work.', lvl: 'Advanced' }
        ]
      })
    ]
  }
];
