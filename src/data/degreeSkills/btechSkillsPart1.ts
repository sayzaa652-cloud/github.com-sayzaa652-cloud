import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BTECH_SEMESTERS_1_TO_3: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    subtitle: 'Engineering Foundations: Python/C Coding, Git & Linux, Engineering Graphics/Tools, Scientific Computing, AI Literacy & Tech Writing',
    modules: [
      buildCompactCourse({
        id: 'btech_s1_prog_core',
        title: 'Engineering Problem Solving with C & Python',
        category: 'Engineering Programming',
        description: 'Build algorithmic rigor across C pointers/arrays and clean Python scripting for engineering computations.',
        iconName: 'Terminal',
        tools: ['GCC / Python 3', 'VS Code'],
        whereUsed: ['First-Year Engineering Labs', 'Embedded & Software Prep', 'Numerical Modeling'],
        englishChannel: 'freeCodeCamp / Neso Academy',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'C and Python Programming Engineering First Year Apna College CodeWithHarry',
        lessonIds: ['btech_s1_pc1', 'btech_s1_pc2', 'btech_s1_pc3'],
        lessonTitles: [
          'Flowcharts, Dry-Run Tracing, Functions & Memory Representation in C',
          'Pointers, Arrays, Matrix Loops & Safe String Boundaries',
          'Python Scripting Speed: Functions, File I/O & Unit Verification'
        ],
        summaries: [
          'Trace loop invariants on paper before compiling C programs to eliminate off-by-one crashes.',
          'Master 2D engineering matrices, pass-by-pointer swaps, and safe bounds checking in C.',
          'Solve numerical engineering calculations rapidly using Python scripts and clean test assertions.'
        ],
        concepts: [
          'Engineering code controls real sensors, structural calculations, and production servers—learning both compiled C memory control and rapid Python scripting builds unbeatable versatility.',
          'Always dry-run nested matrix indices (`arr[i][j]`) on a 3×3 grid before typing code.',
          'Compiler warnings (`gcc -Wall -Wextra`) are free early bug-detectors—never ignore them!'
        ],
        whyImportant: 'First-year B.Tech coding separates engineers who guess syntax from those who reason clearly about memory and logic.',
        codeOrFormula: [
          'gcc -Wall -Wextra -O2 lab1.c -o lab1 && ./lab1',
          '// Safe 2D matrix transpose in C:\nfor(int i=0;i<r;i++) for(int j=0;j<c;j++) T[j][i] = A[i][j];',
          'def trapz_integral(ys, dx):\n    return dx * (0.5*ys[0] + sum(ys[1:-1]) + 0.5*ys[-1])'
        ],
        keyTerms: [
          ['Dry-Run Trace Table', 'Stepping variable states row-by-row manually on small inputs to verify loop logic.'],
          ['Pointer Dereference', 'Accessing or modifying memory directly via an address pointer (`*ptr`) in C.'],
          ['Compiler Warnings', 'Static analyzer diagnostics (`-Wall`) catching uninitialized reads or type truncation before runtime.'],
          ['Floating-Point Precision', 'Understanding why `0.1 + 0.2 != 0.3` exactly in IEEE-754 binary floats—compare tolerances instead!']
        ],
        branches: [
          ['C Fundamentals', ['Control Flow', 'gcc -Wall Clean', 'Stack vs Heap']],
          ['Pointers & Matrices', ['2D Array Bounds', 'Pass by Pointer', 'Null Terminator \\0']],
          ['Python Agility', ['Modular Defs', 'CSV/Log Parsing', 'Numerical Scripts']],
          ['Float Safety', ['IEEE-754 Epsilon', 'Unit Assertions', 'Edge Input Checks']]
        ],
        realLife: [
          'Checking sensor threshold comparisons cleanly using `abs(a - b) < 1e-6` instead of exact float `==`.',
          'Multiplying stiffness/stress matrices cleanly in C lab assignments with zero out-of-bounds bugs.',
          'Writing a Python script parsing 500 oscilloscope CSV samples in 1 second.'
        ],
        mistakes: [
          'Comparing floating-point physical measurements with exact `if (temp == 36.6)` instead of tolerance bands.',
          'Ignoring compiler warnings or accessing `arr[N]` past zero-indexed `N-1` bounds.'
        ],
        practicalGoals: [
          'Write and compile C Matrix Multiplication + Pointer Swap programs with zero `-Wall` warnings.',
          'Write a Python Trapezoidal Integration & Temperature Converter script with `assert` tolerance tests.',
          'Produce a clean dry-run trace table resolving an off-by-one loop defect.'
        ],
        expectedOutputs: [
          'Warning-Free C Matrix & Pointer Lab',
          'Python Numerical Script + Float Tests',
          'Loop Trace & Boundary Debug Log'
        ],
        quizzes: [
          { q: 'Why should engineering programs avoid testing floating-point calculations with exact `if (x == 0.3)`?', opts: ['IEEE-754 binary floats introduce tiny rounding inaccuracies (`0.1+0.2 = 0.30000000000000004`); compare `fabs(x - 0.3) < 1e-9`', 'Floats cannot equal numbers', 'C forbids decimals', 'Python rounds to integers'], ans: 'A', exp: 'Binary representation cannot encode most base-10 decimals exactly; tolerance comparison prevents subtle misses.', hint: 'Binary floating-point precision.', lvl: 'Beginner' },
          { q: 'Which GCC command enables thorough compile-time warnings to spot uninitialized variables early?', opts: ['`gcc -Wall -Wextra main.c`', '`gcc -silent`', '`gcc -hide`', '`gcc -no-errors`'], ans: 'A', exp: 'Enabling `-Wall -Wextra` catches classic C bugs before execution.', hint: 'Turn on all compiler warnings.', lvl: 'Beginner' },
          { q: 'In a zero-indexed C array `int sensor[10]`, what is the valid index range?', opts: ['`1` to `10`', '`0` to `9` (touching `sensor[10]` writes out-of-bounds memory!)', '`0` to `10`', '`-1` to `9`'], ans: 'B', exp: 'Array size `N` runs indices `0` through `N-1`.', hint: 'Zero-based indexing limits.', lvl: 'Beginner' },
          { q: 'Why pass an array size `size_t len` alongside `int *arr` into C helper functions?', opts: ['Arrays decay into bare pointers when passed to functions, losing total byte length information', 'Pointers double array speed', 'C deletes integers', 'Prevents printing'], ans: 'A', exp: '`sizeof(arr)` inside a C function returns pointer size (8 bytes), not total array length!', hint: 'Pointer decay loses array length.', lvl: 'Intermediate' },
          { q: 'When prototyping a quick data plot or numerical formula check, why reach for Python while reserving C for bare-metal firmware?', opts: ['Python slashes prototyping time via rich libraries while C gives deterministic hardware/memory control', 'Python runs faster than assembly', 'C cannot print numbers', 'Both are identical'], ans: 'A', exp: 'Choosing the right abstraction level maximizes engineering productivity.', hint: 'Prototyping speed vs bare-metal control.', lvl: 'Intermediate' },
          { q: 'What bug happens if `int res = 5 / 2;` runs in C expecting `2.5`?', opts: ['Integer division truncates fraction to `2`; use `5.0 / 2` or `(double)a / b`', 'Returns `3`', 'Compiler crashes', 'Prints `2.5` automatically'], ans: 'A', exp: 'Dividing two integers performs floor/truncating integer division in C.', hint: 'Integer division truncation.', lvl: 'Intermediate' },
          { q: 'Why keep hardware I/O (`scanf`/`input`) separated from pure mathematical computation functions?', opts: ['Pure compute functions can be automated-tested rapidly against known mathematical vectors without manual typing', 'C forbids functions', 'Math breaks printing', 'RAM drops'], ans: 'A', exp: 'Separating pure logic from I/O enables deterministic automated regression tests.', hint: 'Testable pure compute units.', lvl: 'Advanced' },
          { q: 'What occurs if a C sensor logger allocates heap buffers with `malloc()` inside an infinite microcontroller `while(1)` loop without calling `free()`?', opts: ['Continuous memory leak eventually exhausts RAM and freezes/crashes the device', 'Heap auto-cleans every minute', 'CPU gets cooler', 'Pointers speed up'], ans: 'A', exp: 'Embedded/long-running loops require static buffers or strict deterministic `free()` pairing.', hint: 'Loop leak exhaustion.', lvl: 'Advanced' },
          { q: 'Why run AddressSanitizer (`-fsanitize=address`) during engineering C lab testing?', opts: ['Immediately catches silent out-of-bounds heap/stack reads and use-after-free memory corruption with exact line numbers', 'Makes binary twice as small', 'Hides bugs', 'Turns C into Java'], ans: 'A', exp: 'Sanitizers expose subtle memory corruption that might otherwise pass small lab inputs quietly.', hint: 'Runtime memory-safety detector.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s1_git_linux',
        title: 'Git, GitHub & Linux Engineering Workflow',
        category: 'Developer Tools',
        description: 'Master Git branching, conflict merging, Linux shell pipes/grep, SSH workflows & clean open-source teamwork.',
        iconName: 'GitBranch',
        tools: ['Git CLI', 'Linux / WSL Terminal', 'GitHub'],
        whereUsed: ['All B.Tech Branches', 'Hackathons', 'Lab & Project Teams'],
        englishChannel: 'Fireship / NetworkChuck',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'Git GitHub Linux Shell Tutorial CodeWithHarry Apna College',
        lessonIds: ['btech_s1_gl1', 'btech_s1_gl2', 'btech_s1_gl3'],
        lessonTitles: [
          'Git Snapshot Model: Commits, Branches, Pull Requests & `.gitignore`',
          'Linux CLI Fluency: Permissions (`chmod`), `grep` Pipelines & Environment `PATH`',
          'SSH Keys, Resolving Team Merge Conflicts & Reproducible Lab Repos'
        ],
        summaries: [
          'Version-control code, CAD notes, or lab reports cleanly on branches without destructive zip copies.',
          'Search project trees rapidly with `grep -rn`, pipe filters cleanly, and fix script execute permissions.',
          'Authenticate securely to GitHub via SSH keys and resolve overlapping team PR conflicts smoothly.'
        ],
        concepts: [
          'Whether you study CSE, ECE, or Mechanical Engineering, Git saves every team from losing days of code/simulation scripts right before project demos!',
          'Linux `grep -rn "ERROR" logs/` + pipes (`| sort | uniq -c`) diagnose broken lab runs 20x faster than clicking through folders manually.',
          'Clean `.gitignore` stops multi-hundred-MB compiled `.exe` binaries, `.venv`, or `node_modules` from clogging GitHub.'
        ],
        whyImportant: 'Universal engineering collaboration baseline from Semester 1 labs through Semester 8 industry internships.',
        codeOrFormula: [
          'git switch -c feat/sensor-filter\ngit add src/ && git commit -m "feat: add moving average filter"',
          'grep -rn "TODO" src/ | wc -l\nchmod +x run_tests.sh && ./run_tests.sh',
          '# .gitignore\n*.o\n*.exe\nnode_modules/\n.venv/\n.env'
        ],
        keyTerms: [
          ['Commit Graph', 'Directed acyclic snapshot chain recording clean incremental history with rollback safety.'],
          ['`chmod +x`', 'Grants executable bit on Linux shell scripts (`./run.sh`).'],
          ['`.gitignore`', 'Excludes build artifacts (`*.o`, `dist/`, `.venv/`) and secrets (`.env`) from repository tracking.'],
          ['Merge Conflict', 'Explicit Git pause marker (`<<<<<<< HEAD`) when two teammates edit identical file lines.']
        ],
        branches: [
          ['Git Core', ['add / commit / log', 'switch -c Branches', 'Clean .gitignore']],
          ['Linux Pipes', ['ls / find / grep', 'chmod 755/600', 'PATH & Env Vars']],
          ['Team Flow', ['Pull Requests', 'Resolve Conflicts', 'Atomic Commits']],
          ['Security', ['Ed25519 SSH Key', 'Never Push .env', 'Tag Releases']]
        ],
        realLife: [
          'Fixing a broken lab assignment instantly using `git diff` and `git restore` to compare yesterday working snapshot!',
          'Sharing a clean team robotics repo on GitHub with `.gitignore` excluding huge ROS/build binaries.',
          'Inspecting which port a hung local dev server still holds using `lsof -i :3000`.'
        ],
        mistakes: [
          'Committing compiled `.o`/`.exe` binaries or 50,000 `node_modules` files into Git.',
          'Running `git push --force` on shared team `main` wiping teammates commits.'
        ],
        practicalGoals: [
          'Create a multi-commit feature branch repo with `.gitignore` ignoring build binaries & `.env`.',
          'Write and execute a permission-safe Linux shell script chaining `grep | sort | wc -l`.',
          'Simulate and cleanly merge two competing branch edits via VS Code conflict resolution.'
        ],
        expectedOutputs: [
          'Clean Branching Git Repo + .gitignore',
          'Executable Linux Log Filter Script',
          'Resolved Merge Conflict Commit'
        ],
        quizzes: [
          { q: 'Why add `*.o`, `*.exe`, `.venv/`, and `.env` inside `.gitignore` on B.Tech project repos?', opts: ['Keeps platform-specific compiled binaries, huge dependencies, and secret `.env` keys out of shared Git history', 'GitHub deletes C files', 'Makes terminal green', 'Required by GCC'], ans: 'A', exp: 'Track clean human source code & manifest files—never rebuildable binaries or secrets.', hint: 'Source yes, artifacts/secrets no.', lvl: 'Beginner' },
          { q: 'Which shell command counts how many lines contain `"TIMEOUT"` across all files inside `logs/`?', opts: ['`grep -r "TIMEOUT" logs/ | wc -l`', '`mkdir TIMEOUT`', '`chmod +x logs/`', '`rm logs/`'], ans: 'A', exp: 'Recursive `grep` piped to `wc -l` counts matching lines fast.', hint: 'Recursive search + line count.', lvl: 'Beginner' },
          { q: 'What happens if you accidentally delete half your working `main.c` file locally *before* committing recent tweaks vs *since* last commit?', opts: ['`git restore main.c` recovers the last committed clean state immediately', 'File is gone forever', 'Need new laptop', 'C compiler restores it'], ans: 'A', exp: 'Committed snapshots provide instant local rollback safety.', hint: 'Instant Git rollback.', lvl: 'Beginner' },
          { q: 'Why authenticate Git CLI with Ed25519 SSH keys rather than typing passwords?', opts: ['Cryptographic key auth resists password guessing and works seamlessly across scripts & multi-repo tooling', 'SSH keys skip internet', 'Passwords forbid branches', 'Faster Wi-Fi'], ans: 'A', exp: 'SSH key pairs provide strong passwordless developer authentication.', hint: 'Cryptographic remote auth.', lvl: 'Intermediate' },
          { q: 'Why use `git diff` BEFORE running `git add . && git commit`?', opts: ['Catches leftover debug `printf`s, accidental `.env` edits, or unrelated formatting noise before saving history', 'Deletes changed lines', 'Reverts branches', 'Compresses files'], ans: 'A', exp: 'Self-reviewing diffs keeps every commit clean and focused.', hint: 'Self-review before committing.', lvl: 'Intermediate' },
          { q: 'What happens when a teammate runs `git push --force` recklessly onto shared `main`?', opts: ['Can overwrite and erase fellow teammates already-pushed commits from remote history', 'Auto-fixes all bugs', 'Doubles test speed', 'Creates PR'], ans: 'A', exp: 'Never force-push shared `main`; use `git pull --rebase` on feature branches or `git push --force-with-lease`.', hint: 'Protect shared commit history.', lvl: 'Intermediate' },
          { q: 'In Linux, if your freshly installed Python/Node CLI tool prints `"command not found"`, which environment variable should you inspect?', opts: ['`$PATH` (colon-separated binary lookup directories)', '`$HOME` color', '`$USER` length', '`$PWD`'], ans: 'A', exp: 'Shell resolves command names by searching `$PATH` directories in order.', hint: 'Executable search path.', lvl: 'Advanced' },
          { q: 'Why use `set -euo pipefail` at the top of automation `.sh` build scripts?', opts: ['Stops script immediately on any failing step, unset variable, or failed pipe rather than masking silent partial builds', 'Speeds compiler 5x', 'Hides errors', 'Deletes logs'], ans: 'A', exp: 'Fail-fast bash mode prevents cascading damage from earlier errors.', hint: 'Strict bash error guard.', lvl: 'Advanced' },
          { q: 'During a tricky merge conflict, why run project compile & unit tests *after* clicking "Accept Both/Current" before finalizing merge commit?', opts: ['Both versions might import conflicting symbols or duplicate blocks that silently fail compilation!', 'Git already compiles C', 'Tests skip merges', 'Saves 1 commit'], ans: 'A', exp: 'Syntactically resolving markers does not prove merged logic compiles or passes tests.', hint: 'Verify merged build + tests.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s1_cad_tools',
        title: 'Engineering Graphics, CAD Intro & Technical Diagrams',
        category: 'Engineering Tools',
        description: 'Read orthographic projections, tolerances, vector schematics & clean SVG/CAD engineering documentation.',
        iconName: 'Compass',
        tools: ['FreeCAD / LibreCAD / Draw.io', 'Engineering Drawing Standards'],
        whereUsed: ['Mechanical / Civil / ECE Design', 'System Architecture', 'Hardware Prototyping'],
        englishChannel: 'TikTokEngineers / FreeCAD Academy',
        hindiChannel: 'Manas Patnaik / Gate Smashers',
        searchTopic: 'Engineering Graphics Orthographic Projection FreeCAD Basics',
        lessonIds: ['btech_s1_cg1', 'btech_s1_cg2', 'btech_s1_cg3'],
        lessonTitles: [
          '1st vs 3rd Angle Orthographic Projection, Scale & Isometric Views',
          'Parametric Sketching, Constraints & Dimension Tolerances in CAD',
          'Clean Block, Circuit & Software-Hardware Interface Diagrams'
        ],
        summaries: [
          'Read multi-view engineering blueprints accurately across Front, Top, and Side orthographic projections.',
          'Constrain CAD sketches geometrically (`Parallel`, `Tangent`, `Symmetric`) instead of fragile unlinked lines.',
          'Draw clean labeled hardware/system interface diagrams linking sensors, controllers, and software.'
        ],
        concepts: [
          'Every physical device starts on paper/CAD—if an engineer draws ambiguous hidden edges or missing tolerances (`±0.1 mm`), machine shops waste thousands on unusable parts!',
          'Parametric CAD lets you change one mounting hole diameter from `5 mm` to `6 mm` and watch the entire bracket regenerate cleanly without breaking edges.',
          'Even CSE/IT engineers use clean schematic discipline when drawing hardware sensor pins, deployment topologies, and circuit blocks.'
        ],
        whyImportant: 'Builds visual spatial precision expected across first-year B.Tech Engineering Drawing labs and interdisciplinary hardware projects.',
        codeOrFormula: [
          'Projection Standard:\nFirst-Angle (BIS / India / ISO): Top view placed BELOW Front view\nThird-Angle (ANSI / US): Top view placed ABOVE Front view',
          'Parametric Rule: Fully Constrained Sketch (0 Degrees of Freedom left!) before Extruding!',
          'Tolerance Cost Rule: Tighter ±0.01mm costs exponentially more than ±0.2mm -> specify tight only on mating surfaces!'
        ],
        keyTerms: [
          ['Orthographic Projection', '2D perpendicular Front, Top, and Side views capturing exact geometry without perspective distortion.'],
          ['Parametric Constraint', 'Geometric/dimensional rule (`Equal`, `Coincident`, `Ø10mm`) keeping CAD models editable cleanly.'],
          ['Tolerance (±)', 'Permissible manufacturing deviation balancing functional fit against machining cost.'],
          ['Interface Block Diagram', 'Clear schematic showing power, signal, protocol (`UART/I2C/HTTP`), and direction arrows.']
        ],
        branches: [
          ['Blueprint Reading', ['1st vs 3rd Angle', 'Hidden & Center Lines', 'Section Views']],
          ['Parametric CAD', ['Zero DOF Constraint', 'Origin Symmetry', 'Dimension Driven']],
          ['Tolerances', ['Clearance vs Fit', 'Cost vs Precision', 'Units Always Shown']],
          ['System Diagrams', ['Pinout & Power Rails', 'Protocol Labels', 'Clean Legends']]
        ],
        realLife: [
          'Spotting missing Front/Top projection alignment before submitting a first-year Engineering Drawing sheet.',
          'Editing 1 parametric dimension inside FreeCAD/Fusion to adjust a 3D-printed robot sensor mount in 10 seconds.',
          'Adding explicit `3.3V vs 5V` voltage labels onto a team microcontroller diagram preventing fried chips!'
        ],
        mistakes: [
          'Drawing un-constrained floating CAD lines that explode into tangled triangles when one length changes.',
          'Specifying tight `±0.005mm` tolerances on non-critical outer edges (multiplies fabrication quote 10x!).'
        ],
        practicalGoals: [
          'Identify Front, Top, and Side views correctly across 4 isometric parts using 1st-Angle projection.',
          'Build a fully constrained parametric L-bracket / enclosure sketch (0 Degrees of Freedom) in FreeCAD/CAD.',
          'Create a crisp labeled Block/Interface Schematic showing Power, Ground, Data lines, and Units.'
        ],
        expectedOutputs: [
          'Orthographic Projection Verification Sheet',
          'Fully Constrained Parametric CAD Sketch',
          'Labeled System Interface Schematic'
        ],
        quizzes: [
          { q: 'Under India’s BIS / ISO First-Angle Projection convention, where is the Top View positioned relative to the Front View?', opts: ['Directly BELOW the Front View', 'Directly ABOVE the Front View', 'On the far right corner randomly', 'Rotated 45 degrees'], ans: 'A', exp: 'In First-Angle projection, looking down projects the Top View onto the horizontal plane underneath Front View.', hint: 'BIS/ISO standard placement.', lvl: 'Beginner' },
          { q: 'What does a dashed line (`- - - -`) represent in standard orthographic engineering drawings?', opts: ['A cut edge', 'Hidden interior edge or hole invisible from the current outside view', 'Center axis of symmetry', 'Dimension arrow'], ans: 'B', exp: 'Dashed lines depict concealed internal features cleanly.', hint: 'Invisible interior geometry.', lvl: 'Beginner' },
          { q: 'Why make CAD sketches **"Fully Constrained"** (0 Degrees of Freedom) before extruding into 3D solids?', opts: ['Prevents unexpected distortion when you later update a single bolt or wall dimension', 'Turns sketches colorful', 'Eliminates units', 'Required for JPEG export'], ans: 'A', exp: 'Deterministic geometric & dimensional constraints preserve design intent during revisions.', hint: 'Stable parametric edits.', lvl: 'Beginner' },
          { q: 'Why avoid stamping ultra-tight machining tolerances (`±0.005 mm`) on non-mating outer cosmetic walls?', opts: ['Manufacturing time, scrap rate, and machining cost escalate dramatically when unnecessary tight tolerances are specified', 'Parts become heavier', 'CAD crashes', 'Units turn inches'], ans: 'A', exp: 'Reserve precision tolerances strictly for critical bearing/mating interfaces.', hint: 'Cost-effective tolerancing.', lvl: 'Intermediate' },
          { q: 'What crucial engineering information prevents burning out electronics when drawing a System Block Diagram?', opts: ['Explicit voltage rails (`3.3V / 5V / 12V`), ground reference, and communication protocol (`SPI / I2C / UART`) labels', 'Bright gradient shadows', 'Artist signature', 'Hidden gridlines'], ans: 'A', exp: 'Voltage-level and protocol clarity prevents costly hardware mismatches.', hint: 'Explicit electrical interfaces.', lvl: 'Intermediate' },
          { q: 'When dimensioning an orthographic drawing cleanly, why avoid chaining redundant dimensions across every segment?', opts: ['Over-dimensioning causes tolerance stack-up confusion; dimension from clean functional datum edges instead', 'Numbers take ink', 'Software deletes commas', 'CAD bans 3 numbers'], ans: 'A', exp: 'Datum dimensioning controls functional cumulative error cleanly.', hint: 'Datum-based tolerance control.', lvl: 'Intermediate' },
          { q: 'Why anchor a symmetric CAD bracket sketch centered on the Origin `(0,0)` rather than floating randomly?', opts: ['Enables clean Mirror planes, symmetric fillets, and predictable assembly mates later', 'Makes part heavier', 'Required for 2D printing', 'Deletes lines'], ans: 'A', exp: 'Origin-centered symmetry streamlines downstream assemblies and edits.', hint: 'Downstream assembly symmetry.', lvl: 'Advanced' },
          { q: 'When a complex part has deep stepped internal channels where overlapping dashed hidden lines turn unreadable, what drawing view fixes clarity?', opts: ['A **Section View** slicing virtually through the cutting plane to expose interior walls cleanly', 'Zoom out 10x', 'Delete hidden lines silently', 'Use 3D neon'], ans: 'A', exp: 'Cross-sectional views clarify internal geometry cleanly without spaghetti dashed lines.', hint: 'Cross-section internal clarity.', lvl: 'Advanced' },
          { q: 'Before exporting an STL mesh for 3D printing a designed bracket, what geometric defect MUST you verify is absent?', opts: ['Non-manifold open gaps or unjoined zero-thickness faces ("not watertight") plus print overhang limits', 'Missing colors', 'Text font', 'File created Monday'], ans: 'A', exp: '3D slicers require closed watertight manifold solids and printable overhangs.', hint: 'Watertight manifold solid.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s1_sci_compute',
        title: 'Scientific Computing & Engineering Math Tools',
        category: 'Engineering Math',
        description: 'Solve linear systems, calculus plots, curve fitting & unit-safe engineering calculations using Python NumPy/SciPy & Excel.',
        iconName: 'Calculator',
        tools: ['Python NumPy / Matplotlib', 'Excel Solver Basics'],
        whereUsed: ['Engineering Labs', 'Signal & Stress Analysis', 'Data Science Prep'],
        englishChannel: '3Blue1Brown / Mr. P Solver',
        hindiChannel: 'Gajendra Purohit / Krish Naik',
        searchTopic: 'Python NumPy SciPy Linear Algebra Plotting Engineering Math',
        lessonIds: ['btech_s1_sc1', 'btech_s1_sc2', 'btech_s1_sc3'],
        lessonTitles: [
          'Vectors, Matrices & Solving `Ax = b` Linear Systems in NumPy',
          'Plotting Physical Curves, Least-Squares Fitting & Error Bars in Matplotlib',
          'Dimensional Analysis, Unit Conversion Safety & Numerical Root Finding'
        ],
        summaries: [
          'Solve circuit mesh equations (`Ax = b`) and matrix transforms cleanly using `np.linalg.solve()`.',
          'Plot experimental lab datasets with best-fit linear/polynomial curves, `R^2`, and error bars.',
          'Verify physical units consistently in formulas so Mars-probe metric/imperial crashes never happen!'
        ],
        concepts: [
          'Instead of grinding 4×4 determinants by hand for circuit loops or structural trusses, engineers validate answers instantly with `np.linalg.solve(A, b)` (never computing slow/unstable `inv(A) @ b`!).',
          'Every physical lab plot MUST show explicit units (`Time (s)`, `Voltage (V)`), measured scatter dots vs fitted theoretical curve, and error bars.',
          'Dimensional Check catches 80% of engineering algebra errors immediately (`Force = kg*m/s^2` — if both sides units don’t match, the formula is guaranteed wrong!).'
        ],
        whyImportant: 'Transforms abstract Calculus & Linear Algebra theory straight into computational engineering tools.',
        codeOrFormula: [
          'import numpy as np\nx = np.linalg.solve(A, b)  # Accurate & faster than inv(A) @ b',
          '# Least squares polynomial fit:\ncoeffs = np.polyfit(x_data, y_data, deg=1) # slope, intercept',
          'Unit Safety Guard: Always suffix variable units -> velocity_mps, pressure_kpa, angle_rad!'
        ],
        keyTerms: [
          ['`np.linalg.solve`', 'Numerically stable solver for `Ax = b` avoiding explicit matrix inversion rounding loss.'],
          ['Least-Squares Fit', 'Finding curve parameters minimizing sum of squared vertical residuals against noisy lab measurements.'],
          ['Unit Suffixing', 'Naming variables explicitly (`temp_c`, `angle_rad`) to prevent unit-mismatch bugs in code.'],
          ['Residual Plot', 'Plotting `(y_actual - y_fit)` to verify whether a linear model actually fits physics cleanly or misses curvature.']
        ],
        branches: [
          ['Linear Systems', ['Vectors & Dot Prod', 'np.linalg.solve', 'Condition Number']],
          ['Lab Plotting', ['Scatter vs Model Fit', 'Error Bars ±SD', 'Axis Units Always']],
          ['Curve Fitting', ['np.polyfit Linear', 'Check Residuals', 'Avoid High-Deg Overfit']],
          ['Unit Discipline', ['Variable Unit Suffix', 'Radians vs Degrees', 'Dimensional Check']]
        ],
        realLife: [
          'Solving a 3-loop Kirchhoff resistor network cleanly in 4 lines of NumPy (`np.linalg.solve`).',
          'Preventing classic degree-vs-radian bugs (`np.sin(90)` ≠ `1`—use `np.sin(np.deg2rad(90))`!).',
          'Inspecting a curved residual plot to catch that thermistor resistance obeys exponential law rather than linear!'
        ],
        mistakes: [
          'Passing Degrees directly into `math.sin(30)` or `np.cos(60)` expecting `0.5` (ALL standard programming trig expects **Radians**!).',
          'Fitting a high-degree `deg = 9` polynomial through 10 noisy lab points (wild Runge wiggling overfitting!).'
        ],
        practicalGoals: [
          'Solve a 3-equation circuit/truss linear system via `np.linalg.solve(A, b)` and verify `A @ x - b ≈ 0`.',
          'Plot noisy Ohm’s Law / spring extension data with linear best-fit line, slope calculation, and units.',
          'Implement unit-suffixed projectile calculations cleanly handling `deg2rad` conversions.'
        ],
        expectedOutputs: [
          'Verified NumPy Ax=b Engineering Solver',
          'Lab Scatter + Linear Fit Plot',
          'Unit-Safe Trig/Kinematics Script'
        ],
        quizzes: [
          { q: 'Why do numerical engineers compute `np.linalg.solve(A, b)` instead of `np.linalg.inv(A) @ b`?', opts: ['`solve()` uses Gaussian LU factorization which is both faster and far more numerically accurate than explicit matrix inversion', 'inv() fails on 3x3', 'solve() ignores floats', 'inv() deletes A'], ans: 'A', exp: 'Explicitly inverting matrices amplifies floating-point rounding error unnecessarily.', hint: 'Numerical stability & speed.', lvl: 'Beginner' },
          { q: 'What bug hits an engineering student calling `math.cos(60)` in Python expecting `0.5`?', opts: ['`math.cos` expects **Radians**, not Degrees—must write `math.cos(math.radians(60))`', 'Cos(60) equals 1', 'Python lacks trig', 'Returns integer'], ans: 'A', exp: 'Standard C/Python/NumPy trigonometric libraries take angles in Radians.', hint: 'Radians vs Degrees.', lvl: 'Beginner' },
          { q: 'Why name physical parameters `angle_rad`, `length_mm`, and `pressure_kpa` inside engineering scripts?', opts: ['Prevents catastrophic unit-mismatch bugs (like NASA Mars Climate Orbiter mixing lbf-sec vs N-sec!)', 'Python crashes without underscores', 'Saves RAM', 'Colors variables'], ans: 'A', exp: 'Explicit unit naming catches mismatched scales instantaneously in code review.', hint: 'Prevent metric/unit mixups.', lvl: 'Beginner' },
          { q: 'Why plot experimental measurements as discrete scatter Dots/Error-Bars while plotting theoretical models as smooth Lines?', opts: ['Distinguishes raw observed lab data points honestly from theoretical smooth fit predictions', 'Dots look cute', 'Matplotlib bans lines on scatter', 'Faster export'], ans: 'A', exp: 'Scientific plotting visually separates raw noisy observations from continuous theoretical curves.', hint: 'Raw measurements vs model curve.', lvl: 'Intermediate' },
          { q: 'You have 12 noisy sensor data points and fit a Degree-11 polynomial hitting every single point (`R^2 = 1.000`). Why is this terrible engineering?', opts: ['Wild Runge oscillation overfits measurement noise and makes crazy wrong predictions between points', 'Polynomials cannot be degree 11', 'R^2 must exceed 2', 'Takes 1 hour'], ans: 'A', exp: 'Match model complexity strictly to underlying physics—avoid memorizing measurement noise.', hint: 'Polynomial overfitting wiggles.', lvl: 'Intermediate' },
          { q: 'What does inspecting a **Residual Plot** (`y_measured - y_linear_fit`) reveal that `R^2 = 0.96` often hides?', opts: ['A clear U-shaped curved pattern in residuals exposes systematic non-linear physics a straight line missed!', 'Colors background blue', 'Removes negative errors', 'Replaces calibration'], ans: 'A', exp: 'Random scatter around zero confirms fit adequacy; patterned U-curves expose misspecified physics.', hint: 'Detect missed non-linearity.', lvl: 'Intermediate' },
          { q: 'When solving `Ax = b` where `np.linalg.cond(A) = 10^14` (Ill-Conditioned matrix), what warning should an engineer heed?', opts: ['Tiny 0.001% sensor noise in `b` causes huge unstable swings in `x`—rescale units or regularize cleanly', 'Matrix is empty', 'Solution is 100% exact', 'Use integer division'], ans: 'A', exp: 'High condition numbers amplify measurement uncertainty violently.', hint: 'Ill-conditioned sensitivity.', lvl: 'Advanced' },
          { q: 'How does Dimensional Analysis help verify a derived fluid/beam engineering formula BEFORE coding it?', opts: ['Confirming units simplify identically on left and right sides catches missing squared terms or dropped `g` constants immediately', 'Computes numeric answer directly', 'Replaces Python', 'Generates charts'], ans: 'A', exp: 'Dimensional homogeneity is a fast ironclad sanity check on physical equations.', hint: 'LHS units must equal RHS units.', lvl: 'Advanced' },
          { q: 'Why prefer Vectorized NumPy array slicing (`(y[1:] - y[:-1]) / dt`) over Python `for` loops when differentiating 1,000,000 sensor samples?', opts: ['Runs 30–100× faster in compiled C array buffers cleanly', 'Loops cannot subtract floats', 'NumPy removes derivatives', 'Less accurate'], ans: 'A', exp: 'Vectorized difference slices eliminate Python per-sample loop overhead.', hint: 'Compiled vector speed.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s1_ai_literacy',
        title: 'AI Engineering Literacy & Safe Coding Copilots',
        category: 'Artificial Intelligence',
        description: 'Understand how LLMs work, prompt effectively for debugging/tests & audit AI code for security and hallucinations.',
        iconName: 'Sparkles',
        tools: ['ChatGPT / Gemini / GitHub Copilot', 'VS Code'],
        whereUsed: ['Every B.Tech Lab', 'Hackathons', 'Software & Hardware Debugging'],
        englishChannel: 'Andrej Karpathy Intro / Fireship',
        hindiChannel: 'CodeWithHarry / Krish Naik',
        searchTopic: 'Andrej Karpathy LLM Intro Prompt Engineering AI Coding Safety',
        lessonIds: ['btech_s1_ai1', 'btech_s1_ai2', 'btech_s1_ai3'],
        lessonTitles: [
          'Demystifying LLMs (Tokens, Context Windows & Why Hallucinations Happen)',
          'Active Engineer Prompting: Debugging Traces, Dry Runs & Boundary Tests',
          'AI Code Audit: Catching Off-by-One Bugs, Deprecated Libs & Key Leaks'
        ],
        summaries: [
          'Understand tokenization and next-token prediction so you treat LLMs as powerful tools—not infallible oracles.',
          'Get crisp step-by-step error diagnosis and edge-case test suites without skipping foundational thinking.',
          'Review every generated import, pointer bound, and SQL/API call rigorously before compiling or pushing.'
        ],
        concepts: [
          'LLMs predict probable next tokens—not verified truth! That is why an AI will invent a smooth-sounding `numpy.fast_solve_magic()` function that doesn’t exist.',
          'Use AI as a Socratic Pair Programmer: ask `"Give me a hint on why my binary search loops infinitely on [2,4]"` instead of `"Write the whole assignment"`.',
          'Every engineering team checks code ownership: never paste confidential lab/company code or secrets into consumer bots.'
        ],
        whyImportant: 'Builds mature, interview-safe AI engineering habits right from Semester 1.',
        codeOrFormula: [
          'Socratic Debug Prompt:\n"Here is my C function + segfault backtrace on input N=0. Explain the memory flaw without rewriting everything blindly."',
          'Verification Gate:\n1. Imports exist on PyPI/npm? 2. Bounds N=0/empty tested? 3. No hardcoded secrets? 4. Can explain line-by-line?',
          'Context Limit Rule: Token ≠ Character (~1 token ≈ 4 English chars); noisy giant pastes dilute model focus!'
        ],
        keyTerms: [
          ['Tokenization', 'Splitting text/code into subword token chunks before LLM processing (~0.75 words per token).'],
          ['Socratic Prompting', 'Asking for conceptual hints, tracebacks, or test cases rather than blind copy-paste answers.'],
          ['Hallucinated API', 'Plausible-looking non-existent library method or flag invented during generation.'],
          ['Active Verification', 'Running tests, compiler warnings, and reading every generated branch before trusting output.']
        ],
        branches: [
          ['How LLMs Work', ['Tokens & Context', 'Next-Token Pred', 'Why Confident Errors']],
          ['Smart Engineering', ['Trace Explanations', 'Generate Edge Tests', 'Socratic Hints']],
          ['Code Audit', ['Verify Libraries', 'Check Memory/Bounds', 'No Secret Paste']],
          ['Interview Guard', ['Dry-Run Yourself', 'Explain Every Line', 'Keep Fundamentals']]
        ],
        realLife: [
          'Using AI to generate 8 boundary unit tests (`empty`, `negative`, `max_int`) that exposed an edge bug in your lab code.',
          'Catching an invented C compiler flag or non-existent Python module before wasting 20 minutes installing fake packages.',
          'Explaining a tricky `Segmentation Fault` core dump cleanly while preserving ownership of your solution.'
        ],
        mistakes: [
          'Copy-pasting AI code straight into lab submissions without reading it (fails live viva & campus coding rounds immediately!).',
          'Installing an unverified package hallucinated by a chatbot.'
        ],
        practicalGoals: [
          'Run a Socratic traceback debug session fixing 2 broken C/Python snippets while documenting the root bug yourself.',
          'Prompt AI to generate 6 tricky boundary test inputs for a function, then run and verify every test.',
          'Audit a provided faulty AI snippet to spot 1 hallucinated import, 1 security risk, and 1 off-by-one bug.'
        ],
        expectedOutputs: [
          'Root-Cause Debug Log',
          'Edge-Case Test Verification Suite',
          '3-Bug AI Code Audit Report'
        ],
        quizzes: [
          { q: 'Why do LLMs sometimes invent completely fake library functions like `pandas.super_clean()` with total confidence?', opts: ['LLMs generate statistically plausible next tokens rather than executing a live compiler/registry truth check', 'Python deletes methods randomly', 'Computers overheat', 'Prompts are too short'], ans: 'A', exp: 'Probabilistic token generation predicts likely naming patterns, causing API hallucinations.', hint: 'Probabilistic next-token prediction.', lvl: 'Beginner' },
          { q: 'Which study habit keeps your B.Tech technical interview skills sharp while still using AI tools daily?', opts: ['Write core algorithm drafts and dry-runs yourself first, using AI afterward to explain bugs or suggest missed edge tests', 'Generate 100% of assignments untouched', 'Skip tracing', 'Avoid compilers'], ans: 'A', exp: 'Maintaining core problem-solving ownership avoids cognitive atrophy.', hint: 'Solve first, augment with tests/review.', lvl: 'Beginner' },
          { q: 'Why NEVER paste proprietary company source code, student PII, or `.env` API keys into public consumer AI chatbots?', opts: ['Violates confidentiality/security policies and risks leaking private data outside controlled systems', 'Tokens reject uppercase', 'Breaks Git', 'Slows laptop'], ans: 'A', exp: 'Treat consumer public web prompts as external untrusted boundaries.', hint: 'Confidentiality boundary.', lvl: 'Beginner' },
          { q: 'How does pasting 4,000 unrelated log lines into a prompt affect debugging accuracy?', opts: ['Bloated noisy context ("Lost in the Middle") dilutes attention away from the actual 15 failing lines; extract minimal repro first', 'Always 10x better', 'Deletes error', 'Zero difference'], ans: 'A', exp: 'Minimal reproducible snippets dramatically sharpen root-cause accuracy.', hint: 'Minimal reproducible context.', lvl: 'Intermediate' },
          { q: 'AI suggests fixing a `pip install` error by installing a weirdly spelled library `"reqeusts-helper"`. What must you verify?', opts: ['Confirm exact official package name on PyPI/GitHub—typosquatted/hallucinated package names can contain malware', 'Install immediately with `sudo`', 'Turn off antivirus', 'Ignore warnings'], ans: 'A', exp: 'Supply-chain slopsquatting targets hallucinated or misspelled package names.', hint: 'Verify package authenticity.', lvl: 'Intermediate' },
          { q: 'When AI generates a 40-line C pointer function, what is your responsibility BEFORE committing it?', opts: ['Trace memory ownership, bounds (`0..N-1`), compiler `-Wall` warnings, and test edge cases yourself', 'Commit blindly if it compiles', 'Delete comments', 'Turn off `-Wall`'], ans: 'A', exp: 'You own every line you ship—compilers never prove logical correctness.', hint: 'Engineering accountability.', lvl: 'Intermediate' },
          { q: 'What does setting `temperature = 0` (low sampling randomness) achieve when asking an AI API to parse structured specs or code fixes?', opts: ['Produces more deterministic, consistent, repeatable technical output instead of creative variation', 'Cools GPU hardware', 'Makes answers longer', 'Doubles cost'], ans: 'A', exp: 'Lower temperature reduces sampling entropy for deterministic structured tasks.', hint: 'Deterministic output focus.', lvl: 'Advanced' },
          { q: 'Why ask AI for *"Counter-examples that would break my algorithm"* instead of *"Look over my code"*?', opts: ['Targeted adversarial prompting surfaces subtle empty/overflow/duplicate inputs that generic praise misses', 'Breaks Python', 'Removes unit tests', 'Hides bugs'], ans: 'A', exp: 'Adversarial edge-case prompting exposes hidden assumptions fast.', hint: 'Adversarial edge discovery.', lvl: 'Advanced' },
          { q: 'During a live tech viva or internship evaluation, if an interviewer asks how a helper function inside your repo works, what happens if you blindly pasted it from AI?', opts: ['Immediate inability to trace or modify it exposes shallow copy-paste habits cleanly—always understand every line committed', 'Interviewer writes it for you', 'Counts as bonus', 'Ignored'], ans: 'A', exp: 'Repo ownership requires defending every design choice and edge case.', hint: 'Defend every committed line.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s1_tech_comm',
        title: 'Engineering Lab Reports, LaTeX/Markdown & Demos',
        category: 'Engineering Comms',
        description: 'Write structured IEEE-style lab reports, crisp GitHub READMEs, LaTeX math equations & 3-minute engineering demos.',
        iconName: 'FileText',
        tools: ['Markdown + LaTeX Math', 'Overleaf / Docs'],
        whereUsed: ['Engineering Lab Reports', 'IEEE Papers', 'Hackathon Demos'],
        englishChannel: 'Overleaf Tutorials / Fireship',
        hindiChannel: 'CodeWithHarry / Gate Smashers',
        searchTopic: 'LaTeX Overleaf Engineering Report GitHub README Markdown',
        lessonIds: ['btech_s1_tc1', 'btech_s1_tc2', 'btech_s1_tc3'],
        lessonTitles: [
          'Reproducible Engineering Lab Reports (Hypothesis, Setup, Raw vs Fit, Error %)',
          'Markdown + LaTeX (`$E=mc^2$`) Clean Equations & GitHub Project Docs',
          'Pitching Technical Prototypes in 3 Minutes Without Getting Lost in Code'
        ],
        summaries: [
          'Replace sloppy copied lab manuals with clean Abstract -> Apparatus -> Uncertainty Analysis -> Conclusion.',
          'Typeset clean engineering equations, units, and architecture diagrams effortlessly in Markdown & Overleaf LaTeX.',
          'Present hardware/software demos cleanly: Problem -> Live Architecture -> Working Flow -> Measurable Result.'
        ],
        concepts: [
          'Reporting `"Calculated g = 9.72"` without experimental uncertainty (`9.72 ± 0.14 m/s^2`, 0.9% deviation due to air drag/timing) fails engineering rigor—quantify error honestly!',
          'Overleaf/LaTeX automates equation numbering, IEEE bibliography formatting, and crisp PDF typography used across every B.Tech final-year thesis.',
          'In 3-minute hackathon pitches, judges never want to read 100 lines of React imports on a slide—show Problem -> System Diagram -> Working Live Demo!'
        ],
        whyImportant: 'Elevates every B.Tech semester lab, mini-project, IEEE paper, and hackathon pitch immediately.',
        codeOrFormula: [
          'Percent Error = |Measured - Theoretical| / |Theoretical| * 100%',
          'LaTeX Equation:\n\\begin{equation} V_{out} = V_{in} \\frac{R_2}{R_1 + R_2} \\end{equation}',
          '3-Min Demo Pitch: 30s Pain Point -> 30s Architecture Diagram -> 90s Live Working Demo -> 30s Impact & Limits'
        ],
        keyTerms: [
          ['Percent / Uncertainty Error', 'Quantifying measurement precision (`±`) and discrepancy sources transparently in lab conclusions.'],
          ['LaTeX / Overleaf', 'Document typesetting system producing crisp mathematical equations and IEEE-grade engineering theses.'],
          ['Architecture Diagram', 'Visual box-and-arrow overview showing system inputs, modules, protocols, and outputs cleanly.'],
          ['Live Demo Safety', 'Recording a crisp 60-second backup video in case hackathon Wi-Fi drops right during judging!']
        ],
        branches: [
          ['Lab Precision', ['Units Everywhere', 'Error % & Source', 'Raw + Plot Honest']],
          ['LaTeX & MD', ['Clean Equations', 'Auto BibTeX Refs', 'Mermaid Diagrams']],
          ['Repo Docs', ['3-Step Quickstart', 'Sample I/O Screenshots', 'Hardware Pin Table']],
          ['Tech Demos', ['Zero Code Walls', 'Show Working App', 'Record Backup Clip']]
        ],
        realLife: [
          'Scoring top lab marks by plotting error bars + honest random-vs-systematic error analysis instead of fudging numbers to look `"9.80"`!',
          'Formatting an IEEE-style mini-project report cleanly in Overleaf without fighting broken Word equation boxes.',
          'Saving a hackathon pitch when college projector Wi-Fi drops by playing your crisp pre-recorded 60-second live demo video!'
        ],
        mistakes: [
          'Pasting huge unformatted screenshots of 60 lines of VS Code onto presentation slides (illegible past Row 2!).',
          'Doctoring lab readings to fake `0.00% error` (graders instantly spot fake perfection!).'
        ],
        practicalGoals: [
          'Write a clean 1-page Engineering Lab Mini-Report with Percent Error, Units, and Systematic vs Random error sources.',
          'Typeset 3 engineering formulas cleanly using LaTeX math syntax inside Markdown/Overleaf.',
          'Outline a 3-minute Hackathon/Project Pitch Deck + Backup Demo checklist.'
        ],
        expectedOutputs: [
          'Uncertainty-Quantified Mini Lab Report',
          'Clean LaTeX Equation Snippet Pack',
          '3-Min Technical Demo Blueprint'
        ],
        quizzes: [
          { q: 'Why do experienced lab instructors immediately flag student reports claiming `"0.00% Experimental Error"`?', opts: ['Real physical measurements always contain instrument resolution and environmental uncertainty; honest quantification is expected', 'Zero requires division', 'Instruments never read zero', 'Plots break'], ans: 'A', exp: 'Quantifying realistic uncertainty and physical error sources proves authentic experimental rigor.', hint: 'Honest uncertainty > fake perfection.', lvl: 'Beginner' },
          { q: 'Why do engineering departments use LaTeX / Overleaf for final B.Tech project theses and IEEE papers?', opts: ['Produces pristine mathematical formulas, auto-numbered figures/equations, and clean BibTeX citations without Word layout breaks', 'Runs C++ natively', 'Replaces Excel completely', 'Needs no files'], ans: 'A', exp: 'LaTeX handles technical math, cross-referencing, and strict IEEE templates effortlessly.', hint: 'Technical math & IEEE formatting.', lvl: 'Beginner' },
          { q: 'What should NEVER appear on a 3-minute engineering project pitch slide?', opts: ['Dense screenshots of 80 lines of tiny source code (show clean architecture flow & live product instead!)', 'System block diagram', 'Clear metric improvement', 'Real user problem'], ans: 'A', exp: 'Judges cannot read code walls from across the room; communicate architecture and working value cleanly.', hint: 'Never project walls of tiny code.', lvl: 'Beginner' },
          { q: 'What is the crucial difference between **Random Error** and **Systematic Error** in engineering labs?', opts: ['Random fluctuates unpredictably around mean (reduced by averaging); Systematic shifts consistently in one direction (e.g., zero-offset calibration bug)', 'Both vanish when averaged', 'Systematic is always small', 'Random cannot be measured'], ans: 'A', exp: 'Averaging fixes random scatter, while calibration fixes systematic offset.', hint: 'Scatter vs consistent bias offset.', lvl: 'Intermediate' },
          { q: 'Why ALWAYS record a crisp 60-second screen-capture video of your working hardware/software project right before a Hackathon or Viva demo?', opts: ['Guarantees proof of working functionality even if venue Wi-Fi drops, server sleeps, or a sensor wire snaps on stage', 'Replaces coding', 'Doubles frame rate', 'Required by Git'], ans: 'A', exp: 'Live demos fail unexpectedly; backup recordings save months of work.', hint: 'Live demo insurance.', lvl: 'Intermediate' },
          { q: 'In a GitHub hardware/IoT project README, what clean table saves teammates and judges hours of guessing?', opts: ['A Pin-Mapping & Dependency Table (`Sensor Pin -> MCU GPIO -> Voltage -> Library Version`)', '500 lines of raw hex dumps', 'Blank page', 'Personal biography'], ans: 'A', exp: 'Explicit wiring & version tables make prototypes reproducible.', hint: 'Reproducible hardware/setup map.', lvl: 'Intermediate' },
          { q: 'When plotting Voltage vs Current (`V = I*R`), why report **Significant Figures** matching your multimeter precision (`3.42 V`, not `3.421894712 V`)?', opts: ['Reporting 9 decimal digits implies fake precision unsupported by a ±0.01V lab meter', 'Long floats crash Python', 'LaTeX drops decimals', 'Makes R smaller'], ans: 'A', exp: 'Significant digits must faithfully match measurement instrument accuracy.', hint: 'Match instrument resolution.', lvl: 'Advanced' },
          { q: 'Why use vector graphics (`.svg` or vector `.pdf` exports from Matplotlib/Draw.io) inside LaTeX/IEEE reports instead of low-res `.jpg` screenshots?', opts: ['Vector graphics stay razor-sharp at every zoom level without blurry JPEG compression artifacts around axis text', 'SVGs run SQL', 'JPGs ban colors', 'Larger file sizes'], ans: 'A', exp: 'Vector plots maintain crisp publication sharpness on zoom and print.', hint: 'Lossless zoom-sharp graphics.', lvl: 'Advanced' },
          { q: 'How do you structure technical documentation for an API or hardware module so new teammates onboard in <15 minutes?', opts: ['Quickstart minimal working example first -> Config/Prerequisites -> Core Concepts -> Common Troubleshooting Errors', 'Alphabetical glossary of 100 internal structs first', 'No examples at all', 'Raw source dump'], ans: 'A', exp: 'Quickstart-first docs build early momentum before diving into deep reference tables.', hint: 'Quickstart win before deep ref.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    subtitle: 'Branch Foundations: OOP & Data Logic, Web Core, SQL Basics (plus ECE Digital/Arduino & Core CAD/MATLAB branch tracks)',
    modules: [
      buildCompactCourse({
        id: 'btech_s2_cpp_oop',
        title: 'C++ / Java Object-Oriented Engineering',
        category: 'Programming',
        description: 'Build clean modular software using Classes, Inheritance, Polymorphism, STL / Collections & memory-safe OOP design.',
        iconName: 'Layers',
        tools: ['G++ / JDK', 'VS Code'],
        whereUsed: ['Placement Coding Rounds', 'Enterprise Systems', 'Game & Robotics Software'],
        englishChannel: 'The Cherno / freeCodeCamp',
        hindiChannel: 'Apna College / CodeWithHarry',
        searchTopic: 'C++ OOP STL Full Course Apna College CodeWithHarry',
        lessonIds: ['btech_s2_op1', 'btech_s2_op2', 'btech_s2_op3'],
        lessonTitles: [
          'Encapsulation, Constructors, Invariants & Clean Class Interfaces',
          'Runtime Polymorphism (`virtual` / Interfaces) & Composition vs Inheritance',
          'STL Containers (`vector`, `unordered_map`, `set`) & Complexity Habits'
        ],
        summaries: [
          'Protect object invariants cleanly behind constructors and private member validation.',
          'Design pluggable modules using interfaces/abstract base classes and `virtual` destructors.',
          'Accelerate coding speed 5x with STL `vector`, `unordered_map`, `priority_queue`, and `std::sort`.'
        ],
        concepts: [
          'OOP is about clean boundaries and invariants, not memorizing `"Dog extends Animal"` textbooks—make impossible invalid states unrepresentable inside constructors!',
          'Always prefer Composition (`Robot` HAS-A `MotorController`) over brittle deep 5-level inheritance.',
          'Knowing STL `unordered_map` (O(1)) vs `map` (O(log n)) immediately levels up coding assessments.'
        ],
        whyImportant: 'Core software engineering & placement foundation across CSE, IT, AI&DS, and tech-oriented ECE/Core tracks.',
        codeOrFormula: [
          'class Motor { double rpm_; public: explicit Motor(double r) : rpm_(r>=0?r:0) {} };',
          'class Sensor { public: virtual double read() const = 0; virtual ~Sensor() = default; };',
          'unordered_map<string, int> counts;\nfor (const auto& k : keys) counts[k]++;'
        ],
        keyTerms: [
          ['Class Invariant', 'Guaranteed valid condition maintained across every constructor and public method call.'],
          ['Polymorphism', 'Treating distinct implementations (`LidarSensor`, `ThermalSensor`) uniformly through one clean interface.'],
          ['Composition', 'Assembling capabilities via contained helper objects (`HAS-A`) rather than rigid inheritance (`IS-A`).'],
          ['`const T&` Reference', 'Zero-copy read-only parameter passing avoiding huge array duplication.']
        ],
        branches: [
          ['Encapsulation', ['Valid Constructors', 'Private State', 'Clean Getters/Ops']],
          ['Polymorphism', ['Abstract Interface', 'override Safety', 'Virtual Destructor']],
          ['STL Tooling', ['vector / string', 'unordered_map O(1)', 'sort Lambdas']],
          ['Design Habits', ['Composition First', 'RAII Resources', 'Small Focused Classes']]
        ],
        realLife: [
          'Modeling interchangeable `Sensor` interfaces so simulation mocks swap cleanly for real hardware drivers.',
          'Deduplicating 100k network packet IDs cleanly with `unordered_set`.',
          'Avoiding accidental O(n) vector copies inside tight simulation loops via `const vector<double>&`.'
        ],
        mistakes: [
          'Omitting `virtual ~Base() = default;` on base interfaces (causes derived leaks!).',
          'Passing large `vector` or `string` objects by value repeatedly inside nested helper loops.'
        ],
        practicalGoals: [
          'Implement an Encapsulated Battery/Motor class rejecting out-of-range states.',
          'Build an Abstract `Sensor` interface with 2 derived classes and polymorphic vector loop.',
          'Solve 4 frequency/dedup tasks cleanly using `unordered_map` and custom `std::sort` comparator.'
        ],
        expectedOutputs: [
          'Invariant-Safe OOP Class',
          'Polymorphic Sensor Interface Demo',
          'STL O(n) Coding Problem Pack'
        ],
        quizzes: [
          { q: 'Why prefer Composition (`Drone` has `Battery` + `Navigator`) over deep multi-level Inheritance?', opts: ['Flexible modular swaps and zero fragile parent-class breakage as software scales', 'C++ bans >2 classes', 'Composition uses zero RAM', 'Inheritance cannot hold integers'], ans: 'A', exp: 'Composition keeps modules loosely coupled and easy to mock/replace.', hint: 'Modular flexible coupling.', lvl: 'Beginner' },
          { q: 'What does passing `const vector<int>& nums` do vs `vector<int> nums`?', opts: ['Avoids copying the whole vector while forbidding accidental mutation inside the helper', 'Sorts vector', 'Deletes elements', 'Converts to array'], ans: 'A', exp: 'Pass-by-const-reference passes cheaply without copying memory.', hint: 'Zero-copy read-only ref.', lvl: 'Beginner' },
          { q: 'Which STL map offers average O(1) lookup time without maintaining sorted key order?', opts: ['`std::unordered_map`', '`std::map`', '`std::vector`', '`std::list`'], ans: 'A', exp: 'Hash-bucket lookup gives average constant time vs Red-Black Tree `O(log n)`.', hint: 'Hash map STL.', lvl: 'Beginner' },
          { q: 'Why mark overridden methods `override` and base destructors `virtual` in C++?', opts: ['`override` catches signature mismatches at compile time; `virtual` destructor guarantees complete Derived cleanup on `delete`', 'Doubles RAM', 'Removes classes', 'Required for loops'], ans: 'A', exp: 'Prevents silent non-override bugs and partial destruction memory leaks.', hint: 'Safe polymorphism cleanup.', lvl: 'Intermediate' },
          { q: 'What is a "Class Invariant" inside good OOP engineering?', opts: ['A rule that remains unconditionally true for any valid object (e.g., `balance >= 0` or `min <= max`) enforced at creation & mutation', 'A static font', 'An unused variable', 'A comment only'], ans: 'A', exp: 'Enforcing invariants at boundaries prevents half-corrupted objects from drifting silently.', hint: 'Guaranteed object consistency.', lvl: 'Intermediate' },
          { q: 'In C++, why prefer `std::unique_ptr<T>` smart pointers over raw `new` / `delete`?', opts: ['Automatically frees heap memory when leaving scope (RAII), eliminating leak paths on early returns/exceptions', 'Deletes C++', 'Slows loops 50x', 'Only for strings'], ans: 'A', exp: 'Smart pointers tie ownership lifetime deterministically to scope.', hint: 'Automatic RAII cleanup.', lvl: 'Intermediate' },
          { q: 'Why avoid calling `v.push_back()` millions of times in performance-critical loops without calling `v.reserve(N)` first?', opts: ['Repeated capacity doubling reallocates and copies entire array multiple times; `reserve(N)` allocates once', 'push_back fails >1000', 'Vectors shrink otherwise', 'Compiler crashes'], ans: 'A', exp: 'Pre-reserving known capacity eliminates costly heap reallocations.', hint: 'Prevent repeated reallocations.', lvl: 'Advanced' },
          { q: 'How does Dependency Inversion (accepting `Logger&` abstract interface instead of hardcoding `FileLogger`) help unit testing?', opts: ['Tests pass lightweight in-memory `FakeLogger` cleanly without touching disk files', 'Writes faster SQL', 'Eliminates interfaces', 'Removes constructors'], ans: 'A', exp: 'Depending on abstractions unlocks clean isolated testing.', hint: 'Testable dependency injection.', lvl: 'Advanced' },
          { q: 'When iterating `for (auto& [key, val] : freqMap)` and mutating `freqMap.erase(...)` mid-loop on `unordered_map`, what bug threatens?', opts: ['Iterator invalidation / skipped buckets unless advancing cleanly via `it = m.erase(it)`', 'Map turns sorted', 'Values double', 'Nothing'], ans: 'A', exp: 'Erasing from containers requires safe iterator handling.', hint: 'Safe container erasure.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s2_web_core',
        title: 'Web Engineering Core (HTML5, CSS Grid & TypeScript)',
        category: 'Web Development',
        description: 'Build clean responsive interfaces with Semantic HTML, CSS Grid/Flex, TypeScript & asynchronous browser APIs.',
        iconName: 'Globe',
        tools: ['VS Code', 'TypeScript / Vite', 'DevTools'],
        whereUsed: ['Web Dashboards', 'Hackathon UIs', 'Full-Stack Projects'],
        englishChannel: 'Kevin Powell / Matt Pocock',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / Apna College',
        searchTopic: 'HTML CSS Grid TypeScript Tutorial Chai aur Code Apna College',
        lessonIds: ['btech_s2_wc1', 'btech_s2_wc2', 'btech_s2_wc3'],
        lessonTitles: [
          'Accessible Semantic HTML5 & Responsive CSS Grid Systems',
          'Modern JS/TypeScript Essentials: Strict Types, Closures & Immutability',
          'Async `fetch()`, Loading/Error Boundaries & Safe DOM Updates'
        ],
        summaries: [
          'Structure keyboard-accessible responsive grids collapsing smoothly across mobile and desktop.',
          'Catch `undefined` crashes early with TypeScript strict types and clean array pipelines.',
          'Build resilient async UI handling loading spinners, failed HTTP codes, and XSS-safe text rendering.'
        ],
        concepts: [
          'Great B.Tech backend/ML engineers routinely tank hackathon demos because their frontend crashes on mobile or hangs forever on failed APIs—mastering clean responsive Grid + `async/await` + TypeScript fixes that permanently.',
          'Never trust `innerHTML` with user-entered strings (XSS!)—use `textContent` or React safe JSX bindings.',
          'Always check `if (!res.ok)` after `fetch()` because HTTP `404`/`500` responses do NOT reject the Promise!'
        ],
        whyImportant: 'Equips every engineer to ship clean interactive browser UIs for demos, tools, and dashboards.',
        codeOrFormula: [
          '.grid-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }',
          'interface Metric { id: string; value: number; unit?: string; }',
          'const res = await fetch(url);\nif (!res.ok) throw new Error(`HTTP ${res.status}`);'
        ],
        keyTerms: [
          ['CSS Grid `auto-fit`', 'Fluid responsive multi-column layout collapsing automatically without brittle pixel widths.'],
          ['Type Narrowing', 'Verifying optional or union values safely before property access in TypeScript.'],
          ['`res.ok` Guard', 'Checking HTTP 2xx status explicitly after `fetch()` since network Promise resolves even on 404/500!'],
          ['XSS Safe Text', 'Rendering user input cleanly as text rather than unescaped executable HTML.']
        ],
        branches: [
          ['Semantic UI', ['Native Buttons', 'Labels & A11y', 'Fluid Grid']],
          ['TypeScript Core', ['Strict Nulls', 'Interfaces & Unions', 'Immutable Maps']],
          ['Async Flows', ['Try/Catch Fetch', 'Check res.ok', 'Abort Timeouts']],
          ['DevTools QA', ['375px Mobile View', 'Network Inspect', 'Console Zero Errors']]
        ],
        realLife: [
          'Building a clean Sensor Telemetry UI dashboard fitting cleanly on smartphones without horizontal scroll.',
          'Catching a `404` API typo immediately via `!res.ok` instead of crashing weirdly inside `res.json()`.',
          'Sharing clean typed API response contracts between frontend and backend.'
        ],
        mistakes: [
          'Using `<div onclick>` instead of accessible `<button>`.',
          'Omitting `!res.ok` check on `fetch()` calls.'
        ],
        practicalGoals: [
          'Build a responsive 6-card Hardware/Project Showcase passing 375px mobile DevTools zero-overflow check.',
          'Type a clean domain model and data pipeline in strict TypeScript.',
          'Implement an async `fetch()` viewer gracefully rendering Loading, Empty, and HTTP Error states.'
        ],
        expectedOutputs: [
          'Zero-Overflow Responsive Grid UI',
          'Strict TypeScript Pipeline',
          'Resilient Fetch State Viewer'
        ],
        quizzes: [
          { q: 'Why does `try { const r = await fetch("/bad-url"); } catch` NOT catch an HTTP `404` or `500` server response automatically?', opts: ['`fetch` only rejects Promises on network failure; HTTP 4xx/5xx responses resolve normally so you must check `if (!r.ok)`', 'Browser ignores 404', 'catch skips async', 'Server converts 404 to 200'], ans: 'A', exp: 'Explicitly checking `r.ok` is mandatory for handling HTTP error responses cleanly.', hint: 'Network resolve vs HTTP status.', lvl: 'Beginner' },
          { q: 'Why render clickable actions with `<button type="button">` instead of `<div onclick="...">`?', opts: ['Provides automatic keyboard Tab focus, Enter/Space activation, and assistive screen-reader role', 'Divs cannot have colors', 'Buttons run C++', 'Divs break Grid'], ans: 'A', exp: 'Semantic buttons deliver native accessibility and keyboard support.', hint: 'Native keyboard accessibility.', lvl: 'Beginner' },
          { q: 'What security hazard occurs when inserting user-submitted text via `box.innerHTML = comment`?', opts: ['Stored/Reflected XSS allowing injected `<script>` or event handlers to execute in victims’ browsers', 'Slower font rendering', 'CSS resets', 'Deletes localStorage'], ans: 'A', exp: 'Use `textContent` or safe framework bindings instead of raw HTML injection.', hint: 'Cross-Site Scripting XSS.', lvl: 'Beginner' },
          { q: 'How does `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` adapt across devices?', opts: ['Automatically packs as many >=260px columns as fit side-by-side and wraps smoothly down to 1 column on phones', 'Locks fixed 4 columns everywhere', 'Hides mobile cards', 'Requires 12 media queries'], ans: 'A', exp: 'Intrinsic responsive Grid adapts cleanly to container width.', hint: 'Fluid responsive wrapping.', lvl: 'Intermediate' },
          { q: 'Why prefer `const updated = items.map(...)` or `[...items, newItem]` instead of `items.push()`?', opts: ['Immutable updates prevent subtle reference-mutation bugs in React/UI state tracking', 'push() is deprecated', 'map() modifies original array', 'Saves RAM'], ans: 'A', exp: 'New immutable references keep UI state transitions predictable.', hint: 'Predictable UI immutability.', lvl: 'Intermediate' },
          { q: 'Why enable `"strict": true` in `tsconfig.json`?', opts: ['Enforces `strictNullChecks` and disallows implicit `any`, catching `undefined` crashes in your editor before runtime', 'Makes JS slower', 'Hides compiler errors', 'Removes HTML'], ans: 'A', exp: 'Strict mode catches null/undefined defects early at build time.', hint: 'Early null-safety catching.', lvl: 'Intermediate' },
          { q: 'What happens to a browser tab if an API server freezes for 60 seconds and you called `fetch(url)` with no `AbortSignal.timeout`?', opts: ['Spinner hangs indefinitely eating UI patience; passing `signal: AbortSignal.timeout(8000)` fails cleanly with retry UI', 'Browser auto-cancels in 100ms', 'Fixes server', 'Turns off Wi-Fi'], ans: 'A', exp: 'Bounded client timeouts prevent eternal loading spinners.', hint: 'Bounded async request timeout.', lvl: 'Advanced' },
          { q: 'In TypeScript, why is `unknown` safer than `any` when validating `await res.json()`?', opts: ['Forces checking actual shape/fields before consuming untrusted API JSON instead of trusting blindly', 'Converts JSON to numbers', 'Deletes keys', 'Compiles CSS'], ans: 'A', exp: '`unknown` maintains type verification discipline at external boundaries.', hint: 'Validate external JSON shapes.', lvl: 'Advanced' },
          { q: 'Why inspect Chrome DevTools Network + Performance tabs before guessing why a web page feels sluggish?', opts: ['Pinpoints exact slow API waterfall, huge unoptimized image, or main-thread JS bottleneck empirically', 'Makes CPU twice as fast', 'Rewrites CSS', 'Compresses PNG'], ans: 'A', exp: 'Measure real bottlenecks first instead of optimizing blind.', hint: 'Measure before optimizing.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s2_sql_db',
        title: 'Relational Databases & SQL Engineering',
        category: 'Databases',
        description: 'Design normalized 3NF tables, write complex JOINs, aggregates, CTEs & understand transactions/acid constraints.',
        iconName: 'Database',
        tools: ['PostgreSQL / SQLite', 'DBeaver / CLI'],
        whereUsed: ['Backend APIs', 'Data Engineering', 'System Design Prep'],
        englishChannel: 'Hussein Nasser / freeCodeCamp',
        hindiChannel: 'Gate Smashers / Apna College',
        searchTopic: 'SQL Normalization Joins CTE Transactions Gate Smashers Apna College',
        lessonIds: ['btech_s2_sq1', 'btech_s2_sq2', 'btech_s2_sq3'],
        lessonTitles: [
          'Relational Design, Keys & 1NF/2NF/3NF Normalization',
          'Multi-Table Joins, Aggregations (`GROUP BY`/`HAVING`) & Clean CTEs',
          'Constraints (`UNIQUE`, `CHECK`), Transactions & Avoiding Dangerous `UPDATE`s'
        ],
        summaries: [
          'Eliminate anomaly-prone flat tables using clean normalized Primary/Foreign key schemas.',
          'Write readable joins and `WITH` CTEs answering analytical and application queries accurately.',
          'Protect data integrity directly inside the schema with `CHECK`/`UNIQUE` constraints and atomic `BEGIN/COMMIT`.'
        ],
        concepts: [
          'Application code comes and goes, bugs happen—putting `UNIQUE`, `NOT NULL`, `FOREIGN KEY`, and `CHECK(qty > 0)` inside the Database guarantees corrupt data *cannot enter* regardless of buggy scripts!',
          'Use `LEFT JOIN ... WHERE right.id IS NULL` cleanly to find missing/unmatched items without slow `NOT IN (NULL)` traps!',
          'Always verify `WHERE` clauses inside `SELECT` first before turning them into `DELETE` or `UPDATE`!'
        ],
        whyImportant: 'Every non-trivial engineering software system rests on durable relational data modeling.',
        codeOrFormula: [
          'CREATE TABLE enrollments (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);',
          '-- Safe NOT IN trap avoidance (NULL safe):\nSELECT s.* FROM students s LEFT JOIN subs x ON s.id = x.student_id WHERE x.id IS NULL;',
          'BEGIN; UPDATE accounts SET bal = bal - 500 WHERE id = 1 AND bal >= 500; COMMIT;'
        ],
        keyTerms: [
          ['3NF Normalization', 'Eliminating duplicate groups and transitive dependencies so updates happen cleanly in one place.'],
          ['`NOT IN` NULL Trap', 'SQL `x NOT IN (1, NULL)` silently returns ZERO rows! Prefer `NOT EXISTS` or `LEFT JOIN ... IS NULL`.'],
          ['`CHECK` Constraint', 'Schema-level guardrail rejecting impossible domain values (`score BETWEEN 0 AND 100`).'],
          ['Composite Primary Key', 'Multi-column key `(student_id, course_id)` preventing duplicate many-to-many links cleanly.']
        ],
        branches: [
          ['Schema Integrity', ['PK & Foreign Keys', 'Junction Tables', 'CHECK / UNIQUE']],
          ['Query Craft', ['INNER vs LEFT JOIN', 'GROUP BY / HAVING', 'Readable CTEs']],
          ['SQL Traps', ['IS NULL Syntax', 'NOT IN + NULL Bug', 'WHERE Before UPDATE']],
          ['ACID Safety', ['Atomic Transactions', 'ROLLBACK Recovery', 'Explicit Columns']]
        ],
        realLife: [
          'Preventing duplicate student course enrollments permanently via composite `PRIMARY KEY (student_id, course_id)`.',
          'Discovering why `WHERE id NOT IN (SELECT mgr_id FROM team)` returned zero rows because 1 CEO row had `mgr_id = NULL`!',
          'Enforcing `CHECK (marks >= 0 AND marks <= 100)` directly in PostgreSQL.'
        ],
        mistakes: [
          'Using `NOT IN (subquery)` when subquery column can contain a `NULL` (silently returns 0 rows!).',
          'Running `UPDATE` without `WHERE` or testing the `SELECT` predicate first.'
        ],
        practicalGoals: [
          'Design a 4-table 3NF schema (`users`, `projects`, `team_members`, `reviews`) with `CHECK`/`UNIQUE` constraints.',
          'Write 5 analytics queries using `LEFT JOIN`, `GROUP BY`, `HAVING`, and CTEs.',
          'Demonstrate safe `NOT EXISTS` vs broken `NOT IN (NULL)` + atomic transaction `ROLLBACK`.'
        ],
        expectedOutputs: [
          'Constraint-Hardened 3NF SQL Schema',
          '5 CTE & Join Engineering Queries',
          'NOT-IN NULL & Transaction Safety Lab'
        ],
        quizzes: [
          { q: 'Why can `SELECT * FROM employees WHERE id NOT IN (SELECT manager_id FROM employees);` shockingly return **0 rows** if even ONE row has `manager_id = NULL`?', opts: ['`x NOT IN (..., NULL)` evaluates `x <> NULL` which yields UNKNOWN in SQL three-valued logic; use `NOT EXISTS` instead!', 'NULL deletes tables', 'SQL forbids subqueries', 'IDs turn negative'], ans: 'A', exp: 'Three-valued SQL logic turns any `NOT IN` containing `NULL` into zero matches; `NOT EXISTS` / `LEFT JOIN IS NULL` are NULL-safe.', hint: 'Three-valued NULL trap.', lvl: 'Beginner' },
          { q: 'How do you safely model a Many-to-Many relationship (Students enroll in many Courses; Courses have many Students) in 1NF/3NF?', opts: ['Create a Junction table `enrollments(student_id, course_id)` with composite Primary Key', 'Store comma string `"CS101,CS102"` inside `students`', 'Make 20 columns `course1..course20`', 'Duplicate student rows'], ans: 'A', exp: 'Junction tables enforce clean referential integrity and easy querying.', hint: 'Normalized junction table.', lvl: 'Beginner' },
          { q: 'Why enforce `CHECK (price >= 0)` and `UNIQUE(email)` inside the Database Schema even if your API already checks them?', opts: ['Concurrency races, future scripts, or admin imports cannot bypass DB constraints to corrupt live integrity', 'Faster CSS', 'Compresses disk 50%', 'Deletes invalid APIs'], ans: 'A', exp: 'Schema constraints act as final unbreakable data-integrity armor.', hint: 'Last-line invariant armor.', lvl: 'Beginner' },
          { q: 'Which clause filters out rows BEFORE aggregation vs filtering aggregated summary buckets AFTER `GROUP BY`?', opts: ['`WHERE` filters rows before; `HAVING` filters groups after', '`HAVING` before; `WHERE` after', 'Both run last', 'ORDER BY filters groups'], ans: 'A', exp: 'Pre-aggregation filtering (`WHERE`) also shrinks work dramatically before grouping.', hint: 'Pre-group vs post-group filter.', lvl: 'Intermediate' },
          { q: 'Before executing a scary `DELETE FROM logs WHERE created_at < \'2024-01-01\';` in production, what smart 5-second safety habit prevents disasters?', opts: ['Run `SELECT COUNT(*)` with the exact same `WHERE` clause first (and wrap inside `BEGIN; ... COMMIT;` if testing)!', 'Close eyes and hit Enter', 'Drop whole table', 'Delete backups'], ans: 'A', exp: 'Previewing row counts before mutating catches inverted `>`/`<` typos before data vanishes.', hint: 'Preview exact count before delete.', lvl: 'Intermediate' },
          { q: 'Why prefer `SELECT id, name, role FROM users` over `SELECT *` inside backend API endpoints?', opts: ['Never leaks unintended new secret columns (`password_hash`) and avoids hauling unneeded blobs over network', 'SELECT * fails in Postgres', 'Explicit names require no index', 'Saves 1 line'], ans: 'A', exp: 'Explicit column projections protect privacy and network latency.', hint: 'Least-exposure clean projection.', lvl: 'Intermediate' },
          { q: 'In SQL logical execution order, why does `SELECT qty * price AS total FROM items WHERE total > 100;` fail on Postgres/SQLite?', opts: ['`WHERE` executes logically BEFORE `SELECT` assigns the alias `total`; repeat expression or wrap in CTE', 'Multiply fails in WHERE', 'Aliases cannot be words', 'Items has no rows'], ans: 'A', exp: 'Logical order runs `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`.', hint: 'Logical evaluation order.', lvl: 'Advanced' },
          { q: 'What guarantees that transferring ₹500 between two wallets inside `BEGIN; UPDATE ...; UPDATE ...; COMMIT;` never leaves half-completed money missing?', opts: ['ACID Atomicity & Isolation—concurrent failures roll back cleanly to prior consistent state', 'Faster disk spin', 'JSON serialization', 'CSS flex'], ans: 'A', exp: 'Atomic transactions bind multi-statement state changes into one indivisible unit.', hint: 'Atomic all-or-nothing commit.', lvl: 'Advanced' },
          { q: 'How do you enforce "Only ONE active subscription per user" cleanly while still retaining expired historical subscription rows in the same table?', opts: ['Partial Unique Index: `CREATE UNIQUE INDEX uniq_active ON subs(user_id) WHERE status = \'active\'`', 'Delete expired history immediately', 'Check only in React UI', 'Normal unique on user_id alone'], ans: 'A', exp: 'Partial unique indexes enforce uniqueness conditionally over active rows while keeping full history.', hint: 'Conditional partial unique index.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s2_dsa_intro',
        title: 'Data Structures Foundations & Recursion',
        category: 'Computer Science',
        description: 'Build algorithmic intuition early: Big-O scaling, Recursion call stacks, Arrays, Two Pointers, Stacks & Queues.',
        iconName: 'GitCommit',
        tools: ['C++ / Python', 'Debugger / Dry-Run Trace'],
        whereUsed: ['Competitive Programming', 'Semester 3 DSA Prep', 'Coding Contests'],
        englishChannel: 'Abdul Bari / NeetCode',
        hindiChannel: 'Striver (take U forward) / Apna College',
        searchTopic: 'Big O Complexity Recursion Arrays Stacks Queues Striver Apna College',
        lessonIds: ['btech_s2_di1', 'btech_s2_di2', 'btech_s2_di3'],
        lessonTitles: [
          'Asymptotic Complexity (Big-O) & Why O(n^2) Fails on N = 10^5',
          'Recursion Call Trees, Stack Frames & Memoization Intro',
          'Two Pointers, Prefix Sums & Stack/Queue Engineering Applications'
        ],
        summaries: [
          'Measure time and space growth cleanly so you pick O(n log n) algorithms over slow brute-force loops.',
          'Trace recursion trees confidently with Base Cases and understand why naive `fib(n)` explodes O(2^n).',
          'Answer Range-Sum queries in O(1) via Prefix Sums and model undo/scheduling cleanly with Stacks/Queues.'
        ],
        concepts: [
          'Computing subarray range sums `sum(L..R)` repeatedly in a loop takes O(n) per query (O(n*Q) total!); precomputing a 1D **Prefix Sum** array answers EVERY range sum in instant O(1)!',
          'Recursive Fibonacci `fib(n-1) + fib(n-2)` recalculates `fib(5)` millions of times—adding a simple `memo` dictionary turns exponential O(2^n) torture into O(n) instant speed!',
          'Every browser Back stack, compiler syntax parser, and undo history runs on a Stack.'
        ],
        whyImportant: 'Gives Semester 2 engineering students an early running start before heavy Semester 3 DSA & Trees/Graphs.',
        codeOrFormula: [
          'Prefix Sum O(1) Query:\npref[i+1] = pref[i] + arr[i]\nsum(L..R) = pref[R+1] - pref[L]',
          'Memoized Recursion:\nif n in memo: return memo[n]\nmemo[n] = solve(n-1) + solve(n-2)',
          'Two Pointers on Sorted Array: l=0, r=n-1 -> shrink window cleanly in O(n)!'
        ],
        keyTerms: [
          ['Prefix Sum', 'Precomputed cumulative array enabling O(1) range sum queries without re-looping.'],
          ['Recursion Stack Depth', 'Memory frames pushed per nested active recursive call before hitting the base case.'],
          ['Memoization', 'Caching already-computed recursive subproblem results so each state computes only once.'],
          ['Amortized O(1)', 'Average O(1) cost per `push_back` even though occasional vector resizing takes O(n).']
        ],
        branches: [
          ['Big-O Intuition', ['Logarithmic vs Linear', '10^8 Ops/Sec Budget', 'Space Complexity']],
          ['Prefix & Pointers', ['1D Prefix Sums', 'Opposite 2-Pointers', 'Fast-Slow Pointers']],
          ['Recursion Craft', ['Base Case Guard', 'Recursion Tree', 'Top-Down Memo']],
          ['Stacks & Queues', ['Monotonic Next-Greater', 'Circular Queue', 'Bracket Parsing']]
        ],
        realLife: [
          'Answering 100,000 time-window traffic load queries instantaneously via Prefix Sums instead of timing out.',
          'Replacing a naive exponential `fib(45)` script taking 12 seconds with memoization taking 0.0001 seconds.',
          'Implementing Next-Greater-Temperature waiting-days cleanly in O(n) via a Monotonic Stack.'
        ],
        mistakes: [
          'Computing cumulative array sums repeatedly inside nested `for` loops.',
          'Overflowing call stacks (`StackOverflow`) with deep O(N = 10^6) recursion instead of iterative loops.'
        ],
        practicalGoals: [
          'Implement Prefix Sum O(1) Range Query + Subarray Zero-Sum detector using a Hash Map.',
          'Compare naive vs memoized recursion timing cleanly on Climbing Stairs / Fibonacci.',
          'Implement Next Greater Element or Valid Parentheses cleanly using an explicit Stack in O(n).'
        ],
        expectedOutputs: [
          'O(1) Prefix Sum & Hash Demo',
          'Memoized Recursion Speedup Log',
          'O(n) Stack Algorithmic Solution'
        ],
        quizzes: [
          { q: 'With a Prefix Sum array `pref` of length `N+1` (`pref[0]=0`, `pref[i+1]=pref[i]+arr[i]`), what is the time complexity to answer ANY range sum `[L, R]`?', opts: ['O(N)', 'O(1) (`pref[R+1] - pref[L]`)', 'O(log N)', 'O(N^2)'], ans: 'B', exp: 'One subtraction yields any contiguous subarray sum instantaneously.', hint: 'Constant-time subtraction.', lvl: 'Beginner' },
          { q: 'Why does naive recursive `fib(n) = fib(n-1) + fib(n-2)` crawl to a halt around `n = 45`?', opts: ['Redundantly recomputes identical subtrees exponentially (`O(2^n)`) without caching (`memo`)', 'Python dislikes 45', 'Addition slows down', 'Stack flips'], ans: 'A', exp: 'Memoization collapses exponential overlapping subtrees down to linear `O(n)`.', hint: 'Overlapping subproblem recomputation.', lvl: 'Beginner' },
          { q: 'Given a sorted array, why does Opposite Two-Pointers (`left=0, right=n-1`) find a target pair sum cleanly in `O(n)`?', opts: ['Moving `left++` strictly increases sum while `right--` strictly decreases sum, eliminating `n^2` brute pairs in 1 pass', 'Skips odd values', 'Binary search twice', 'Sorts again'], ans: 'A', exp: 'Sorted monotonicity guides pointer narrowing deterministically.', hint: 'Sorted monotonicity.', lvl: 'Beginner' },
          { q: 'In Python or C++, if `N = 10^6`, why can a simple `O(N)` tail-recursive function STILL crash even though its time complexity is fast?', opts: ['Each nested recursive frame consumes ~few dozen bytes on the bounded Call Stack, causing Stack Overflow (~10^3 limit in Python by default)', 'CPU rejects 10^6', 'O(N) means slow', 'RAM turns negative'], ans: 'A', exp: 'Use iterative loops when recursion depth can reach `10^5–10^6`.', hint: 'Call-stack depth memory limit.', lvl: 'Intermediate' },
          { q: 'How do you combine Prefix Sums + a Hash Map `{prefix_sum: count}` to count subarrays summing to `K` (even with negative numbers!) in `O(n)`?', opts: ['Track running `curr_sum`; every prior occurrence of `(curr_sum - K)` marks a valid ending subarray', 'Use Two Pointers with negative values (fails!)', 'Nested triple loop', 'Sort array first'], ans: 'A', exp: 'Remember: Two Pointers fails when negative elements break monotonicity; Prefix+Hash handles positives and negatives cleanly in O(n)!', hint: 'Prefix difference hash count.', lvl: 'Intermediate' },
          { q: 'Why is `std::vector::push_back()` described as **Amortized O(1)** even though doubling capacity occasionally copies all `N` elements?', opts: ['Rare `O(N)` copies happen only at powers of 2 (`1, 2, 4, 8...`), averaging ~2–3 total copies per insert across `N` pushes', 'Vectors never resize', 'OS hides copy time', 'Only for strings'], ans: 'A', exp: 'Geometric capacity doubling keeps average per-push work constant O(1).', hint: 'Geometric doubling average.', lvl: 'Intermediate' },
          { q: 'Which structure unlocks `"Next Greater Element to the right"` for every array item in linear `O(n)` time instead of `O(n^2)`?', opts: ['Monotonic Decreasing Stack (pushing unresolved indices and popping whenever a larger item arrives)', 'Sorted Tree', 'Random Queue', '2D Matrix'], ans: 'A', exp: 'Each index is pushed once and popped at most once -> strict O(n).', hint: 'Monotonic stack.', lvl: 'Advanced' },
          { q: 'When implementing a fixed-buffer Circular Queue (ring buffer) inside an array of size `M`, how do indices wrap cleanly?', opts: ['`(idx + 1) % M` modulo arithmetic', 'Shift every element left `O(M)` on dequeue', '`idx * 2`', 'Allocate new array'], ans: 'A', exp: 'Modulo wrapping gives O(1) push and pop without shifting elements.', hint: 'Modulo ring wrapping.', lvl: 'Advanced' },
          { q: 'If two algorithms are O(N log N) and O(N) on `N = 100` items, why might the simpler array-contiguous O(N log N) occasionally run faster in real hardware benchmarks?', opts: ['Small-N constant factors and contiguous CPU Cache Locality can beat pointer-heavy hash/linked O(N) structures for tiny inputs', 'Big-O is fake', 'CPU dislikes O(N)', 'Logs equal zero'], ans: 'A', exp: 'Big-O governs asymptotic scaling for large `N`; hardware cache locality matters heavily at small `N`.', hint: 'Constants & CPU cache matter at small N.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s2_num_methods',
        title: 'Engineering Simulation, Signals & Numerical Methods',
        category: 'Applied Engineering',
        description: 'Implement Newton-Raphson root finding, ODE simulation (`Euler` vs `RK4`), FFT frequency basics & stability checks.',
        iconName: 'Activity',
        tools: ['Python NumPy / SciPy', 'Matplotlib'],
        whereUsed: ['Control Systems', 'Mechanical FEA', 'Signal & Circuit Simulation'],
        englishChannel: 'Steve Brunton / Eigensteve',
        hindiChannel: 'Gajendra Purohit / Neso Academy',
        searchTopic: 'Numerical Methods Newton Raphson Runge Kutta RK4 Python Engineering',
        lessonIds: ['btech_s2_nm1', 'btech_s2_nm2', 'btech_s2_nm3'],
        lessonTitles: [
          'Root Finding: Bisection Bracketing vs Fast Newton-Raphson Convergence',
          'Simulating Dynamic Systems (ODEs): Euler Instability vs RK4 Accuracy',
          'Sampling Theorem (Nyquist Rate) & Seeing Frequencies with FFT'
        ],
        summaries: [
          'Understand guaranteed safe Bisection vs rapid quadratic Newton-Raphson with zero-derivative guards.',
          'See how overly large time steps `dt` make simple Euler physics simulations explode artificially—and why RK4 fixes it.',
          'Sample analog vibration/audio cleanly above 2× max frequency (`Nyquist`) to avoid fake Aliasing signals.'
        ],
        concepts: [
          'Simple Euler simulation (`x += v * dt`) looks fine for 10 steps, then quietly gains fake energy until a simulated spring explodes off-screen! Higher-order RK4 or `scipy.integrate.solve_ivp` preserves stability cleanly.',
          'Sampling a 60 Hz vibration sensor at 70 Hz creates a completely fake 10 Hz "ghost wave" (**Aliasing**)—always sample strictly faster than `2 × f_max` (Nyquist Rate)!',
          'Newton-Raphson converges astonishingly fast—unless `f\'(x) ≈ 0` shoots tangent off to infinity, so guard with step caps and fallback Bisection.'
        ],
        whyImportant: 'Connects B.Tech Calculus & Differential Equations directly to real robotics, CFD, DSP, and ML optimization.',
        codeOrFormula: [
          'Newton Step: x_next = x - f(x)/df(x)  // Guard abs(df(x)) < 1e-12 & max_iters!',
          'Nyquist Limit: f_sample > 2 * f_max  (Else Aliased Ghost Frequency = |f_signal - k * f_sample|)',
          'Euler Step Error ~ O(dt) | RK4 Error ~ O(dt^4) (Massive accuracy jump for small extra cost!)'
        ],
        keyTerms: [
          ['Newton-Raphson', 'Iterative tangent root-finder with fast quadratic convergence when started near the root with `f\'(x) != 0`.'],
          ['Numerical Instability', 'Simulation errors growing exponentially per step when time step `dt` exceeds solver stability bounds.'],
          ['Nyquist Sampling Rate', 'Minimum sampling frequency (`> 2 × highest signal frequency`) required to avoid Aliasing distortion.'],
          ['FFT (Fast Fourier Transform)', 'Converts time-domain signals into frequency spectrum magnitudes in O(N log N).']
        ],
        branches: [
          ['Root Solvers', ['Guaranteed Bisection', 'Fast Newton Step', 'Divergence Guards']],
          ['ODE Dynamics', ['Euler dt Drift', 'RK4 Stability', 'solve_ivp Adaptive']],
          ['Signals & FFT', ['Nyquist 2*f_max', 'Anti-Alias Filter', 'Spectrum Peaks']],
          ['Numerical Hygiene', ['Tolerance 1e-8', 'Max Iter Cap', 'Conservation Check']]
        ],
        realLife: [
          'Preventing a drone PID physics simulator from exploding simply by shrinking `dt` and switching Euler -> RK4.',
          'Capturing 500 Hz motor bearing vibration cleanly at 2,000 Hz (`> 2×500`) instead of aliased 600 Hz sampling.',
          'Diagnosing a 50 Hz AC mains electrical hum peak immediately inside sensor readings via `np.fft.rfft`.'
        ],
        mistakes: [
          'Writing `while abs(f(x)) > 1e-9:` inside Newton-Raphson with NO `max_iter` safeguard (loops infinitely forever!).',
          'Sampling noisy high-frequency signals slowly without an analog anti-aliasing low-pass filter first.'
        ],
        practicalGoals: [
          'Implement both Bisection and guarded Newton-Raphson solving a non-linear engineering equation.',
          'Simulate a damped pendulum/spring comparing Euler energy drift against RK4 stability across `dt`.',
          'Run `np.fft.rfft` on a noisy composite sine wave extracting exact dominant frequencies cleanly.'
        ],
        expectedOutputs: [
          'Bisection vs Newton Convergence Script',
          'Euler vs RK4 Stability Plot',
          'FFT Dominant Frequency Analyzer'
        ],
        quizzes: [
          { q: 'Why MUST every production Newton-Raphson solver include both `max_iterations` and an `abs(f_prime(x)) < eps` check?', opts: ['Near flat extrema (`f\'(x) ≈ 0`) or cyclic basins, unguarded Newton steps can shoot wildly or loop infinitely forever', 'Newton forbids small decimals', 'CPU lacks subtraction', 'Doubles root count'], ans: 'A', exp: 'Production solvers cap iterations and fall back to bracketing if derivatives flatten.', hint: 'Flat slope & infinite-loop guard.', lvl: 'Beginner' },
          { q: 'According to the **Nyquist-Shannon Theorem**, to capture a 400 Hz mechanical vibration cleanly without Aliasing distortion, your sensor sampling rate MUST exceed:', opts: ['200 Hz', '400 Hz', '800 Hz (`> 2 × 400 Hz`)', '10 Hz'], ans: 'C', exp: 'Sampling strictly faster than twice the highest frequency avoids high-to-low frequency folding.', hint: 'Strictly > 2 × max frequency.', lvl: 'Beginner' },
          { q: 'What happens in a spinning wheel video when a 24-fps camera films spokes rotating near 24 RPS (looking stationary or spinning backwards)?', opts: ['Temporal **Aliasing** from under-sampling periodic motion below Nyquist rate', 'Gravity reversed', 'Lens melted', 'Euler overflow'], ans: 'A', exp: 'Visual wagon-wheel effect is classic discrete sampling aliasing.', hint: 'Under-sampled periodic alias.', lvl: 'Beginner' },
          { q: 'Why does **RK4 (4th-Order Runge-Kutta)** massively outperform basic Forward Euler on physics/control ODE simulations?', opts: ['Evaluates 4 weighted intermediate slopes per step (`O(dt^4)` error) instead of trusting only the starting tangent (`O(dt)`)', 'Skips multiplication', 'Runs without initial values', 'Needs zero floating point'], ans: 'A', exp: 'Fourth-order slope sampling slashes energy drift by orders of magnitude.', hint: 'Weighted 4-slope midpoint accuracy.', lvl: 'Intermediate' },
          { q: 'If you suspect your numerical ODE simulator step size `dt` is too large, what fast engineering check confirms convergence?', opts: ['Re-run with `dt / 2`; if trajectory shifts noticeably, `dt` was not yet converged!', 'Double `dt`', 'Ignore initial conditions', 'Convert to integers'], ans: 'A', exp: 'Grid/time-step refinement tests confirm discretization independence.', hint: 'Step-halving refinement check.', lvl: 'Intermediate' },
          { q: 'Why compute `np.fft.rfft()` on a real-valued sensor signal instead of naive DFT matrix multiplication?', opts: ['FFT exploits symmetry to run in `O(N log N)` instead of slow `O(N^2)`, turning minutes into milliseconds', 'FFT ignores frequencies', 'DFT fails on floats', 'rfft deletes noise'], ans: 'A', exp: 'Cooley-Tukey divide-and-conquer cuts spectral transforms from `N^2` to `N log N`.', hint: 'O(N log N) spectral speed.', lvl: 'Intermediate' },
          { q: 'What crucial pre-sampling hardware rule stops 5,000 Hz noise from corrupting a 1,000 Hz ADC sensor logging a 200 Hz signal?', opts: ['Place an **analog low-pass Anti-Aliasing Filter** (< 500 Hz) *before* digital ADC sampling—software after sampling cannot un-fold aliases!', 'Average points afterward in Python only', 'Use CSV instead of JSON', 'Zoom plot'], ans: 'A', exp: 'Once aliased during digital sampling, high-frequency noise masquerades permanently as low-frequency signal.', hint: 'Filter *before* ADC sampling.', lvl: 'Advanced' },
          { q: 'Why is Hybrid Brent’s Method (`scipy.optimize.brentq`) favored in real libraries over pure Newton or pure Bisection?', opts: ['Combines Bisection’s guaranteed bracket convergence safety with rapid superlinear secant/quadratic speed', 'Requires no bracket', 'Only solves linear lines', 'Skips tolerances'], ans: 'A', exp: 'Hybrid root finders guarantee reliability without sacrificing convergence speed.', hint: 'Guaranteed safety + fast speed.', lvl: 'Advanced' },
          { q: 'In a long-running orbital or spring simulation, why check Total Mechanical Energy (`KE + PE`) across 100,000 steps?', opts: ['Conservation-law invariant tests catch subtle numerical drift or sign bugs invisible in short 1-second plots', 'Energy makes simulation faster', 'Cancels gravity', 'Replaces units'], ans: 'A', exp: 'Checking physical conservation laws provides a powerful zero-ground-truth correctness oracle.', hint: 'Physics invariant sanity check.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s2_ai_tools_dev',
        title: 'GitHub Projects, Documentation & Tech Resume v1',
        category: 'Developer Tools',
        description: 'Build a clean engineering GitHub profile, architecture diagrams, demo GIFs & early internship-ready resume foundations.',
        iconName: 'Briefcase',
        tools: ['GitHub', 'Mermaid.js', 'LaTeX Resume (Jake’s Template)'],
        whereUsed: ['Summer Internships', 'Open Source / GSoC', 'Campus Clubs'],
        englishChannel: 'Fireship / Tech Interview Handbook',
        hindiChannel: 'Striver / Hitesh Choudhary',
        searchTopic: 'Software Engineering Resume GitHub Profile Optimization Students India',
        lessonIds: ['btech_s2_gt1', 'btech_s2_gt2', 'btech_s2_gt3'],
        lessonTitles: [
          'Turning First-Year Labs into Pinned GitHub Showcases (Clean README + Demo)',
          'Open Source Workflow: Reading Real Repos, Issues & Respectful First PRs',
          'Building a Clean Single-Column ATS Technical Resume Early'
        ],
        summaries: [
          'Curate your top 3 original builds with crisp diagrams, quickstart commands, and short GIF demos.',
          'Navigate unfamiliar open-source codebases with `grep` and submit clean minimal Pull Requests.',
          'Avoid multi-column Canva skill bars (`Python: 4/5 stars`)—use clean single-column LaTeX ATS structure.'
        ],
        concepts: [
          'Hiring panels immediately laugh gently at `"Python: ★★★★☆ (80%)"` progress bars on Canva resumes—80% of what?! Use clean single-column text grouping (`Languages: C++, Python, TypeScript | Tools: Git, SQL, Docker`)!',
          'Pinning 4 polished, working projects with crisp GIF demos and setup instructions beats 40 empty tutorial forks.',
          'Open source contributions start cleanly by fixing reproducible doc typos, adding missing test cases, or reproducing minimal bugs.'
        ],
        whyImportant: 'Builds momentum early in Year 1 so students hit Year 2–3 internship windows with real public artifacts.',
        codeOrFormula: [
          'Bad Skill Bar: [React 75%]  ->  Good: Frameworks: React, TypeScript, Express, Tailwind CSS',
          'GitHub Repo Pin Standard: Working Demo GIF/Screenshot + Problem -> Stack -> 3-Line Setup -> Clear Tests',
          'Resume Bullet Formula: Built [System] using [Tech] to solve [Problem], achieving [Concrete Result/Test Metric]'
        ],
        keyTerms: [
          ['ATS-Friendly Format', 'Single-column parseable PDF text layout without complex multi-pane graphics confusing recruiter scanners.'],
          ['Pinned Repos', 'Top 4–6 showcased GitHub projects prominently summarizing your engineering range.'],
          ['Minimal PR', 'Focused open-source Pull Request solving one clear issue cleanly without unrelated formatting rewrites.'],
          ['Fork vs Clone', 'Creating your personal remote copy on GitHub to push branch changes and open upstream PRs.']
        ],
        branches: [
          ['GitHub Polish', ['Pin Top 4 Only', 'Demo GIF + Shots', 'Clean Quickstart']],
          ['Open Source', ['Read CONTRIBUTING', 'Repro Issue First', 'Small Scoped PRs']],
          ['Tech Resume', ['1-Page Single Col', 'Drop Star Ratings', 'Quantified Bullets']],
          ['Verification', ['Working Links Only', 'No Empty Forks', 'Peer Critique']]
        ],
        realLife: [
          'Converting a clunky 2-page Canva resume with fake percentage skill bars into a razor-sharp 1-page Jake’s LaTeX resume.',
          'Adding a 12-second GIF walkthrough to a C/Python pathfinding visualizer repo boosting recruiter click-through.',
          'Getting your first real documentation/test Pull Request merged into an open-source student community tool.'
        ],
        mistakes: [
          'Pinning 6 unchanged forked tutorial repositories (`calculator-tutorial`, `netflix-clone-css`) on your GitHub profile!',
          'Using 2-column Canva templates with huge headshots and arbitrary skill-bar percentages.'
        ],
        practicalGoals: [
          'Audit and upgrade 1 existing project README with Mermaid architecture + 3-step setup + visual demo note.',
          'Draft 4 quantified engineering resume bullets free of filler adjectives and skill-bar percentages.',
          'Trace one public open-source repo `CONTRIBUTING.md` + locate 2 beginner-friendly issues cleanly.'
        ],
        expectedOutputs: [
          'Upgraded Pinned Repo README Pack',
          'ATS-Clean 1-Page Tech Resume Draft',
          'Open-Source Contribution Prep Sheet'
        ],
        quizzes: [
          { q: 'Why do engineering recruiters dislike `"Java: 85% / Python: ★★★★☆"` rating bars on technical resumes?', opts: ['Self-assessed percentages are meaningless without standards and waste space better used proving concrete projects built', 'Canva deletes PDFs', 'Stars violate IEEE', 'ATS ignores text'], ans: 'A', exp: 'List verified skills cleanly by category and back them up via real shipped projects.', hint: 'Meaningless arbitrary self-ratings.', lvl: 'Beginner' },
          { q: 'Why does a clean single-column LaTeX/text PDF resume outperform flashy 2-column graphic templates?', opts: ['Parses accurately through Applicant Tracking Systems (ATS) and scans rapidly top-to-bottom by engineers in 10 seconds', 'Colors cost money', 'Fonts run faster', 'Removes GitHub links'], ans: 'A', exp: 'Single-column typography prevents parser scrambling and boosts scan clarity.', hint: 'Clean ATS parsing & fast scan.', lvl: 'Beginner' },
          { q: 'What looks stronger when pinned at the top of a student GitHub profile?', opts: ['3 original solved problems with clean READMEs, tests, and demo screenshots', '12 untouched forked tutorial clones with blank READMEs', '100 `hello-world` test repos', 'Private empty repos only'], ans: 'A', exp: 'Curated original showcases show initiative, completion, and engineering discipline.', hint: 'Original depth > noisy forks.', lvl: 'Beginner' },
          { q: 'Before opening an Open-Source Pull Request fixing a bug, why read `CONTRIBUTING.md` and run local tests first?', opts: ['Aligns your branch, lint rules, and PR expectations with maintainers so code merges smoothly without wasted rework', 'Deletes upstream repo', 'Skips GitHub account', 'Auto-pays bounty'], ans: 'A', exp: 'Respecting repo conventions builds instant maintainer goodwill.', hint: 'Respect project guidelines.', lvl: 'Intermediate' },
          { q: 'Why NEVER auto-format all 50 untouched files in an open-source project inside a 5-line bugfix PR?', opts: ['Massive whitespace/formatting noise buries your actual 5-line fix and creates merge conflicts across maintainers’ open branches', 'Prettier breaks Git', 'GitHub bans >10 lines', 'Deletes comments'], ans: 'A', exp: 'Keep Pull Requests strictly scoped to the task at hand.', hint: 'Minimal clean PR diff.', lvl: 'Intermediate' },
          { q: 'Which resume bullet demonstrates strongest engineering impact for a sophomore/freshman project?', opts: ['"Built SQLite-backed Library Search CLI in Python indexing 5,000 entries with O(1) dictionary lookup and 12 passing pytest checks"', '"Worked on library project using Python"', '"Very passionate coding team member"', '"Made simple school app"'], ans: 'A', exp: 'Specific architecture, scale, and verification signal genuine engineering skill.', hint: 'Stack + scale + verified outcome.', lvl: 'Intermediate' },
          { q: 'Why put Live Demo URL & GitHub Repo links clickable right beside project headers on your PDF resume?', opts: ['Zero-friction verification lets technical reviewers inspect working apps and clean source immediately', 'Makes titles blue', 'Shortens page', 'Required by HTTP'], ans: 'A', exp: 'Clickable proof converts resume claims into tangible trust quickly.', hint: 'Direct clickable proof.', lvl: 'Advanced' },
          { q: 'When writing an Open-Source Issue or PR comment, what wins prompt helpful replies from busy maintainers?', opts: ['Exact OS/version, minimal steps to reproduce, actual vs expected log, and concise respectful tone', '"This repo is broken fix asap"', 'Pasting 900 unformatted log lines with zero summary', 'Tagging 10 maintainers repeatedly'], ans: 'A', exp: 'Clear reproducible context respects volunteer maintainers’ time.', hint: 'Respectful minimal repro.', lvl: 'Advanced' },
          { q: 'Why limit a B.Tech student technical resume strictly to **1 page**?', opts: ['Forces sharp prioritization of high-impact projects, skills, and achievements instead of padding weak filler', 'Printers lack Page 2', 'ATS ignores Page 1', 'PDF forbids 2 pages'], ans: 'A', exp: 'Early-career engineering resumes shine brightest when tightly curated on one crisp page.', hint: 'High signal density on 1 page.', lvl: 'Advanced' }
        ]
      })
    ],
    branchModules: {
      ece: [
        buildCompactCourse({
          id: 'btech_s2_ece_digital',
          title: 'Digital Logic, Embedded C & Microcontroller Lab',
          category: 'ECE / EEE Core',
          description: 'Master Boolean gates, timing hazards, ADC/PWM basics, GPIO pull-ups & debouncing sensors on Arduino/STM32.',
          iconName: 'Cpu',
          tools: ['Wokwi Simulator / Arduino IDE', 'Multimeter Basics'],
          whereUsed: ['Embedded Systems', 'Robotics & IoT', 'VLSI Logic Prep'],
          englishChannel: 'Ben Eater / Paul McWhorter',
          hindiChannel: 'Gate Smashers Digital / Neso Academy',
          searchTopic: 'Digital Logic Gates Arduino Embedded C PWM ADC Debouncing',
          lessonIds: ['btech_s2_ec1', 'btech_s2_ec2', 'btech_s2_ec3'],
          lessonTitles: [
            'Combinational/Sequential Logic, Flip-Flops & Floating Pin Pull-Up Fixes',
            'Microcontroller I/O: ADC Analog Read, PWM Motor Control & Switch Debouncing',
            'Non-Blocking Embedded Loops (`millis()`) vs Blocking `delay()` Traps'
          ],
          summaries: [
            'Understand Boolean K-maps, D flip-flops, and why floating unconnected digital inputs flicker randomly!',
            'Read 10-bit/12-bit ADC sensors cleanly, drive LED/motor speeds via PWM, and debounce bouncy mechanical buttons.',
            'Eliminate frozen `delay(5000)` firmware loops using non-blocking `millis()` state timers.'
          ],
          concepts: [
            'Biggest beginner ECE hardware bug: leaving a push-button input pin floating without an internal `INPUT_PULLUP` or external 10kΩ resistor—it picks up 50Hz air static and triggers randomly!',
            'Calling `delay(2000)` pauses the entire microcontroller CPU blind for 2 seconds so safety-stop buttons are ignored—real embedded firmware runs non-blocking `millis()` state machines.',
            'Every physical push button bounces metal contacts 5–20 times in 10 milliseconds—software or RC debouncing ensures 1 click = 1 count.'
          ],
          whyImportant: 'Bridges Semester 2 ECE/EEE circuit theory directly into clean working embedded systems.',
          codeOrFormula: [
            'pinMode(BTN_PIN, INPUT_PULLUP); // Pressed == LOW (0V), Released == HIGH (pull-up)',
            'ADC Voltage = (raw_adc / 1023.0) * V_ref  // 10-bit ADC scale',
            'if (millis() - lastTick >= 500) { lastTick = millis(); toggleLed(); } // Non-blocking!'
          ],
          keyTerms: [
            ['Pull-Up Resistor', 'Prevents floating digital pins from reading random electrical noise when switches sit open.'],
            ['Switch Bounce', 'Rapid physical contact chattering (~5–20ms) causing 1 button press to register as 6 clicks.'],
            ['PWM (Duty Cycle)', 'Rapidly switching digital voltage ON/OFF percentage to control average motor speed or LED brightness.'],
            ['Non-Blocking `millis()`', 'Scheduling tasks via elapsed clock timestamps without freezing CPU execution inside `delay()`.']
          ],
          branches: [
            ['Digital Logic', ['K-Maps & Gates', 'D Flip-Flop Clock', 'No Floating Inputs']],
            ['MCU Peripherals', ['10/12-bit ADC', 'PWM Duty Cycle', 'Button Debounce']],
            ['Firmware Loop', ['Zero Blocking delay()', 'millis() Timers', 'Finite State Machine']],
            ['Lab Safety', ['Current-Limit R', 'Common GND Wire', 'Never Direct Motor Pin']]
          ],
          realLife: [
            'Fixing a crazy self-triggering Arduino project in 1 line simply by switching `INPUT` to `INPUT_PULLUP`.',
            'Driving a DC motor cleanly through a MOSFET/L298N driver + flyback diode rather than frying a 20mA MCU GPIO pin!',
            'Simulating full multi-sensor LED + button state machines cleanly inside browser Wokwi before wiring hardware.'
          ],
          mistakes: [
            'Powering inductive DC motors directly from microcontroller GPIO pins (instant back-EMF chip damage!).',
            'Putting `delay(1000)` inside main firmware loops while trying to read high-speed serial or emergency buttons.'
          ],
          practicalGoals: [
            'Simulate/wire a Pull-Up Debounced Push Button cycling 3 LED states cleanly in Wokwi/Arduino.',
            'Read an analog potentiometer/thermistor ADC value -> convert accurately to Voltage/°C -> drive PWM brightness.',
            'Refactor a frozen `delay()` sketch into a responsive multi-task `millis()` state machine.'
          ],
          expectedOutputs: [
            'Debounced Pull-Up State Controller',
            'Calibrated ADC-to-PWM Firmware',
            'Non-Blocking Multi-Timer Loop'
          ],
          quizzes: [
            { q: 'Why does an unconnected Arduino digital input pin randomly flip between HIGH and LOW even when nobody touches the button?', opts: ['A Floating Pin acts like a tiny antenna picking up surrounding 50Hz electromagnetic static; add an internal `INPUT_PULLUP` or pull-down resistor', 'Chip is broken', 'C++ creates noise', 'Battery expired'], ans: 'A', exp: 'Defined pull-up/down resistors establish an unambiguous default voltage when open.', hint: 'Eliminate floating input antenna.', lvl: 'Beginner' },
            { q: 'Why NEVER connect a DC motor directly to a microcontroller GPIO output pin?', opts: ['GPIO pins supply only ~20–40mA, and spinning motors generate high inductive Back-EMF spikes that permanently fry the chip', 'Motors spin backwards', 'GPIO pins carry AC only', 'Wires melt instantly'], ans: 'A', exp: 'Always drive motors via transistor/MOSFET/H-bridge drivers plus flyback diodes.', hint: 'Current limit + inductive spike.', lvl: 'Beginner' },
            { q: 'What causes a single physical button push to increment a counter by `+5` instead of `+1`?', opts: ['Mechanical **Contact Bounce** vibrating microscopically for ~10ms unless debounced in hardware or software', 'CPU double-adds ints', 'PWM interference', 'ADC overflow'], ans: 'A', exp: 'Metal spring contacts bounce rapidly before settling cleanly.', hint: 'Mechanical contact chatter.', lvl: 'Beginner' },
            { q: 'Why do experienced embedded engineers ban `delay(2000)` inside main control firmware loops?', opts: ['`delay()` halts the CPU completely so emergency stops, serial packets, and concurrent sensors get ignored for 2 seconds; use `millis()` checks', 'delay() erases flash', 'Serial forbids delay', 'Costs extra RAM'], ans: 'A', exp: 'Non-blocking timestamp scheduling keeps firmware reactive continuously.', hint: 'Reactive non-blocking timing.', lvl: 'Intermediate' },
            { q: 'On a 10-bit ADC (`0..1023`) using `5.0V` reference, roughly what voltage corresponds to raw reading `512`?', opts: ['`~2.50 V` (`512 / 1023 * 5.0`)', '`5.0 V`', '`0.5 V`', '`10.2 V`'], ans: 'A', exp: 'Half full-scale raw count equals half the ADC reference voltage.', hint: 'Linear half-scale voltage.', lvl: 'Intermediate' },
            { q: 'How does PWM (Pulse Width Modulation) at 75% Duty Cycle dim an LED or slow a DC fan?', opts: ['Switches full 5V rapidly ON 75% of each cycle and OFF 25%, delivering 75% average power smoothly', 'Lowers battery to 3.75V analog', 'Reverses current', 'Turns off clock'], ans: 'A', exp: 'High-frequency digital switching modulates average power cleanly with minimal transistor heat.', hint: 'Time-averaged switching ratio.', lvl: 'Intermediate' },
            { q: 'Why MUST an external 12V motor power supply share a **Common Ground (`GND`)** wire with the 5V microcontroller controlling its MOSFET gate?', opts: ['Voltage signals only have meaning relative to a shared `0V` reference; without common ground, gate voltages float unpredictably', 'Reduces wire length', 'Stops overheating motors', 'Increases voltage 12V'], ans: 'A', exp: 'Missing common ground is a classic multi-supply breadboard debugging culprit.', hint: 'Shared 0V reference plane.', lvl: 'Advanced' },
            { q: 'Why mark variables modified inside Hardware Interrupt Service Routines (ISRs) as `volatile` in Embedded C?', opts: ['Prevents compiler optimization from caching the variable in a CPU register and missing live changes triggered by hardware interrupts', 'Makes RAM vanish on power-off', 'Doubles clock MHz', 'Required for `printf`'], ans: 'A', exp: '`volatile` forces fresh memory reads/writes across asynchronous ISR boundaries.', hint: 'Prevent stale register optimization.', lvl: 'Advanced' },
            { q: 'For a battery sensor node, why check `unsigned long` wrap-safe subtraction `(millis() - prev >= interval)` instead of `(millis() >= prev + interval)`?', opts: ['Unsigned subtraction handles 49-day 32-bit timer rollover seamlessly without premature glitches', 'Addition forbids constants', 'Subtraction runs 10x faster', 'Stops interrupts'], ans: 'A', exp: 'Modular unsigned subtraction stays bug-free across timer overflow boundaries.', hint: 'Rollover-safe timer math.', lvl: 'Advanced' }
          ]
        })
      ],
      core_eng: [
        buildCompactCourse({
          id: 'btech_s2_core_cad',
          title: '3D Parametric CAD Modeling & Assembly Design',
          category: 'Core Engineering',
          description: 'Master parametric 3D extrusion, revolved profiles, constraints, assembly mates & BOM drawings for Mech/Civil/Core.',
          iconName: 'Compass',
          tools: ['FreeCAD / Onshape / AutoCAD', 'STEP / STL Exports'],
          whereUsed: ['Mechanical Design', 'Civil / Structural Detailing', 'Manufacturing & Robotics'],
          englishChannel: 'CAD Class / Teaching Tech',
          hindiChannel: 'Manas Patnaik / CAD CAM Tutorials',
          searchTopic: 'FreeCAD Onshape Parametric 3D Modeling Assembly Engineering',
          lessonIds: ['btech_s2_ce1', 'btech_s2_ce2', 'btech_s2_ce3'],
          lessonTitles: [
            'Design Intent First: Reference Planes, Revolve/Extrude & Design Trees',
            'Robust Fillets, Patterns, Sheet-Metal / Structural Profiles & Clearances',
            'Multi-Part Assemblies, Interference Checks & Bill of Materials (BOM)'
          ],
          summaries: [
            'Build clean feature history trees that survive last-minute dimension changes without broken faces.',
            'Add bolt clearances (`+0.3mm` hole fit!), fillets last in tree, and parametric patterns cleanly.',
            'Mate multi-part assemblies cleanly and run Interference Detection before fabricating anything.'
          ],
          concepts: [
            'If an M6 bolt (`6.0 mm`) goes into a `6.0 mm` printed/machined hole, it will NOT fit! Always design **Clearance Fit** (`6.4 mm` or `6.5 mm` standard through-hole) directly into your CAD tree!',
            'Put small cosmetic **Fillets/Chamfers LAST** near the bottom of your CAD Feature Tree so editing major structural extrusions earlier never breaks downstream fillet edges.',
            'Always run Assembly Interference Check before sending drawings or STEP files to fabrication!'
          ],
          whyImportant: 'Core CAD assembly & design-for-manufacturing fluency gives Mechanical, Civil, and Production students an immediate edge.',
          codeOrFormula: [
            'Design Tree Order:\nOrigin Planes -> Primary Solid Extrude/Revolve -> Functional Cuts/Holes -> Cosmetic Fillets/Chamfers LAST',
            'Clearance Fit Rule: M6 Bolt = 6.0mm nominal -> Drill/Print Clearance Hole = 6.4–6.6mm!',
            'Clean Export: STEP (.stp) for CNC/CAD Exchange | STL (high mesh) for 3D Printing | PDF for Shop Drawings'
          ],
          keyTerms: [
            ['Design Intent', 'Structuring constraints and parent planes so future edits behave predictably across linked parts.'],
            ['Clearance Fit', 'Intentional millimeter gap allowing bolts, shafts, or printed joints to assemble without binding.'],
            ['Feature Tree Order', 'Ordering base extrusions first and cosmetic fillets last to prevent topological naming breakage.'],
            ['Interference Check', 'Automated assembly check flagging solid parts accidentally overlapping in the same 3D space.']
          ],
          branches: [
            ['Tree Discipline', ['Anchor to Origin', 'Master Sketches', 'Fillets Last']],
            ['DFM Fit Rules', ['Bolt Clearances', '3D Print Tolerances', 'Standard Fasteners']],
            ['Assemblies', ['Concentric/Coincident', 'Degrees of Freedom', 'Interference Check']],
            ['Shop Exports', ['ISO STEP Files', 'Exploded BOM', '2D Shop Sheets']]
          ],
          realLife: [
            'Modeling an M5 robotic sensor bracket with proper `5.4 mm` clearance holes and `2.5 mm` stiffener ribs.',
            'Catching a colliding bolt head against a motor housing automatically via Assembly Interference Check before CNC milling!',
            'Sharing vendor-neutral `.STEP` files instead of raw `.stl` meshes with machining shops.'
          ],
          mistakes: [
            'Exporting raw triangulated `.stl` meshes when a CNC machining vendor asks for parametric `.STEP` geometry.',
            'Attaching every new sketch onto previously filleted curved faces instead of stable Origin/Datum planes (causes instant Topological Naming crashes!).'
          ],
          practicalGoals: [
            'Model a parameterized L-Bracket with standard M5 clearance holes and base Datum planes.',
            'Assemble a 3-part Bracket + Pin/Bolt + Plate checking zero solid interference cleanly.',
            'Generate an exploded 2D Shop Sheet + Bill of Materials (BOM) + `.STEP` export.'
          ],
          expectedOutputs: [
            'Parametric Origin-Anchored Part (.STEP)',
            'Zero-Interference 3-Part Assembly',
            'Exploded Shop Drawing & BOM PDF'
          ],
          quizzes: [
            { q: 'If designing a mounting bracket for a standard `6.0 mm` (M6) bolt to pass cleanly through a 3D-printed or drilled plate, what hole diameter should you model?', opts: ['Exactly `5.8 mm`', 'Exactly `6.0 mm`', '`6.4 mm – 6.6 mm` Clearance Fit to account for manufacturing variation and smooth assembly', '`12.0 mm`'], ans: 'C', exp: 'Engineering clearance holes allow bolts to pass without forcing or stripping.', hint: 'Clearance allowance above nominal.', lvl: 'Beginner' },
            { q: 'Why place cosmetic **Fillets and Chamfers LAST** near the bottom of your parametric CAD Feature Tree?', opts: ['Editing earlier core dimensions won’t shatter fragile curved-edge references, plus base sketches stay cleanly attached to Origin/Datum planes', 'Fillets only render upside down otherwise', 'Saves memory', 'CAD deletes holes'], ans: 'A', exp: 'Isolating edge dressings at the end keeps parent structural features clean and resilient.', hint: 'Protect upstream parent geometry.', lvl: 'Beginner' },
            { q: 'Which 3D exchange format should you send to a CNC machine shop or external CAD engineer rather than triangulated `.stl`?', opts: ['Neutral solid B-Rep `.STEP` (`.stp`) preserving exact curves, holes, and clean dimensions', '`.jpg` screenshot', '`.stl` triangles', '`.txt` file'], ans: 'A', exp: 'STEP preserves exact mathematical CAD geometry while STL turns circles into flat triangle approximations.', hint: 'Exact B-Rep exchange standard.', lvl: 'Beginner' },
            { q: 'What causes the infamous "Topological Naming Problem" when editing early dimensions breaks half your CAD model?', opts: ['Sketching later features directly onto existing face IDs (`Face14`) that renumber when geometry splits, instead of stable Origin/Datum planes', 'Using metric millimeters', 'Mirroring parts', 'Saving on Friday'], ans: 'A', exp: 'Anchoring sketches to fixed Datum planes/axes makes models rock-solid during revisions.', hint: 'Anchor to Datum planes, not fragile faces.', lvl: 'Intermediate' },
            { q: 'In Stress / Mechanical design, why add a smooth interior **Fillet radius** at an L-bracket corner instead of a razor-sharp 90° inside bend?', opts: ['Eliminates severe Stress Concentration (`Kt` peak) where fatigue cracks initiate first under load', 'Saves 50% weight', 'Looks sparkly', 'Makes holes round'], ans: 'A', exp: 'Sharp inside corners amplify local stress dramatically; generous radii distribute load smoothly.', hint: 'Reduce stress concentration.', lvl: 'Intermediate' },
            { q: 'What does running **Interference Detection** inside a Multi-Part Assembly catch automatically?', opts: ['Solid components accidentally colliding or overlapping in identical 3D coordinates (e.g., bolt clipping housing wall)', 'Missing title block', 'Wrong paper size', 'High metal price'], ans: 'A', exp: 'Catching physical clashes digitally eliminates costly shop scrap and assembly rework.', hint: 'Digital collision check.', lvl: 'Intermediate' },
            { q: 'What are the minimum Assembly Mates typically needed to locate a cylindrical Bolt cleanly inside a plate hole (still allowing harmless spin around its axis)?', opts: ['Concentric (align axes) + Coincident (seat underside of bolt head flat onto plate face)', 'Fix in space randomly', 'Tangent to sphere', 'Zero mates'], ans: 'A', exp: 'Concentric + Planar Coincident locks position and axial seat cleanly without over-constraining rotation.', hint: 'Axis align + planar seat.', lvl: 'Advanced' },
            { q: 'Why standardize designs around off-the-shelf fastener sizes (`M4 / M6 / M8`) rather than inventing custom `M5.37` bolts?', opts: ['Massive cost reduction, instant hardware availability, and standard spare-part maintainability globally', 'Custom bolts melt faster', 'CAD forbids decimals', 'Only M4 fits metal'], ans: 'A', exp: 'Design for Manufacturing (DFM) leverages standard commercial hardware (COTS).', hint: 'Standard COTS hardware.', lvl: 'Advanced' },
            { q: 'Why include Revision Letters (`Rev A`, `Rev B`) inside Title Blocks of every exported Shop Drawing?', opts: ['Ensures shop machinists never accidentally fabricate an outdated obsolete version stored in email attachments', 'Decorates borders', 'Required for STL', 'Hides author'], ans: 'A', exp: 'Strict revision control aligns engineering design with shop floor fabrication.', hint: 'Prevent fabricating stale revisions.', lvl: 'Advanced' }
          ]
        })
      ]
    }
  },
  {
    semesterNumber: 3,
    semesterLabel: 'Semester 3',
    subtitle: 'Core CS & Engineering Systems: DSA Mastery, Computer Architecture, OS & Linux, Web APIs, Applied Stats (plus ECE Signals/PCB & Core Thermo/FEA tracks)',
    modules: [
      buildCompactCourse({
        id: 'btech_s3_dsa_core',
        title: 'Data Structures & Algorithms (Trees, Heaps & Graphs)',
        category: 'Computer Science',
        description: 'Master Linked Lists, Binary Trees, Heaps/Priority Queues, Hash Internals & Graph BFS/DFS traversal patterns.',
        iconName: 'GitCommit',
        tools: ['C++ / Python / Java', 'LeetCode / Visualizers'],
        whereUsed: ['SDE Placements', 'Routing & Graph Algos', 'Compilers & DBs'],
        englishChannel: 'NeetCode / Abdul Bari',
        hindiChannel: 'Striver (take U forward) / Love Babbar',
        searchTopic: 'Trees Graphs Heaps BFS DFS Striver take U forward',
        lessonIds: ['btech_s3_ds1', 'btech_s3_ds2', 'btech_s3_ds3'],
        lessonTitles: [
          'Linked Lists, Binary Search on Answer & Binary Trees (DFS Traversals)',
          'Binary Search Trees, Heaps (`PriorityQueue`) & Top-K Engineering Patterns',
          'Graph Modeling (`Adj List`), BFS Shortest Hop, Topological Sort & Cycle Detection'
        ],
        summaries: [
          'Solve Binary Search on Monotonic Answers (`Koko/Ship Capacity`) and Tree recursive height/diameter checks.',
          'Extract Top-K items in `O(n log K)` using Min-Heaps without full `O(n log n)` sorting.',
          'Model dependencies with Directed Acyclic Graphs (DAGs), Kahn’s Topological Sort, and BFS.'
        ],
        concepts: [
          '"Binary Search on Answer" handles optimization prompts like `"Minimum truck capacity to ship within D days"` whenever `canShip(cap)` flips monotonically from `False` to `True`!',
          'Finding Top 10 out of 10 Million events using a size-10 Min-Heap takes `O(N log 10)` RAM and tiny latency vs sorting all 10M!',
          'Course prerequisites and build-system pipelines (`A -> B -> C`) are Topological Sort on DAGs—cycle detection catches circular dependencies instantaneously.'
        ],
        whyImportant: 'Core placement engine of B.Tech Year 2 technical assessments.',
        codeOrFormula: [
          '// Binary Search on Answer:\nwhile (lo <= hi) { mid = lo + (hi-lo)/2; if (feasible(mid)) { ans = mid; hi = mid-1; } else lo = mid+1; }',
          '# Top-K Largest with Python Min-Heap:\nimport heapq; heapq.nlargest(k, stream)',
          '# Kahn Topo Sort: Queue all indegree == 0 nodes -> pop & decrement neighbor indegrees!'
        ],
        keyTerms: [
          ['Binary Search on Answer', 'Searching feasible answer space `[min, max]` in `O(log Range * Check)` using monotonic feasibility.'],
          ['Min-Heap / Max-Heap', 'Complete binary tree maintaining O(1) peek min/max and O(log n) push/pop priority operations.'],
          ['Adjacency List', 'Sparse O(V+E) graph representation avoiding wasteful O(V^2) empty matrices on large networks.'],
          ['Topological Sort', 'Linear dependency ordering (`u` before `v`) on Directed Acyclic Graphs via indegree BFS or DFS.']
        ],
        branches: [
          ['Trees & BS', ['BinSearch on Answer', 'In/Pre/Post DFS', 'BST Validation']],
          ['Priority Heaps', ['Min vs Max Heap', 'O(N log K) Top-K', 'Task Scheduling']],
          ['Graphs Core', ['Adj List O(V+E)', 'BFS Shortest Path', 'Connected Components']],
          ['DAG & Cycles', ['Kahn InDegree 0', 'Cycle Detection', 'Bipartite 2-Color']]
        ],
        realLife: [
          'Ordering package build steps cleanly (`build A` before `B`) using Kahn’s Topological Sort while catching circular import errors!',
          'Streaming top 5 trending error codes over millions of requests using a tiny size-5 Min-Heap.',
          'Solving real capacity/allocation scheduling thresholds cleanly with Binary Search on Answer.'
        ],
        mistakes: [
          'Validating a Binary Search Tree merely by checking `left.val < root.val < right.val` locally (misses deep invalid grandchild `root.left.right > root`! Always pass `(minBound, maxBound)` ranges!).',
          'Using a giant `10,000 × 10,000` Adjacency Matrix for sparse road/social graphs (wastes 400MB+!).'
        ],
        practicalGoals: [
          'Solve Ship Capacity / Split Array cleanly using Binary Search on Answer + Validate BST with range bounds.',
          'Implement Top-K Frequent Elements in `O(N log K)` using Heap/Bucket Sort.',
          'Build Kahn’s Topological Sort + Cycle Detector on a Course Prerequisite DAG.'
        ],
        expectedOutputs: [
          'Binary Search on Answer & Valid BST Pack',
          'O(N log K) Top-K Heap Solution',
          'DAG Topological Sort & Cycle Detector'
        ],
        quizzes: [
          { q: 'Why does checking ONLY `node.left.val < node.val < node.right.val` FAIL to validate a full Binary Search Tree?', opts: ['A deep node inside left subtree could still exceed root (`root=10, left=5, left.right=15`); pass valid `(min, max)` bounds down recursion', 'Trees forbid integers', 'Right subtree can be smaller', 'No failure exists'], ans: 'A', exp: 'Every node in left subtree must be strictly less than *all* ancestors to its right.', hint: 'Pass ancestral min/max bounds.', lvl: 'Beginner' },
          { q: 'What data structure finds the **Top 5 highest scores** out of a 10-million-item stream using almost zero memory?', opts: ['A Min-Heap capped strictly at size `K = 5` (`O(N log 5)` time, `O(5)` space)', 'Full Bubble Sort', 'Sorting all 10M items in RAM', 'Stack'], ans: 'A', exp: 'Evicting the smallest of top 5 whenever a bigger value enters uses only O(K) memory!', hint: 'Size-K Min-Heap.', lvl: 'Beginner' },
          { q: 'Why represent road networks or social graphs (100k nodes, ~3 edges each) as an **Adjacency List** rather than Adjacency Matrix?', opts: ['Matrix wastes `10^10` booleans (`O(V^2)`) mostly zeros; Adjacency List uses tiny `O(V + E)` memory', 'Lists run O(1) matrix multiply', 'Matrices forbid weights', 'Graphs require lists'], ans: 'A', exp: 'Sparse real-world graphs waste vast RAM in `V × V` matrices.', hint: 'Sparse memory O(V+E).', lvl: 'Beginner' },
          { q: 'If Kahn’s Topological Sort Queue finishes with fewer than `V` processed vertices, what MUST exist in the directed graph?', opts: ['At least one **Directed Cycle** (no node inside the cycle ever reaches `indegree == 0`)', 'Graph has zero edges', 'Multiple trees', 'Disconnected negative weights'], ans: 'A', exp: 'Cycles keep mutual dependencies `indegree >= 1` permanently, blocking topological completion.', hint: 'Circular dependency deadlock.', lvl: 'Intermediate' },
          { q: 'Why does BFS find the **Shortest Unweighted Path** in `O(V + E)` while Dijkstra uses a Priority Queue (`O((V+E) log V)`) for weighted edges?', opts: ['Unweighted edges all have unit step cost `1` so FIFO layers arrive in exact distance order; positive variable weights require greedy min-heap relaxation', 'BFS handles negative cycles', 'Dijkstra uses stacks', 'No difference'], ans: 'A', exp: 'Variable edge costs break naive hop-count ordering; min-heap orders cumulative shortest tentative distances.', hint: 'Unit hops vs variable edge weights.', lvl: 'Intermediate' },
          { q: 'Which clue inside `"Find the minimum charger wattage so all K electric buses finish charging within H hours"` signals **Binary Search on Answer**?', opts: ['Feasibility is **Monotonic**—if wattage `W` works, any higher `W+1` also works cleanly', 'Array is empty', 'Graph has cycles', 'Requires matrix inverse'], ans: 'A', exp: 'Monotonic True/False boundary admits `O(log MaxW * Check)` binary search.', hint: 'Monotonic feasibility boundary.', lvl: 'Intermediate' },
          { q: 'Why does standard **Dijkstra’s Algorithm** fail silently if a graph contains **Negative Edge Weights**?', opts: ['Once a node is popped as "finalized", a later negative edge could secretly create an even shorter path violating Dijkstra’s greedy invariant', 'Priority queue crashes on minus', 'BFS works instead', 'Edges vanish'], ans: 'A', exp: 'Greedy finalization assumes edge additions never decrease total distance; use Bellman-Ford for negative edges.', hint: 'Greedy assumption needs >=0 weights.', lvl: 'Advanced' },
          { q: 'In Disjoint Set Union (Union-Find) for Cycle Detection / Kruskal MST, what two optimizations shrink operations down to nearly `O(1)` (`alpha(N)`)?', opts: ['**Path Compression** in `find()` + **Union by Rank/Size**', 'Bubble sort + Stack', 'Matrix squaring', 'Binary tree balancing'], ans: 'A', exp: 'Flattening parent chains and attaching smaller trees to larger trees prevents tall skinny chains.', hint: 'Flatten trees + balance rank.', lvl: 'Advanced' },
          { q: 'How can `Lowest Common Ancestor (LCA)` of two nodes in a Binary Tree be computed cleanly in one `O(N)` bottom-up DFS pass?', opts: ['Return node if `root == p || root == q`; if both left and right subtrees return non-null, current `root` is the LCA!', 'Store all 100 paths', 'Sort values', 'Use BFS queue twice'], ans: 'A', exp: 'First node where both targets diverge on left and right subtrees is the lowest common ancestor.', hint: 'Bottom-up split detection.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s3_coa_os',
        title: 'Computer Architecture & OS Processes/Memory',
        category: 'Computer Science',
        description: 'Understand CPU pipelines, Cache Hits/Misses, Virtual Memory TLB, Mutexes/Semaphores & Deadlock avoidance.',
        iconName: 'Cpu',
        tools: ['Linux `perf`/`htop`/Process Monitor', 'Concurrency Labs'],
        whereUsed: ['Systems Software', 'SDE Core Rounds', 'High-Performance Compute'],
        englishChannel: 'Ben Eater / Neso Academy',
        hindiChannel: 'Gate Smashers / Love Babbar OS',
        searchTopic: 'Operating Systems Virtual Memory Paging Mutex Deadlock Gate Smashers',
        lessonIds: ['btech_s3_os1', 'btech_s3_os2', 'btech_s3_os3'],
        lessonTitles: [
          'CPU Pipelining, Cache Lines & Spatial/Temporal Locality Performance',
          'Virtual Memory, Page Tables, TLB & Page Fault Mechanics',
          'Concurrency Synchronization: Mutexes, Semaphores & Breaking Deadlocks'
        ],
        summaries: [
          'Write cache-friendly contiguous array loops outperforming linked pointer chasing 10x on modern CPUs.',
          'Trace how OS Page Tables + fast TLB caches isolate every process safely into isolated Virtual Memory.',
          'Prevent Race Conditions with Mutex locks and prevent Deadlocks via strict Lock Ordering.'
        ],
        concepts: [
          'A `std::vector` beats a `std::list` (linked list) even for mid-size inserts/scans on modern CPUs because contiguous bytes load together into L1 Cache Lines, whereas chasing random heap pointers causes constant L3/RAM stalls!',
          'The **TLB (Translation Lookaside Buffer)** caches recent Virtual->Physical page lookups right inside hardware so address translation takes <1 nanosecond instead of extra RAM lookups.',
          'Acquiring locks in inconsistent orders (Thread 1 locks `A -> B`; Thread 2 locks `B -> A`) causes instant Deadlocks—enforce consistent global **Lock Ordering** (`A` before `B`)!'
        ],
        whyImportant: 'Core B.Tech CS/ECE hardware-software boundary tested rigorously across GATE and top engineering interviews.',
        codeOrFormula: [
          'Cache Speedup Habit: Contiguous Vector/Array Scan >> Pointer-Chasing Linked List',
          'Virtual Address = [Virtual Page Number (VPN) -> TLB / Page Table -> Frame] + [Page Offset]',
          'Deadlock Fix (Break Circular Wait): Always acquire lock_min_id BEFORE lock_max_id across all threads!'
        ],
        keyTerms: [
          ['Cache Line (64B)', 'Chunk of contiguous RAM bytes loaded together on cache miss, rewarding sequential access.'],
          ['TLB (Translation Cache)', 'Hardware MMU cache speeding Virtual-to-Physical page table translation cleanly.'],
          ['Mutex vs Semaphore', 'Binary ownership lock (`owner unlocks`) vs counting signaling counter coordinating N permits.'],
          ['Lock Ordering', 'Acquiring multi-locks strictly in fixed ascending ID order to eliminate Circular Wait deadlocks.']
        ],
        branches: [
          ['CPU & Cache', ['Pipeline Hazards', '64B Cache Lines', 'False Sharing Intro']],
          ['Memory Virtual', ['Paging & Frames', 'TLB Hit/Miss', 'Thrashing Fix']],
          ['Synchronization', ['Atomic CAS', 'Mutex & CondVar', 'Producer-Consumer']],
          ['Deadlocks', ['4 Coffman Rules', 'Break Circular Wait', 'Lock Timeouts']]
        ],
        realLife: [
          'Explaining in an interview why contiguous `vector` sweeps hash/linked nodes easily on real CPU hardware.',
          'Diagnosing a production Thread Hang where Worker A held `DB_Lock` waiting for `Cache_Lock` while Worker B held `Cache_Lock` waiting for `DB_Lock`!',
          'Fixing erratic shared counter increments using `std::atomic<int>` or Mutex guards.'
        ],
        mistakes: [
          'Acquiring two mutexes in reverse order across two code paths (ticking time-bomb Deadlock!).',
          'Holding a heavy Mutex lock while doing slow disk/network I/O (starves every sibling thread!).'
        ],
        practicalGoals: [
          'Benchmark contiguous Array traversal vs shuffled/linked traversal timing in C++/Python.',
          'Trace a Virtual-to-Physical 4KB Page Address translation manually step-by-step.',
          'Fix a deliberate 2-thread Dining/Transfer Deadlock using strict Lock ID Ordering.'
        ],
        expectedOutputs: [
          'Cache-Locality Benchmark Output',
          'Virtual Paging Translation Worksheet',
          'Deadlock-Free Multi-Thread Fix'
        ],
        quizzes: [
          { q: 'Why does scanning a contiguous `vector<int>` outperform traversing a `linked_list<int>` of equal element count on modern CPUs?', opts: ['Contiguous elements preload neatly into 64-byte L1 CPU Cache Lines, whereas scattered heap pointers trigger slow RAM Cache Misses', 'Linked lists store strings', 'Vectors skip odd items', 'RAM forbids pointers'], ans: 'A', exp: 'Spatial locality and hardware prefetchers love contiguous sequential arrays.', hint: 'Spatial cache locality.', lvl: 'Beginner' },
          { q: 'What is the hardware role of the **TLB (Translation Lookaside Buffer)** inside Virtual Memory?', opts: ['Ultra-fast on-chip cache remembering recent Virtual-to-Physical Page translations to avoid slow multi-level RAM Page Table walks', 'Stores hard disk files', 'Encrypts Ethernet packets', 'Compresses PNGs'], ans: 'A', exp: 'Without TLB hits, every single memory load would require multiple RAM page-table reads.', hint: 'Fast MMU translation cache.', lvl: 'Beginner' },
          { q: 'Thread 1 acquires Lock `A` then waits for Lock `B`, while Thread 2 acquires Lock `B` then waits for Lock `A`. What happened, and what breaks it cleanly?', opts: ['Deadlock via Circular Wait—fix by enforcing a strict global **Lock Acquisition Order** (always lock lower ID `A` before `B`)', 'CPU overclocked', 'Thrashing', 'Pipeline flush'], ans: 'A', exp: 'Consistent global lock ordering makes circular wait mathematically impossible.', hint: 'Canonical lock ordering.', lvl: 'Beginner' },
          { q: 'Why should a Mutex NEVER be held across a slow 500ms network API call or file write?', opts: ['Blocks every other thread waiting on that lock for 500ms, destroying concurrency throughput; copy small state, unlock, then perform I/O', 'OS deletes network', 'Mutexes expire in 10ms', 'File turns read-only'], ans: 'A', exp: 'Minimize critical-section lock hold times strictly to fast shared-state mutations.', hint: 'Short critical sections.', lvl: 'Intermediate' },
          { q: 'What crucial semantic difference separates a **Mutex** from a **Counting Semaphore**?', opts: ['Mutex enforces single-thread ownership (locker must unlock it); Counting Semaphore coordinates N available resource permits across producer/consumer threads', 'Semaphores are deprecated', 'Mutexes cannot block', 'Identical inside kernel'], ans: 'A', exp: 'Ownership semantics prevent accidental cross-thread unlocking bugs on mutual exclusion locks.', hint: 'Ownership vs resource count.', lvl: 'Intermediate' },
          { q: 'On a 32-bit OS with `4 KB` (`2^12` byte) page size, how many low-order bits hold the in-page Byte Offset?', opts: ['12 bits (`4096 = 2^12`), leaving upper 20 bits for Virtual Page Number', '4 bits', '32 bits', '8 bits'], ans: 'A', exp: 'Offset stays identical between virtual and physical frames (`log2(page_size)` bits).', hint: 'log2(4096) offset bits.', lvl: 'Intermediate' },
          { q: 'What is **"False Sharing"** in multi-core parallel C++ loops?', opts: ['Two CPU cores updating completely *separate* variables (`counter[0]` and `counter[1]`) sitting inside the exact same 64B Cache Line repeatedly invalidate each other’s L1 cache!', 'Sharing passwords', 'Virtual memory swap', 'Deadlock'], ans: 'A', exp: 'Padding per-thread accumulators onto separate cache lines or accumulating locally eliminates cache-coherency ping-pong.', hint: 'Cache-line invalidation ping-pong.', lvl: 'Advanced' },
          { q: 'Why prefer `std::scoped_lock` / `lock_guard` (RAII) over manual `mtx.lock()` ... `mtx.unlock()` in C++?', opts: ['Guarantees automatic mutex release even if an early `return` or thrown exception skips the bottom `unlock()` line', 'Skips locking', 'Runs lock-free', 'Deletes deadlocks'], ans: 'A', exp: 'RAII lock guards prevent forgotten-unlock permanent hangs on error paths.', hint: 'Exception-safe automatic unlock.', lvl: 'Advanced' },
          { q: 'During CPU **Branch Misprediction**, why can sorting a random array (`if (arr[i] > 128)`) make the loop run 3× faster afterward?', opts: ['Unpredictable 50/50 branches stall/flush deep CPU instruction pipelines frequently; sorted values make branch predictor nearly 100% accurate', 'Sorting deletes small numbers', 'Compiler removes loop', 'RAM cools down'], ans: 'A', exp: 'Pipeline flushes carry steep cycle penalties on unpredictable branches.', hint: 'Pipeline branch-predictor accuracy.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s3_web_api',
        title: 'Backend REST APIs & System Integration',
        category: 'Backend Engineering',
        description: 'Build production-patterned JSON REST APIs: Express/FastAPI routing, validation, parameterized SQL, auth basics & testing.',
        iconName: 'Server',
        tools: ['Node Express / Python FastAPI', 'Postman / Thunder Client'],
        whereUsed: ['Web Services', 'Microservices', 'Capstone Backends'],
        englishChannel: 'Traversy Media / ArjanCodes',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'REST API Express FastAPI Validation SQLite Tutorial Chai aur Code',
        lessonIds: ['btech_s3_wa1', 'btech_s3_wa2', 'btech_s3_wa3'],
        lessonTitles: [
          'REST Resource Contracts, HTTP Codes (`200/201/400/401/403/404`) & Pagination',
          'Input Validation (`Zod`/`Pydantic`), Parameterized SQL & Error Middleware',
          'Building & Automated-Testing a Persistent JSON Backend API'
        ],
        summaries: [
          'Design clean noun-oriented endpoints with offset/cursor pagination and accurate HTTP status codes.',
          'Validate payloads cleanly at the API boundary and wire centralized JSON error handling without leaking stacks.',
          'Build a real SQL-backed API and verify CRUD + error cases cleanly in Postman/tests.'
        ],
        concepts: [
          'Every modern IoT gateway, mobile app, and React UI relies on clean stateless REST APIs—never return `200 OK` with `"status": "error"`, speak true HTTP semantics!',
          'Schema validation (`Zod` in TS or `Pydantic` in FastAPI) guarantees garbage input stops right at the front door with readable `400` field errors.',
          'Keep secrets strictly in `process.env` and parameterize every SQL statement cleanly.'
        ],
        whyImportant: 'Essential engineering skill turning algorithms and databases into usable connected software.',
        codeOrFormula: [
          '// FastAPI Pydantic / Express Zod boundary:\nGET /api/devices?limit=20&cursor=40 -> 200 OK { items: [...], nextCursor }',
          'db.prepare("SELECT id, name FROM projects WHERE owner_id = ?").all(req.userId)',
          'Status Map: 201 Created | 204 Deleted | 400 Bad Input | 401 Unauth | 403 Forbidden | 404 Missing'
        ],
        keyTerms: [
          ['Schema Boundary', 'Validating external HTTP JSON payloads strictly with Zod/Pydantic before touching services or DB.'],
          ['Idempotent Verb', '`GET`, `PUT`, `DELETE` safe against repeated delivery unlike non-idempotent `POST` creations.'],
          ['Structured Error JSON', 'Consistent `{ error: string, code?: string }` payload without leaking internal server file paths.'],
          ['CORS Header', 'Explicit cross-origin permission configured safely on backend rather than disabling browser security.']
        ],
        branches: [
          ['REST Contract', ['Noun Endpoints', 'Proper Status Codes', 'Bounded Pagination']],
          ['Boundary Safety', ['Zod / Pydantic Check', 'Parameterized SQL', 'Body Size Caps']],
          ['Error Hygiene', ['Central Handler', 'No Stack Leaks', 'Structured Logs']],
          ['Testing', ['Happy & 4xx Tests', 'Isolated Test DB', 'Postman / curl']]
        ],
        realLife: [
          'Exposing a fast paginated `/api/telemetry` endpoint serving IoT sensor readings safely without dumping 1M rows.',
          'Returning helpful `400` JSON field messages when a user submits an invalid email or out-of-range threshold.',
          'Blocking SQL injection cold across every search endpoint via `?` / `$1` parameter bindings.'
        ],
        mistakes: [
          'Mutating state (`DELETE` / `POST`) via `GET` links.',
          'Sending raw `err.stack` database errors straight back to frontend browsers.'
        ],
        practicalGoals: [
          'Design and document a 5-endpoint REST Contract including pagination and error shapes.',
          'Implement validated CRUD routes backed by SQLite/Postgres using parameterized queries.',
          'Verify 201, 400, and 404 behaviors via automated API test scripts or Postman collections.'
        ],
        expectedOutputs: [
          'REST Contract & Pagination Spec',
          'Validated SQL-Backed JSON API',
          'Verified API CRUD + Error Tests'
        ],
        quizzes: [
          { q: 'When a logged-in Student (`role="student"`) sends a request to `DELETE /api/courses/9` (Admin only), which HTTP status code is exact?', opts: ['401 Unauthorized', '403 Forbidden (identity known, insufficient role permissions)', '404 Not Found', '200 OK'], ans: 'B', exp: '401 = not authenticated; 403 = authenticated but forbidden for this action.', hint: 'Authenticated but unpermitted.', lvl: 'Beginner' },
          { q: 'Why MUST `GET /api/items` enforce bounded pagination (`limit <= 100`) instead of returning every row in the table?', opts: ['Prevents massive multi-megabyte responses from exhausting server DB RAM and timing out client apps', 'SQL forbids >100 rows', 'JSON cannot hold arrays', 'Browsers crash on 50 items'], ans: 'A', exp: 'Bounded paging protects system stability as datasets scale.', hint: 'Latency & memory bounding.', lvl: 'Beginner' },
          { q: 'How does Zod / Pydantic boundary validation improve backend reliability?', opts: ['Validates types, string lengths, and numeric bounds right on arrival, returning crisp 400 errors before bad data hits DB logic', 'Compiles C++', 'Replaces TLS', 'Removes primary keys'], ans: 'A', exp: 'Fail-fast schema parsing eliminates undefined/type bugs downstream.', hint: 'Strict input boundary guard.', lvl: 'Beginner' },
          { q: 'Why NEVER pass raw user input via string concatenation like SELECT * FROM users WHERE name LIKE "%" + userInput + "%"?', opts: ['SQL Injection—attackers craft quotes and UNION SELECT payloads dumping private DB tables; always bind parameters (?, $1)', 'Template strings fail in Node', 'SQLite bans LIKE', 'Slows queries'], ans: 'A', exp: 'Parameter binding separates query syntax strictly from untrusted string data.', hint: 'Parameterized queries block SQLi.', lvl: 'Intermediate' },
          { q: 'Why log internal stack traces cleanly on the server while sending `{ error: "Unexpected server error" }` to the public client on HTTP `500`?', opts: ['Internal file paths, library versions, and SQL snippets help attackers recon vulnerabilities while confusing ordinary users', 'Clients cannot read strings', 'JSON drops newlines', '500 forbids bodies'], ans: 'A', exp: 'Log richly privately; expose minimal safe diagnostics publicly.', hint: 'Do not leak internal internals.', lvl: 'Intermediate' },
          { q: 'What distinguishes `PUT` from `PATCH` in clean REST API updates?', opts: ['`PUT` replaces an entire resource state idempotently; `PATCH` applies partial field updates (`{ phone: "..." }`)', 'Both delete rows', '`PATCH` cannot have JSON bodies', '`PUT` is read-only'], ans: 'A', exp: 'Partial patches avoid forcing clients to resend unrelated fields.', hint: 'Full replace vs partial update.', lvl: 'Intermediate' },
          { q: 'Why bind `app.listen()` ONLY after checking critical `process.env` secrets and DB connectivity at startup?', opts: ['Fail-fast startup surfaces missing env/DB misconfigurations immediately rather than accepting requests that crash mid-traffic', 'Node starts twice faster', 'Required by CORS', 'Hides logs'], ans: 'A', exp: 'Clean startup readiness checks prevent silent broken deployments.', hint: 'Fail-fast startup health.', lvl: 'Advanced' },
          { q: 'How does CORS (`Access-Control-Allow-Origin: https://myapp.com`) protect browser users when properly configured on backends?', opts: ['Prevents arbitrary malicious third-party websites opened in another tab from reading sensitive responses using victim cookies/credentials', 'Stops `curl` scripts completely', 'Encrypts database', 'Blocks HTTP GET'], ans: 'A', exp: 'Browser CORS restricts cross-site response reading strictly to allowlisted frontend origins.', hint: 'Allowlisted browser origins.', lvl: 'Advanced' },
          { q: 'Why return `res.status(409).json(...)` when two concurrent signups race on the exact same unique email?', opts: ['409 Conflict accurately communicates unique-state/version collisions so frontend prompts users cleanly instead of crashing 500', '409 means deleted', '200 OK hides collision', 'SQL bans emails'], ans: 'A', exp: 'Translating DB unique-constraint violation codes into crisp `409 Conflict` improves API clarity.', hint: 'Semantic conflict status.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s3_prob_stats',
        title: 'Probability, Statistics & Data Modeling for Engineers',
        category: 'Engineering Math',
        description: 'Apply Bayes theorem, distributions (Normal, Binomial, Poisson), A/B hypothesis tests & regression in Python.',
        iconName: 'BarChart3',
        tools: ['Python NumPy / SciPy.stats', 'Pandas'],
        whereUsed: ['AI & ML Pipelines', 'Reliability Engineering', 'A/B Product Experiments'],
        englishChannel: 'StatQuest / 3Blue1Brown Bayes',
        hindiChannel: 'Krish Naik Stats / Gajendra Purohit',
        searchTopic: 'Probability Statistics Bayes Theorem Hypothesis Testing Engineers Python',
        lessonIds: ['btech_s3_ps1', 'btech_s3_ps2', 'btech_s3_ps3'],
        lessonTitles: [
          'Conditional Probability, Bayes Theorem & False Positive Medical/Fraud Traps',
          'Engineering Distributions (Binomial, Poisson Arrival, Normal) & Confidence Intervals',
          'Practical A/B Testing: Sample Power, p-Values & Peeking Traps'
        ],
        summaries: [
          'Stop falling for the Base Rate Fallacy—use Bayes Theorem on rare fraud/sensor alerts cleanly.',
          'Model packet arrivals (Poisson), defective components (Binomial), and latency percentiles accurately.',
          'Run valid engineering A/B rollouts without stopping tests early on lucky Day-2 p-value spikes ("peeking").'
        ],
        concepts: [
          'If a security scanner is **99% accurate** yet real malware hits only **1 in 1,000** files, ~91% of all "MALWARE DETECTED!" alerts are actually False Positives! Bayes Theorem cures intuition blindness instantly.',
          'Wait for predetermined sample size `N` before checking A/B results—peeking daily and stopping the instant `p < 0.05` flashes inflates false winners above 25%!',
          'Report `p95` / `p99` server latency alongside Mean so rare 4-second garbage-collection spikes aren’t swept under the rug.'
        ],
        whyImportant: 'Essential quantitative backbone for ML, Data Science, Reliability SRE, and experimental engineering.',
        codeOrFormula: [
          'Bayes Rule:\nP(A|B) = P(B|A)*P(A) / [P(B|A)*P(A) + P(B|~A)*P(~A)]',
          'Poisson Arrival Variance == Mean (lambda) -> Models rare independent events/minute!',
          'A/B Discipline: Pre-compute Sample Size -> Run Full Cycle (e.g. 7–14 days) -> Check p AND Practical Lift!'
        ],
        keyTerms: [
          ['Base Rate Fallacy', 'Ignoring rare prior prevalence when interpreting high-accuracy test/classifier alerts.'],
          ['Poisson Distribution', 'Models counts of independent random arrivals per time/space interval (e.g., packets or errors/min).'],
          ['p-Hacking / Peeking', 'Checking running A/B test p-values repeatedly and stopping early when chance noise crosses `0.05`.'],
          ['Tail Percentile (`p99`)', 'Latency bound below which 99% of requests finish—crucial for real SLA quality.']
        ],
        branches: [
          ['Bayes & Risk', ['Prior Base Rates', 'Precision vs Sensit', 'Confusion Matrix']],
          ['Distributions', ['Binomial Trials', 'Poisson Arrivals', 'Normal vs Heavy-Tail']],
          ['Experimentation', ['Power & Sample N', 'No Early Peeking', 'Effect Size Lift']],
          ['Telemetry Stats', ['Median vs Mean', 'p95 / p99 Tails', 'Bootstrap CIs']]
        ],
        realLife: [
          'Tuning an anomaly detector threshold after Bayes math showed why 99% accuracy still flooded engineers with false alerts!',
          'Modeling call-center / API server burst capacity cleanly using Poisson arrival rates.',
          'Rejecting a `"12% button lift"` A/B test because the developer peeked after 3 hours on only 40 clicks.'
        ],
        mistakes: [
          'Equating `P(Alert | Fraud) = 0.99` with `P(Fraud | Alert) = 0.99` (ignoring rare fraud prior!).',
          'Reporting ONLY average API response time (`95ms`) when `p99` users wait `4,200ms`!'
        ],
        practicalGoals: [
          'Compute exact Bayes posterior precision on a 1%-prevalence sensor/fraud alert problem in Python.',
          'Simulate 10,000 Poisson arrival intervals verifying Empirical Mean ≈ Variance ≈ Lambda.',
          'Simulate an A/B A/A null experiment demonstrating why Daily Peeking inflates false positive rates.'
        ],
        expectedOutputs: [
          'Bayes Base-Rate Simulation Script',
          'Poisson & p99 Telemetry Notebook',
          'Peeking vs Fixed-Horizon A/B Proof'
        ],
        quizzes: [
          { q: 'An intrusion detector has 99% sensitivity and 99% specificity (1% false-alarm rate). If real attacks are rare (0.5% of traffic), roughly what share of alerts are REAL attacks?', opts: ['99%', '~33% (roughly 2 out of 3 alerts are still false alarms due to low 0.5% base rate!)', '0.5%', '100%'], ans: 'B', exp: 'Out of 10,000 requests: 50 real attacks -> ~49.5 detected; 9,950 normal -> ~99.5 false alarms -> 49.5/(49.5+99.5) ≈ 33%!', hint: 'Apply Bayes with 0.5% prior.', lvl: 'Beginner' },
          { q: 'Why do SREs monitor **`p95` and `p99` latency** alongside `Mean` API latency?', opts: ['Averages hide miserable multi-second tail stalls experienced by 1–5% of heavy/complex requests', 'p99 is always smaller', 'Means require integers', 'Logs drop averages'], ans: 'A', exp: 'Tail percentiles measure worst-case user pain faithfully.', hint: 'Expose worst-tail stalls.', lvl: 'Beginner' },
          { q: 'Which probability distribution naturally models random independent defect/error arrivals per hour (e.g., server errors/min)?', opts: ['Uniform', 'Poisson Distribution', 'Triangular', 'Pie'], ans: 'B', exp: 'Poisson models independent event counts across fixed time or space intervals.', hint: 'Independent arrivals per interval.', lvl: 'Beginner' },
          { q: 'Why does continuously "Peeking" at a running A/B test every morning and stopping the moment `p < 0.05` flashes ruin validity?', opts: ['Repeated looks on random walks inflate false-positive rates far above the advertised 5%', 'Computers slow down', 'Users notice peeking', 'Changes color'], ans: 'A', exp: 'Optional stopping inflates Type I error dramatically unless using sequential alpha spending.', hint: 'Optional stopping false positives.', lvl: 'Intermediate' },
          { q: 'Why run an engineering A/B rollout across at least 1 full 7-day cycle even if huge traffic hits Sample Size N in 4 hours?', opts: ['Captures weekday vs weekend user behavior cycles cleanly rather than overfitting Tuesday morning rush', 'Servers sleep weekends', 'Stats require 7 days', 'CSV rotates weekly'], ans: 'A', exp: 'Day-of-week novelty and cyclical shifts confound short-window tests.', hint: 'Full behavioral cycle coverage.', lvl: 'Intermediate' },
          { q: 'What is the **Central Limit Theorem (CLT)** superpower for sampling means?', opts: ['Sample means of sufficiently large independent draws approach Normal distribution even when the underlying raw population is skewed', 'Makes raw data normal', 'Eliminates variance to 0', 'Deletes outliers'], ans: 'A', exp: 'CLT justifies Normal confidence intervals for large sample averages cleanly.', hint: 'Sample means tend Normal.', lvl: 'Intermediate' },
          { q: 'If you need to detect a subtle +1% conversion lift instead of a massive +10% lift in an A/B test, how does required Sample Size `N` change?', opts: ['Increases roughly **100×** (since sample size scales inversely with squared minimum detectable effect `1 / delta^2`)', 'Drops 10×', 'Stays identical', 'Doubles only'], ans: 'A', exp: 'Halving minimum detectable effect quadruples required sample size!', hint: '1 / effect^2 scaling.', lvl: 'Advanced' },
          { q: 'When latency data is wildly skewed and non-normal, which non-parametric technique computes a clean Confidence Interval for the **Median** without assuming Gaussian curves?', opts: ['**Bootstrap Resampling** (repeatedly sampling with replacement 2,000+ times)', 'Assume Normal anyway', 'Delete top 20% data', 'Multiply SD by 10'], ans: 'A', exp: 'Bootstrapping estimates sampling uncertainty for arbitrary metrics cleanly.', hint: 'Distribution-free resampling.', lvl: 'Advanced' },
          { q: 'In a multi-user social app A/B test (testing new messaging UI), why can randomly splitting individual *users* pollute Control vs Treatment?', opts: ['**Network Spillover Effect**: Treated users chat with Control friends, distorting behavior across both groups; cluster-randomize by community/region instead', 'Users forget login', 'SQL locks', 'Memory leaks'], ans: 'A', exp: 'Social/network interference violates SUTVA independence across split individuals.', hint: 'Network spillover bias.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'btech_s3_git_testing',
        title: 'Clean Code, Unit Testing & Automated CI',
        category: 'Software Quality',
        description: 'Write testable modular code, parameterized unit tests (`pytest`/`Catch2`/`Vitest`) & automated GitHub Actions PR gates.',
        iconName: 'CheckCircle2',
        tools: ['pytest / Vitest', 'GitHub Actions'],
        whereUsed: ['Team Software Labs', 'Open Source', 'Internship Readiness'],
        englishChannel: 'ArjanCodes / Fireship',
        hindiChannel: 'CodeWithHarry / Hitesh Choudhary',
        searchTopic: 'Unit Testing Clean Code Refactoring GitHub Actions Python TypeScript',
        lessonIds: ['btech_s3_gt1', 'btech_s3_gt2', 'btech_s3_gt3'],
        lessonTitles: [
          'Writing Testable Functions: Pure Logic vs Side Effects',
          'Boundary & Property Testing with Parametrized `pytest` / `Vitest` Suites',
          'Automating Every Push with GitHub Actions Lint + Test Gates'
        ],
        summaries: [
          'Untangle I/O and clocks from core logic so every calculation tests deterministically in milliseconds.',
          'Catch edge crashes cleanly using boundary inputs (`[]`, `0`, `-1`, max limits, duplicates).',
          'Wire `.github/workflows/ci.yml` blocking broken pushes from turning `main` red.'
        ],
        concepts: [
          'If a function calls `datetime.now()` and `requests.get()` mixed straight inside business math, unit testing it cleanly is misery—inject time/data dependencies cleanly so core math stays 100% pure!',
          'One parameterized test block testing 10 tricky edge cases catches 10× more bugs than copying 5 trivial `"2 + 2 == 4"` tests.',
          'Automated CI guarantees `main` always compiles and passes tests across every teammate laptop.'
        ],
        whyImportant: 'Transforms student hackers into disciplined software engineers ready for production team codebases.',
        codeOrFormula: [
          '// Inject clock instead of hardcoding Date.now() inside pure billing math:\nfunction isExpired(expiryMs: number, nowMs: number) { return nowMs > expiryMs; }',
          '# Parameterized edge test:\n@pytest.mark.parametrize("inp,exp", [([],0), ([5],5), ([-3,-1],-1)])',
          'CI Gate: git push -> GitHub Actions -> lint + unit tests + build must stay GREEN!'
        ],
        keyTerms: [
          ['Pure Function', 'Deterministic output depending strictly on explicit arguments with zero hidden global state or I/O.'],
          ['Dependency Injection', 'Passing external services/clocks cleanly as arguments so tests supply instant predictable fakes.'],
          ['Boundary Testing', 'Verifying exact threshold transitions (`min-1`, `min`, empty, null, max) where bugs cluster.'],
          ['Regression Gate', 'Automated CI test suite ensuring new changes never break previously working behavior.']
        ],
        branches: [
          ['Testable Design', ['Pure Compute Core', 'Inject Clocks/I-O', 'Small Focused Units']],
          ['Edge Coverage', ['Empty & Null Inputs', 'Threshold Off-by-1', 'Duplicate Items']],
          ['Test Hygiene', ['Fast Milliseconds', 'Deterministic Seed', 'Clear Fail Names']],
          ['CI Automation', ['PR Check Required', 'Clean Install ci', 'Fail Fast Red']]
        ],
        realLife: [
          'Fixing a leap-year/midnight expiry bug cleanly by injecting `nowMs` directly into unit tests!',
          'Catching a teammate accidental breaking import via GitHub Actions PR gate before merging to `main`.',
          'Adding a failing test reproducing a reported bug *before* patching it so it never returns.'
        ],
        mistakes: [
          'Writing fragile tests tied to `time.sleep(2)` or live external websites (random network timeouts fail CI!).',
          'Naming tests `test_1()`, `test_2()` with zero clue what failed when red.'
        ],
        practicalGoals: [
          'Refactor 1 coupled script separating pure compute logic from file/clock I/O cleanly.',
          'Write 10 parameterized boundary unit tests covering normal, empty, negative, and duplicate cases.',
          'Configure a clean `.github/workflows/ci.yml` running lint + tests on every push.'
        ],
        expectedOutputs: [
          'Decoupled Pure Module Refactor',
          '10-Case Boundary Test Suite',
          'Working GitHub Actions CI YAML'
        ],
        quizzes: [
          { q: 'Why pass `nowDate` as a parameter into `calculateLateFee(dueDate, nowDate)` rather than calling `new Date()` directly inside?', opts: ['Makes unit tests deterministic and fast—you can test 1 day late, 0 days, and leap-year Feb 29 cleanly without waiting!', 'JavaScript lacks `new Date()`', 'Saves 1 KB RAM', 'Prevents CSS bugs'], ans: 'A', exp: 'Injecting clocks removes non-deterministic wall-clock dependencies from logic tests.', hint: 'Deterministic clock injection.', lvl: 'Beginner' },
          { q: 'Which set of inputs provides strongest Boundary Testing for `clampScore(score)` clamping strictly to `[0, 100]`?', opts: ['`-1`, `0`, `50`, `100`, `101`', '`20`, `40`, `60`', '`50` only', '`10`, `90`'], ans: 'A', exp: 'Testing just outside and right on both boundaries catches `<` vs `<=` off-by-one bugs.', hint: 'Outside & exact boundary thresholds.', lvl: 'Beginner' },
          { q: 'Why avoid hitting live external third-party internet URLs inside fast unit test suites?', opts: ['Live network calls make tests slow, flaky on offline laptops, and fail randomly if external servers hiccup', 'Unit tests cannot import HTTP', 'Passwords expire hourly', 'Git deletes URLs'], ans: 'A', exp: 'Fast offline determinism makes developers actually run tests continuously.', hint: 'Keep unit suites fast & offline.', lvl: 'Beginner' },
          { q: 'What descriptive test naming convention saves debugging minutes when CI turns red?', opts: ['`test_applyDiscount_throws_when_percent_exceeds_100` (Action + Scenario + Expected Outcome)', '`test_1`', '`test_fix`', '`my_test_new`'], ans: 'A', exp: 'Behavior-describing names tell engineers exactly what broke from CI logs alone.', hint: 'Self-documenting failure names.', lvl: 'Intermediate' },
          { q: 'Why write a **Failing Regression Test FIRST** when someone reports a bug before patching the fix?', opts: ['Proves your test actually reproduces and catches the bug rather than passing trivially by mistake, locking it dead forever', 'Makes bug bigger', 'Replaces Git', 'Skips build'], ans: 'A', exp: 'Red-to-Green verification proves the test genuinely guards against regression.', hint: 'Confirm red reproduces bug first.', lvl: 'Intermediate' },
          { q: 'How does **Property-Based Testing** (checking invariant `"sort(xs)` always has same length and sorted pairs for 500 random lists") find bugs missed by manual examples?', opts: ['Explores weird corner cases like `[-0, 0, duplicates, 1-item]` developers forget to hand-type', 'Deletes manual tests', 'Requires AI models', 'Only tests strings'], ans: 'A', exp: 'Randomized invariant checks stress-test edge combinations thoroughly.', hint: 'Automated corner-case discovery.', lvl: 'Intermediate' },
          { q: 'What test flaw occurs when Test B secretly relies on database state inserted earlier by Test A?', opts: ['Shared mutable test-order coupling makes suites fail unpredictably if tests run in parallel or singly', 'Runs 2x faster', 'Improves isolation', 'Saves disk'], ans: 'A', exp: 'Every unit test must isolate/reset its own fixture state cleanly.', hint: 'Independent isolated test state.', lvl: 'Advanced' },
          { q: 'Why treat "Flaky Tests" urgently rather than hitting "Re-run CI" three times until green?', opts: ['Ignoring flaky tests destroys team trust in CI alerts and lets real race/timing bugs slip into production', 'Re-running fixes bugs', 'Flaky tests mean faster CPU', 'GitHub charges per rerun'], ans: 'A', exp: 'Quarantine or fix root non-determinism immediately to keep CI high-signal.', hint: 'Protect CI signal trust.', lvl: 'Advanced' },
          { q: 'Why run `npm ci && npm run lint && npm test && npm run build` inside clean CI runners?', opts: ['Verifies fresh dependency resolution, syntax/type cleanliness, logic correctness, and production bundle compilation together', 'Sends marketing emails', 'Clears browser history', 'Deletes lockfile'], ans: 'A', exp: 'End-to-end automated gating catches missing imports, lint errors, and runtime regressions together.', hint: 'Complete automated merge gate.', lvl: 'Advanced' }
        ]
      })
    ],
    branchModules: {
      ece: [
        buildCompactCourse({
          id: 'btech_s3_ece_signals',
          title: 'Signals, Filters, Op-Amps & PCB KiCad Intro',
          category: 'ECE / EEE Core',
          description: 'Simulate analog RC/Op-Amp filters, compute FFT noise spectra & lay out clean 2-layer PCBs in KiCad.',
          iconName: 'Activity',
          tools: ['KiCad (Free Open PCB)', 'LTspice / Python SciPy'],
          whereUsed: ['Hardware R&D', 'IoT Product Design', 'Embedded Electronics'],
          englishChannel: 'Phil’s Lab / Ben Eater',
          hindiChannel: 'Neso Academy / Gate Smashers',
          searchTopic: 'KiCad PCB Design Decoupling Capacitors Op Amp RC Filter LTspice',
          lessonIds: ['btech_s3_ec1', 'btech_s3_ec2', 'btech_s3_ec3'],
          lessonTitles: [
            'RC Low-Pass Filters, Cutoff `-3dB` (`1/(2*pi*RC)`) & Op-Amp Buffers',
            'Reading Datasheets, Bypass Decoupling Caps (`100nF`) & Noise Hygiene',
            'KiCad Schematic-to-PCB Basics: Ground Planes, Trace Widths & DRC Checks'
          ],
          summaries: [
            'Calculate RC cutoff frequencies and isolate high-impedance sensors cleanly using Op-Amp voltage followers.',
            'Always place `100nF` ceramic bypass capacitors tightly next to IC `VCC` pins to prevent erratic chip resets!',
            'Route clean 2-layer KiCad boards with solid bottom copper Ground Planes and zero DRC errors.'
          ],
          concepts: [
            'Skipping a tiny ₹1 `100nF` ceramic **Decoupling Capacitor** next to every microcontroller `VCC` pin causes mysterious random reboots when motors or LEDs switch fast!',
            'High-output-impedance sensors collapse voltage when wired straight to loads—an Op-Amp **Unity-Gain Buffer** fixes impedance loading cleanly.',
            'Running KiCad DRC (Design Rule Check) & ERC before sending Gerbers to a fab catches unconnected nets and colliding copper traces immediately.'
          ],
          whyImportant: 'Turns textbook Signals & Analog Circuits directly into working, manufacturable hardware.',
          codeOrFormula: [
            'RC Low-Pass Cutoff:\nf_c = 1 / (2 * pi * R * C)  // Phase -45 deg, Gain -3dB (0.707)',
            'Bypass Rule: 100nF ceramic cap within 2–3mm of EVERY IC VCC-GND pin pair!',
            'PCB Power Trace Width: Higher Current (e.g., 2A) needs wider trace/pour than signal lines (0.25mm)!'
          ],
          keyTerms: [
            ['`-3dB` Cutoff (`f_c`)', 'Frequency where RC filter output drops to `0.707×` amplitude (half power) and attenuates higher noise.'],
            ['Decoupling Capacitor', 'Tiny local `100nF` charge reservoir suppressing high-frequency switching voltage dips at IC power pins.'],
            ['Ground Plane', 'Continuous solid copper `GND` pour on bottom PCB layer lowering return impedance and EMI noise.'],
            ['ERC / DRC', 'Electrical Rules Check (schematic conflicts) and Design Rule Check (fab clearance/trace rules) before manufacture.']
          ],
          branches: [
            ['Analog Filters', ['RC 1/(2piRC)', 'Op-Amp Buffer', 'Impedance Load']],
            ['Noise Hygiene', ['100nF Bypass Caps', 'Datasheet Limits', 'Star/Plane Ground']],
            ['KiCad Flow', ['Schematic Capture', 'Footprint Match', 'Solid GND Plane']],
            ['Fab Ready', ['Wide Power Trace', 'Run ERC + DRC', 'Silkscreen Labels']]
          ],
          realLife: [
            'Fixing random microcontroller resets in a robotics bot simply by adding `100nF + 10uF` caps across power rails.',
            'Filtering 50Hz mains hum and high-frequency brush chatter using a clean RC low-pass stage (`f_c = 15 Hz`) ahead of an ADC.',
            'Catching a mismatched SOT-23 vs SOIC-8 PCB footprint during pre-fab KiCad 3D viewer & 1:1 paper printout check!'
          ],
          mistakes: [
            'Drawing tiny thin `0.2mm` PCB traces for `2A` motor power rails (heats up and drops voltage severely!).',
            'Ordering 10 fabricated PCBs without printing 1:1 paper layout to physically check real chip footprints first.'
          ],
          practicalGoals: [
            'Design an RC Low-Pass Filter for `f_c ≈ 100 Hz` and simulate frequency Bode roll-off in Python/LTspice.',
            'Annotate a sample MCU schematic verifying decoupling caps, pull-ups, and current-limiting resistors.',
            'Lay out a clean 2-layer minimal KiCad LED/sensor breakout passing 100% ERC and DRC checks.'
          ],
          expectedOutputs: [
            'RC Filter Bode Simulation Plot',
            'Annotated Hardware Schematic Audit',
            'Zero-DRC 2-Layer KiCad PCB Layout'
          ],
          quizzes: [
            { q: 'Why place a `100nF` ceramic Decoupling Capacitor right next to every digital IC `VCC` pin?', opts: ['Supplies instant local nanosecond current bursts when internal gates switch, preventing voltage droop and erratic resets', 'Blocks all DC voltage', 'Slows clock speed', 'Replaces battery'], ans: 'A', exp: 'Long PCB traces carry inductance; local `100nF` caps hold local rail rock-steady.', hint: 'Local high-speed charge reservoir.', lvl: 'Beginner' },
            { q: 'What is the `-3dB` cutoff frequency formula `f_c` of a simple passive RC Low-Pass Filter?', opts: ['`R * C`', '`1 / (2 * pi * R * C)`', '`2 * pi * R / C`', '`R / C`'], ans: 'B', exp: 'At `f = 1 / (2πRC)`, capacitive reactance `X_c` equals `R`, dropping gain to `0.707` (-3 dB).', hint: 'Inverse of 2*pi*R*C.', lvl: 'Beginner' },
            { q: 'Why do experienced KiCad hardware engineers pour a continuous **Solid Copper Ground Plane** on the bottom PCB layer?', opts: ['Provides ultra-low-impedance return paths, reduces EMI interference, and improves thermal dissipation cleanly', 'Costs 10x extra', 'Shorts VCC to GND', 'Prevents soldering'], ans: 'A', exp: 'Solid ground planes are standard best practice on 2-layer/4-layer boards.', hint: 'Low-impedance clean return.', lvl: 'Beginner' },
            { q: 'Before exporting PCB Gerber files to a fabrication house, what physical paper-check trick catches wrong chip footprints before wasting ₹2,000?', opts: ['Print the PCB layout at exact **1:1 scale** on paper and physically set real chips/connectors onto the paper pads!', 'Zoom out on screen', 'Delete silkscreen', 'Guess pin spacing'], ans: 'A', exp: 'Real physical 1:1 fit checks expose wrong connector pitch or mirrored pinouts immediately.', hint: 'Physical 1:1 footprint verification.', lvl: 'Intermediate' },
            { q: 'Why place an **Op-Amp Unity-Gain Buffer** between a high-impedance sensor voltage divider (`100kΩ`) and a fast microcontroller ADC input?', opts: ['Prevents low ADC input impedance from loading down and distorting the sensor voltage', 'Doubles voltage', 'Eliminates ground', 'Filters DC'], ans: 'A', exp: 'High input impedance + low output impedance preserves true sensor signal.', hint: 'Isolate impedance loading.', lvl: 'Intermediate' },
            { q: 'Why NEVER route high-current (`2–3A`) power traces using thin default `0.25mm` signal trace widths on a PCB?', opts: ['Excessive copper resistance causes severe voltage drop and trace overheating/burnout; calculate trace width per IPC-2221', 'Signals move faster in thin wires', 'DRC bans thick copper', 'Only AC uses wide traces'], ans: 'A', exp: 'Match trace width/copper weight cleanly to peak current and thermal rise budgets.', hint: 'Trace current ampacity.', lvl: 'Intermediate' },
            { q: 'What does KiCad **DRC (Design Rule Check)** validate that **ERC (Electrical Rules Check)** does NOT?', opts: ['Physical copper clearances, minimum trace widths, overlapping silkscreen/drills, and fab manufacturing tolerances on the PCB layout', 'Logic equations', 'Firmware C syntax', 'Shipping speed'], ans: 'A', exp: 'ERC checks schematic connectivity/power pins; DRC checks physical PCB manufacturability.', hint: 'Schematic electrical vs PCB physical rules.', lvl: 'Advanced' },
            { q: 'Why avoid right-angle `90°` sharp bends (preferring `45°` miters) and never split a Ground Plane directly underneath high-speed SPI/clock lines?', opts: ['Splitting the ground plane forces return currents on long noisy loops creating massive EMI antenna loops', '90° angles break electrons completely', '45° uses more copper', 'Chips forbid straight lines'], ans: 'A', exp: 'Unbroken return paths directly beneath high-speed traces contain electromagnetic loop area.', hint: 'Tight clean return loop.', lvl: 'Advanced' },
            { q: 'Why inspect Absolute Maximum Ratings vs Recommended Operating Conditions in an IC datasheet before powering prototypes?', opts: ['Absolute Max is the destruction ceiling (not safe continuous operation!); stay safely within Recommended bounds with margin', 'Absolute Max is target voltage', 'Datasheets exaggerate', 'Only pin names matter'], ans: 'A', exp: 'Operating at Absolute Max rapidly degrades or destroys semiconductors.', hint: 'Stay well below Absolute Max.', lvl: 'Advanced' }
          ]
        })
      ],
      core_eng: [
        buildCompactCourse({
          id: 'btech_s3_core_thermo_fea',
          title: 'Engineering Excel, Thermo/Fluids Modeling & FEA Intro',
          category: 'Core Engineering',
          description: 'Build engineering lookup sheets, beam/pump calculations, Goal Seek/Solver sizing & intro Stress FEA boundary thinking.',
          iconName: 'Wrench',
          tools: ['Excel Goal Seek & Solver', 'Python / FreeCAD FEM Intro'],
          whereUsed: ['Mechanical / Civil / Chemical Sizing', 'Plant & HVAC Design', 'Structural Checks'],
          englishChannel: 'The Efficient Engineer / SimScale',
          hindiChannel: 'Manas Patnaik / Gate Smashers',
          searchTopic: 'Excel Goal Seek Engineering Calculations FEA Stress Boundary Conditions',
          lessonIds: ['btech_s3_ce1', 'btech_s3_ce2', 'btech_s3_ce3'],
          lessonTitles: [
            'Engineering Excel Spreadsheets: Named Constants, Unit Discipline & Goal Seek',
            'Pipe Flow / Beam Bending Parametrics & Multi-Constraint Solver Optimization',
            'Finite Element Analysis (FEA) Thinking: Mesh Convergence & Boundary Traps'
          ],
          summaries: [
            'Replace scattered unnamed magic numbers inside Excel sheets with clean Unit-Labeled blue input blocks + Goal Seek.',
            'Size beam sections, truss loads, or pipe diameters automatically meeting safety constraints via Excel Solver.',
            'Understand why blind "pretty red-blue FEA plots" lie horribly when supports, mesh density, or singularities are wrong!'
          ],
          concepts: [
            'Engineering spreadsheets routinely fail audits because someone buried `9.81` or `210000` raw inside 40 formulas—always create clean blue `Assumptions & Material Properties` cells with units (`MPa`, `kg/m3`)!',
            'Excel **Goal Seek** solves ugly implicit engineering equations (like Darcy-Weisbach pipe friction factor!) in 1 click without manual iteration.',
            'Garbage boundary conditions in FEA produce pretty rainbow nonsense out—always verify FEA against a hand-calculated beam deflection formula first!'
          ],
          whyImportant: 'Empowers Mechanical, Civil, and Core engineers to compute, optimize, and sanity-check physical designs safely.',
          codeOrFormula: [
            'Beam Deflection Check (Cantilever Tip Load P):\ndelta_max = (P * L^3) / (3 * E * I)  // Hand check BEFORE trusting FEA!',
            'Safety Factor:\nFoS = Yield_Strength / Max_Working_Stress >= Target_FoS',
            'Mesh Convergence Rule: Refine mesh 2x -> If peak stress stays within <5% (non-singularity), mesh is converged!'
          ],
          keyTerms: [
            ['Factor of Safety (FoS)', 'Ratio of material failure strength to maximum expected service stress (`>= 1.5–3.0` depending on risk).'],
            ['Excel Goal Seek', 'Single-variable numeric root solver varying an input cell until target formula hits exact value.'],
            ['Stress Singularity', 'Fake infinite stress spike at a sharp un-filleted corner in FEA that keeps growing infinitely as mesh refines!'],
            ['Hand-Calc Sanity Check', 'Simplified classical analytical formula check verifying FEA/CFD order of magnitude before trusting colors.']
          ],
          branches: [
            ['Engineering Excel', ['Blue Unit Inputs', 'Named Ranges', 'Goal Seek Implicit']],
            ['Design Sizing', ['Safety Factor FoS', 'Solver Constraints', 'Sensitivity Grid']],
            ['FEA Discipline', ['Valid Supports/BCs', 'Mesh Convergence', 'Spot Singularities']],
            ['Verification', ['Hand Calc Cross-Check', 'Units Audit', 'Conservative Margin']]
          ],
          realLife: [
            'Using Excel Goal Seek cleanly to find minimum steel pipe diameter keeping pressure drop below `0.5 bar`.',
            'Catching an inverted unit (`210 GPa` entered as `210 MPa`—off by 1000×!) immediately via a 30-second cantilever hand calc!',
            'Ignoring a fake razor-corner Stress Singularity after running Mesh Refinement vs adding a realistic corner fillet.'
          ],
          mistakes: [
            'Trusting colorful rainbow FEA simulation plots without checking units or hand-calculation magnitude!',
            'Over-constraining an FEA boundary face artificially rigid, hiding real bolt/weld flexibility.'
          ],
          practicalGoals: [
            'Build an audit-clean Engineering Beam/Pipe Sizing sheet with blue unit cells and Goal Seek.',
            'Run an Excel Solver optimization finding lightest beam section meeting `FoS >= 2.0` & deflection limit.',
            'Perform a Hand-Calc vs Simulation verification check identifying realistic vs singularity stresses.'
          ],
          expectedOutputs: [
            'Unit-Disciplined Goal Seek Sheet',
            'Constrained Minimum-Weight Solver Model',
            'Hand-Calc vs FEA Sanity Brief'
          ],
          quizzes: [
            { q: 'Why MUST an engineer ALWAYS verify a colorful FEA stress/deflection plot against a simplified hand-calculation formula (`PL^3 / 3EI`) first?', opts: ['Catches 1000× unit typos (`MPa vs GPa`), inverted load signs, or wrong fixed supports immediately', 'FEA cannot output decimals', 'Hand calcs replace CAD', 'Colors invert'], ans: 'A', exp: 'Analytical order-of-magnitude checks protect against catastrophic silent simulation setup errors.', hint: 'Catch 1000x unit/setup errors.', lvl: 'Beginner' },
            { q: 'What is a **Factor of Safety (FoS = 2.5)** designing against?', opts: ['Unforeseen overload gusts, material batch variation, corrosion, and fabrication flaws beyond nominal design loads', 'Making parts look bulky', 'Doubling CAD time', 'Excel formulas'], ans: 'A', exp: 'Safety margin bridges clean textbook theory and messy field reality.', hint: 'Real-world uncertainty margin.', lvl: 'Beginner' },
            { q: 'Which built-in Excel tool solves for exact pipe diameter `D` needed so a non-linear pressure-drop formula equals `50 kPa`?', opts: ['`Data -> What-If Analysis -> Goal Seek`', '`Conditional Formatting`', '`Spellcheck`', '`Freeze Panes`'], ans: 'A', exp: 'Goal Seek varies one input cell automatically until target formula matches goal.', hint: 'Single-variable inverse solver.', lvl: 'Beginner' },
            { q: 'In FEA stress simulation, you halve mesh element size around a sharp un-filleted internal 90° corner and stress jumps `200 -> 420 -> 950 MPa` endlessly. What is happening?', opts: ['Mathematical **Stress Singularity** at an unrealistically sharp corner—refine with realistic physical corner fillet radius or ignore point singularity cleanly', 'Steel gets stronger', 'Load tripled', 'Software broke units'], ans: 'A', exp: 'Zero-radius sharp re-entrant corners cause mathematical `sigma -> infinity` divergence under finer meshes.', hint: 'Sharp-corner mesh divergence.', lvl: 'Intermediate' },
            { q: 'Why name constant assumption cells (`E_Steel_MPa`) and color-code blue inputs clearly inside engineering Excel models?', opts: ['Any reviewer sees exact physical units and edits parameters in one clean place rather than hunting magic numbers across 30 formulas', 'Excel computes faster in blue', 'Saves 5 MB', 'Prevents printing'], ans: 'A', exp: 'Transparent structured spreadsheets reduce silent copy-paste engineering bugs.', hint: 'Auditable parametric hygiene.', lvl: 'Intermediate' },
            { q: 'Why can assuming a "Rigidly Fixed" (`0 displacement`) constraint across an entire bolted flange mislead FEA deflection estimates?', opts: ['Real bolted plates and frames flex slightly locally—overly stiff artificial constraints underestimate real deflections and bolt loads', 'Bolts shrink', 'Steel melts', 'Forces vanish'], ans: 'A', exp: 'Realistic contact/elastic support modeling avoids overly optimistic stiffness estimates.', hint: 'Boundary stiffness realism.', lvl: 'Intermediate' },
            { q: 'What does a **Mesh Convergence Study** verify cleanly before trusting FEA stress outputs away from corners?', opts: ['Refining mesh density (e.g., 2× elements) changes peak stress by less than ~2–5%, proving results are mesh-independent', 'Mesh looks pretty', 'File size doubles', 'All elements turn blue'], ans: 'A', exp: 'Coarse meshes artificially over-stiffen elements and under-predict bending stresses.', hint: 'Mesh-independent accuracy.', lvl: 'Advanced' },
            { q: 'When solving a multi-constraint engineering sizing problem (minimize beam mass while `stress <= allow` AND `deflection <= L/360`), which Excel tool handles multiple bounds cleanly?', opts: ['`Excel Solver` (GRG Nonlinear / Simplex optimization)', '`Goal Seek` alone', '`VLOOKUP`', '`SUMIF`'], ans: 'A', exp: 'Solver handles multi-variable objectives with simultaneous inequality constraints.', hint: 'Multi-constraint optimization.', lvl: 'Advanced' },
            { q: 'What failure mode MUST tall slender steel columns be checked for BEFORE Yield Strength (`sigma_y`)?', opts: ['**Elastic Buckling** (Euler critical load) where long slender columns snap sideways far below material crushing strength!', 'Thermal melting', 'Corrosion only', 'Torsion'], ans: 'A', exp: 'Slender compression members fail geometrically by buckling well below yield stress.', hint: 'Slender compression instability.', lvl: 'Advanced' }
          ]
        })
      ]
    }
  }
];
