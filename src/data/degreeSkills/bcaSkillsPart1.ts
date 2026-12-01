import { buildCompactCourse, DegreeSemesterEntry } from './shared';

export const BCA_SEMESTERS_1_TO_3: DegreeSemesterEntry[] = [
  {
    semesterNumber: 1,
    semesterLabel: 'Semester 1',
    subtitle: 'Coding & CS Core: Python Programming, Computer Fundamentals, C Logic, Git & GitHub, Linux Shell & AI Developer Tools',
    modules: [
      buildCompactCourse({
        id: 'deg_bca_y1_py',
        title: 'Python Programming Fundamentals',
        category: 'Programming',
        description: 'Variables, conditionals, loops, functions, lists, dictionaries, and clean file I/O scripting in Python.',
        iconName: 'Terminal',
        tools: ['Python 3', 'VS Code'],
        whereUsed: ['Backend Development', 'Data Analytics', 'Automation Scripting'],
        englishChannel: 'Programming with Mosh / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'Python Programming Full Course Beginners CodeWithHarry Apna College',
        lessonIds: ['deg_bca_y1_py1', 'deg_bca_y1_py2', 'deg_bca_y1_py3'],
        lessonTitles: [
          'Python Syntax, Variables, Data Types & Control Flow',
          'Functions, Lists, Dictionaries & Modular Code Reuse',
          'File Handling, Exception Safety & CLI Automation Project'
        ],
        summaries: [
          'Write readable Python programs using variables, if/elif branches, and for/while loops.',
          'Organize reusable logic into functions while mastering lists, tuples, sets, and dictionaries.',
          'Read/write CSV/text files safely with `with open()` and `try/except` error handling.'
        ],
        concepts: [
          'Python uses clean indentation rather than curly braces, making program structure readable while teaching core algorithmic thinking.',
          'Dictionaries (`key: value`) let BCA programmers look up records in constant O(1) time instead of slow linear list scanning.',
          'Real production scripts fail gracefully using `try / except FileNotFoundError` instead of crashing mid-execution.'
        ],
        whyImportant: 'Python is the most versatile language across software development, backend APIs, data science, and AI.',
        codeOrFormula: [
          'score = 84\ngrade = "Distinction" if score >= 75 else "Pass"\nfor i in range(1, 4): print(f"Attempt {i}: {grade}")',
          'def calc_gpa(marks: dict[str, int]) -> float:\n    return round(sum(marks.values()) / len(marks), 2)',
          'try:\n    with open("students.txt", "r") as f:\n        rows = [line.strip() for line in f]\nexcept FileNotFoundError:\n    rows = []'
        ],
        keyTerms: [
          ['Dynamic Typing', 'Python assigns variable types automatically at runtime based on assigned values.'],
          ['Dictionary', 'Unordered/ordered key-value hash map allowing instant lookup by unique key.'],
          ['List Comprehension', 'Compact Pythonic syntax creating transformed lists in one readable line.'],
          ['Context Manager (`with`)', 'Safely opens and auto-closes files even when runtime errors occur.']
        ],
        branches: [
          ['Core Syntax', ['Variables & Types', 'If / Elif / Else', 'For & While Loops']],
          ['Data Structures', ['Lists & Tuples', 'Dictionaries', 'Sets']],
          ['Modularity', ['def Functions', '*args / **kwargs', 'Modules & pip']],
          ['Safe I/O', ['with open()', 'JSON & CSV', 'try / except']]
        ],
        realLife: [
          'Writing a 15-line Python script renaming 200 messy college PDF lab files automatically.',
          'Building a CLI Student Gradebook storing subject marks inside a dictionary saved as JSON.',
          'Parsing error logs to count failed login IPs safely without crashing on malformed lines.'
        ],
        mistakes: [
          'Using `==` vs `=` confusion or mixing tabs and spaces in Python indentation.',
          'Modifying a Python list while iterating over the exact same list inside a `for` loop.'
        ],
        practicalGoals: [
          'Write a Python menu-driven GPA & Attendance Eligibility Checker.',
          'Build a dictionary-backed Contact Book supporting Add, Search, and Update.',
          'Save and reload Contact Book entries cleanly to JSON with `try/except` validation.'
        ],
        expectedOutputs: [
          'Working GPA & Attendance CLI Script',
          'Dictionary Search & Filter Program',
          'Persistent JSON Contact Manager App'
        ],
        quizzes: [
          { q: 'Why does Python enforce consistent indentation inside `if` and `for` blocks?', opts: ['Decoration only', 'Indentation defines code block scope instead of curly braces `{}`', 'Saves RAM', 'Required by Windows only'], ans: 'B', exp: 'Python uses whitespace indentation syntactically to group block statements.', hint: 'Block structure syntax.', lvl: 'Beginner' },
          { q: 'Which Python data structure stores unique `key: value` pairs for instant lookup by ID?', opts: ['List', 'Tuple', 'Dictionary (`dict`)', 'Integer'], ans: 'C', exp: 'Dictionaries map unique keys to values via hash lookup.', hint: 'Curly-brace key-value mapping.', lvl: 'Beginner' },
          { q: 'What is the output of `[x * 2 for x in [1, 2, 3]]` in Python?', opts: ['[1, 2, 3]', '[2, 4, 6]', '(2, 4, 6)', 'Error'], ans: 'B', exp: 'List comprehension doubles each element into a new list `[2, 4, 6]`.', hint: 'Multiply each element by 2.', lvl: 'Beginner' },
          { q: 'Why prefer `with open("data.txt", "r") as f:` over manually calling `f = open(...)`?', opts: ['Makes file 10x smaller', 'Automatically closes the file cleanly even if an exception occurs', 'Encrypts text automatically', 'Deletes old lines'], ans: 'B', exp: 'Context managers guarantee deterministic resource cleanup.', hint: 'Automatic file closing.', lvl: 'Intermediate' },
          { q: 'What distinguishes a Python `tuple` `(10, 20)` from a `list` `[10, 20]`?', opts: ['Tuples are immutable (cannot be modified in-place after creation)', 'Lists only hold text', 'Tuples cannot hold numbers', 'Lists cannot loop'], ans: 'A', exp: 'Tuples are fixed immutable sequences while lists are mutable.', hint: 'Mutability difference.', lvl: 'Intermediate' },
          { q: 'Why wrap `int(input("Enter age: "))` inside a `try / except ValueError:` block?', opts: ['Gracefully handles non-numeric user input without crashing the program', 'Doubles input speed', 'Converts float to string', 'Required for print()'], ans: 'A', exp: 'Invalid strings raise ValueError during `int()` conversion; `except` recovers cleanly.', hint: 'Handle invalid user typing.', lvl: 'Intermediate' },
          { q: 'Look at `def add_item(x, items=[]):`. Why is using a mutable empty list `[]` as a default argument dangerous in Python?', opts: ['Default list persists across repeated function calls, leaking prior items silently', 'Syntax error', 'Python forbids defaults', 'Returns None always'], ans: 'A', exp: 'Mutable defaults are evaluated once at function definition; use `items=None` instead.', hint: 'Shared mutable default state.', lvl: 'Advanced' },
          { q: 'Which check prevents silent `KeyError` crashes when reading optional keys from an API JSON dictionary?', opts: ['`user.get("phone", "N/A")`', '`user["phone"]` directly', '`len(user)`', '`print(user)`'], ans: 'A', exp: '`.get(key, fallback)` safely returns a default value when key is absent.', hint: 'Safe dictionary lookup method.', lvl: 'Advanced' },
          { q: 'Why use `if __name__ == "__main__":` at the bottom of a Python module?', opts: ['Ensures demo/test code runs ONLY when executed directly, not when imported by another file', 'Speeds up CPU clock', 'Creates a database', 'Deletes comments'], ans: 'A', exp: 'Separates reusable module definitions from script entrypoint execution.', hint: 'Import vs direct execution guard.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y1_comp',
        title: 'Computer Architecture & OS Internals',
        category: 'Computer Science',
        description: 'Understand CPU fetch-decode-execute cycles, binary/hex systems, RAM vs cache hierarchy, OS processes & virtual memory.',
        iconName: 'Cpu',
        tools: ['Binary/Hex Converter', 'OS Process Monitor'],
        whereUsed: ['Systems Engineering', 'Performance Debugging', 'Backend Infrastructure'],
        englishChannel: 'CrashCourse Computer Science / Ben Eater',
        hindiChannel: 'Gate Smashers / CodeWithHarry',
        searchTopic: 'Computer Architecture OS Process Memory Cache Gate Smashers',
        lessonIds: ['deg_bca_y1_cmp1', 'deg_bca_y1_cmp2', 'deg_bca_y1_cmp3'],
        lessonTitles: [
          'Binary, Hexadecimal, Logic Gates & Von Neumann CPU Execution Cycle',
          'Memory Hierarchy: Registers, L1/L2/L3 Cache, RAM & SSD Trade-Offs',
          'Operating Systems: Processes, Threads, Scheduling & Virtual Memory Paging'
        ],
        summaries: [
          'Convert decimal/binary/hex cleanly and trace how instructions move through ALU, Control Unit, and Registers.',
          'See why CPU L1 cache hits run nanoseconds faster than RAM or SSD disk reads.',
          'Distinguish heavyweight Processes from lightweight Threads, context switching, and OS paging.'
        ],
        concepts: [
          'Every variable, color (`#FF5733`), and instruction inside your computer boils down to binary bits grouped neatly into 4-bit Hexadecimal nibbles.',
          'Programmers who understand Cache Locality write loops that run 5–10x faster simply by scanning contiguous memory sequentially.',
          'Modern OS kernels give each app the illusion of huge contiguous memory using Virtual Memory page tables.'
        ],
        whyImportant: 'Strong CS fundamentals separate real software engineers from framework-only coders.',
        codeOrFormula: [
          'Decimal 42 -> Binary 00101010 -> Hex 0x2A\nFetch -> Decode -> Execute -> Writeback',
          'Access Latency Order:\nCPU Register (~0.3 ns) < L1 Cache (~1 ns) < RAM (~80 ns) < NVMe SSD (~50,000 ns)',
          'Process vs Thread:\nProcess = Isolated Memory Space | Threads = Shared Process Heap + Separate Stack'
        ],
        keyTerms: [
          ['Von Neumann Cycle', 'Continuous CPU loop: Fetch instruction, Decode opcode, Execute ALU op, Store result.'],
          ['Cache Hit Ratio', 'Percentage of memory requests served directly from ultra-fast CPU cache vs slow RAM.'],
          ['Context Switch', 'OS saving one process registers/state and loading another to share CPU cores.'],
          ['Virtual Memory', 'OS abstraction mapping virtual process addresses onto physical RAM frames + swap disk.']
        ],
        branches: [
          ['Number Systems', ['Binary & Two Comp', 'Hexadecimal', 'ASCII & UTF-8']],
          ['Hardware Core', ['ALU & Registers', 'Clock & Pipelines', 'Cache Hierarchy']],
          ['OS Kernel', ['User vs Kernel Mode', 'System Calls', 'Interrupts']],
          ['Concurrency', ['Process vs Thread', 'CPU Scheduling', 'Deadlocks']]
        ],
        realLife: [
          'Reading a hex crash memory address (`0x7ffd...`) or RGB hex code fluently without guessing.',
          'Diagnosing why an app slows to a crawl when RAM fills up and triggers heavy Disk Swap thrashing.',
          'Understanding why Python threads behave differently from OS multiprocessing on CPU-bound tasks.'
        ],
        mistakes: [
          'Confusing Storage (SSD GBs) with Volatile Memory (RAM GBs) when diagnosing app slowness.',
          'Assuming more threads always make a program faster regardless of context-switching overhead.'
        ],
        practicalGoals: [
          'Convert 10 IPv4/color hex values cleanly between Binary, Decimal, and Hex.',
          'Inspect live processes, threads, RAM, and page faults using OS Activity/Task Monitor.',
          'Benchmark row-major vs column-major array traversal speed in code to observe cache locality.'
        ],
        expectedOutputs: [
          'Binary/Hex Conversion Worksheet',
          'OS Process & Memory Footprint Audit',
          'Cache-Locality Timing Benchmark'
        ],
        quizzes: [
          { q: 'What are the core phases of the CPU Instruction Cycle?', opts: ['Compile -> Upload -> Print', 'Fetch -> Decode -> Execute -> Writeback', 'Save -> Boot -> Delete', 'Ping -> Route -> Render'], ans: 'B', exp: 'Control Unit fetches instructions from memory, decodes them, ALU executes, and writes results.', hint: 'F-D-E cycle.', lvl: 'Beginner' },
          { q: 'What is Decimal 255 in Hexadecimal?', opts: ['0xAA', '0xFF', '0x100', '0x7F'], ans: 'B', exp: '15×16 + 15 = 255 -> 0xFF (8 bits all 1s: 11111111).', hint: 'Max 1-byte unsigned value.', lvl: 'Beginner' },
          { q: 'Which memory tier is FASTEST for the CPU to read?', opts: ['NVMe SSD', 'DDR5 RAM', 'CPU Registers & L1 Cache', 'External USB HDD'], ans: 'C', exp: 'Registers sit right inside the CPU core with sub-nanosecond latency.', hint: 'Closest to ALU.', lvl: 'Beginner' },
          { q: 'What is the key architectural difference between two Threads inside one Process vs two separate Processes?', opts: ['Threads share the same heap memory space; separate Processes are memory-isolated', 'Processes cannot run code', 'Threads never use RAM', 'Processes have no CPU'], ans: 'A', exp: 'Threads share address space (fast communication, requires locking) while Processes isolate memory.', hint: 'Shared vs isolated address space.', lvl: 'Intermediate' },
          { q: 'What happens during OS "Thrashing"?', opts: ['CPU fan spins off', 'System runs out of physical RAM and spends more time swapping disk pages than running code', 'SSD turns into RAM', 'Network doubles speed'], ans: 'B', exp: 'Excessive page faults force continuous slow disk swapping.', hint: 'Virtual memory overload.', lvl: 'Intermediate' },
          { q: 'Why does UTF-8 dominate the modern web over legacy ASCII?', opts: ['ASCII only handles 128 English characters; UTF-8 supports all global scripts (Hindi, emojis) backward-compatibly', 'UTF-8 deletes spaces', 'ASCII uses 100 bytes per char', 'UTF-8 forbids numbers'], ans: 'A', exp: 'UTF-8 represents over 1 million Unicode characters cleanly while matching ASCII for English.', hint: 'Global text + emojis.', lvl: 'Intermediate' },
          { q: 'Why does scanning a 2D matrix row-by-row outperform scanning column-by-column in C/Python/NumPy?', opts: ['Spatial Cache Locality: contiguous row elements preload together into fast CPU cache lines', 'Columns require division', 'OS blocks vertical loops', 'RAM ignores odd addresses'], ans: 'A', exp: 'Contiguous memory layout maximizes CPU cache line hits.', hint: 'Spatial locality.', lvl: 'Advanced' },
          { q: 'Which four conditions must ALL hold simultaneously for an OS Deadlock (Coffman conditions)?', opts: ['Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait', 'Overflow, Timeout, Cache Miss, Reboot', 'RAM Full, SSD Full, GPU Idle, Wi-Fi Off', 'Syntax, Logic, Compile, Link'], ans: 'A', exp: 'Breaking any one of Coffman four conditions prevents deadlocks.', hint: 'Circular resource wait.', lvl: 'Advanced' },
          { q: 'How does OS Paging prevent one buggy student C program from overwriting browser memory?', opts: ['Each process receives isolated Virtual-to-Physical Page Table mappings enforced by MMU hardware', 'OS deletes the browser', 'Programs share one giant array', 'Passwords protect every byte'], ans: 'A', exp: 'Hardware MMU traps invalid out-of-process memory reads/writes via Segfault.', hint: 'MMU address isolation.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s1_c_logic',
        title: 'C Programming & Problem-Solving Logic',
        category: 'Programming',
        description: 'Build strong procedural logic in C: loops, patterns, functions, pointers, arrays, and dynamic memory thinking.',
        iconName: 'Code2',
        tools: ['GCC / Clang Compiler', 'VS Code'],
        whereUsed: ['CS Fundamentals', 'Embedded Systems', 'DSA Foundations'],
        englishChannel: 'freeCodeCamp / Neso Academy',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'C Programming Full Course Pointers Arrays CodeWithHarry Apna College',
        lessonIds: ['bca_s1_c1', 'bca_s1_c2', 'bca_s1_c3'],
        lessonTitles: [
          'C Compilation Pipeline, Data Types, Loops & Pattern Logic',
          'Arrays, Strings (`\\0` Terminator) & Modular Functions',
          'Pointers, Call-by-Reference & `malloc`/`free` Memory Safety'
        ],
        summaries: [
          'Compile C source to machine binaries while building sharp nested-loop and conditional logic.',
          'Manipulate static arrays and null-terminated C strings safely without buffer overflows.',
          'Demystify pointers (`*` and `&`), pass-by-reference swaps, and heap allocation cleanup.'
        ],
        concepts: [
          'Unlike Python, C forces you to compile down to native machine code and manage exact memory bytes—giving you x-ray vision into how every higher language works.',
          'Every C string ends with a hidden `\\0` null character; forgetting space for `\\0` is the #1 beginner buffer bug.',
          'A Pointer is simply an integer variable storing a memory address—using `*ptr` dereferences (reads/writes) the value at that address.'
        ],
        whyImportant: 'C builds ironclad dry-run problem solving and pointer intuition tested in nearly all Indian BCA/engineering placements.',
        codeOrFormula: [
          'gcc main.c -Wall -Wextra -o app && ./app',
          'char name[6] = "BCA"; // [\'B\',\'C\',\'A\',\'\\0\', ...]',
          'void swap(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}'
        ],
        keyTerms: [
          ['Pointer (`*` / `&`)', 'Variable holding another variable memory address (`&x`) and reading it (`*ptr`).'],
          ['Null Terminator (`\\0`)', 'Zero-byte marker signaling the end of a C character array string.'],
          ['Stack vs Heap', 'Automatic fast function-frame memory vs manual `malloc`/`free` dynamic memory.'],
          ['Buffer Overflow', 'Writing past array bounds into adjacent memory, causing crashes or security holes.']
        ],
        branches: [
          ['C Pipeline', ['Preprocessor', 'Compiler & Linker', 'Compiler Warnings']],
          ['Control Logic', ['Nested Loops', 'Switch & Break', 'Recursion Trace']],
          ['Arrays & Strings', ['0-Based Indexing', 'Null Terminator', '2D Matrices']],
          ['Pointers', ['Address-Of &', 'Dereference *', 'malloc / free']]
        ],
        realLife: [
          'Tracing why a C `swap(a, b)` failed until changed to pointer pass-by-reference `swap(&a, &b)`.',
          'Catching an off-by-one array loop (`i <= n`) with GCC `-Wall` and AddressSanitizer.',
          'Reversing a C string in-place using two pointers (`left++`, `right--`) with zero extra array.'
        ],
        mistakes: [
          'Dereferencing uninitialized or freed pointers (Dangling / Wild Pointer segmentation fault).',
          'Allocating `char s[5]` to store `"Hello"` (5 letters need 6 bytes including `\\0`).'
        ],
        practicalGoals: [
          'Write and compile 5 nested-loop & prime/Fibonacci C programs with zero `-Wall` warnings.',
          'Implement manual `my_strlen()` and in-place string reverse without `<string.h>`.',
          'Write pointer-based array reverse and dynamic `malloc`/`free` score tracker.'
        ],
        expectedOutputs: [
          'Warning-Free C Logic Programs',
          'In-Place C String Library Functions',
          'Leak-Free Pointer & Heap Program'
        ],
        quizzes: [
          { q: 'If `int x = 10; int *p = &x;`, what does `*p = 25;` do?', opts: ['Changes pointer address to 25', 'Updates the value stored in `x` to 25 via its memory address', 'Creates compiler error', 'Doubles x'], ans: 'B', exp: 'Dereferencing `p` modifies `x` directly at `&x`.', hint: 'Dereference assignment.', lvl: 'Beginner' },
          { q: 'How many bytes of `char` array space are minimally needed to safely store `"Hello"` in C?', opts: ['4 bytes', '5 bytes', '6 bytes (5 chars + `\\0` null terminator)', '10 bytes'], ans: 'C', exp: 'C strings require one extra byte for the terminating `\\0`.', hint: 'Remember null terminator.', lvl: 'Beginner' },
          { q: 'Which GCC flag turns on helpful warnings to catch uninitialized variables and type bugs early?', opts: ['-Wall -Wextra', '-silent', '-hide', '-color0'], ans: 'A', exp: '`-Wall -Wextra` exposes risky C constructs at compile time.', hint: 'Enable all warnings.', lvl: 'Beginner' },
          { q: 'Why does `void swap(int a, int b)` fail to swap caller variables inside `main()`?', opts: ['C passes primitive arguments By Value (modifying local copies only)', 'C forbids integers', 'Swap is a reserved word', 'Stack overflows'], ans: 'A', exp: 'Without pointers (`int *a, int *b`), changes only affect local parameter copies.', hint: 'Pass-by-value copies.', lvl: 'Intermediate' },
          { q: 'In C, what does `arr[3]` actually compute under the hood for pointer `arr`?', opts: ['`*(arr + 3)`', '`arr * 3`', '`&arr - 3`', 'Searches backwards'], ans: 'A', exp: 'Array indexing is pointer arithmetic scaled automatically by element `sizeof()`.', hint: 'Pointer offset equivalence.', lvl: 'Intermediate' },
          { q: 'What is a Memory Leak in C?', opts: ['Allocating heap RAM via `malloc()` and losing all pointers without calling `free()`', 'Printing empty string', 'Using `const` keyword', 'Looping 10 times'], ans: 'A', exp: 'Unfreed heap allocations remain reserved until process termination.', hint: 'Missing free().', lvl: 'Intermediate' },
          { q: 'After calling `free(ptr);`, why is `ptr = NULL;` good defensive C practice?', opts: ['Prevents accidental Use-After-Free / Dangling Pointer bugs', 'Speeds up printf', 'Doubles RAM size', 'Auto-reboots OS'], ans: 'A', exp: 'Setting freed pointers to NULL makes subsequent accidental dereferences fail deterministically.', hint: 'Eliminate dangling pointer.', lvl: 'Advanced' },
          { q: 'Why is `fgets(buf, sizeof(buf), stdin)` always preferred over legacy `gets(buf)`?', opts: ['`gets()` performs zero bounds checking and causes classic buffer overflow security exploits', '`fgets()` deletes numbers', '`gets()` only reads ints', 'No difference'], ans: 'A', exp: '`gets()` was removed from C11 standard due to unbounded stack overflow risk.', hint: 'Bounds-checked input.', lvl: 'Advanced' },
          { q: 'Returning a pointer to a local non-static array inside a C function causes undefined behavior because:', opts: ['The local Stack frame pops and becomes invalid as soon as the function returns', 'Heap deletes main()', 'Static freezes CPU', 'Ints turn floats'], ans: 'A', exp: 'Local stack variables expire on function exit; return heap memory or caller-owned buffer.', hint: 'Stack frame lifetime.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y1_git',
        title: 'Git & GitHub Version Control',
        category: 'Developer Tools',
        description: 'Master Git commits, feature branching, merge conflict resolution, `.gitignore`, Pull Requests & clean team repos.',
        iconName: 'GitBranch',
        tools: ['Git CLI', 'GitHub'],
        whereUsed: ['Every Software Team', 'Open Source', 'Hackathons & Group Projects'],
        englishChannel: 'Fireship / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'Git and GitHub Complete Tutorial Apna College CodeWithHarry',
        lessonIds: ['deg_bca_y1_git1', 'deg_bca_y1_git2', 'deg_bca_y1_git3'],
        lessonTitles: [
          'Git Three-Tree Workflow: Working Directory, Staging Area & Commit History',
          'Feature Branches, Merging & Resolving Merge Conflicts Calmly',
          'Remote Collaboration on GitHub: Push, Pull Requests, Issues & `.gitignore`'
        ],
        summaries: [
          'Track code snapshots cleanly with `git init`, `git status`, `git add`, and descriptive `git commit`.',
          'Develop safely on isolated branches (`git switch -c`) and resolve merge markers cleanly.',
          'Collaborate via GitHub Pull Requests while excluding secrets (`.env`) and `node_modules` via `.gitignore`.'
        ],
        concepts: [
          'Stop emailing folders named `Project_Final_v3_REAL.zip`—Git stores lightweight diffs of every change so you can jump back to any working snapshot anytime.',
          'The Staging Area (`git add`) lets you hand-pick which changed files go into each logical commit.',
          'Never push `.env` API keys or `node_modules/` to GitHub—a clean `.gitignore` protects both security and repo speed.'
        ],
        whyImportant: 'Mandatory baseline tool in every software internship, team hackathon, and tech hiring portfolio.',
        codeOrFormula: [
          'git status\ngit add src/app.py\ngit commit -m "feat: add student GPA validation"',
          'git switch -c feat/login-form\n# work & commit...\ngit switch main && git merge feat/login-form',
          '# .gitignore\nnode_modules/\n.env\n*.log'
        ],
        keyTerms: [
          ['Staging Area', 'Intermediate index holding selected changes ready for the next `git commit`.'],
          ['Branch', 'Lightweight movable pointer allowing isolated feature work without breaking `main`.'],
          ['Merge Conflict', 'Occurs when two branches edit the same lines; Git asks a human to pick the right final code.'],
          ['Pull Request (PR)', 'GitHub workflow proposing branch changes for code review before merging to `main`.']
        ],
        branches: [
          ['Local Workflow', ['Working Tree', 'Staging Area', 'Commit Snapshots']],
          ['Branching', ['switch -c', 'Fast-Forward vs 3-Way', 'Conflict Markers']],
          ['GitHub Remote', ['origin / upstream', 'Pull Requests', 'Code Review']],
          ['Repo Hygiene', ['.gitignore Rules', 'No Secrets in Git', 'Clean README.md']]
        ],
        realLife: [
          'Collaborating with 3 college teammates on a BCA mini-project without overwriting each other files.',
          'Resolving `<<<<<<< HEAD` merge conflict markers calmly inside VS Code before pushing.',
          'Showcasing green daily GitHub commit graphs and clean READMEs to internship recruiters.'
        ],
        mistakes: [
          'Committing `.env` passwords/API keys to public GitHub (bots scrape leaked keys in seconds!).',
          'Working directly on `main` and running `git push --force` without checking teammates work.'
        ],
        practicalGoals: [
          'Initialize a local repo, make 3 atomic commits, and inspect `git log --oneline`.',
          'Simulate and cleanly resolve a two-branch merge conflict.',
          'Push a clean project with `.gitignore` and `README.md` to GitHub and open a Pull Request.'
        ],
        expectedOutputs: [
          'Clean Multi-Commit Git History',
          'Resolved Merge Conflict Commit',
          'Public GitHub Repo with PR & .gitignore'
        ],
        quizzes: [
          { q: 'What is the purpose of `git add <file>` before running `git commit`?', opts: ['Uploads immediately to Google Drive', 'Moves modified changes into the Staging Area for the upcoming commit', 'Deletes the file', 'Creates a GitHub account'], ans: 'B', exp: '`git add` stages exactly which changes enter the commit snapshot.', hint: 'Three-tree staging step.', lvl: 'Beginner' },
          { q: 'Why add `node_modules/` and `.env` inside `.gitignore`?', opts: ['Prevents committing huge rebuildable dependency folders and secret API keys to Git history', 'Makes files invisible in Windows Explorer', 'Deletes code on GitHub', 'Speeds up Python'], ans: 'A', exp: '`.gitignore` keeps secrets safe and repositories lightweight.', hint: 'Security + repo cleanliness.', lvl: 'Beginner' },
          { q: 'Which command creates AND switches directly to a new feature branch named `feat/quiz`?', opts: ['`git switch -c feat/quiz`', '`git delete feat/quiz`', '`git pull --all`', '`git status`'], ans: 'A', exp: '`git switch -c` (or `git checkout -b`) creates and checks out the new branch.', hint: 'Create and switch branch.', lvl: 'Beginner' },
          { q: 'When Git shows `<<<<<<< HEAD` and `>>>>>>> feat/ui` inside a file, what happened?', opts: ['Hard drive crashed', 'Both branches modified the same region; you must manually choose/combine the final code and commit', 'GitHub banned your account', 'Syntax error in Windows'], ans: 'B', exp: 'Conflict markers highlight overlapping edits for manual resolution.', hint: 'Overlapping branch edits.', lvl: 'Intermediate' },
          { q: 'What is the difference between `git fetch` and `git pull`?', opts: ['`fetch` downloads remote updates safely for inspection; `pull` downloads AND immediately merges into your current branch', 'Both delete local code', '`fetch` deletes branches', 'No difference'], ans: 'A', exp: '`git pull` is essentially `git fetch` followed by merge/rebase.', hint: 'Inspect vs auto-merge.', lvl: 'Intermediate' },
          { q: 'Why write commit messages like `"fix: prevent empty quiz submit crash"` instead of `"asdf update"`?', opts: ['Readable history makes debugging and team code reviews vastly faster', 'GitHub pays per word', 'Compiler reads commit messages', 'Shorter hashes'], ans: 'A', exp: 'Conventional atomic messages document why changes occurred.', hint: 'Team maintainability.', lvl: 'Intermediate' },
          { q: 'You accidentally committed an API key locally AND pushed it to a public GitHub repo. Simply deleting the line in a new commit is NOT enough because:', opts: ['The secret remains permanently visible inside earlier Git commit history; you must rotate/revoke the key immediately', 'Git hides deletes', 'Files double in size', 'PR fails'], ans: 'A', exp: 'Commit history preserves old snapshots; leaked keys must be revoked immediately.', hint: 'History preserves prior commits.', lvl: 'Advanced' },
          { q: 'Why prefer `git revert <commit>` over `git reset --hard` on shared branches like `main`?', opts: ['`revert` creates a safe new undo commit without rewriting shared team history', '`revert` deletes GitHub', '`reset --hard` pushes automatically', 'Both erase `.gitignore`'], ans: 'A', exp: 'Rewriting pushed shared history breaks teammates local repos; `revert` safely appends.', hint: 'Preserve shared history.', lvl: 'Advanced' },
          { q: 'What makes a Pull Request easy for senior engineers to review and approve?', opts: ['Focused single-purpose changes, clear description, screenshots/test proof, and passing lint checks', '2,500 unrelated changed files in one commit', 'No description', 'Committed build dist/ artifacts'], ans: 'A', exp: 'Small, well-tested PRs speed up review quality and merge confidence.', hint: 'Focused & verified PR.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s1_linux',
        title: 'Linux Terminal & Shell Productivity',
        category: 'Operating Systems',
        description: 'Navigate Linux filesystems, permissions (`chmod`), pipes/grep, bash scripts, and SSH workflows comfortably.',
        iconName: 'Terminal',
        tools: ['Ubuntu / WSL / Git Bash'],
        whereUsed: ['Cloud Servers', 'Backend Hosting', 'DevOps & Git Workflows'],
        englishChannel: 'NetworkChuck / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Shubham Londhe',
        searchTopic: 'Linux Command Line Basics Shell Scripting Hindi English',
        lessonIds: ['bca_s1_lx1', 'bca_s1_lx2', 'bca_s1_lx3'],
        lessonTitles: [
          'Essential Filesystem Navigation (`ls`, `cd`, `cp`, `mv`, `rm`) & File Inspection',
          'Pipes (`|`), `grep` Search, Redirection (`>`, `>>`) & File Permissions (`chmod`)',
          'Writing Reusable Bash Scripts & Managing Background Processes'
        ],
        summaries: [
          'Move rapidly through directories, inspect text logs (`head`, `tail`, `less`), and search paths.',
          'Chain Linux tools with pipes (`cat log.txt | grep ERROR | wc -l`) and fix `chmod +x` script permissions.',
          'Automate repetitive setup tasks in `.sh` scripts and inspect active ports/processes (`ps`, `lsof`, `kill`).'
        ],
        concepts: [
          'Over 90% of cloud backend servers run Linux without a mouse GUI—terminal fluency makes you comfortable deploying anywhere.',
          'Unix philosophy builds small sharp tools (`grep`, `sort`, `wc`) connected via the pipe `|` operator.',
          'Permissions (`rwx` for Owner, Group, Others) prevent accidental execution or unauthorized secret file leaks.'
        ],
        whyImportant: 'Eliminates terminal fear and directly prepares students for Git, Docker, Node/Python servers, and AWS/GCP hosting.',
        codeOrFormula: [
          'grep -rnE "ERROR|TIMEOUT" logs/ | wc -l',
          'chmod 600 ~/.ssh/id_rsa   # Owner read/write only\nchmod +x deploy.sh       # Make script executable',
          '#!/usr/bin/env bash\nset -euo pipefail\necho "Deploying build..."'
        ],
        keyTerms: [
          ['Pipe (`|`)', 'Sends standard output of one command directly as standard input into the next command.'],
          ['`chmod` Permissions', 'Controls Read (4), Write (2), and Execute (1) rights for User, Group, and Others.'],
          ['`grep`', 'Fast line-by-line regex/text pattern search across files and directories.'],
          ['`PATH` Variable', 'Ordered list of folders where shell searches when you type commands like `python` or `git`.']
        ],
        branches: [
          ['Navigation', ['pwd / ls -la', 'Relative vs Absolute', 'head / tail -f']],
          ['Text & Pipes', ['grep -rn', 'Redirect > vs >>', 'sort | uniq | wc']],
          ['Security', ['chmod 755 / 600', 'sudo Privilege', '.bashrc / PATH']],
          ['Scripting', ['#!/bin/bash', 'Loops & Args $1', 'ps / kill Processes']]
        ],
        realLife: [
          'Finding which line across 50 source files throws `"401 Unauthorized"` in 0.2 seconds with `grep -rn`.',
          'Fixing a "Permission denied" server script using `chmod +x start.sh`.',
          'Tracking down which stray Node server still occupies Port 3000 (`lsof -i :3000`).'
        ],
        mistakes: [
          'Running destructive `rm -rf` with typos or spaces inside unquoted paths.',
          'Confusing `>` (overwrites entire file!) with `>>` (appends cleanly to end).'
        ],
        practicalGoals: [
          'Search a sample server log using chained `grep | sort | uniq -c` pipes.',
          'Create a script, test permission denied, then fix with `chmod +x`.',
          'Write an automated backup `.sh` script taking a folder argument cleanly.'
        ],
        expectedOutputs: [
          'Log Error Frequency Pipeline Output',
          'Executable Permission-Safe Script',
          'Automated Folder Backup Bash Script'
        ],
        quizzes: [
          { q: 'What does `cat access.log | grep "404" | wc -l` compute?', opts: ['Deletes 404 errors', 'Counts total lines containing "404" inside access.log', 'Changes port to 404', 'Reboots Linux'], ans: 'B', exp: 'Pipe feeds matching 404 lines from `grep` into `wc -l` line counter.', hint: 'Pipe filters then counts lines.', lvl: 'Beginner' },
          { q: 'What is the crucial difference between `echo hi > out.txt` and `echo hi >> out.txt`?', opts: ['`>` overwrites the file; `>>` appends to the end preserving existing content', '`>>` deletes the file', 'Both fail on spaces', 'No difference'], ans: 'A', exp: 'Single `>` truncates existing file contents; `>>` safely appends.', hint: 'Overwrite vs append.', lvl: 'Beginner' },
          { q: 'Which command fixes `"Permission denied"` when trying to run `./build.sh`?', opts: ['`chmod +x build.sh`', '`rm build.sh`', '`cd build.sh`', '`pwd build.sh`'], ans: 'A', exp: '`+x` grants execute permission on the shell script.', hint: 'Grant execute bit.', lvl: 'Beginner' },
          { q: 'In octal notation `chmod 600 secret.key`, what permissions are set?', opts: ['Everyone can edit', 'Owner has Read+Write (4+2=6); Group and Others have zero access (0)', 'Execute only', 'Public read'], ans: 'B', exp: 'SSH keys require strict 600 owner-only access.', hint: 'r=4, w=2, x=1.', lvl: 'Intermediate' },
          { q: 'How do you watch live incoming lines appended to an application log file in real time?', opts: ['`tail -f app.log`', '`ls -a`', '`mkdir app.log`', '`touch app.log`'], ans: 'A', exp: '`tail -f` (follow) streams new lines as processes write them.', hint: 'Follow log tail.', lvl: 'Intermediate' },
          { q: 'Why does `rm -rf $DIR/` fail dangerously if `$DIR` happens to be empty/unset?', opts: ['It expands into `rm -rf /` attempting to wipe root filesystem; always quote `"${DIR:?}"`', 'It prints Hello', 'Creates folder', 'Uses zero disk'], ans: 'A', exp: 'Defensive bash scripting uses `set -u` and parameter guards `${DIR:?}`.', hint: 'Unset variable expansion hazard.', lvl: 'Intermediate' },
          { q: 'Which top line in a bash script (`set -euo pipefail`) enforces fail-fast safety?', opts: ['Exit immediately on command errors, unset variables, or failed pipe stages', 'Ignores all bugs', 'Runs twice as slow', 'Hides output'], ans: 'A', exp: 'Strict mode stops scripts from continuing silently after an earlier failure.', hint: 'Fail-fast shell guard.', lvl: 'Advanced' },
          { q: 'When another dev process blocks Port 3000 (`EADDRINUSE`), which pair of commands helps inspect and stop it safely?', opts: ['`lsof -i :3000` (or `ss -tulpn`) followed by `kill <PID>`', '`mkdir 3000`', '`cat 3000`', '`chmod 777 /`'], ans: 'A', exp: 'Inspect listening PID first, then terminate that specific PID cleanly.', hint: 'Find PID on port then kill.', lvl: 'Advanced' },
          { q: 'Why wrap shell variable expansions in double quotes like `cp "$FILE" backup/`?', opts: ['Prevents word-splitting errors when filenames contain spaces like `my notes.txt`', 'Deletes spaces', 'Forces uppercase', 'Required by Python'], ans: 'A', exp: 'Unquoted `$FILE` splits on spaces into broken multi-argument paths.', hint: 'Filenames with spaces.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s1_ai_tools',
        title: 'AI Coding Assistants & Prompt Engineering',
        category: 'Artificial Intelligence',
        description: 'Use AI tools responsibly to understand tracebacks, write unit tests, refactor code, and verify every generated line.',
        iconName: 'Sparkles',
        tools: ['ChatGPT / Gemini / GitHub Copilot', 'VS Code'],
        whereUsed: ['Modern Software Dev', 'Debugging Workflows', 'Test Generation'],
        englishChannel: 'Fireship / DeepLearning.AI',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'AI Coding Assistants GitHub Copilot Prompt Engineering Developers',
        lessonIds: ['bca_s1_ai1', 'bca_s1_ai2', 'bca_s1_ai3'],
        lessonTitles: [
          'Using AI as a Tutor—Not a Copy-Paste Crutch (Active Debugging)',
          'Structured Developer Prompts: Context, Constraints, Edge Cases & Tests',
          'Catching AI Security Flaws, Deprecated APIs & Hallucinated Packages'
        ],
        summaries: [
          'Ask AI to explain error tracebacks and dry-run logic rather than blindly pasting whole assignments.',
          'Provide language version, function signature, and boundary edge cases for high-precision output.',
          'Verify package names exist, check for SQL injection/hardcoded secrets, and run tests before committing.'
        ],
        concepts: [
          'Students who blindly copy AI answers fail live whiteboard & technical interviews—using AI to explain *why* a bug happened multiplies learning speed instead.',
          'Always specify runtime version and constraints (e.g., `"Python 3.11, standard library only, O(n) time"`).',
          'AI occasionally hallucinates fake npm/pip package names ("slopsquatting") or insecure string-concatenated SQL—developers must audit every line.'
        ],
        whyImportant: 'Teaches modern AI-augmented engineering habits while preserving strong foundational coding competence.',
        codeOrFormula: [
          'Good Prompt:\n"Explain why this Python loop throws IndexError on empty list [], then propose a fix + 3 pytest cases."',
          'Code Review Checklist:\n1. Does package actually exist? 2. Any SQL string concat? 3. Empty/null edge cases tested?',
          'Never paste: API keys, DB passwords, or private company code into unapproved public models.'
        ],
        keyTerms: [
          ['Trace-Based Debugging', 'Sharing exact stack trace + minimal failing snippet so AI pinpoints root cause.'],
          ['Hallucinated Package', 'Non-existent library invented by an LLM that could expose malware if registered publicly.'],
          ['Unit Test Verification', 'Automated checks proving AI-assisted code actually satisfies normal and edge inputs.'],
          ['Rubber-Duck Explaining', 'Explaining AI-suggested code back in your own words before keeping it.']
        ],
        branches: [
          ['Smart Learning', ['Explain Tracebacks', 'Dry-Run Logic', 'No Blind Copy']],
          ['Prompt Craft', ['Version & Stack', 'Complexity Limits', 'Test-First Prompts']],
          ['Security Audit', ['Verify Packages', 'No Hardcoded Keys', 'Parameterized Queries']],
          ['Workflow', ['Small Diffs', 'Run Local Tests', 'Refactor Cleanly']]
        ],
        realLife: [
          'Diagnosing a confusing C `Segmentation Fault` by pasting minimal lines and learning pointer bounds.',
          'Generating 6 thorough pytest edge cases (empty list, negative numbers, duplicates) for your own function.',
          'Catching an AI snippet suggesting a deprecated Python 2 function or fake library before installing.'
        ],
        mistakes: [
          'Pasting 400 lines of homework with "solve this" and never reading the solution (guaranteed interview failure).',
          'Running `pip install <package>` blindly without checking PyPI/npm legitimacy.'
        ],
        practicalGoals: [
          'Debug 3 deliberately broken Python/C snippets using trace-based prompting.',
          'Generate edge-case unit tests for a custom sorting/validation function and run them.',
          'Audit a sample AI-generated code snippet to spot 3 hidden bugs/security flaws.'
        ],
        expectedOutputs: [
          'Trace-Driven Bug Fix Log',
          'Verified Edge-Case Unit Test Suite',
          'AI Code Security & Bug Audit Sheet'
        ],
        quizzes: [
          { q: 'What is the biggest career danger for a BCA student who copy-pastes AI code without reading or tracing it?', opts: ['Fails live technical interviews and cannot debug real production failures', 'Laptop battery drains twice as fast', 'GitHub charges fees', 'Code turns blue'], ans: 'A', exp: 'Interviews and real production incidents test *your* ability to trace, modify, and debug.', hint: 'Own your code understanding.', lvl: 'Beginner' },
          { q: 'When asking AI to debug a crash, what should you include in your prompt?', opts: ['Just "fix error"', 'Minimal failing snippet + exact error traceback + expected vs actual output', 'Entire hard drive', 'API password'], ans: 'B', exp: 'Minimal reproducible context produces precise root-cause fixes.', hint: 'Repro + traceback.', lvl: 'Beginner' },
          { q: 'Why verify any `pip install` or `npm install` package suggested by an AI assistant first?', opts: ['LLMs can hallucinate non-existent or typosquatted package names posing security risks', 'Packages cost ₹10,000 each', 'Offline PCs always know', 'All packages are identical'], ans: 'A', exp: 'Attackers register AI-hallucinated names ("slopsquatting") to distribute malware.', hint: 'Verify library legitimacy.', lvl: 'Beginner' },
          { q: 'Which prompt constraint produces cleaner, interview-ready code?', opts: ['"Solve fast"', '"Use Python 3.11 standard library only, handle empty inputs safely, target O(n) time"', '"Make it long"', '"Use magic"'], ans: 'B', exp: 'Specifying runtime, constraints, and edge cases guides high-quality design.', hint: 'Explicit engineering constraints.', lvl: 'Intermediate' },
          { q: 'AI writes a login query using `f"SELECT * FROM users WHERE email=\'{email}\'"`. What severe bug must you catch?', opts: ['SQL Injection vulnerability—must use parameterized `?` / `$1` placeholders instead', 'Syntax invalid in Python', 'Missing semicolon', 'Needs uppercase'], ans: 'A', exp: 'String interpolation inside SQL allows attackers to manipulate query logic.', hint: 'Parameterize SQL inputs.', lvl: 'Intermediate' },
          { q: 'How does asking AI for "Boundary Edge Cases" BEFORE writing code improve quality?', opts: ['Reveals empty inputs, nulls, zeros, duplicates, and max limits upfront so you design defensively', 'Makes files longer', 'Skips testing', 'Removes git commits'], ans: 'A', exp: 'Boundary analysis prevents late-stage bugs.', hint: 'Defensive edge-case coverage.', lvl: 'Intermediate' },
          { q: 'What is the "Rubber-Duck Audit Rule" before committing AI-assisted code?', opts: ['Be able to explain every line, complexity, and edge case clearly in your own words', 'Put a duck sticker on monitor', 'Never use comments', 'Delete tests'], ans: 'A', exp: 'If you cannot explain how a line works, you cannot safely maintain it.', hint: 'Comprehension before commit.', lvl: 'Advanced' },
          { q: 'Why NEVER paste production database `.env` secrets or customer PII into consumer chatbots?', opts: ['Violates user privacy, company NDA, and exposes credentials outside secure systems', 'Prompts run slower', 'AI cannot read symbols', 'Breaks CSS'], ans: 'A', exp: 'Always sanitize secrets and PII before external tooling.', hint: 'Credential & PII protection.', lvl: 'Advanced' },
          { q: 'Which use of AI delivers the highest real productivity boost WITHOUT weakening your coding muscles?', opts: ['Writing boilerplate test cases, explaining tricky stack traces, and reviewing edge cases after you write the core logic', 'Doing zero coding yourself', 'Turning off compiler warnings', 'Skipping DSA completely'], ans: 'A', exp: 'Keep core logic ownership while accelerating testing, review, and explanation.', hint: 'Core logic ownership + AI leverage.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 2,
    semesterLabel: 'Semester 2',
    subtitle: 'Web & Object-Oriented Core: HTML5/CSS3/JS, C++ OOP, Python Problem Solving, Responsive UI, SQL Basics & Technical Docs',
    modules: [
      buildCompactCourse({
        id: 'deg_bca_y1_web',
        title: 'HTML5, CSS3 & Modern JavaScript',
        category: 'Web Development',
        description: 'Build responsive layouts with semantic HTML5, Flexbox/Grid, and interactive DOM JavaScript apps.',
        iconName: 'Globe',
        tools: ['VS Code', 'Chrome DevTools'],
        whereUsed: ['Frontend Engineering', 'Full-Stack Web Apps', 'UI Prototyping'],
        englishChannel: 'Kevin Powell / Traversy Media',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'HTML CSS JavaScript Full Course Flexbox Grid DOM Apna College',
        lessonIds: ['deg_bca_y1_web1', 'deg_bca_y1_web2', 'deg_bca_y1_web3'],
        lessonTitles: [
          'Semantic HTML5, Accessibility Basics & CSS Box Model',
          'Responsive Layouts with CSS Flexbox, Grid & Media Queries',
          'JavaScript DOM Manipulation, Events & Fetch API Mini-App'
        ],
        summaries: [
          'Structure clean accessible pages using `<header>`, `<nav>`, `<main>`, and box-sizing control.',
          'Design mobile-first responsive card grids effortlessly without fragile float hacks.',
          'Wire dynamic click events, `localStorage` persistence, and live `fetch()` JSON API rendering.'
        ],
        concepts: [
          'Semantic HTML (`<button>`, `<main>`, `<label>`) gives screen readers, keyboard users, and search engines built-in structure automatically.',
          'CSS Grid (`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`) makes responsive multi-column card grids in 1 line!',
          'Modern JavaScript manipulates the DOM cleanly via `addEventListener`, array `.map()`/`.filter()`, and `async/await fetch()`.'
        ],
        whyImportant: 'Every software product uses web interfaces—HTML/CSS/JS is the universal canvas for student projects and internships.',
        codeOrFormula: [
          '* { box-sizing: border-box; }\n/* Semantic accessible button beats clickable <div> */',
          '.card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1rem;\n}',
          'btn.addEventListener("click", async () => {\n  const res = await fetch("/api/items");\n  const data = await res.json();\n});'
        ],
        keyTerms: [
          ['Semantic HTML', 'Meaningful tags (`<nav>`, `<article>`, `<button>`) improving accessibility & SEO.'],
          ['Flexbox & CSS Grid', '1-D alignment (Flex) and 2-D row/column layout systems (Grid).'],
          ['DOM Event Delegation', 'Listening for clicks cleanly on parent elements using `event.target`.'],
          ['`async / await`', 'Readable syntax handling asynchronous API Promises cleanly with `try/catch`.']
        ],
        branches: [
          ['HTML5 Core', ['Semantic Landmarks', 'Forms & Labels', 'A11y Contrast']],
          ['CSS Layout', ['Box Model', 'Flexbox Align', 'CSS Grid Cards']],
          ['JS DOM', ['querySelector', 'addEventListener', 'localStorage']],
          ['Async Web', ['fetch() JSON', 'Loading States', 'Error Handling']]
        ],
        realLife: [
          'Building a mobile-friendly BCA Portfolio Website that looks crisp on both phones and 24-inch monitors.',
          'Creating an Interactive Expense Tracker saving items locally in browser `localStorage`.',
          'Fetching live public API weather or GitHub profile stats cleanly with loading/error states.'
        ],
        mistakes: [
          'Using `<div onclick="...">` instead of `<button>` (breaks keyboard Tab + Enter accessibility!).',
          'Using `innerHTML` with untrusted user input (creates XSS security vulnerability—use `textContent`).'
        ],
        practicalGoals: [
          'Build an accessible Semantic HTML profile page passing keyboard Tab navigation.',
          'Create a responsive 6-card Skills Dashboard with CSS Grid shrinking smoothly to mobile.',
          'Wire interactive JS filter/search + `localStorage` save on a Task Tracker mini-app.'
        ],
        expectedOutputs: [
          'Accessible Semantic Portfolio Page',
          'Responsive CSS Grid Showcase',
          'Interactive JS + localStorage App'
        ],
        quizzes: [
          { q: 'Why use `<button type="button">` instead of `<div onclick="...">` for clickable actions?', opts: ['Native keyboard focus (Tab/Enter/Space) and screen reader accessibility work out-of-the-box', 'Divs cannot have colors', 'Buttons are invisible', 'Divs cannot use CSS'], ans: 'A', exp: 'Native `<button>` gives built-in keyboard, focus ring, and assistive tech semantics.', hint: 'Built-in accessibility.', lvl: 'Beginner' },
          { q: 'What does `box-sizing: border-box;` fix in CSS layouts?', opts: ['Includes padding and border inside declared `width` so boxes do not overflow unexpectedly', 'Adds drop shadows', 'Makes fonts bold', 'Deletes margins'], ans: 'A', exp: 'Border-box keeps element total width predictable.', hint: 'Predictable width calculation.', lvl: 'Beginner' },
          { q: 'When is CSS Flexbox generally preferred over CSS Grid?', opts: ['One-dimensional alignment along a single row or column (e.g., navbar items)', 'Multi-page routing', 'SQL queries', 'Only for tables'], ans: 'A', exp: 'Flexbox excels at 1D distribution; Grid shines at 2D row-and-column structures.', hint: '1D vs 2D layout.', lvl: 'Beginner' },
          { q: 'Why assign user-typed text via `el.textContent = userInput` instead of `el.innerHTML = userInput`?', opts: ['Prevents Cross-Site Scripting (XSS) HTML/script injection attacks', 'Makes font bigger', 'Saves JSON automatically', 'Speeds up CSS Grid'], ans: 'A', exp: '`textContent` renders characters literally without executing injected `<script>` tags.', hint: 'XSS prevention.', lvl: 'Intermediate' },
          { q: 'What CSS media/grid feature creates responsive auto-wrapping card columns with zero media queries?', opts: ['`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`', '`float: left`', '`position: fixed`', '`z-index: 999`'], ans: 'A', exp: 'Auto-fit + minmax wraps tracks automatically to fit available width.', hint: 'Fluid Grid columns.', lvl: 'Intermediate' },
          { q: 'Why wrap `await fetch(url)` inside `try { ... } catch (err) { ... }` AND check `if (!res.ok)`?', opts: ['`fetch` only rejects on network failure, NOT HTTP 404/500 responses—both must be checked', 'Fetch deletes HTML', 'Catch skips JSON', 'Wait runs faster'], ans: 'A', exp: 'Checking `res.ok` catches 404/500 server responses alongside network errors.', hint: 'HTTP status check.', lvl: 'Intermediate' },
          { q: 'What happens if you pass a JS array directly to `localStorage.setItem("tasks", arr)` without `JSON.stringify(arr)`?', opts: ['`localStorage` coerces arrays into a flat string `"1,2,3"` or `"[object Object]"` losing object structure', 'Creates SQL table', 'Encrypts array', 'Auto-sorts items'], ans: 'A', exp: '`localStorage` stores strings only; serialize with `JSON.stringify()` / `JSON.parse()`.', hint: 'String-only browser storage.', lvl: 'Advanced' },
          { q: 'How does Event Delegation improve performance on a 500-item dynamic to-do list?', opts: ['Attaches 1 listener on parent `<ul>` inspecting `e.target.closest("button")` instead of 500 separate listeners', 'Deletes buttons', 'Prevents CSS hover', 'Reloads page'], ans: 'A', exp: 'Single parent listener reduces memory and handles newly added child elements automatically.', hint: 'Bubbling listener on parent.', lvl: 'Advanced' },
          { q: 'In Chrome DevTools, how do you verify why an API call failed before blaming frontend UI code?', opts: ['Inspect Network tab -> Status Code, Request URL, Headers, and Response payload', 'Zoom browser to 200%', 'Change desktop wallpaper', 'Reinstall Chrome'], ans: 'A', exp: 'Network tab reveals exact HTTP status, payload, and CORS/API errors instantly.', hint: 'Network request inspection.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s2_cpp_oop',
        title: 'C++ & Object-Oriented Design',
        category: 'Programming',
        description: 'Master OOP pillars (Classes, Encapsulation, Inheritance, Polymorphism), STL Vectors/Maps & fast C++ coding.',
        iconName: 'Layers',
        tools: ['G++ Compiler', 'VS Code'],
        whereUsed: ['Competitive Programming', 'Game Engines', 'Backend Systems'],
        englishChannel: 'Cherno C++ / freeCodeCamp',
        hindiChannel: 'CodeWithHarry / Apna College',
        searchTopic: 'C++ OOP STL Vector Map Full Course Apna College CodeWithHarry',
        lessonIds: ['bca_s2_cpp1', 'bca_s2_cpp2', 'bca_s2_cpp3'],
        lessonTitles: [
          'Classes, Objects, Constructors & Encapsulation in C++',
          'Inheritance, Virtual Functions & Runtime Polymorphism',
          'Modern C++ STL (`vector`, `unordered_map`, `sort`) & Pass-by-Const-Ref'
        ],
        summaries: [
          'Bundle data and invariants safely inside private class fields with clean constructors.',
          'Model clean interfaces via base-class `virtual` methods and `override` safety.',
          'Replace raw manual arrays with `std::vector`, `std::unordered_map`, and O(n log n) `std::sort`.'
        ],
        concepts: [
          'Encapsulation hides internal balance/state behind validated methods (`deposit(amt)`) so outsiders cannot corrupt invariants (`balance = -500`).',
          'Without the `virtual` keyword in C++, calling a method on a Base pointer runs the Base version instead of the Derived override!',
          'Mastering C++ STL (`vector`, `unordered_map`, `sort`) slashes competitive coding & DSA solution time by 70%.'
        ],
        whyImportant: 'C++ OOP + STL is the single most popular language stack for Indian technical coding rounds and campus DSA.',
        codeOrFormula: [
          'class BankAccount {\n  double balance = 0;\npublic:\n  explicit BankAccount(double init) : balance(init > 0 ? init : 0) {}\n};',
          'class Shape { public: virtual double area() const = 0; virtual ~Shape() = default; };\nclass Circle : public Shape { double area() const override { ... } };',
          'vector<int> nums = {5, 1, 9};\nsort(nums.begin(), nums.end()); // O(n log n)'
        ],
        keyTerms: [
          ['Encapsulation', 'Keeping internal fields `private` and exposing controlled validated public methods.'],
          ['Virtual Function', 'Enables runtime polymorphism so base pointers dispatch to the true derived object method.'],
          ['`const T&`', 'Pass-by-const-reference avoids expensive copying of large vectors/strings while preventing mutation.'],
          ['STL Containers', 'Standard Template Library structures (`vector`, `map`, `set`, `stack`, `queue`).']
        ],
        branches: [
          ['OOP Pillars', ['Encapsulation', 'Abstraction', 'Inheritance & Poly']],
          ['C++ Safety', ['Initializer Lists', 'Virtual Destructor', 'const References']],
          ['STL Power', ['std::vector', 'unordered_map O(1)', 'std::sort & Lambdas']],
          ['Clean Design', ['Composition > Inherit', 'RAII Principle', 'Zero Leaks']]
        ],
        realLife: [
          'Modeling a Library Management class hierarchy where `Book` and `EBook` share a clean `Borrowable` interface.',
          'Solving Two-Sum in O(n) time inside a coding test using `std::unordered_map<int, int>`.',
          'Passing a 1-million-element `const vector<int>&` into a helper function with zero memory copy overhead.'
        ],
        mistakes: [
          'Passing huge `vector<int>` by value inside recursion (copies whole vector every call -> TLE/MLE!).',
          'Omitting `virtual ~Base() = default;` on polymorphic base classes (causes partial destruction leaks).'
        ],
        practicalGoals: [
          'Build an Encapsulated BankAccount class rejecting negative withdrawals and logging transactions.',
          'Implement an Abstract `Shape` hierarchy demonstrating `virtual` runtime polymorphism.',
          'Solve 5 frequency-count & sorting tasks cleanly using `std::vector` and `std::unordered_map`.'
        ],
        expectedOutputs: [
          'Encapsulated Account Class Program',
          'Polymorphic Virtual Shape Demo',
          'O(n) STL Frequency & Sort Solutions'
        ],
        quizzes: [
          { q: 'Why make class fields like `accountBalance` `private` instead of `public`?', opts: ['Enforces validation inside setter/deposit methods so invalid states (like negative balances) are blocked', 'Private fields run 100x faster', 'Public fails to compile', 'Saves disk bytes'], ans: 'A', exp: 'Encapsulation preserves class invariants through controlled public methods.', hint: 'Protect data integrity.', lvl: 'Beginner' },
          { q: 'In C++, why pass a large `vector<string>` as `const vector<string>& names` instead of `vector<string> names`?', opts: ['Avoids expensive deep-copying of every string while guaranteeing the function cannot mutate caller data', 'Deletes elements automatically', 'Converts strings to ints', 'Required for `cout`'], ans: 'A', exp: 'Pass-by-const-reference passes address cheaply without copy overhead.', hint: 'Zero-copy read-only ref.', lvl: 'Beginner' },
          { q: 'Which STL container gives average O(1) lookup by key without keeping keys sorted?', opts: ['`std::list`', '`std::unordered_map`', '`std::stack`', '`std::queue`'], ans: 'B', exp: '`unordered_map` uses hash buckets for average O(1) key lookup.', hint: 'Hash-based key-value STL.', lvl: 'Beginner' },
          { q: 'What happens when `Base* ptr = new Derived(); ptr->speak();` runs if `speak()` is NOT marked `virtual` in `Base`?', opts: ['Static binding calls `Base::speak()`, ignoring `Derived::speak()`', 'Compiler crashes', 'Calls Derived twice', 'Deletes RAM'], ans: 'A', exp: 'Non-virtual methods bind statically to pointer type (`Base*`) rather than runtime object type.', hint: 'Static vs dynamic dispatch.', lvl: 'Intermediate' },
          { q: 'Why must a polymorphic base class declare a `virtual` destructor (`virtual ~Base() = default;`)?', opts: ['Ensures `delete basePtr` properly invokes the Derived destructor too, preventing resource leaks', 'Faster loops', 'Removes constructors', 'Changes heap to stack'], ans: 'A', exp: 'Deleting a Derived instance through a Base pointer without virtual destructor is undefined/leaks.', hint: 'Complete cleanup on delete.', lvl: 'Intermediate' },
          { q: 'What is the time complexity of `std::sort(v.begin(), v.end())` on N integers?', opts: ['O(N^2)', 'O(N log N)', 'O(1)', 'O(2^N)'], ans: 'B', exp: 'C++ `std::sort` uses IntroSort guaranteeing O(N log N) worst-case performance.', hint: 'Efficient comparison sort.', lvl: 'Intermediate' },
          { q: 'Why use the `override` keyword on derived virtual methods (`void draw() override`)?', opts: ['Forces compiler error if method name/const/signature mismatches Base instead of failing silently', 'Doubles speed', 'Makes method private', 'Turns off OOP'], ans: 'A', exp: '`override` turns subtle signature typos into immediate compile-time catches.', hint: 'Compile-time signature safety.', lvl: 'Advanced' },
          { q: 'In Modern C++, what does RAII (Resource Acquisition Is Initialization) achieve?', opts: ['Ties file/lock/memory lifetime to object constructors & destructors so resources auto-release cleanly', 'Forces manual `malloc`/`free`', 'Disables destructors', 'Only runs on Linux'], ans: 'A', exp: 'Smart pointers (`unique_ptr`) and STL vectors clean up deterministically when leaving scope.', hint: 'Scope-bound cleanup.', lvl: 'Advanced' },
          { q: 'Why prefer Composition ("Car HAS-A Engine") over deep Inheritance hierarchies when classes only share helper behavior?', opts: ['Avoids rigid coupling and fragile base-class breakage as software evolves', 'Inheritance forbids methods', 'Composition uses zero RAM', 'C++ blocks 3 classes'], ans: 'A', exp: 'Composition yields flexible, testable modular components.', hint: 'Loose coupling design.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s2_py_problem',
        title: 'Python Problem Solving & Scripting',
        category: 'Programming',
        description: 'Build strong algorithmic habits in Python: strings, two-pointer logic, sets/Counter, recursion & CLI tools.',
        iconName: 'Terminal',
        tools: ['Python 3', 'pytest'],
        whereUsed: ['Coding Assessments', 'Data Cleaning Scripts', 'Backend Automation'],
        englishChannel: 'NeetCode / ArjanCodes',
        hindiChannel: 'CodeWithHarry / Krish Naik',
        searchTopic: 'Python Problem Solving LeetCode Beginners collections Counter',
        lessonIds: ['bca_s2_pp1', 'bca_s2_pp2', 'bca_s2_pp3'],
        lessonTitles: [
          'String Slicing, Two-Pointer Patterns & Set Membership O(1)',
          'Collections (`Counter`, `defaultdict`), Sorting with `key=` Lambdas & Recursion',
          'Building Modular Reusable Python Packages & Writing First `pytest` Checks'
        ],
        summaries: [
          'Solve palindrome, anagram, and duplicate-detection challenges efficiently using slicing and sets.',
          'Group and frequency-count records cleanly using `collections.Counter` and lambda sort keys.',
          'Organize multi-file scripts and verify edge cases cleanly with `assert` / `pytest`.'
        ],
        concepts: [
          'Checking `if x in my_list:` scans every item linearly O(n); converting to `my_set = set(my_list)` makes membership checks instant O(1)!',
          'Python `collections.Counter` counts word or item frequencies in 1 line without messy nested loops.',
          'Writing small unit tests with `assert` catches edge cases (empty string, single item) long before submitting.'
        ],
        whyImportant: 'Builds fluency turning everyday word problems into clean, fast Python functions.',
        codeOrFormula: [
          'seen = set()\nfor x in nums:\n    if x in seen: return True\n    seen.add(x)',
          'from collections import Counter\nfreq = Counter("analytics")\nsorted_items = sorted(students, key=lambda s: (-s["score"], s["name"]))',
          'def test_clean_slug():\n    assert slugify("Hello BCA!") == "hello-bca"'
        ],
        keyTerms: [
          ['Set Membership', 'Hash-backed unique collection enabling instant O(1) `x in seen` lookups.'],
          ['`Counter`', 'Built-in `collections` dict subclass counting hashable items cleanly.'],
          ['`lambda` Sort Key', 'Inline expression defining custom multi-field sorting criteria.'],
          ['Base Case', 'Stopping condition preventing infinite recursion stack overflow.']
        ],
        branches: [
          ['Patterns', ['Two Pointers', 'Sliding Window Intro', 'Set Lookup O(1)']],
          ['Stdlib Power', ['Counter & defaultdict', 'sorted(..., key=)', 'enumerate & zip']],
          ['Recursion', ['Base Case First', 'Call Stack Trace', 'Memoization Intro']],
          ['Testing', ['assert Checks', 'Edge Inputs', 'Clean Modules']]
        ],
        realLife: [
          'De-duplicating 50,000 student registration emails cleanly in 5 lines using `set` + `.strip().lower()`.',
          'Ranking hackathon teams by highest score descending, breaking ties alphabetically with one `lambda`.',
          'Automated folder organizer sorting `.pdf`, `.jpg`, `.py` downloads into neat subfolders.'
        ],
        mistakes: [
          'Writing nested O(n^2) `for` loops to detect duplicates when a `set` does it in O(n).',
          'Forgetting the Base Case in recursive functions (causing `RecursionError`).'
        ],
        practicalGoals: [
          'Solve Anagram, Palindrome, and Duplicate Detection using O(n) sets/counters.',
          'Write a multi-key leaderboard sorter using `sorted(..., key=lambda...)`.',
          'Package 4 string/list utilities with 8 passing `pytest` edge-case assertions.'
        ],
        expectedOutputs: [
          'O(n) Set & Counter Problem Pack',
          'Multi-Criteria Lambda Sorter',
          'Verified Python Utility Module + Tests'
        ],
        quizzes: [
          { q: 'Why is `if target in valid_ids_set:` vastly faster on 100,000 IDs than `if target in valid_ids_list:`?', opts: ['Sets use hash lookup O(1), while Lists scan sequentially O(n)', 'Lists ignore strings', 'Sets compress CPU cache', 'Lists are sorted'], ans: 'A', exp: 'Checking membership in large lists scales linearly O(n) vs constant O(1) in sets.', hint: 'Hash lookup vs linear scan.', lvl: 'Beginner' },
          { q: 'What does `s == s[::-1]` test on a cleaned Python string `s`?', opts: ['Whether `s` is sorted A-Z', 'Whether `s` is a palindrome (reads identical forwards and backwards)', 'Length of string', 'Uppercase only'], ans: 'B', exp: '`[::-1]` reverses string slice efficiently.', hint: 'Negative step slice.', lvl: 'Beginner' },
          { q: 'Which Python standard-library tool counts character or word frequencies in one line?', opts: ['`math.sqrt`', '`collections.Counter`', '`random.choice`', '`os.getcwd`'], ans: 'B', exp: '`Counter(iterable)` produces an instant frequency dictionary.', hint: 'collections module.', lvl: 'Beginner' },
          { q: 'What happens if a recursive function lacks an unreachable or missing Base Case?', opts: ['Returns 0', 'Infinite calls fill stack until `RecursionError` crashes the program', 'Auto-converts to loop', 'Compiles faster'], ans: 'B', exp: 'Recursion must always terminate cleanly at a base case.', hint: 'Call stack limit.', lvl: 'Intermediate' },
          { q: 'How does `sorted(users, key=lambda u: (-u["points"], u["name"]))` order records?', opts: ['Points descending (highest first), then Name A–Z on ties', 'Name Z–A only', 'Random order', 'Deletes negative points'], ans: 'A', exp: 'Negating numeric key sorts descending while string key breaks ties ascending.', hint: 'Multi-key tuple sorting.', lvl: 'Intermediate' },
          { q: 'Why normalize emails with `email.strip().lower()` before deduplicating with a `set()`?', opts: ['`"A@b.com "` and `"a@b.com"` would otherwise be treated as two distinct users', 'Changes domain DNS', 'Deletes `@` symbol', 'Saves memory only'], ans: 'A', exp: 'Canonical normalization prevents whitespace/case duplicates.', hint: 'Canonical string cleaning.', lvl: 'Intermediate' },
          { q: 'In `for idx, val in enumerate(items, start=1):`, what advantage does `enumerate` have over `range(len(items))`?', opts: ['Cleanly provides both 1-based index and item directly without manual `items[idx]` indexing', 'Skips odd items', 'Reverses list', 'Mutates items'], ans: 'A', exp: '`enumerate` is cleaner, more Pythonic, and less error-prone.', hint: 'Index + value iteration.', lvl: 'Advanced' },
          { q: 'Why keep reusable logic pure (returning values rather than calling `print()` inside helper functions)?', opts: ['Pure return values can be unit-tested with `assert`, reused in APIs, or piped cleanly', '`print()` crashes Python 3', 'Strings cannot be printed', 'Saves RAM only'], ans: 'A', exp: 'Separating computation from I/O enables easy automated testing and reuse.', hint: 'Testability & composability.', lvl: 'Advanced' },
          { q: 'Two Sum asks for indices of 2 numbers summing to `target`. How do you solve it in O(n) single pass?', opts: ['Store `{num: index}` in a dict; for each `x`, check if `(target - x)` is already in the dict', 'Nested `for i ... for j` loop', 'Sort 10 times', 'Random guesses'], ans: 'A', exp: 'Complement hash lookup eliminates the inner O(n) loop.', hint: 'Complement hash map.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s2_ui_css',
        title: 'Responsive UI Systems & Modern CSS',
        category: 'Frontend Engineering',
        description: 'Build clean component UIs with CSS variables, design tokens, Tailwind utility patterns, forms & dark-mode UX.',
        iconName: 'Layout',
        tools: ['Tailwind CSS / CSS3', 'Browser DevTools'],
        whereUsed: ['Frontend UI Roles', 'SaaS Startups', 'Portfolio Projects'],
        englishChannel: 'Kevin Powell / Tailwind Labs',
        hindiChannel: 'CodeWithHarry / Thapa Technical',
        searchTopic: 'Tailwind CSS Responsive Design Tutorial Modern CSS UI Hindi English',
        lessonIds: ['bca_s2_ui1', 'bca_s2_ui2', 'bca_s2_ui3'],
        lessonTitles: [
          'Design Tokens, CSS Custom Properties (`--var`) & Consistent Spacing Scales',
          'Mobile-First Tailwind CSS Utility Layouts, Cards, Forms & Focus Rings',
          'UI Polish: Loading Skeletons, Accessible Contrast & Mobile Viewport QA'
        ],
        summaries: [
          'Define disciplined color, typography, and 4px/8px spacing systems instead of random magic numbers.',
          'Build crisp responsive dashboards rapidly using Tailwind utility classes (`sm:`, `md:`, `lg:`).',
          'Check 375px mobile overflow, WCAG contrast ratios, and clear focus states cleanly.'
        ],
        concepts: [
          'Random spacing (`13px`, `27px`, `41px`) makes student projects look amateur; consistent 4px/8px Tailwind spacing (`p-4`, `gap-6`) immediately looks production-grade.',
          'Mobile-first breakpoints (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) design clean mobile stacking first, then expand upward cleanly.',
          'Removing `outline: none` without a visible `focus-visible` ring breaks keyboard users completely.'
        ],
        whyImportant: 'Strong UI craft makes your BCA web projects look credible to startup founders and recruiters instantly.',
        codeOrFormula: [
          ':root {\n  --brand: #0284c7;\n  --surface: #ffffff;\n  --radius: 0.75rem;\n}',
          '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">\n  <article class="rounded-xl border border-slate-200 p-5">...</article>\n</div>',
          '.btn:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }'
        ],
        keyTerms: [
          ['Design Tokens', 'Named reusable color, font, and spacing variables ensuring visual consistency across pages.'],
          ['Mobile-First', 'Writing base CSS for narrow phones first, then layering wider `md:`/`lg:` rules.'],
          ['`focus-visible`', 'High-contrast keyboard focus ring shown for Tab navigation without distracting mouse clicks.'],
          ['WCAG Contrast', 'Minimum 4.5:1 text-to-background readability ratio ensuring legibility for everyone.']
        ],
        branches: [
          ['System Tokens', ['4px/8px Grid', 'CSS Variables', 'Type Hierarchy']],
          ['Responsive Grid', ['375px Mobile Base', 'Breakpoint Scaling', 'No Horizontal Scroll']],
          ['Interactive States', ['Hover & Active', 'Focus Rings', 'Disabled States']],
          ['UX Polish', ['Empty States', 'Skeleton Loaders', 'WCAG Contrast']]
        ],
        realLife: [
          'Converting a cramped desktop-only college form into a clean mobile-friendly multi-step flow.',
          'Ensuring white button text sits over deep `#0369a1` blue rather than unreadable pale sky blue.',
          'Checking Chrome DevTools Device Toolbar at 375px width to catch overflowing code blocks or tables.'
        ],
        mistakes: [
          'Building fixed `width: 1200px` containers that cause ugly horizontal scrolling on phones.',
          'Putting low-contrast light gray text on white cards (`#d1d5db` on `#ffffff`).'
        ],
        practicalGoals: [
          'Define CSS root variables for primary, neutral surface, text, and error tokens.',
          'Build a responsive 6-card Course Catalog + Filter Bar adapting cleanly from 375px to 1440px.',
          'Audit and fix contrast, Tab focus rings, and horizontal overflow in Chrome DevTools.'
        ],
        expectedOutputs: [
          'Reusable CSS Token Stylesheet',
          'Mobile-First 6-Card Responsive Grid',
          'Zero-Overflow DevTools QA Checklist'
        ],
        quizzes: [
          { q: 'Why does Mobile-First CSS (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) work cleaner than Desktop-First overrides?', opts: ['Mobile layout is the simplest single-column base, cleanly adding multi-column complexity as screen grows', 'Mobile phones ignore CSS', 'Grid fails on laptops', 'Removes fonts'], ans: 'A', exp: 'Progressive enhancement from simple single column prevents cluttered override chains.', hint: 'Progressive enhancement.', lvl: 'Beginner' },
          { q: 'Why must developers NEVER write `*:focus { outline: none; }` without adding an alternative `focus-visible` style?', opts: ['Keyboard-only and assistive users lose all visibility of which button/link is currently focused', 'Buttons turn red', 'JavaScript stops running', 'Images disappear'], ans: 'A', exp: 'Visible focus indicators are essential for keyboard navigation accessibility.', hint: 'Keyboard focus visibility.', lvl: 'Beginner' },
          { q: 'What happens if a container sets fixed `width: 900px;` instead of `max-width: 900px; width: 100%;`?', opts: ['Mobile screens (<900px) suffer broken horizontal page scrolling', 'Looks sharper on phones', 'Loads faster', 'Auto-centers forever'], ans: 'A', exp: '`max-width` allows shrinking smoothly down to small viewports.', hint: 'Fluid container sizing.', lvl: 'Beginner' },
          { q: 'What minimum WCAG AA contrast ratio is recommended for normal body text against its background?', opts: ['1.2 : 1', '4.5 : 1', '100 : 1', '0.5 : 1'], ans: 'B', exp: 'WCAG AA specifies at least 4.5:1 contrast for standard body copy legibility.', hint: 'Standard accessibility legibility.', lvl: 'Intermediate' },
          { q: 'How should wide data tables behave on a 375px smartphone screen?', opts: ['Wrap table inside an `overflow-x-auto` container (or switch to stacked mobile cards)', 'Shrink font to 4px', 'Clip half the numbers invisibly', 'Force whole page to pan sideways'], ans: 'A', exp: 'Scoped `overflow-x-auto` keeps the main page viewport stable.', hint: 'Contained horizontal table scroll.', lvl: 'Intermediate' },
          { q: 'Why wrap `<input>` tags cleanly with `<label for="email">` rather than relying solely on `placeholder="Email"`?', opts: ['Placeholders vanish as soon as typing starts and are unreliable for screen readers', 'Labels make passwords stronger', 'Placeholders cost extra RAM', 'Browsers ban placeholders'], ans: 'A', exp: 'Persistent labels keep context clear during typing and editing.', hint: 'Persistent accessible form context.', lvl: 'Intermediate' },
          { q: 'Why prefer CSS `gap: 1.5rem;` inside Flex/Grid over adding `margin-right` to every card?', opts: ['`gap` spaces strictly *between* items without trailing edge margins breaking alignment on wrapping rows', 'Margins do not work on divs', 'Gap adds animations', 'Smaller HTML'], ans: 'A', exp: 'Grid/Flex `gap` handles responsive wrapping margins cleanly.', hint: 'Inner spacing without edge hacks.', lvl: 'Advanced' },
          { q: 'When data takes 1.5 seconds to load from an API, why show a Skeleton Loader instead of a jumpy empty screen?', opts: ['Preserves layout height (prevents Cumulative Layout Shift) and signals active loading clearly', 'Runs backend faster', 'Caches passwords', 'Turns off Wi-Fi'], ans: 'A', exp: 'Skeleton placeholders prevent jarring UI jumps when content arrives.', hint: 'Prevent layout shift.', lvl: 'Advanced' },
          { q: 'How do CSS custom properties (`--brand`) simplify implementing Dark Mode?', opts: ['Update root variable colors inside `[data-theme="dark"]` once instead of rewriting hundreds of classes', 'Deletes HTML', 'Compiles C++', 'Requires 20 stylesheets'], ans: 'A', exp: 'Token indirection flips entire theme palettes cleanly.', hint: 'Theme token indirection.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s2_sql_basics',
        title: 'SQL Basics & Relational Tables',
        category: 'Databases',
        description: 'Write SELECT, WHERE, ORDER BY, GROUP BY, aggregates, and basic JOIN queries on real PostgreSQL/SQLite tables.',
        iconName: 'Database',
        tools: ['SQLite / PostgreSQL', 'DB Browser for SQLite'],
        whereUsed: ['Backend APIs', 'Data Analysis', 'Every Web Application'],
        englishChannel: 'freeCodeCamp / Alex The Analyst',
        hindiChannel: 'Apna College / CodeWithHarry',
        searchTopic: 'SQL Tutorial Beginners SELECT WHERE GROUP BY JOIN Apna College',
        lessonIds: ['bca_s2_sq1', 'bca_s2_sq2', 'bca_s2_sq3'],
        lessonTitles: [
          'Creating Tables, Primary/Foreign Keys & CRUD (`INSERT`, `SELECT`, `UPDATE`)',
          'Filtering (`WHERE`, `LIKE`, `IN`), Sorting & Aggregations (`GROUP BY`, `HAVING`)',
          'Joining Multi-Table App Data (`INNER JOIN` & `LEFT JOIN` Basics)'
        ],
        summaries: [
          'Design clean relational tables with Primary Keys and execute safe `WHERE`-guarded CRUD updates.',
          'Summarize rows by category with `COUNT`, `SUM`, `AVG` and filter groups via `HAVING`.',
          'Combine normalized `students` + `enrollments` tables using `INNER` and `LEFT JOIN`.'
        ],
        concepts: [
          'Running `UPDATE users SET role = \'admin\';` without a `WHERE` clause updates EVERY user in the table—always write `WHERE` first!',
          '`WHERE` filters individual rows BEFORE grouping; `HAVING` filters summarized groups AFTER `GROUP BY`.',
          'A `LEFT JOIN` keeps every student even if they have zero enrollments (`NULL`), whereas `INNER JOIN` drops unmatched students.'
        ],
        whyImportant: 'Prepares Semester 2 BCA students early for Semester 3 normalization, indexing, and backend apps.',
        codeOrFormula: [
          'CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  sem INT DEFAULT 2\n);',
          'SELECT branch, COUNT(*) AS total\nFROM students\nWHERE active = 1\nGROUP BY branch\nHAVING COUNT(*) >= 5;',
          'SELECT s.name, c.title\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\nLEFT JOIN courses c ON c.id = e.course_id;'
        ],
        keyTerms: [
          ['Primary Key', 'Unique non-null identifier distinguishing every row in a table (`id`).'],
          ['Foreign Key', 'Column referencing another table Primary Key to enforce relational integrity.'],
          ['`WHERE` vs `HAVING`', 'Row-level pre-filter vs post-aggregation group filter.'],
          ['`LEFT JOIN`', 'Returns all left-table rows plus matching right rows (`NULL` when unmatched).']
        ],
        branches: [
          ['Table Design', ['Data Types', 'Primary Key', 'Foreign Key']],
          ['CRUD Safety', ['INSERT VALUES', 'SELECT DISTINCT', 'WHERE-Guarded UPDATE']],
          ['Aggregation', ['COUNT / SUM / AVG', 'GROUP BY', 'HAVING Filter']],
          ['Joins', ['INNER JOIN', 'LEFT JOIN Unmatched', 'Table Aliases']]
        ],
        realLife: [
          'Querying a College Library SQLite DB to list students with unreturned overdue books.',
          'Counting total enrolled students per branch (`GROUP BY branch`) cleanly in 4 lines of SQL.',
          'Finding inactive users with zero orders using `LEFT JOIN orders ... WHERE orders.id IS NULL`.'
        ],
        mistakes: [
          'Executing `DELETE FROM table` or `UPDATE table SET ...` without a `WHERE` clause.',
          'Comparing SQL NULLs with `= NULL` instead of `IS NULL` (in SQL, `NULL = NULL` evaluates unknown/false!).'
        ],
        practicalGoals: [
          'Create `students` and `submissions` SQLite tables linked by Foreign Key.',
          'Run 5 `GROUP BY` + `HAVING` summary queries on sample enrollment data.',
          'Write `INNER JOIN` and `LEFT JOIN` queries identifying students with zero project submissions.'
        ],
        expectedOutputs: [
          'Normalized SQLite Schema Script',
          '5 Aggregated Summary SQL Queries',
          'Unmatched Records LEFT JOIN Report'
        ],
        quizzes: [
          { q: 'What catastrophic mistake happens if you execute `DELETE FROM users;` omitting the `WHERE` clause?', opts: ['Deletes ONLY the last row', 'Deletes EVERY single row in the `users` table', 'Throws syntax error', 'Deletes database column names'], ans: 'B', exp: 'Without `WHERE`, `DELETE`/`UPDATE` applies to the entire table.', hint: 'Missing row filter.', lvl: 'Beginner' },
          { q: 'Why does `SELECT * FROM students WHERE email = NULL;` return zero rows even when nulls exist?', opts: ['In SQL three-valued logic, you MUST write `WHERE email IS NULL`', 'Null means zero', 'Text cannot be null', 'Needs double quotes'], ans: 'A', exp: 'SQL treats NULL as unknown; `= NULL` never evaluates true—always use `IS NULL`.', hint: 'IS NULL syntax.', lvl: 'Beginner' },
          { q: 'Which SQL clause filters groups *after* `COUNT(*)` or `SUM()` aggregation?', opts: ['`WHERE`', '`HAVING`', '`ORDER BY`', '`LIMIT`'], ans: 'B', exp: '`WHERE` runs before grouping; `HAVING` filters aggregated group results.', hint: 'Post-GROUP BY filter.', lvl: 'Beginner' },
          { q: 'You want ALL courses listed—including newly added courses with 0 enrolled students. Which join keeps zero-enrollment courses?', opts: ['`INNER JOIN`', '`LEFT JOIN` starting from `courses`', '`CROSS JOIN`', 'Subquery delete'], ans: 'B', exp: '`LEFT JOIN` preserves unmatched rows from the left table (`courses`).', hint: 'Keep unmatched left rows.', lvl: 'Intermediate' },
          { q: 'What is the logical execution order SQL engines evaluate clauses (even though `SELECT` is typed first)?', opts: ['`SELECT -> FROM -> WHERE`', '`FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`', '`LIMIT -> ORDER -> FROM`', 'Top to bottom'], ans: 'B', exp: 'Understanding logical SQL order explains why `SELECT` aliases work in `ORDER BY` but not always `WHERE`.', hint: 'FROM first, SELECT late.', lvl: 'Intermediate' },
          { q: 'What does a Foreign Key constraint protect against?', opts: ['Orphan records—forbidding inserting an enrollment for a non-existent `student_id`', 'Slow monitors', 'Weak Wi-Fi', 'Null names'], ans: 'A', exp: 'Referential integrity ensures every Foreign Key points to a real parent row.', hint: 'Referential integrity.', lvl: 'Intermediate' },
          { q: 'What is the subtle difference between `COUNT(*)` and `COUNT(phone)` in SQL?', opts: ['`COUNT(*)` counts all rows; `COUNT(phone)` skips rows where `phone` is NULL', 'Both identical', '`COUNT(phone)` deletes nulls', '`COUNT(*)` sums phones'], ans: 'A', exp: 'Column-specific `COUNT(col)` excludes NULL values.', hint: 'NULL exclusion in aggregates.', lvl: 'Advanced' },
          { q: 'How do you find products in `products` table that have NEVER been ordered in `order_items`?', opts: ['`SELECT p.* FROM products p LEFT JOIN order_items oi ON p.id = oi.product_id WHERE oi.id IS NULL`', '`INNER JOIN`', '`GROUP BY p.id`', '`DELETE`'], ans: 'A', exp: 'Left Join + `IS NULL` anti-join pattern isolates items with zero matches cleanly.', hint: 'LEFT JOIN anti-join.', lvl: 'Advanced' },
          { q: 'Why list explicit column names (`SELECT id, name, email`) in app backend queries instead of `SELECT *`?', opts: ['Avoids fetching heavy unneeded blobs/passwords and keeps API contracts stable if columns change', 'SELECT * fails in SQLite', 'Explicit columns run without tables', 'Saves 1 character'], ans: 'A', exp: 'Explicit projections reduce network payload, expose no secrets (`password_hash`), and prevent surprises.', hint: 'Security + payload efficiency.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s2_dev_docs',
        title: 'Technical Documentation, Markdown & Architecture Notes',
        category: 'Developer Skills',
        description: 'Write crisp GitHub READMEs, API docs, Mermaid system diagrams, and bug reports that showcase your software projects.',
        iconName: 'FileText',
        tools: ['Markdown', 'Mermaid Diagrams', 'GitHub'],
        whereUsed: ['Open Source Repos', 'Team Engineering', 'Capstone Portfolios'],
        englishChannel: 'Fireship / Write the Docs',
        hindiChannel: 'CodeWithHarry / Chai aur Code',
        searchTopic: 'GitHub README Markdown Mermaid Diagram Technical Documentation',
        lessonIds: ['bca_s2_dd1', 'bca_s2_dd2', 'bca_s2_dd3'],
        lessonTitles: [
          'Markdown Mastery & Recruiter-Ready Project README Structure',
          'Visualizing Code Flows with Mermaid Sequence & Architecture Diagrams',
          'Writing Reproducible Bug Reports, Setup Guides & Clean Code Comments'
        ],
        summaries: [
          'Structure GitHub READMEs with problem statement, features, tech stack, local setup commands, and screenshots.',
          'Embed clean text-based Mermaid flowcharts directly inside GitHub Markdown without external design tools.',
          'Write reproducible bug reports and focus code comments on *Why* rather than obvious *What*.'
        ],
        concepts: [
          'Recruiters spend 20 seconds scanning a GitHub repository—a crisp README with Problem, Architecture Diagram, Live Demo/Screenshots, and 3-step Setup turns casual views into interview shortlists.',
          'Mermaid syntax renders flowcharts and database ERDs straight inside GitHub Markdown files.',
          'Good comments explain *why* a non-obvious workaround exists (`// Offset by 1 because API 1-indexes pages`), never obvious code (`// increment i by 1`).'
        ],
        whyImportant: 'Great engineering is half code, half clear technical communication for teammates and hiring managers.',
        codeOrFormula: [
          '# Project Name\n## Problem & Solution\n## Quick Start\n```bash\nnpm install && npm run dev\n```',
          '```mermaid\nflowchart LR\n  User --> ReactUI --> ExpressAPI --> SQLiteDB\n```',
          'Bug Report: 1. Steps to Repro 2. Expected vs Actual 3. Browser/OS + Console Error'
        ],
        keyTerms: [
          ['Markdown', 'Lightweight plain-text formatting syntax powering GitHub READMEs and developer docs.'],
          ['Mermaid.js', 'Text-to-diagram language natively rendered inside GitHub and Markdown viewers.'],
          ['Repro Steps', 'Minimal exact click/input sequence allowing another engineer to reproduce a bug reliably.'],
          ['Why-Not-What Comment', 'Explaining non-obvious intent or edge constraints rather than repeating code syntax.']
        ],
        branches: [
          ['README Craft', ['Problem & Demo', 'Tech Stack', '3-Step Quickstart']],
          ['Mermaid Diagrams', ['Flowcharts', 'Sequence Flows', 'Database ERD']],
          ['Bug Hygiene', ['Repro Steps', 'Expected vs Actual', 'Screenshots/Logs']],
          ['Code Comments', ['Explain Why', 'Docstrings / JSDoc', 'Keep Docs Synced']]
        ],
        realLife: [
          'Turning an undocumented BCA college repo into a clean GitHub showcase with architecture diagram & `.env.example`.',
          'Drawing a Login Auth flow in 8 lines of Mermaid right inside `README.md`.',
          'Filing an issue teammates can fix in 5 minutes thanks to exact repro steps and browser console trace.'
        ],
        mistakes: [
          'Publishing a GitHub project with an empty default README (`# my-project`) and zero setup instructions.',
          'Adding noisy comments like `i++; // add 1 to i` while leaving complex business rules unexplained.'
        ],
        practicalGoals: [
          'Write a complete `README.md` with badges, Quick Start bash commands, and `.env.example` notes.',
          'Create a Mermaid Flowchart + Database ERD block inside Markdown.',
          'Write a crisp Reproducible Bug Report & PR Summary for a sample broken form.'
        ],
        expectedOutputs: [
          'Recruiter-Ready GitHub README.md',
          'Mermaid Architecture & ERD Diagram',
          'Standardized Bug Report & PR Template'
        ],
        quizzes: [
          { q: 'What should sit near the VERY TOP of a strong software project `README.md`?', opts: ['3,000 lines of raw CSS', 'Clear 1-line summary, Problem solved, Tech Stack & visual screenshot/demo', 'Your home address', 'Empty whitespace'], ans: 'B', exp: 'Readers and recruiters grasp purpose and quality within seconds from a crisp header and visual.', hint: 'Immediate clarity & visual.', lvl: 'Beginner' },
          { q: 'What is Mermaid in GitHub technical documentation?', opts: ['A Python web framework', 'Text-based syntax rendering Flowcharts, Sequence diagrams & ERDs inside Markdown', 'A photo filter app', 'A database engine'], ans: 'B', exp: 'Mermaid keeps architecture diagrams version-controlled as clean Markdown text.', hint: 'Diagrams as text code.', lvl: 'Beginner' },
          { q: 'Which code comment adds REAL engineering value?', opts: ['`x = x + 1 // add 1 to x`', '`// Shift index by -1 because upstream CSV columns are 1-based`', '`// function starts here`', '`// TODO maybe`'], ans: 'B', exp: 'Comments should capture non-obvious assumptions and *why* logic exists.', hint: 'Explain non-obvious intent.', lvl: 'Beginner' },
          { q: 'Why include a `.env.example` list inside setup docs instead of telling teammates "ask me on WhatsApp for keys"?', opts: ['Documents every required environment variable name safely without exposing secret values', 'Uploads passwords automatically', 'Compiles CSS faster', 'Deletes `.env`'], ans: 'A', exp: '`.env.example` provides self-serve setup clarity with zero secret leakage.', hint: 'Safe reproducible setup.', lvl: 'Intermediate' },
          { q: 'What essential item turns a vague bug report ("Login broken pls fix") into an actionable report?', opts: ['Exact numbered reproduction steps, Expected vs Actual result, and Console/Network error trace', 'Five exclamation marks', 'Saying "fix urgently"', 'Changing font'], ans: 'A', exp: 'Reproducibility lets engineers diagnose and fix root causes quickly.', hint: 'Deterministic repro steps.', lvl: 'Intermediate' },
          { q: 'Why document API endpoints with sample Request JSON AND Error Response JSON (e.g., 400/401)?', opts: ['Frontend and mobile developers handle validation & auth failure cleanly from day one', 'Slows down server', 'Exposes DB password', 'Deletes Swagger'], ans: 'A', exp: 'Clear error contracts prevent frontend crashes on edge states.', hint: 'Complete API contract.', lvl: 'Intermediate' },
          { q: 'Why keep architecture diagrams in text (Mermaid) instead of exported opaque `.png` files whenever possible?', opts: ['Any developer can update text diffs cleanly in Git PRs without hunting down missing Photoshop/Figma source files', 'PNGs cannot show arrows', 'GitHub bans images', 'Text runs SQL'], ans: 'A', exp: 'Diagrams-as-code stay maintainable alongside code changes in Pull Requests.', hint: 'Diffable maintainable diagrams.', lvl: 'Advanced' },
          { q: 'When documentation drifts out of sync with actual CLI flags or port numbers, what happens?', opts: ['New teammates waste hours debugging broken onboarding steps—docs should update inside the same PR as code changes', 'Nothing breaks ever', 'Tests auto-fix docs', 'Faster builds'], ans: 'A', exp: 'Updating README/env docs in the same PR prevents stale onboarding traps.', hint: 'Sync docs with code PRs.', lvl: 'Advanced' },
          { q: 'What should a `CONTRIBUTING.md` or PR checklist cover on a 4-person BCA capstone repo?', opts: ['Branch naming rule, local lint/build check before push, and PR review etiquette', 'Lunch orders', 'Secret API tokens', 'Personal bank details'], ans: 'A', exp: 'Lightweight team agreements keep multi-developer repos clean and conflict-free.', hint: 'Team workflow alignment.', lvl: 'Advanced' }
        ]
      })
    ]
  },
  {
    semesterNumber: 3,
    semesterLabel: 'Semester 3',
    subtitle: 'Core CS & Software Stack: Advanced Python OOP, SQL & Normalization, DSA, TypeScript/JS, Data Analytics & REST APIs',
    modules: [
      buildCompactCourse({
        id: 'deg_bca_y2_advpy',
        title: 'Advanced Python (OOP, Decorators & APIs)',
        category: 'Programming',
        description: 'Master OOP design, `@decorators`, generators (`yield`), type hints, virtual environments & HTTP API consumption.',
        iconName: 'Terminal',
        tools: ['Python 3', 'venv / pip', 'requests / httpx'],
        whereUsed: ['Backend Services', 'Automation Pipelines', 'AI / ML Engineering'],
        englishChannel: 'ArjanCodes / Corey Schafer',
        hindiChannel: 'CodeWithHarry / Chai aur Code',
        searchTopic: 'Advanced Python OOP Decorators Generators APIs Corey Schafer CodeWithHarry',
        lessonIds: ['deg_bca_y2_advpy1', 'deg_bca_y2_advpy2', 'deg_bca_y2_advpy3'],
        lessonTitles: [
          'Python OOP: Classes, `__init__`, Inheritance & Dataclasses',
          'Decorators (`@timer`), Generators (`yield`) & Virtual Environments (`venv`)',
          'Consuming External REST APIs Safely with `requests` & Environment Secrets'
        ],
        summaries: [
          'Model clean software entities using Python classes, `@dataclass`, dunder methods, and inheritance.',
          'Wrap cross-cutting logic with decorators, stream huge files lazily with `yield`, and isolate deps in `venv`.',
          'Fetch paginated JSON APIs with timeouts, status checks, and `os.environ` secret management.'
        ],
        concepts: [
          'Python `@dataclass` removes boilerplate `__init__`/`__repr__` code while giving clean type hints and equality checks automatically.',
          'A Generator (`yield`) processes a 2 GB log file line-by-line using kilobytes of RAM instead of loading all 2 GB into a list.',
          'Virtual Environments (`python -m venv .venv`) stop Project A’s old Pandas version from breaking Project B.'
        ],
        whyImportant: 'Moves Python skills from beginner scripts into clean production-ready software engineering.',
        codeOrFormula: [
          'from dataclasses import dataclass\n@dataclass\nclass Student:\n    id: int\n    name: str\n    cgpa: float = 0.0',
          'def stream_errors(path):\n    with open(path) as f:\n        for line in f:\n            if "ERROR" in line: yield line',
          'res = requests.get(url, headers={"Authorization": f"Bearer {token}"}, timeout=10)\nres.raise_for_status()'
        ],
        keyTerms: [
          ['`@dataclass`', 'Decorator auto-generating `__init__`, `__repr__`, and `__eq__` for clean data classes.'],
          ['Generator (`yield`)', 'Lazy iterator computing items on demand without holding huge lists in memory.'],
          ['Decorator (`@wrapper`)', 'Higher-order function adding logging, auth, or timing behavior around functions cleanly.'],
          ['Virtual Environment (`venv`)', 'Isolated Python folder keeping project packages and versions separated cleanly.']
        ],
        branches: [
          ['Modern OOP', ['@dataclass', 'Dunder __repr__', 'Composition']],
          ['Pythonic Patterns', ['@decorator Wrap', 'yield Generators', 'Type Hints']],
          ['Dependency Hygiene', ['python -m venv', 'requirements.txt', 'Pin Versions']],
          ['API Integration', ['requests + timeout', 'raise_for_status()', 'os.getenv Keys']]
        ],
        realLife: [
          'Streaming a 500MB server CSV cleanly with a Python `yield` generator without freezing laptop RAM.',
          'Adding a reusable `@log_execution_time` decorator across 6 data processing functions.',
          'Building a CLI Crypto/Weather fetcher reading `API_KEY` safely from environment variables.'
        ],
        mistakes: [
          'Calling `requests.get(url)` without `timeout=10` (hangs worker threads forever if server stalls!).',
          'Installing every random library into global system Python instead of project `.venv`.'
        ],
        practicalGoals: [
          'Build a `@dataclass`-based Inventory Item & Cart hierarchy with clean `__str__`.',
          'Write a `@timer` decorator and a `yield` large-file line filter generator.',
          'Fetch a live JSON API cleanly using `timeout`, `raise_for_status()`, and `.venv` `requirements.txt`.'
        ],
        expectedOutputs: [
          'Dataclass OOP Inventory Module',
          'Decorator + Lazy Generator Script',
          'Timeout-Safe API Client + requirements.txt'
        ],
        quizzes: [
          { q: 'Why use a Python Generator (`yield`) instead of returning a huge list when reading a 2 GB log file?', opts: ['Generators yield one line lazily at a time using tiny constant memory instead of loading 2 GB into RAM', 'Generators delete half the lines', 'Lists cannot hold strings', 'Yield skips errors'], ans: 'A', exp: 'Lazy iteration avoids Out-Of-Memory crashes on massive streams.', hint: 'Lazy memory efficiency.', lvl: 'Beginner' },
          { q: 'What problem does `python -m venv .venv` solve?', opts: ['Isolates each project installed packages cleanly so library versions do not conflict globally', 'Encrypts source code', 'Speeds up Wi-Fi', 'Replaces Git'], ans: 'A', exp: 'Virtual environments isolate dependencies per project.', hint: 'Dependency isolation.', lvl: 'Beginner' },
          { q: 'What does `@dataclass` automatically generate on a Python class?', opts: ['`__init__`, `__repr__`, and `__eq__` boilerplate methods from annotated fields', 'A SQL database', 'HTML UI', 'Password hashing'], ans: 'A', exp: 'Dataclasses save repetitive boilerplate while preserving clean typing.', hint: 'Less OOP boilerplate.', lvl: 'Beginner' },
          { q: 'Why MUST `requests.get(url, timeout=10)` always include a `timeout` in backend code?', opts: ['Without a timeout, a hung remote server can freeze your script/worker indefinitely', 'Timeout makes JSON bigger', 'HTTP forbids fast calls', 'Deletes headers'], ans: 'A', exp: 'Explicit timeouts prevent thread/worker exhaustion during network stalls.', hint: 'Prevent infinite hang.', lvl: 'Intermediate' },
          { q: 'What does `response.raise_for_status()` do in Python `requests`?', opts: ['Raises an `HTTPError` exception automatically if status code is 4xx or 5xx', 'Converts status 404 into 200', 'Retries 100 times', 'Prints HTML'], ans: 'A', exp: 'Catches failed API HTTP status codes early before `.json()` crashes confusingly.', hint: 'Guard 4xx/5xx responses.', lvl: 'Intermediate' },
          { q: 'When writing a `@wraps(func)` custom decorator, why include `functools.wraps`?', opts: ['Preserves the original function `__name__` and docstring instead of overwriting them with wrapper metadata', 'Doubles recursion depth', 'Compiles C++', 'Freezes variables'], ans: 'A', exp: '`@wraps` preserves introspection metadata for debugging and docs.', hint: 'Preserve function metadata.', lvl: 'Intermediate' },
          { q: 'What is the danger of running `pip freeze > requirements.txt` inside your GLOBAL system Python rather than an active `.venv`?', opts: ['Exports 150 unrelated OS/personal packages instead of only your project dependencies', 'Deletes `.venv`', 'Breaks Windows Registry', 'Removes Python'], ans: 'A', exp: 'Always activate the project `.venv` before freezing clean project dependencies.', hint: 'Clean project dependency list.', lvl: 'Advanced' },
          { q: 'How does `json.loads()` handle invalid non-JSON HTML error pages returned by a broken server?', opts: ['Raises `json.JSONDecodeError`; always check status/headers and catch exceptions gracefully', 'Auto-fixes HTML to JSON', 'Returns `True`', 'Reboots script'], ans: 'A', exp: 'Handling `JSONDecodeError` prevents ugly unparsed server crash tracebacks.', hint: 'Handle invalid JSON payloads.', lvl: 'Advanced' },
          { q: 'In OOP design, why implement `class FileLogger` and `class ConsoleLogger` both offering `.log(msg)` (Duck Typing / Protocol)?', opts: ['Any service can accept either logger interchangeably and swap cleanly in unit tests', 'Python has no functions', 'Disk files require classes', 'Faster integer math'], ans: 'A', exp: 'Polymorphic interfaces make components swappable and trivially testable.', hint: 'Polymorphic testability.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y2_sql',
        title: 'Database Design, Joins & Indexing',
        category: 'Databases',
        description: 'Master 1NF/2NF/3NF normalization, multi-table JOINs, CTEs, transactions (ACID) & B-Tree index tuning.',
        iconName: 'Database',
        tools: ['PostgreSQL / SQLite', 'EXPLAIN QUERY PLAN'],
        whereUsed: ['Backend Engineering', 'Data Engineering', 'SaaS Architecture'],
        englishChannel: 'Hussein Nasser / freeCodeCamp',
        hindiChannel: 'Gate Smashers / Apna College',
        searchTopic: 'SQL Normalization 3NF Joins CTE Indexing PostgreSQL',
        lessonIds: ['deg_bca_y2_sql1', 'deg_bca_y2_sql2', 'deg_bca_y2_sql3'],
        lessonTitles: [
          'Database Normalization (1NF, 2NF, 3NF) & Real-World Schema Modeling',
          'Complex Multi-Table Joins, Subqueries & Readable CTEs (`WITH`)',
          'B-Tree Indexes, `EXPLAIN` Plans & ACID Transactions (`BEGIN / COMMIT`)'
        ],
        summaries: [
          'Eliminate update anomalies and duplicate data by designing clean 3NF relational schemas.',
          'Break tangled nested subqueries into crisp step-by-step Common Table Expressions (`WITH`).',
          'Accelerate slow queries 100x with selective indexes and protect money/stock updates via ACID transactions.'
        ],
        concepts: [
          'Storing comma-separated tags `"python,sql"` inside one column violates 1NF—use a clean junction table (`student_skills`) instead.',
          'Without an index on `orders(customer_id)`, PostgreSQL performs a slow Full Table Scan on millions of rows; a B-Tree index jumps straight to matching rows in O(log n).',
          'ACID Transactions ensure a bank transfer never debits Account A while crashing before crediting Account B—either both succeed (`COMMIT`) or both roll back (`ROLLBACK`).'
        ],
        whyImportant: 'Slow queries and broken database integrity are #1 bottlenecks in real-world backend engineering.',
        codeOrFormula: [
          '-- 3NF Many-to-Many Junction Table:\nCREATE TABLE enrollments (student_id INT, course_id INT, PRIMARY KEY(student_id, course_id));',
          'WITH active_top AS (\n  SELECT user_id, SUM(amount) total FROM orders GROUP BY user_id HAVING SUM(amount) > 5000\n)\nSELECT u.name, a.total FROM active_top a JOIN users u ON u.id = a.user_id;',
          'CREATE INDEX idx_orders_user_date ON orders(user_id, created_at);\nBEGIN; UPDATE wallets SET bal=bal-500 WHERE id=1; UPDATE wallets SET bal=bal+500 WHERE id=2; COMMIT;'
        ],
        keyTerms: [
          ['3rd Normal Form (3NF)', 'Every non-key column depends strictly on the whole key and nothing but the key.'],
          ['CTE (`WITH ... AS`)', 'Named temporary query block making complex multi-step SQL readable and modular.'],
          ['B-Tree Index', 'Sorted lookup tree speeding `WHERE`/`JOIN` filters from O(n) scan to O(log n).'],
          ['ACID Transaction', 'Atomic, Consistent, Isolated, Durable all-or-nothing database execution unit.']
        ],
        branches: [
          ['Normalization', ['1NF Atomic Cells', '2NF Full Key', '3NF No Transitive']],
          ['Query Craft', ['CTEs (WITH)', 'Window Functions', 'EXISTS vs IN']],
          ['Performance', ['B-Tree Indexes', 'Composite Order', 'EXPLAIN ANALYZE']],
          ['Reliability', ['BEGIN/COMMIT', 'ROLLBACK Guard', 'Unique Constraints']]
        ],
        realLife: [
          'Replacing a redundant `orders` table storing duplicate customer addresses with a normalized `customers` foreign key.',
          'Speeding up a 3-second User Dashboard SQL query down to 4 milliseconds by indexing `(user_id, created_at)`.',
          'Wrapping Seat Booking + Payment Deduction inside an atomic transaction so two users never double-book 1 seat.'
        ],
        mistakes: [
          'Adding indexes blindly on every single column (slows `INSERT`/`UPDATE` writes needlessly!).',
          'Creating comma-separated ID strings like `"12,45,89"` instead of a proper relational junction table.'
        ],
        practicalGoals: [
          'Normalize a flat unnormalized E-Commerce CSV into a clean 3NF 4-table SQL schema.',
          'Rewrite a messy 3-level subquery cleanly using chained `WITH` CTEs + `ROW_NUMBER()`.',
          'Benchmark a 50,000-row query before and after `CREATE INDEX` using `EXPLAIN QUERY PLAN`.'
        ],
        expectedOutputs: [
          '3NF E-Commerce SQL Schema + Junctions',
          'Modular CTE & Window Ranking Query',
          'Before/After EXPLAIN Index Benchmark'
        ],
        quizzes: [
          { q: 'Storing `"C++,Python,SQL"` in a single `skills` text column violates which Normal Form?', opts: ['3NF only', '1st Normal Form (1NF — atomic single-valued columns)', '4NF only', 'No normal form'], ans: 'B', exp: '1NF requires atomic values per cell; multi-valued lists belong in a separate child/junction table.', hint: 'Atomicity rule.', lvl: 'Beginner' },
          { q: 'Why do developers prefer CTEs (`WITH cte AS (...)`) over deeply nested subqueries?', opts: ['Named top-to-bottom steps make complex SQL dramatically easier to read, test, and maintain', 'CTEs bypass tables', 'Subqueries cannot filter', 'CTEs ignore primary keys'], ans: 'A', exp: 'CTEs decompose multi-stage transformations cleanly.', hint: 'Readable modular SQL.', lvl: 'Beginner' },
          { q: 'What does an ACID Transaction guarantee during a ₹1,000 wallet transfer between two accounts?', opts: ['Either both debit and credit succeed cleanly (`COMMIT`), or both undo together (`ROLLBACK`) on failure', 'Only debit happens if server crashes', 'Deletes both accounts', 'Skips logging'], ans: 'A', exp: 'Atomicity prevents half-completed corrupted state.', hint: 'All-or-nothing execution.', lvl: 'Beginner' },
          { q: 'Why NOT put a B-Tree index on every single column of a write-heavy `logs` table?', opts: ['Every `INSERT`/`UPDATE`/`DELETE` must also update every index, slowing writes and bloating disk', 'SQL allows max 1 index per DB', 'Indexes break SELECT', 'B-Trees delete rows'], ans: 'A', exp: 'Indexes accelerate reads at the cost of write maintenance overhead.', hint: 'Read vs write trade-off.', lvl: 'Intermediate' },
          { q: 'Under a composite index `ON orders(customer_id, created_at)`, which filter uses the index leftmost prefix cleanly?', opts: ['`WHERE customer_id = 42 AND created_at >= \'2026-01-01\'`', '`WHERE created_at >= \'2026-01-01\'` alone without customer_id', '`WHERE LOWER(note) LIKE \'%rush%\'`', '`WHERE total + 5 > 100`'], ans: 'A', exp: 'B-Tree composite indexes require the leading leftmost column (`customer_id`) to traverse efficiently.', hint: 'Leftmost prefix rule.', lvl: 'Intermediate' },
          { q: 'Why can `WHERE YEAR(created_at) = 2026` prevent SQL from using an index on `created_at`?', opts: ['Wrapping an indexed column in a function disables direct index lookup; prefer range `created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'`', 'Dates cannot be indexed', 'YEAR ignores numbers', 'Syntax error'], ans: 'A', exp: 'SARGable range predicates preserve B-Tree index usage.', hint: 'Non-SARGable function trap.', lvl: 'Intermediate' },
          { q: 'Which SQL Window Function ranks top 3 earners *per department* without collapsing rows into one line?', opts: ['`DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)`', '`GROUP BY dept_id` alone', '`LIMIT 3`', '`SUM(salary)`'], ans: 'A', exp: '`OVER (PARTITION BY ...)` computes rankings inside each group while keeping row detail.', hint: 'Window ranking per partition.', lvl: 'Advanced' },
          { q: 'In `EXPLAIN QUERY PLAN`, seeing `SCAN TABLE orders` on a 5M-row lookup indicates:', opts: ['Missing or unused index forcing a slow full table scan', 'Fastest O(1) lookup', 'Table is empty', 'Memory full'], ans: 'A', exp: 'Full scans read every page sequentially; adding a targeted index changes it to `SEARCH USING INDEX`.', hint: 'Table scan vs index search.', lvl: 'Advanced' },
          { q: 'How do you enforce at the DATABASE level that no two users register the exact same email even under concurrent API requests?', opts: ['Add a `UNIQUE` constraint/index on `users(email)` rather than relying only on an app `SELECT` check', 'Check with JavaScript regex only', 'Sleep 5 seconds', 'Store emails in localStorage'], ans: 'A', exp: 'Concurrent requests race past app-level checks; database UNIQUE constraints prevent duplicates atomically.', hint: 'Prevent race-condition duplicates.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'deg_bca_y2_dsa',
        title: 'Data Structures & Algorithms (DSA)',
        category: 'Computer Science',
        description: 'Master Big-O complexity, Stacks/Queues, Linked Lists, Hash Maps, Trees/BFS/DFS & Binary Search problem solving.',
        iconName: 'GitCommit',
        tools: ['Python / C++', 'LeetCode / HackerRank'],
        whereUsed: ['Technical Interviews', 'High-Scale Backends', 'Systems Engineering'],
        englishChannel: 'NeetCode / Abdul Bari',
        hindiChannel: 'Striver (take U forward) / Apna College',
        searchTopic: 'Data Structures Algorithms Big O Binary Search Trees Striver Apna College',
        lessonIds: ['deg_bca_y2_dsa1', 'deg_bca_y2_dsa2', 'deg_bca_y2_dsa3'],
        lessonTitles: [
          'Big-O Time/Space Complexity, Sliding Window & Binary Search',
          'Linked Lists, Stacks, Queues & Hash Map Collision Basics',
          'Binary Trees, BFS Level Order, DFS Traversals & Graph Essentials'
        ],
        summaries: [
          'Analyze O(1)/O(log n)/O(n)/O(n^2) scaling and master O(log n) Binary Search boundaries cleanly.',
          'Implement Stacks (`()` bracket matcher), Queues, and Linked List pointer reversals confidently.',
          'Traverse hierarchical Trees & Graphs using recursive DFS and Queue-based BFS.'
        ],
        concepts: [
          'For N = 1,000,000 items, an O(n^2) solution takes ~10^12 operations (hangs for minutes!), whereas O(n log n) finishes in ~20 million ops (<0.2 sec).',
          'Binary Search halves the search space each step (`left + (right - left) // 2`), finding 1 target in 1 billion sorted items within 30 checks.',
          'Stacks (LIFO) power Undo history & bracket matching; Queues (FIFO) power BFS shortest-path level traversal.'
        ],
        whyImportant: 'Core filter across nearly every software engineering internship and full-time placement interview.',
        codeOrFormula: [
          'def binary_search(arr, target):\n  l, r = 0, len(arr)-1\n  while l <= r:\n    m = l + (r-l)//2\n    if arr[m] == target: return m\n    if arr[m] < target: l = m+1\n    else: r = m-1\n  return -1',
          '# Valid Parentheses with Stack:\nstack = [] # push open, pop & match on close',
          '# BFS Queue:\nq = deque([root])\nwhile q: node = q.popleft()'
        ],
        keyTerms: [
          ['Big-O Notation', 'Worst-case growth rate of time or memory as input size N scales large.'],
          ['Binary Search', 'O(log n) divide-and-conquer search on sorted/monotonic spaces.'],
          ['Stack vs Queue', 'LIFO (Last-In-First-Out) vs FIFO (First-In-First-Out) linear structures.'],
          ['BFS vs DFS', 'Queue-based level-by-level breadth search vs stack/recursive depth-first search.']
        ],
        branches: [
          ['Complexity', ['O(1) & O(log n)', 'O(n) & O(n log n)', 'Space Trade-Offs']],
          ['Linear Structs', ['Linked Lists', 'Monotonic Stack', 'Deque Queue']],
          ['Search & Window', ['Binary Search', 'Two Pointers', 'Sliding Window']],
          ['Trees & Graphs', ['Pre/In/Post DFS', 'Level BFS', 'Visited Set']]
        ],
        realLife: [
          'Using Binary Search on sorted app error timestamps to pinpoint exact failure minute in logs.',
          'Implementing browser Back/Forward history with two Stacks and Undo/Redo cleanly.',
          'Finding shortest unweighted degree-of-separation path in a social network via BFS Queue + `visited` set.'
        ],
        mistakes: [
          'Infinite `while` loop in Binary Search from writing `l = m` instead of `l = m + 1`.',
          'Forgetting a `visited` set in Graph BFS/DFS causing infinite cycles.'
        ],
        practicalGoals: [
          'Code and trace Binary Search + Sliding Window Max Sum cleanly without off-by-one bugs.',
          'Implement Valid Parentheses Stack checker and Linked List in-place reversal.',
          'Build Binary Tree Level-Order BFS and Graph Cycle/Visited DFS traversal.'
        ],
        expectedOutputs: [
          'O(log n) & Sliding Window Solutions',
          'Stack & Linked List Pointer Programs',
          'Tree BFS & Graph DFS Traversals'
        ],
        quizzes: [
          { q: 'On a sorted array of 1,000,000 numbers, roughly how many comparisons does Binary Search need in the worst case?', opts: ['500,000', '~20 (`log2(1,000,000)`)', '1,000,000', '100,000'], ans: 'B', exp: '2^20 = 1,048,576, so Binary Search needs at most ~20 steps.', hint: 'Log base 2 scaling.', lvl: 'Beginner' },
          { q: 'Which data structure fits validating balanced brackets `"{[()]}"` cleanly?', opts: ['Queue (FIFO)', 'Stack (LIFO)', 'Binary Heap', 'Adjacency Matrix'], ans: 'B', exp: 'Most recently opened bracket must match the next closing bracket (LIFO).', hint: 'Last-In-First-Out matching.', lvl: 'Beginner' },
          { q: 'Why calculate `mid = left + (right - left) // 2` instead of `(left + right) // 2` in C++/Java?', opts: ['Prevents signed 32-bit integer overflow when `left + right` exceeds `INT_MAX`', 'Runs 10x faster', 'Returns float', 'Skips odd indices'], ans: 'A', exp: 'Safe midpoint math prevents overflow in fixed-width integer languages.', hint: 'Integer overflow protection.', lvl: 'Beginner' },
          { q: 'Which traversal of a valid Binary Search Tree (BST) yields values in strictly sorted ascending order?', opts: ['Pre-order', 'In-order (Left -> Root -> Right)', 'Post-order', 'Level-order'], ans: 'B', exp: 'Left subtree < Root < Right subtree means In-order visits sorted values.', hint: 'Left-Root-Right.', lvl: 'Intermediate' },
          { q: 'Why does Breadth-First Search (BFS) guarantee the shortest path in an *unweighted* graph while DFS does not?', opts: ['BFS explores all distance-1 nodes before distance-2 nodes layer by layer', 'DFS cannot visit nodes', 'BFS uses recursion', 'DFS skips edges'], ans: 'A', exp: 'Level-by-level expansion hits shortest hop count first.', hint: 'Layer-by-layer distance.', lvl: 'Intermediate' },
          { q: 'What crucial check prevents infinite looping when running BFS/DFS on a general Graph (unlike a Tree)?', opts: ['Tracking already-seen vertices in a `visited` set before enqueuing/recursing', 'Sorting edge labels', 'Deleting half the edges', 'Using floating points'], ans: 'A', exp: 'Graphs contain cycles; `visited` prevents revisiting nodes endlessly.', hint: 'Cycle prevention.', lvl: 'Intermediate' },
          { q: 'What is the time complexity of finding the longest subarray with sum <= K using Two-Pointers / Sliding Window on positive integers?', opts: ['O(n^2)', 'O(n) (each pointer moves right at most N times)', 'O(n log n)', 'O(2^n)'], ans: 'B', exp: 'Monotonic right & left pointers advance at most N total steps each -> O(n).', hint: 'Amortized pointer movement.', lvl: 'Advanced' },
          { q: 'To reverse a singly Linked List in O(1) extra space, which 3 pointers do you maintain inside the loop?', opts: ['`prev`, `curr`, and temporary `next_node`', 'Only `head`', 'Array of 100 pointers', 'Tail and middle only'], ans: 'A', exp: 'Saving `curr.next` before pointing `curr.next = prev` preserves chain access.', hint: 'Save next before flipping pointer.', lvl: 'Advanced' },
          { q: 'Why use `collections.deque` (`.popleft()`) for BFS Queue in Python rather than `list.pop(0)`?', opts: ['`list.pop(0)` shifts every remaining element taking O(n) per pop; `deque.popleft()` is O(1)', 'Lists cannot hold nodes', 'Deque sorts nodes', 'Syntax rule'], ans: 'A', exp: 'Using `list.pop(0)` secretly turns an O(V+E) BFS into O(V^2).', hint: 'Avoid O(n) array shift.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s3_ts_js',
        title: 'Modern JavaScript ES6+ & TypeScript',
        category: 'Web Development',
        description: 'Level up from JS basics to destructuring, Promises, ES modules, TypeScript interfaces, generics & type safety.',
        iconName: 'Code2',
        tools: ['TypeScript (`tsc`)', 'Node.js', 'VS Code'],
        whereUsed: ['React / Next.js Apps', 'Node/Express APIs', 'Production Frontends'],
        englishChannel: 'Matt Pocock / Net Ninja',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'TypeScript Tutorial Modern JavaScript ES6 Hitesh Choudhary Chai aur Code',
        lessonIds: ['bca_s3_ts1', 'bca_s3_ts2', 'bca_s3_ts3'],
        lessonTitles: [
          'ES6+ Mastery: Destructuring, Spread/Rest, `.map`/`.reduce` & Optional Chaining',
          'TypeScript Core: Interfaces, Union Types & Catching `undefined` Before Runtime',
          'Typed Async APIs, Discriminated Unions & Strict `tsconfig` Habits'
        ],
        summaries: [
          'Write concise immutable transformations using `.map`, `.filter`, destructuring, and `?.` guards.',
          'Catch `"Cannot read property of undefined"` typos at compile time using TypeScript types.',
          'Model API responses cleanly with typed Promises and discriminated status unions.'
        ],
        concepts: [
          'Plain JavaScript waits until a user clicks a hidden edge button to crash with `undefined is not a function`; TypeScript catches that bug in VS Code *before* saving the file!',
          'Discriminated Unions (`type ApiState = { status: "loading" } | { status: "ok"; data: User } | { status: "error"; msg: string }`) eliminate impossible UI states.',
          'Never silence TypeScript with `any` everywhere—`unknown` + narrowing preserves real safety.'
        ],
        whyImportant: 'Almost every modern React, Next.js, and Node.js company codebase now requires TypeScript.',
        codeOrFormula: [
          'const activeNames = users\n  .filter(u => u.active)\n  .map(({ name, role }) => `${name} (${role})`);',
          'interface Course { id: string; credits: number; prereq?: string; }\nfunction printPrereq(c: Course) { return c.prereq?.toUpperCase() ?? "None"; }',
          'type LoadState<T> =\n  | { status: "loading" }\n  | { status: "ready"; data: T }\n  | { status: "error"; message: string };'
        ],
        keyTerms: [
          ['Optional Chaining (`?.`)', 'Safely accesses nested properties returning `undefined` instead of crashing on nullish parents.'],
          ['Union Type (`A | B`)', 'Restricts a variable strictly to an explicit set of allowed values or shapes.'],
          ['Discriminated Union', 'Tagged object union allowing TypeScript to narrow exact available fields inside `if`/`switch`.'],
          ['`unknown` vs `any`', '`unknown` forces safe runtime type checking before use, whereas `any` disables type checking entirely.']
        ],
        branches: [
          ['ES6+ Fluency', ['Array map/filter/reduce', 'Immutable Spread', 'Nullish ?? & ?.']],
          ['TS Foundations', ['interface & type', 'Strict Null Checks', 'Literal Unions']],
          ['Type Narrowing', ['typeof / in Guards', 'Discriminated Unions', 'Avoid `any`']],
          ['Typed Async', ['Promise<T>', 'Generics Intro', 'Zod/Runtime Check']]
        ],
        realLife: [
          'Preventing runtime frontend crashes when optional student `phone` is missing using `student.phone ?? "Not provided"`.',
          'Writing a typed `ApiResponse<Student[]>` contract shared cleanly between backend and React UI.',
          'Refactoring a messy multi-boolean loading state (`isLoading && isError`) into one crisp Discriminated Union.'
        ],
        mistakes: [
          'Using `: any` to silence TypeScript errors (reintroduces silent runtime crashes).',
          'Mutating state arrays directly with `.push()` or `.sort()` instead of `[...arr].sort()` in UI apps.'
        ],
        practicalGoals: [
          'Transform a student marks dataset cleanly using `.filter()`, `.map()`, `.reduce()`, and spread.',
          'Type an entire `User`, `Course`, and `Submission` domain model with `strict: true`.',
          'Implement a Discriminated Union API fetcher handling loading, ready, and error states safely.'
        ],
        expectedOutputs: [
          'Immutable ES6 Data Pipeline',
          'Strict TypeScript Domain Interfaces',
          'Type-Safe Async State Handler'
        ],
        quizzes: [
          { q: 'What advantage does TypeScript offer over plain JavaScript on growing team projects?', opts: ['Catches type mismatches, typos, and null/undefined bugs at compile/editor time before users hit them', 'Browsers run `.ts` files faster natively', 'Removes HTML', 'Creates databases'], ans: 'A', exp: 'Static type checking prevents whole classes of runtime crashes during development.', hint: 'Compile-time bug detection.', lvl: 'Beginner' },
          { q: 'What is the difference between `??` (Nullish Coalescing) and `||` when `score = 0`?', opts: ['`0 || 10` evaluates to `10` (falsy bug!), while `0 ?? 10` preserves `0` cleanly', 'Both return 10', '`??` throws error on 0', 'No difference'], ans: 'A', exp: '`??` only falls back on `null` or `undefined`, preserving valid `0` and `""` values.', hint: 'Preserve valid zero/false.', lvl: 'Beginner' },
          { q: 'Why does `[...items].sort(...)` beat calling `items.sort(...)` directly on React state?', opts: ['`.sort()` mutates the original array in-place; spreading creates a safe immutable copy', 'Spread sorts backwards', 'Original `.sort()` is banned in ES6', 'Shorter variable name'], ans: 'A', exp: 'Mutating arrays in-place causes subtle React render and state bugs.', hint: 'Avoid in-place mutation.', lvl: 'Beginner' },
          { q: 'Why should TypeScript developers prefer `unknown` over `any` for untrusted JSON payloads?', opts: ['`unknown` forces explicit type checks/narrowing before accessing fields, whereas `any` disables safety', '`any` fails to compile', '`unknown` auto-validates schemas at runtime', 'Same behavior'], ans: 'A', exp: '`unknown` maintains type safety boundaries cleanly.', hint: 'Enforce narrowing before access.', lvl: 'Intermediate' },
          { q: 'What problem does a Discriminated Union (`status: "loading" | "ready" | "error"`) eliminate?', opts: ['Impossible conflicting states like `isLoading === true && error !== null` simultaneously', 'Network latency', 'CSS colors', 'Browser cache'], ans: 'A', exp: 'Explicit tagged states make impossible state combinations unrepresentable.', hint: 'Mutually exclusive UI states.', lvl: 'Intermediate' },
          { q: 'In TypeScript, if `type Role = "student" | "mentor" | "admin";`, what happens if you type `"admn"`?', opts: ['Immediate compiler error highlighting the typo', 'Silently creates a new role', 'Deletes user', 'Converts to lowercase'], ans: 'A', exp: 'String literal unions guard against subtle string typo bugs.', hint: 'Literal type check.', lvl: 'Intermediate' },
          { q: 'Does TypeScript interface checking still validate external `fetch()` API JSON at *runtime* inside Chrome?', opts: ['No—TypeScript types erase at compile time; untrusted external inputs still need runtime checks or schema validators', 'Yes, TypeScript adds a firewall inside Chrome', 'Only on Firefox', 'Only for numbers'], ans: 'A', exp: 'TS compiles down to JS; validate external API/user boundaries at runtime too.', hint: 'Compile-time erasure.', lvl: 'Advanced' },
          { q: 'What does a Generic `function firstItem<T>(arr: T[]): T | undefined` achieve?', opts: ['Preserves exact element type `T` for the caller instead of collapsing to `any`', 'Converts array to string', 'Duplicates array', 'Forces arrays of length 1'], ans: 'A', exp: 'Generics preserve caller type relationships across reusable utilities.', hint: 'Reusable type preservation.', lvl: 'Advanced' },
          { q: 'Why enable `"strict": true` (including `strictNullChecks`) inside `tsconfig.json` from Day 1?', opts: ['Forces handling `null`/`undefined` cases explicitly, catching the #1 cause of JS production crashes', 'Disables imports', 'Makes bundle 10x larger', 'Prevents async/await'], ans: 'A', exp: 'Strict null checks catch missing optional guards before shipping.', hint: 'Catch billion-dollar null bugs.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s3_data_analytics',
        title: 'Python Data Analytics (Pandas, NumPy & Viz)',
        category: 'Data Science',
        description: 'Analyze messy CSV datasets using NumPy vectorization, Pandas DataFrames, groupby pivots & Matplotlib charts.',
        iconName: 'BarChart3',
        tools: ['Jupyter / VS Code', 'Pandas', 'NumPy', 'Matplotlib'],
        whereUsed: ['Data Analyst Roles', 'ML Preprocessing', 'Product Analytics'],
        englishChannel: 'Keith Galli / freeCodeCamp',
        hindiChannel: 'Codebasics / Krish Naik',
        searchTopic: 'Python Pandas NumPy Matplotlib Data Analysis Codebasics Krish Naik',
        lessonIds: ['bca_s3_da1', 'bca_s3_da2', 'bca_s3_da3'],
        lessonTitles: [
          'NumPy Vectorization vs Slow Loops & Pandas DataFrame Inspection',
          'Data Cleaning (`fillna`, `drop_duplicates`), `groupby` & Merging Tables',
          'Exploratory Data Analysis (EDA) Visuals with Matplotlib & Seaborn'
        ],
        summaries: [
          'Process numeric arrays 50x faster with NumPy vectorization and inspect `.info()`, `.describe()`, `.isna()`.',
          'Clean missing values, standardize string/date columns, merge tables cleanly, and compute `.groupby()` KPIs.',
          'Generate clear bar, line, histogram, and scatter plots communicating real EDA findings.'
        ],
        concepts: [
          'Iterating row-by-row in Python over 500,000 numbers is slow—NumPy vectorized operations (`prices * 1.18`) run in compiled C underneath in milliseconds!',
          'Real-world datasets arrive dirty: duplicate rows, `"N/A"` strings inside numeric columns, and inconsistent dates (`pd.to_datetime`).',
          'Good Exploratory Data Analysis (EDA) asks sharp questions first ("Which city has highest cancellation rate?") and plots answers cleanly.'
        ],
        whyImportant: 'Directly bridges BCA software coding into high-demand Data Analyst and Sem 4 Machine Learning pipelines.',
        codeOrFormula: [
          'import pandas as pd\ndf = pd.read_csv("orders.csv")\ndf["order_date"] = pd.to_datetime(df["order_date"], errors="coerce")',
          'summary = (df.dropna(subset=["amount"])\n             .groupby("city", as_index=False)["amount"]\n             .agg(orders="count", revenue="sum"))',
          'import matplotlib.pyplot as plt\nsummary.plot(kind="bar", x="city", y="revenue", title="Revenue by City")'
        ],
        keyTerms: [
          ['Vectorization', 'Applying operations across whole NumPy/Pandas columns simultaneously in compiled C speed.'],
          ['`pd.to_datetime`', 'Parses text dates into true Pandas datetime objects enabling month/quarter slicing.'],
          ['`groupby().agg()`', 'Splits rows by category and computes multiple clean summary metrics in one step.'],
          ['EDA', 'Exploratory Data Analysis uncovering missing data, skew, outliers, and key business correlations.']
        ],
        branches: [
          ['NumPy & Setup', ['Vectorized Math', 'Boolean Masks', 'df.info() / isna()']],
          ['Data Cleaning', ['drop_duplicates', 'fillna / Median', 'pd.to_datetime']],
          ['Aggregation', ['groupby().agg()', 'pd.merge() Joins', 'pivot_table()']],
          ['EDA Charts', ['Trend Lines', 'Distributions', 'Outlier Boxplots']]
        ],
        realLife: [
          'Cleaning a messy 10,000-row college placement CSV and computing branch-wise median package with `.groupby()`.',
          'Detecting impossible negative ages or `"TBD"` text blocking numeric averages using `pd.to_numeric(..., errors="coerce")`.',
          'Plotting monthly active student trendlines cleanly to support a project presentation.'
        ],
        mistakes: [
          'Writing `for idx, row in df.iterrows():` instead of fast vectorized Pandas expressions.',
          'Averaging skewed salary data without checking Median (one ₹80L outlier distorts Mean badly!).'
        ],
        practicalGoals: [
          'Benchmark NumPy vector math vs Python `for` loop on 1,000,000 items.',
          'Clean a dirty multi-CSV orders dataset (duplicates, dates, nulls) and merge customer tiers.',
          'Produce a 3-chart Matplotlib EDA report answering concrete business questions.'
        ],
        expectedOutputs: [
          'Vectorization Speed Benchmark Notebook',
          'Cleaned & Merged Pandas Pipeline',
          '3-Chart EDA Insights Notebook'
        ],
        quizzes: [
          { q: 'Why does `df["total"] = df["qty"] * df["price"]` vastly outperform iterating with `df.iterrows()`?', opts: ['Vectorized Pandas/NumPy operations execute in fast compiled C loops without Python row-object overhead', 'iterrows deletes columns', 'Multiplication only works in C', 'iterrows skips nulls'], ans: 'A', exp: 'Vectorization avoids per-row Python interpreter overhead.', hint: 'Compiled columnar math.', lvl: 'Beginner' },
          { q: 'Which Pandas call reveals exact column data types, non-null counts, and memory usage in one glance?', opts: ['`df.info()`', '`df.head(1)`', '`df.columns`', '`len(df)`'], ans: 'A', exp: '`df.info()` immediately highlights object/string traps and missing counts.', hint: 'Schema + null overview.', lvl: 'Beginner' },
          { q: 'When salary data contains 99 interns earning ₹20k and 1 director earning ₹5L, which central metric represents a typical intern fairly?', opts: ['Mean (Average)', 'Median (`df["sal"].median()`)', 'Sum', 'Max'], ans: 'B', exp: 'Median resists extreme outlier skew cleanly.', hint: 'Outlier-resistant center.', lvl: 'Beginner' },
          { q: 'A numeric Price column imported as `object` (string) because three rows contain `"N/A"`. How do you convert safely without crashing?', opts: ['`pd.to_numeric(df["price"], errors="coerce")` turning `"N/A"` into `NaN`', '`int(df["price"])`', 'Delete whole CSV', 'Ignore string type'], ans: 'A', exp: '`errors="coerce"` gracefully turns unparseable strings into standard `NaN` nulls.', hint: 'Coerce dirty strings to NaN.', lvl: 'Intermediate' },
          { q: 'When joining `orders` and `customers` via `pd.merge()`, what happens if you forget `how="left"` (default is `"inner"`)?', opts: ['Orders referencing missing customer IDs vanish silently from your revenue sum!', 'Duplicates entire table 10x', 'Sorts alphabetically', 'Converts to JSON'], ans: 'A', exp: 'Default inner merges drop unmatched rows silently; check row counts before/after merging!', hint: 'Row-count audit on merges.', lvl: 'Intermediate' },
          { q: 'Which chart best reveals numeric distribution shape, skew, and skewness clusters in student exam scores?', opts: ['Histogram (`plt.hist` / Seaborn `histplot`)', 'Pie chart of 100 students', 'Word cloud', '3D radar'], ans: 'A', exp: 'Histograms bucket continuous values cleanly to reveal peaks and tails.', hint: 'Continuous distribution plot.', lvl: 'Intermediate' },
          { q: 'In Pandas, why prefer chained `.loc[mask, "col"] = val` over `df[mask]["col"] = val`?', opts: ['Avoids `SettingWithCopyWarning` where edits might modify a temporary copy instead of the real DataFrame', 'Shorter variable', 'Faster disk write', 'Drops index'], ans: 'A', exp: 'Single `.loc` indexing guarantees in-place assignment on the original DataFrame.', hint: 'Prevent copy-assignment bug.', lvl: 'Advanced' },
          { q: 'If merging two DataFrames causes row count to jump unexpectedly from 1,000 rows to 4,200 rows, what happened?', opts: ['Duplicate join keys in the right-hand table created a many-to-many Cartesian explosion', 'Pandas double-counted memory', 'RAM ran low', 'Dates changed'], ans: 'A', exp: 'Validating uniqueness (`validate="m:1"`) prevents silent duplicate-key inflation.', hint: 'Duplicate key fan-out.', lvl: 'Advanced' },
          { q: 'Why inspect `df.isna().sum()` AND check for `"Unknown"`/`-1` sentinel values during EDA?', opts: ['Real datasets often encode missing values as `-999` or `"Unknown"` rather than true `NaN`', 'Pandas crashes on -1', 'Zeroes equal NaN automatically', 'No reason'], ans: 'A', exp: 'Disguised missing values skew averages violently if left uncleaned.', hint: 'Disguised placeholder nulls.', lvl: 'Advanced' }
        ]
      }),
      buildCompactCourse({
        id: 'bca_s3_rest_apis',
        title: 'REST APIs, JSON & Backend Thinking',
        category: 'Backend Engineering',
        description: 'Understand HTTP methods, status codes, RESTful routes, Postman/Thunder Client testing & building clean JSON endpoints.',
        iconName: 'Server',
        tools: ['Thunder Client / Postman', 'Express / FastAPI'],
        whereUsed: ['Backend Services', 'Mobile & Web Integration', 'Microservices'],
        englishChannel: 'Traversy Media / Fireship',
        hindiChannel: 'Hitesh Choudhary (Chai aur Code) / CodeWithHarry',
        searchTopic: 'REST API HTTP Methods Status Codes Postman Express FastAPI Tutorial',
        lessonIds: ['bca_s3_ra1', 'bca_s3_ra2', 'bca_s3_ra3'],
        lessonTitles: [
          'HTTP Anatomy: Methods (`GET/POST/PUT/DELETE`), Headers & Status Codes',
          'Designing Clean REST Resource Endpoints, Pagination & Validation',
          'Building & Testing a Real JSON CRUD API with Thunder Client / Postman'
        ],
        summaries: [
          'Distinguish idempotent `GET`/`PUT`/`DELETE` from `POST`, and return accurate `200/201/400/401/404/500` codes.',
          'Design predictable `/api/courses/:id` URLs with query-param filtering, pagination, and input validation.',
          'Stand up a clean JSON endpoint server and verify happy + error cases systematically.'
        ],
        concepts: [
          'Every time a React web app or Android app loads data, it speaks HTTP + JSON to a Backend API—returning `200 OK` with `"error": "failed"` inside confuses clients; return proper `400` or `404` status codes!',
          'REST models Nouns (`/api/students`), using HTTP Methods for Verbs (`GET` read, `POST` create, `PATCH` update, `DELETE` remove).',
          'Always validate incoming `req.body` at the API boundary so malformed client data never reaches your database.'
        ],
        whyImportant: 'Essential bridge between frontend web development and Semester 4 full-stack backend engineering.',
        codeOrFormula: [
          'GET    /api/books?page=1&limit=20  -> 200 OK\nPOST   /api/books                  -> 201 Created\nDELETE /api/books/42               -> 204 No Content',
          '// Express validation guard:\nif (!title || title.trim().length < 3) {\n  return res.status(400).json({ error: "Title min 3 chars" });\n}',
          'Status Code Family:\n2xx Success | 4xx Client Error (400 Bad Input, 401 Unauth, 403 Forbidden, 404 Missing) | 5xx Server Crash'
        ],
        keyTerms: [
          ['Idempotency', 'Calling an operation multiple times yields the same server state (e.g., `GET` or `DELETE` vs non-idempotent `POST` create).'],
          ['401 vs 403', '401 Unauthorized (not logged in / bad token) vs 403 Forbidden (logged in, lacks permission).'],
          ['Pagination', 'Returning bounded pages (`limit=20&offset=0`) so 100k rows do not crash browser or DB.'],
          ['CORS', 'Browser security header policy controlling which frontend origins may read API responses.']
        ],
        branches: [
          ['HTTP Protocol', ['GET/POST/PATCH/DEL', 'Headers & Bearer', '2xx/4xx/5xx Codes']],
          ['REST Design', ['Noun Resource URLs', 'Query Filtering', 'Limit/Offset Pages']],
          ['API Safety', ['Body Validation', '401 vs 403 Auth', 'No Stack Leaks']],
          ['Testing', ['Postman Collections', 'Edge Status Tests', 'CORS Basics']]
        ],
        realLife: [
          'Testing why a frontend login fails with `401 Unauthorized` vs `403 Admin Only` inside Postman.',
          'Adding `?limit=20&page=2` pagination to a Book Catalog API so mobile browsers load instantly.',
          'Catching missing `req.body` fields cleanly with `400 Bad Request` instead of crashing the server with `500`.'
        ],
        mistakes: [
          'Using `GET /api/deleteUser?id=5` (crawlers or prefetching links accidentally delete users—mutations belong on `POST`/`DELETE`!).',
          'Returning raw database SQL error stack traces directly to external frontend users.'
        ],
        practicalGoals: [
          'Map 8 application actions cleanly to REST URLs, HTTP verbs, and exact status codes.',
          'Build a 4-endpoint Books/Notes JSON API supporting pagination and `400`/`404` validation.',
          'Test every endpoint (valid, missing fields, invalid ID) via Thunder Client / Postman / `curl`.'
        ],
        expectedOutputs: [
          'REST Endpoint & Status Code Contract',
          'Validated JSON CRUD API Server',
          'Tested Happy & Error Request Collection'
        ],
        quizzes: [
          { q: 'Which HTTP status code properly represents successfully creating a new resource via `POST /api/notes`?', opts: ['201 Created', '404 Not Found', '500 Internal Server Error', '301 Moved'], ans: 'A', exp: '201 signals a new resource was created successfully.', hint: '2xx resource creation.', lvl: 'Beginner' },
          { q: 'What is the distinction between `401 Unauthorized` and `403 Forbidden`?', opts: ['401 means missing/invalid login identity; 403 means authenticated user lacks role permission', '403 means offline Wi-Fi', '401 means server crashed', 'Both are identical'], ans: 'A', exp: '401 = Unauthenticated; 403 = Authenticated but unauthorized for this action.', hint: 'Identity vs Permission.', lvl: 'Beginner' },
          { q: 'Why must a data-deleting route NEVER use `GET /api/deleteStudent?id=9`?', opts: ['`GET` must stay safe and read-only; browser prefetches or web crawlers triggering `GET` would delete data!', 'GET cannot pass IDs', 'GET runs only on Sundays', 'DELETE is slower'], ans: 'A', exp: 'HTTP `GET` is defined as safe/read-only without side effects.', hint: 'Safe read-only GET rule.', lvl: 'Beginner' },
          { q: 'Why implement `?limit=20&page=1` Pagination on `GET /api/orders` from Day 1?', opts: ['Prevents huge 500,000-row payloads from crashing database memory, network bandwidth, and client browsers', 'Removes SQL tables', 'Hides old orders permanently', 'Disables JSON'], ans: 'A', exp: 'Bounded page sizes keep latency predictable as tables scale.', hint: 'Scale safety.', lvl: 'Intermediate' },
          { q: 'When a client submits invalid email or missing `title` in a `POST` JSON body, what status code fits?', opts: ['200 OK', '400 Bad Request (with clear validation error message)', '503 Service Unavailable', '204 No Content'], ans: 'B', exp: '400 Bad Request clearly indicates invalid client input.', hint: 'Client input validation failure.', lvl: 'Intermediate' },
          { q: 'Why sanitize API `500` error responses rather than sending raw SQL stack traces (`SELECT * FROM ...`) to browsers?', opts: ['Exposing internal DB schemas and stack paths gives attackers blueprint info and looks broken to users', 'Stacks are too short', 'JSON forbids strings', 'Browsers crash on text'], ans: 'A', exp: 'Log detailed errors privately on the server; return safe generic messages to clients.', hint: 'Never leak internal stack traces.', lvl: 'Intermediate' },
          { q: 'What causes a browser CORS (`Access-Control-Allow-Origin`) error during local development?', opts: ['Frontend on `localhost:5173` calls an API on `localhost:4000` without server CORS permission headers', 'Wi-Fi turned off', 'SQL syntax bug', 'CSS missing'], ans: 'A', exp: 'Browsers enforce Same-Origin Policy unless backend explicitly sends allowed CORS headers.', hint: 'Cross-origin browser policy.', lvl: 'Advanced' },
          { q: 'Which HTTP method best fits partially updating ONLY a user’s `phone` without resending the whole user object?', opts: ['`PATCH /api/users/42`', '`GET /api/users/42`', '`HEAD`', '`OPTIONS`'], ans: 'A', exp: '`PATCH` represents partial field updates whereas `PUT` replaces the entire resource.', hint: 'Partial update verb.', lvl: 'Advanced' },
          { q: 'Why store JWT/session secret keys on the backend `process.env` rather than hardcoding them in frontend React code?', opts: ['Any secret bundled in frontend JS is publicly readable in Browser DevTools by any visitor', 'Frontend JS has no variables', 'Browsers delete `.env`', 'CSS blocks secrets'], ans: 'A', exp: 'Frontend code ships to user browsers; private secrets strictly belong server-side.', hint: 'Browser DevTools exposure.', lvl: 'Advanced' }
        ]
      })
    ]
  }
];
