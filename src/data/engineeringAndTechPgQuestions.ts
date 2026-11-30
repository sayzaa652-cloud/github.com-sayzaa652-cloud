import { RawMCQ } from './degreeDiplomaQuestionsPart1';

/**
 * 1. Technical Computing & Engineering Programming/DSA/OOP Bank (24 Code & Systems MCQs)
 * Covers: Python, C, C++, Java, Programming Logic, DSA, SQL/Databases, OOP,
 * Computer Networks, Operating Systems — with output prediction, debugging & algorithmic reasoning.
 */
export const TECH_PROGRAMMING_DSA_BANK: RawMCQ[] = [
  {
    id: 'tech_py_1',
    topic: 'Python Programming',
    question:
      'What is the output of the following Python snippet?\n`def add_item(x, bucket=[]):\n    bucket.append(x)\n    return bucket\nprint(add_item(1), add_item(2))`',
    options: ['[1, 2] [1, 2]', '[1] [2]', '[1] [1, 2]', 'TypeError: mutable default'],
    explanation:
      'Python evaluates default mutable arguments once at function definition time, so both calls mutate and return the exact same list object `[1, 2]`.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_py_2',
    topic: 'Python Programming',
    question:
      'What does the following Python list comprehension produce?\n`nums = [1, 2, 3, 4]\nres = [x * x for x in nums if x % 2 == 0]`\nFollowed by `sum(res)`:',
    options: ['20', '30', '10', '16'],
    explanation: 'Even numbers in `nums` are 2 and 4; squares are [4, 16]; `sum([4, 16]) = 20`.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_c_1',
    topic: 'C Programming & Memory',
    question:
      'What does this C code print?\n`int a[] = {10, 20, 30, 40};\nint *p = a + 1;\nprintf("%d", *(p + 2) - *p);`',
    options: ['20', '30', '10', 'Undefined compile error'],
    explanation: '`p` points to `a[1]` (20). `p + 2` points to `a[3]` (40). `40 - 20 = 20`.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_c_2',
    topic: 'C Debugging & Memory Safety',
    question:
      'A C function allocates `char *buf = malloc(16);`, returns `buf` to caller, and caller calls `free(buf);` twice consecutively without setting `buf = NULL`. What critical defect occurs?',
    options: [
      'Double-free undefined behavior corrupting heap metadata / security vulnerability',
      'Automatic garbage collection cleans the pointer safely',
      'Static compile-time type mismatch',
      'Stack overflow on literal string size'
    ],
    explanation: 'Freeing an already-freed heap address corrupts allocator free-lists (CWE-415 double free).',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_cpp_1',
    topic: 'C++ & OOP',
    question:
      'In C++, Base has a non-virtual destructor `~Base()` and Derived allocates a raw dynamic array freed inside `~Derived()`. Deleting `Base *ptr = new Derived(); delete ptr;` causes:',
    options: [
      'Undefined behavior / memory leak because only `~Base()` executes, skipping `~Derived()`',
      'Automatic polymorphic dispatch calling `~Derived()` first',
      'Compile-time error refusing pointer assignment',
      'Stack memory deallocation of Derived twice'
    ],
    explanation: 'Polymorphic base classes deleted via base pointers must declare a `virtual` destructor so derived destructors run.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_java_1',
    topic: 'Java & OOP',
    question:
      'What happens in Java when you run:\n`String a = new String("AI");\nString b = new String("AI");\nSystem.out.println((a == b) + " " + a.equals(b));`',
    options: ['false true', 'true true', 'false false', 'true false'],
    explanation: '`==` checks object reference identity (distinct heap objects -> false), whereas `.equals()` compares string character content (true).',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_java_2',
    topic: 'Object-Oriented Programming',
    question:
      'Which OOP mechanism resolves an overridden method call at RUNTIME based on the actual object instance rather than the declared reference variable type?',
    options: [
      'Dynamic Method Dispatch (Runtime Polymorphism)',
      'Compile-time Method Overloading',
      'Static Operator Precedence',
      'Constructor Encapsulation'
    ],
    explanation: 'Dynamic dispatch inspects the concrete runtime vtable/class to invoke the overridden implementation.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_dsa_1',
    topic: 'Data Structures & Algorithms',
    question:
      'Given sorted array of `n = 1,024` distinct integers, how many maximum loop iterations does Binary Search perform in the worst case?',
    options: ['10–11 comparisons (⌈log₂(1024)⌉ + 1)', '512 comparisons', '1,024 comparisons', '32 comparisons'],
    explanation: 'Binary search halves the search range each step: log₂(1,024) = 10, so worst-case comparisons are O(log n) ≈ 11.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'tech_dsa_2',
    topic: 'Data Structures & Algorithms',
    question:
      'You must find the shortest unweighted path (fewest hops) from node `S` to target `T` in a large sparse graph. Which traversal guarantees finding `T` in minimum hops first?',
    options: [
      'Breadth-First Search (BFS) using a Queue',
      'Depth-First Search (DFS) using recursion',
      'Post-order binary tree traversal',
      'Bubble sort on adjacency weights'
    ],
    explanation: 'BFS explores vertices level-by-level by hop distance from source `S`, guaranteeing the first reach to `T` is shortest.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_dsa_3',
    topic: 'Data Structures & Algorithms',
    question:
      'What is the worst-case time complexity of Quicksort when the pivot chosen is consistently the smallest element on an already-sorted array of size n, and how do practitioners prevent it?',
    options: [
      'O(n²); prevented by randomized pivot selection or median-of-three pivoting',
      'O(n log n); prevented by disabling recursion',
      'O(n); prevented by using a single pointer',
      'O(1); prevented by array reversal'
    ],
    explanation: 'Highly unbalanced 0 vs (n−1) partitions degrade Quicksort to O(n²); randomized pivots give expected O(n log n).',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_dsa_4',
    topic: 'Programming Logic & Debugging',
    question:
      'A function reverses a singly linked list `head` iteratively using `prev = null, curr = head`. Inside the loop:\n`curr.next = prev; prev = curr; curr = curr.next;`\nWhy does this bug lose the rest of the list after node 1?',
    options: [
      '`curr.next` was overwritten with `prev` BEFORE saving `nextNode = curr.next`, so `curr = curr.next` jumps backward to `prev` instead of advancing',
      'Singly linked lists cannot point `prev` to `null`',
      '`prev = curr` creates an infinite heap allocation',
      'Linked lists must be sorted before reversal'
    ],
    explanation: 'You must save `nextTemp = curr.next` before mutating `curr.next = prev`.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_sql_1',
    topic: 'SQL & Databases',
    question:
      'Table `Customers(id)` has 100 rows; Table `Orders(id, cust_id)` has 20 orders placed by 15 distinct customers. How many rows does `SELECT * FROM Customers LEFT JOIN Orders ON Customers.id = Orders.cust_id` return?',
    options: ['105 rows', '100 rows', '20 rows', '15 rows'],
    explanation:
      '15 customers with 20 orders produce 20 matched rows; the remaining 85 customers with no orders appear once each with NULL order columns: 20 + 85 = 105.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'tech_sql_2',
    topic: 'SQL & Databases',
    question:
      'Why does adding a B-Tree index on `Orders(customer_id, created_at)` speed up `WHERE customer_id = 42 ORDER BY created_at DESC`, yet NOT help `WHERE YEAR(created_at) = 2026` alone?',
    options: [
      'Composite B-Trees obey the leftmost-prefix rule, and wrapping a column inside function `YEAR(...)` prevents direct index range lookup (non-SARGable)',
      'SQL B-Tree indexes work only on strings, never dates or integers',
      'Indexes double query execution time when ORDER BY is present',
      'SQL deletes indexes automatically on multi-column queries'
    ],
    explanation: 'Non-SARGable function calls bypass B-tree ordering, and `created_at` sits second in the composite index.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_sql_3',
    topic: 'SQL & Databases',
    question:
      'In database ACID properties, if a ₹5,000 bank transfer debits Account A and crashes before crediting Account B, which property ensures the debit rolls back cleanly?',
    options: ['Atomicity', 'Isolation', 'Normalization', 'Sharding'],
    explanation: 'Atomicity ("all or nothing") guarantees partial transactions roll back completely on failure.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_os_1',
    topic: 'Operating Systems',
    question:
      'Which 4 Coffman conditions MUST hold simultaneously for a resource Deadlock to occur among OS threads?',
    options: [
      'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait',
      'Paging, Swapping, Virtual Memory, Thrashing',
      'Round-Robin, Preemption, Multiprocessing, Spooling',
      'Atomicity, Consistency, Isolation, Durability'
    ],
    explanation: 'Breaking any single Coffman condition (e.g., strict lock ordering to break Circular Wait) prevents deadlock.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_os_2',
    topic: 'Operating Systems',
    question:
      'What causes severe "Thrashing" in a virtual-memory Operating System?',
    options: [
      'The sum of active processes’ working sets exceeds physical RAM frames, causing constant page faults and disk swapping instead of CPU execution',
      'CPU L1 cache hit rate reaches 99%',
      'Too few processes are loaded into RAM',
      'Disabling keyboard hardware interrupts'
    ],
    explanation: 'Excessive multiprogramming starves working sets of physical frames, collapsing CPU utilization.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_cn_1',
    topic: 'Computer Networks',
    question:
      'Why does real-time video/voice streaming typically prefer UDP over TCP despite UDP lacking built-in packet retransmission?',
    options: [
      'UDP avoids head-of-line blocking, handshake overhead, and stale retransmission delays where late frames are useless anyway',
      'UDP guarantees 100% lossless in-order packet arrival at zero bandwidth',
      'TCP cannot run over Wi-Fi networks',
      'UDP packets bypass IP addresses'
    ],
    explanation: 'Low jitter and real-time freshness beat delayed retransmission of expired audio/video frames.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_cn_2',
    topic: 'Computer Networks',
    question:
      'An IPv4 subnet mask is `255.255.255.192` (/26). How many usable host IP addresses are available inside this subnet?',
    options: ['62 usable hosts', '64 usable hosts', '126 usable hosts', '30 usable hosts'],
    explanation: '32 − 26 = 6 host bits => 2⁶ = 64 addresses. Subtracting network ID and broadcast ID leaves 64 − 2 = 62 usable hosts.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'tech_dsa_5',
    topic: 'Data Structures & Algorithms',
    question:
      'A Hash Table of capacity 10 uses open addressing or chaining, currently holds 999,990 elements at load factor 99.999, and never resizes. What happens to lookup time?',
    options: [
      'Lookup degrades from O(1) toward O(n) due to severe hash collisions',
      'Lookup remains strictly O(1) regardless of collisions',
      'Lookup improves to O(log log n)',
      'Memory shrinks to zero'
    ],
    explanation: 'Maintaining O(1) expected lookup requires dynamic rehashing when load factor exceeds threshold (e.g., 0.75).',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_logic_1',
    topic: 'Programming Logic',
    question:
      'Trace this recursive pseudocode:\n`f(n): if n <= 1 return 1; return f(n-1) + f(n-2);`\nWhat is the value returned by `f(5)`?',
    options: ['8', '5', '13', '3'],
    explanation: 'f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5, f(5) = f(4)+f(3) = 5+3 = 8.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_oop_2',
    topic: 'Object-Oriented Design',
    question:
      'Why does the Dependency Inversion Principle (the "D" in SOLID) advise high-level services to depend on abstractions/interfaces (e.g. `PaymentGateway`) rather than concrete classes (`StripeClient`)?',
    options: [
      'It decouples core business logic from vendor implementations, making unit mocking and provider swapping trivial without modifying core rules',
      'It forces every class to contain static global mutable state',
      'It prevents unit testing via dependency injection',
      'It merges SQL databases directly inside UI buttons'
    ],
    explanation: 'Programming to interfaces decouples high-level policy from low-level I/O adapters.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_cn_3',
    topic: 'Computer Networks & Security',
    question:
      'During an HTTPS TLS 1.3 handshake, why does the browser verify the server’s X.509 digital certificate before exchanging symmetric session keys?',
    options: [
      'To authenticate the server’s domain identity via a trusted Certificate Authority (CA) chain and block Man-in-the-Middle impersonation',
      'To compress HTML CSS files with GZIP',
      'To convert HTTP requests into FTP transfers',
      'To store browser cookies permanently inside DNS servers'
    ],
    explanation: 'Asymmetric CA-signed certificates prove server identity while ephemeral Diffie-Hellman (ECDHE) establishes forward-secret session keys.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_os_3',
    topic: 'Operating Systems & Concurrency',
    question:
      'If two threads concurrently execute `balance = balance + 100` without mutex/atomic synchronization, why might the final balance be +100 instead of +200?',
    options: [
      'Race condition: both threads read the old value before either writes back, causing a lost update',
      'Deadlock freezes CPU cores before reading memory',
      'Compiler deletes integer addition instructions randomly',
      'RAM automatically zeroes non-locked registers'
    ],
    explanation: 'Non-atomic read-modify-write interleaving creates lost updates unless guarded by mutexes or CAS atomics.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'tech_py_3',
    topic: 'Python & Time Complexity',
    question:
      'In Python, checking `x in collection` inside a loop of 100,000 items is dramatically faster when `collection` is a `set` rather than a `list` because:',
    options: [
      '`set` membership uses hash-table lookup O(1) average, whereas `list` performs linear scan O(n)',
      '`set` sorts elements alphabetically on every read',
      '`list` stores elements on SSD disk while `set` uses GPU',
      '`set` ignores duplicate memory bytes automatically'
    ],
    explanation: 'O(n²) total loop time with `list` drops to O(n) total with `set` hashing.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  }
];

/**
 * 2. Core Engineering Branches (ECE, EEE, Mechanical, Civil, Chemical/Biotech) — 24 Branch-Level MCQs
 * Tagged by topic so branch selection prioritizes relevant core subjects cleanly!
 */
export const TECH_CORE_ENGG_BRANCH_BANK: RawMCQ[] = [
  // ECE / EEE (8)
  {
    id: 'engg_ec_1',
    topic: 'Digital Electronics & Logic',
    question:
      'What is the Nyquist minimum sampling rate required to reconstruct an analog sensor signal containing frequency components up to 4.5 kHz without aliasing?',
    options: ['9.0 kHz (strictly > 2 × f_max)', '4.5 kHz', '2.25 kHz', '18.0 kHz minimum only'],
    explanation: 'Nyquist-Shannon sampling theorem requires f_s ≥ 2·f_max = 2 × 4.5 kHz = 9.0 kHz.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ec_2',
    topic: 'Semiconductors & Op-Amps',
    question:
      'An ideal inverting operational amplifier uses input resistor R_in = 10 kΩ and feedback resistor R_f = 47 kΩ. What is the closed-loop voltage gain A_v?',
    options: ['−4.7', '+4.7', '−5.7', '+0.21'],
    explanation: 'Inverting op-amp gain A_v = −R_f / R_in = −47 / 10 = −4.7.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'engg_ec_3',
    topic: 'VLSI & Digital Timing',
    question:
      'In synchronous digital VLSI design, a "Setup Time Violation" at a flip-flop occurs when:',
    options: [
      'Combinational logic delay + clock skew causes data input to change too close to the active capturing clock edge',
      'Power supply current drops to zero during sleep mode',
      'Clock frequency is slowed down by half',
      'Flip-flop Q output connects to an LED'
    ],
    explanation: 'Data must stabilize at least T_setup before the clock edge; reducing critical-path logic delay or lowering f_clk resolves it.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ee_1',
    topic: 'Electrical Machines & Power',
    question:
      'A 4-pole, 50 Hz 3-phase induction motor runs at full-load rotor speed of 1,440 RPM. What is its synchronous speed and percentage slip?',
    options: ['1,500 RPM; 4% slip', '1,500 RPM; 6% slip', '3,000 RPM; 4% slip', '1,440 RPM; 0% slip'],
    explanation: 'Ns = 120f / P = (120 × 50) / 4 = 1,500 RPM. Slip = (1,500 − 1,440) / 1,500 = 60 / 1,500 = 4%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'engg_ee_2',
    topic: 'Control Systems',
    question:
      'In closed-loop feedback control, why does adding pure Integral (I) action to a Proportional (P) controller eliminate steady-state error for step inputs?',
    options: [
      'Integral action accumulates residual error over time, increasing controller output until steady-state error reaches zero (raises system Type by 1)',
      'Integral action multiplies system noise infinitely at high frequency',
      'It removes all physical sensor inertia',
      'It reduces phase margin to 180° automatically'
    ],
    explanation: 'An open-loop pole at the origin (1/s) drives Type-1 step steady-state error to zero.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ee_3',
    topic: 'Power Systems & Transmission',
    question:
      'Why is long-distance grid power stepped up to Ultra-High Voltage (e.g., 400 kV / 765 kV) before transmission?',
    options: [
      'For the same power P = √3·V·I·cosφ, stepping up V cuts current I proportionally and slashes I²R copper line losses by I²',
      'To double transformer core eddy losses',
      'Because copper resistance drops to zero at high voltage',
      'To eliminate AC frequency fluctuations'
    ],
    explanation: 'Raising voltage 10× lowers current 10× and slashes resistive I²R losses by 100×.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ec_4',
    topic: 'Signals & Fourier Analysis',
    question:
      'What does the Convolution Theorem state regarding linear time-invariant (LTI) filtering?',
    options: [
      'Convolution of input and impulse response in time domain equals pointwise multiplication of their spectra in frequency domain',
      'Time-domain addition turns into frequency division',
      'Only non-linear circuits obey frequency superposition',
      'Phase shift is always zero for causal IIR filters'
    ],
    explanation: 'y(t) = x(t)*h(t) <=> Y(f) = X(f)·H(f), enabling fast FFT-based filtering and frequency response design.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ee_4',
    topic: 'Power Electronics',
    question:
      'In a DC-DC Buck Converter operating in continuous conduction mode at Duty Cycle D = 0.25 with 24 V input, what is the ideal steady-state output voltage?',
    options: ['6 V', '96 V', '18 V', '12 V'],
    explanation: 'For an ideal buck converter, V_out = D × V_in = 0.25 × 24 = 6 V.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },

  // Mechanical (8)
  {
    id: 'engg_me_1',
    topic: 'Thermodynamics & Heat Engines',
    question:
      'A Carnot heat engine operates between a source at 627°C (900 K) and a sink at 27°C (300 K). What is its maximum theoretical thermal efficiency?',
    options: ['66.7%', '95.7%', '33.3%', '50.0%'],
    explanation: 'η_Carnot = 1 − (T_low / T_high) using Kelvin: 1 − (300 / 900) = 2/3 = 66.7%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'engg_me_2',
    topic: 'Strength of Materials',
    question:
      'A simply supported steel beam of length L carries a central point load P. Where does the maximum bending moment occur, and what is its magnitude?',
    options: [
      'At midspan (L/2), equal to P·L / 4',
      'At both supports, equal to P·L / 2',
      'At quarter span, equal to P·L / 8',
      'Zero everywhere due to symmetry'
    ],
    explanation: 'Support reactions = P/2 each; bending moment at center = (P/2) × (L/2) = P·L / 4.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'engg_me_3',
    topic: 'Fluid Mechanics',
    question:
      'In dimensionless pipe-flow analysis, what does a Reynolds Number (Re = ρVD / μ) below 2,100 indicate for circular pipe flow?',
    options: [
      'Laminar flow dominated by viscous forces',
      'Fully developed supersonic compressible shock flow',
      'High-turbulence cavitation',
      'Zero wall shear stress'
    ],
    explanation: 'Below Re ≈ 2,100, viscous damping keeps fluid streamlines smooth and laminar.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_me_4',
    topic: 'Heat Transfer',
    question:
      'Why do electronic heat sinks and motorcycle engine cylinders use multiple thin aluminum fins?',
    options: [
      'To expand convective surface area `A` dramatically where heat transfer Q = h·A·ΔT is limited by air convection coefficient `h`',
      'To trap stagnant air pockets preventing cooling',
      'To double thermal conductivity of ambient air',
      'To convert radiation purely into acoustic vibration'
    ],
    explanation: 'Extending surface area lowers overall thermal resistance on the low-h air side.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_me_5',
    topic: 'Manufacturing & Tolerance',
    question:
      'Why must brittle cast iron machine beds be dampened and machined under compressive loads rather than high tensile impact?',
    options: [
      'Gray cast iron has high compressive strength and graphite-flake vibration damping, yet low tensile ductility',
      'Cast iron melts at room temperature under tension',
      'Graphite makes cast iron lighter than aluminum',
      'Cast iron cannot be milled or ground'
    ],
    explanation: 'Flake graphite absorbs machine chatter effectively while acting as micro-notches under tension.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },

  // Civil & Chemical (5)
  {
    id: 'engg_ce_1',
    topic: 'Reinforced Concrete & Structural Design',
    question:
      'In Reinforced Cement Concrete (RCC) beams under sagging bending moment, why is steel rebar placed primarily near the BOTTOM tension face?',
    options: [
      'Concrete is strong in compression yet very weak (~10% strength) in tension, so ductile steel carries tensile flexural stress',
      'Steel rebar prevents concrete from hardening too fast',
      'To increase dead weight of the beam intentionally',
      'Steel resists compressive fire loads better than concrete'
    ],
    explanation: 'Composite RCC pairs concrete’s compressive economy with steel’s high tensile yield strength.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ce_2',
    topic: 'Geotechnical Engineering',
    question:
      'According to Terzaghi’s Effective Stress Principle (σ′ = σ − u) in saturated clay foundation soils, why does rapid building loading before pore water drains risk shear failure?',
    options: [
      'Excess pore-water pressure `u` rises temporarily, reducing effective inter-particle stress σ′ and soil shear strength',
      'Clay turns instantly into solid bedrock',
      'Water carries high shear friction between sand grains',
      'Total weight σ drops to zero'
    ],
    explanation: 'Water carries zero shear stress; shear strength depends on effective grain-to-grain contact stress σ′.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ce_3',
    topic: 'Environmental & Sanitary Engineering',
    question:
      'What does a high 5-day Biochemical Oxygen Demand (BOD₅) in municipal river water indicate?',
    options: [
      'Heavy biodegradable organic pollution consuming dissolved oxygen via aerobic microbes, threatening aquatic life',
      'Excessive dissolved pure oxygen levels ideal for trout',
      'Zero microbial or organic presence',
      'Pure distilled rainwater quality'
    ],
    explanation: 'High BOD depletes dissolved oxygen rapidly as microbes oxidize sewage/organic waste.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ch_1',
    topic: 'Chemical Reaction Engineering',
    question:
      'For a positive-order irreversible isothermal reaction (r = k·C_A^n, n > 0), why does a Plug Flow Reactor (PFR) require SMALLER reactor volume than a single CSTR for the same conversion?',
    options: [
      'In a PFR, reactant concentration starts high and drops gradually along length, giving higher average reaction rate than a CSTR held at low exit concentration',
      'CSTR operates at absolute zero temperature',
      'PFR multiplies catalyst mass mathematically',
      'CSTR always gives higher conversion per unit volume for positive orders'
    ],
    explanation: 'Because rate increases with concentration, maintaining higher upstream concentration in PFR minimizes required V/F_A0.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'engg_ch_2',
    topic: 'Mass Transfer & Distillation',
    question:
      'In binary fractional distillation, increasing the Reflux Ratio (L/D) above the minimum reflux ratio:',
    options: [
      'Reduces the required number of theoretical equilibrium trays while increasing condenser/reboiler steam energy duty',
      'Increases required trays to infinity',
      'Eliminates separation of volatile components',
      'Lowers liquid downcomer flow to zero'
    ],
    explanation: 'Higher reflux trades higher reboiler/condenser operating cost for fewer capital column stages.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  }
];

/**
 * 3. MCA & M.Tech Postgraduate Computing / AI / Systems Bank (20 PG-level MCQs)
 */
export const MCA_MTECH_ADVANCED_BANK: RawMCQ[] = [
  {
    id: 'pg_cs_1',
    topic: 'Distributed Systems & Consensus',
    question:
      'According to Eric Brewer’s CAP Theorem, during a network Partition (P) between distributed database replicas, a system architect must choose between:',
    options: [
      'Linearizable Consistency (reject/stall stale reads or writes on minority partition) vs Availability (serve potentially stale responses)',
      'SQL Joins vs JSON Serialization',
      'Encryption vs Compression',
      'CPU Multi-threading vs SSD RAID'
    ],
    explanation: 'Network partitions are unavoidable in distributed systems, forcing explicit CP vs AP trade-offs.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_2',
    topic: 'Machine Learning & Regularization',
    question:
      'Comparing L1 (Lasso) vs L2 (Ridge) regularization in high-dimensional linear models, why does L1 naturally perform feature selection?',
    options: [
      'The diamond-shaped L1 constraint geometry encourages sparse solutions where irrelevant feature weights shrink cleanly to exact zero',
      'L1 doubles all feature weights above 1.0',
      'L2 sets 90% of weights to exact zero',
      'L1 ignores training labels completely'
    ],
    explanation: 'L1 penalty |w| has non-differentiable corners along coordinate axes, driving weak coefficients to 0.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_3',
    topic: 'Deep Learning & Transformers',
    question:
      'In Transformer self-attention, why is the dot product `Q · K^T` divided by `√d_k` before applying Softmax?',
    options: [
      'To prevent large dot-product magnitudes for high `d_k` from pushing Softmax into near-zero gradient saturation regions',
      'To make attention weights negative',
      'To convert GPU float32 weights into integers',
      'To remove positional encoding necessity'
    ],
    explanation: 'Scaling by `1/√d_k` keeps variance ≈ 1 so Softmax gradients remain healthy during backpropagation.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_4',
    topic: 'Algorithms & Dynamic Programming',
    question:
      'What two structural properties must an optimization problem exhibit to be solved accurately via Dynamic Programming (memoization/tabulation)?',
    options: [
      'Optimal Substructure and Overlapping Subproblems',
      'Greedy Monotonicity and Zero Cycles',
      'O(1) Space and Non-determinism',
      'Linear Independence and Prime Weights'
    ],
    explanation: 'DP caches solutions to repeated subproblems whose optimal answers combine into global optimality.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'pg_cs_5',
    topic: 'Database Internals & Concurrency',
    question:
      'How does Multi-Version Concurrency Control (MVCC) in PostgreSQL allow `SELECT` readers to run concurrently with `UPDATE` writers without blocking?',
    options: [
      'Readers inspect consistent snapshot tuple versions matching their transaction ID rather than locking live rows against writers',
      'PostgreSQL disables transaction durability during reads',
      'All writes wait overnight in batch queues',
      'MVCC stores the entire database in browser cookies'
    ],
    explanation: 'Snapshot isolation ("readers don’t block writers, writers don’t block readers") maximizes OLTP throughput.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_6',
    topic: 'Cloud Architecture & Microservices',
    question:
      'Why is the "Circuit Breaker" pattern critical when Service A makes synchronous HTTP calls to a slow, failing downstream Service B?',
    options: [
      'It fails fast after repeated errors instead of exhausting Service A’s thread pool waiting on timeouts and triggering cascading outages',
      'It automatically reboots customer Wi-Fi routers',
      'It bypasses TLS authentication checks',
      'It triples retry loops infinitely'
    ],
    explanation: 'Circuit breakers protect upstream thread/connection pools and enable graceful fallback degradation.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_7',
    topic: 'Compilers & Automata',
    question:
      'Which Chomsky hierarchy language class can be recognized by a Deterministic Finite Automaton (DFA) using fixed O(1) memory, and why can’t it recognize balanced nested parentheses `a^n b^n`?',
    options: [
      'Regular languages; DFAs lack an unbounded stack/memory to count arbitrary nesting depth `n` (requires Context-Free Pushdown Automaton)',
      'Turing-complete languages; DFAs refuse ASCII brackets',
      'Context-sensitive languages; DFAs only accept binary',
      'Recursive languages; DFAs run too slowly'
    ],
    explanation: 'By the Pumping Lemma, finite states cannot count unbounded `n`, separating Regular from Context-Free languages.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_8',
    topic: 'Cybersecurity & Cryptography',
    question:
      'Why should backend authentication servers store `Argon2id` or `bcrypt` salted hashes of user passwords rather than fast `SHA-256` unsalted digests?',
    options: [
      'Salting defeats precomputed rainbow tables while memory-hard/work-factor KDFs make brute-force GPU cracking exponentially expensive',
      'SHA-256 is reversible mathematically like Base64',
      'Argon2id automatically decrypts lost passwords cleanly',
      'Bcrypt eliminates HTTPS certificates'
    ],
    explanation: 'General-purpose hashes run billions/sec on GPUs; salted slow KDFs resist offline cracking.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_9',
    topic: 'Software Engineering & Testing',
    question:
      'What does "Idempotency" guarantee in a payment or order-creation REST API (`POST /payments` with `Idempotency-Key`)?',
    options: [
      'Safely retrying an identical request after a network timeout produces the same final state without charging the customer twice',
      'Every retry charges an extra 1% fee',
      'APIs execute only once per calendar month globally',
      'Response JSON omits HTTP status codes'
    ],
    explanation: 'Idempotent endpoints let clients retry safely under unreliable network failures.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'pg_cs_10',
    topic: 'Graph Algorithms & Complexity',
    question:
      'Why does Dijkstra’s shortest-path algorithm fail when a directed graph contains negative edge weights, whereas Bellman-Ford succeeds (absent negative cycles)?',
    options: [
      'Dijkstra greedily finalizes settled distances assuming future paths can only add non-negative weight; Bellman-Ford relaxes all edges |V|−1 passes',
      'Dijkstra uses recursion depth > 1,000',
      'Bellman-Ford ignores directed edges',
      'Dijkstra works only on unweighted trees'
    ],
    explanation: 'A later negative edge can create a cheaper path into an already-settled vertex, breaking Dijkstra’s greedy invariant.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  }
];
