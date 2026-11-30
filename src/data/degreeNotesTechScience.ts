import { DegreeTopicInput, DegreeTopicRecord, hydrateDegreeTopics } from './degreeTypes';

const TECH_SCIENCE_INPUTS: DegreeTopicInput[] = [
  {
    id: 'ts_dsa_complexity',
    title: 'Data Structures, Algorithms & Big-O Complexity',
    subjectName: 'Data Structures & Algorithms',
    semesterHint: 'Semester 2–3 (Year 1–2)',
    domain: 'cs_tech',
    tags: ['bca', 'cse', 'it', 'software', 'computer science', 'mpcs', 'mscs', 'web', 'mobile', 'gaming', 'btech', 'bsc'],
    introduction: 'Data Structures organize data in memory cleanly, while Algorithms define step-by-step logic to search, sort, and process that data fast.',
    beginnerExplanation: 'Think of organizing clothes in your cupboard. If clothes sit in a messy heap (unsorted array), finding one shirt takes forever—O(n). If shirts are arranged alphabetically on hangers (sorted array / Binary Search), you jump straight to the middle and find it in seconds—O(log n). Choosing the right structure makes apps responsive even with millions of users.',
    definitions: [
      { term: 'Array vs Linked List', meaning: 'Arrays store items in continuous memory boxes for instant O(1) index access; Linked Lists connect nodes with pointers for flexible insertion/deletion.' },
      { term: 'Stack (LIFO) & Queue (FIFO)', meaning: 'Stack pops the Last-In First-Out item (like browser Back button); Queue removes the First-In First-Out item (like ticket counter).' },
      { term: 'Big-O Notation', meaning: 'Standard notation describing worst-case growth of time or memory as input size n grows very large.' },
      { term: 'Hash Table', meaning: 'Key-value structure using a hash function to achieve O(1) average lookup speed.' }
    ],
    mainConcepts: [
      {
        title: 'Linear vs Non-Linear Data Structures',
        summary: 'Picking the right memory layout for the job.',
        keyPoints: [
          'Linear: Arrays, Linked Lists, Stacks, Queues (one sequence).',
          'Hierarchical & Networked: Binary Search Trees (BST), Heaps (priority queues), Graphs (maps & social networks).'
        ]
      },
      {
        title: 'Searching & Sorting Efficiency',
        summary: 'Comparing basic vs divide-and-conquer algorithms.',
        keyPoints: [
          'Linear Search: O(n) works on any list; Binary Search: O(log n) requires sorted data.',
          'Bubble / Insertion Sort: O(n²) simple for tiny lists.',
          'Merge Sort / Quick Sort: O(n log n) fast industry-standard sorting.'
        ]
      },
      {
        title: 'Space-Time Tradeoff & Recursion',
        summary: 'Using call stack or extra memory to write clean fast logic.',
        keyPoints: [
          'Recursion breaks a problem into smaller copies until reaching a Base Case.',
          'Dynamic Programming saves overlapping subproblem answers (Memoization) to turn exponential runtime into polynomial.'
        ]
      }
    ],
    stepByStep: [
      'Check what operations happen most often: fast lookups (Hash Table), ordered range search (BST), or priority max/min (Heap).',
      'Trace algorithm loops carefully: single loop over n elements -> O(n); nested loops -> O(n²); halving search space -> O(log n).',
      'Always verify edge cases: empty input, single element, duplicates, and worst-case sorted input.'
    ],
    formulas: [
      {
        label: 'Binary Search Comparisons (Worst Case)',
        expression: 'T(n) = O(log2 n)  |  Max Steps ≈ ⌈log2(n + 1)⌉',
        explanation: 'Every comparison cuts remaining search space in half.'
      },
      {
        label: 'Merge Sort Time Complexity',
        expression: 'T(n) = 2T(n/2) + O(n) = O(n log n)',
        explanation: 'Splits array in half recursively and merges sorted halves in linear time.'
      }
    ],
    solvedExamples: [
      {
        title: 'Binary Search Trace on Sorted Array',
        problemOrScenario: 'Find target 34 inside sorted array [5, 12, 19, 25, 34, 48, 60] (7 elements, indices 0..6).',
        steps: [
          'Step 1: low = 0, high = 6 -> mid = floor((0+6)/2) = 3 -> arr[3] = 25. Since 34 > 25, set low = mid + 1 = 4.',
          'Step 2: low = 4, high = 6 -> mid = floor((4+6)/2) = 5 -> arr[5] = 48. Since 34 < 48, set high = mid - 1 = 4.',
          'Step 3: low = 4, high = 4 -> mid = 4 -> arr[4] = 34. Target found!'
        ],
        solution: 'Found target 34 at index 4 in only 3 comparisons (instead of 5 with linear search).'
      }
    ],
    realLifeApplications: [
      'Google Maps shortest route planning uses Graph algorithms (Dijkstra / A*).',
      'Database indexes rely on B-Trees and Hash Tables to answer queries in milliseconds.',
      'Undo/Redo in MS Word and Photoshop uses two Stacks.'
    ],
    keyTakeaways: [
      'Stack = LIFO; Queue = FIFO; Hash Map = O(1) average key lookup.',
      'Binary Search achieves O(log n) ONLY when input data is sorted.',
      'Merge Sort guarantees O(n log n) even in the worst case.'
    ],
    quiz: [
      {
        id: 'ts_dsa_q1',
        question: 'Which data structure follows Last-In First-Out (LIFO) order?',
        options: ['Queue', 'Stack', 'Binary Tree', 'Linked List'],
        correctIndex: 1,
        explanation: 'A Stack pushes and pops elements from the top, making the last item added the first removed (LIFO).'
      },
      {
        id: 'ts_dsa_q2',
        question: 'What is the worst-case time complexity of Binary Search on a sorted array of n items?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 1,
        explanation: 'Binary Search halves the search range every step, taking O(log n) time.'
      },
      {
        id: 'ts_dsa_q3',
        question: 'Which sorting algorithm guarantees O(n log n) worst-case time complexity?',
        options: ['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Insertion Sort'],
        correctIndex: 2,
        explanation: 'Merge Sort always divides the array in half and merges cleanly in O(n log n) time.'
      },
      {
        id: 'ts_dsa_q4',
        question: 'Which data structure is ideal for BFS (Breadth-First Search) traversal in a graph?',
        options: ['Stack', 'Queue', 'Min-Heap only', 'Hash Set only'],
        correctIndex: 1,
        explanation: 'BFS visits nodes level by level using a FIFO Queue.'
      },
      {
        id: 'ts_dsa_q5',
        question: 'Average-case lookup time for a well-designed Hash Table is:',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 0,
        explanation: 'Hash functions compute the memory bucket directly in constant O(1) average time.'
      }
    ]
  },
  {
    id: 'ts_dbms_sql_normalization',
    title: 'Database Management Systems (DBMS), SQL & Normalization (1NF–3NF)',
    subjectName: 'Database Management Systems',
    semesterHint: 'Semester 3–4 (Year 2)',
    domain: 'cs_tech',
    tags: ['bca', 'dbms', 'sql', 'cse', 'it', 'data science', 'cloud', 'web', 'bsc', 'btech', 'computer applications'],
    introduction: 'A Relational DBMS stores structured records cleanly across linked tables without duplicate clutter and guarantees safe transactions.',
    beginnerExplanation: 'Imagine storing student college records in one giant messy Excel sheet: every time a student takes 5 subjects, you repeat their phone number and home address 5 times! If they move houses, updating one row and forgetting another causes corrupted data. DBMS Normalization splits Students and Subjects into separate linked tables connected by Primary and Foreign Keys.',
    definitions: [
      { term: 'Primary Key (PK)', meaning: 'A column (or combination) that uniquely identifies every row in a table and cannot be NULL.' },
      { term: 'Foreign Key (FK)', meaning: 'A column in one table referencing the Primary Key of another table to link records safely.' },
      { term: 'Normalization', meaning: 'Organizing tables into 1NF, 2NF, 3NF, and BCNF to eliminate duplicate data and update anomalies.' },
      { term: 'ACID Properties', meaning: 'Atomicity, Consistency, Isolation, Durability—rules keeping bank & ticket transactions reliable.' }
    ],
    mainConcepts: [
      {
        title: 'Normal Forms (1NF -> 2NF -> 3NF)',
        summary: 'Three progressive clean-up stages for relational database design.',
        keyPoints: [
          '1NF (First Normal Form): Atomic cells only—no comma-separated lists inside one cell.',
          '2NF: Already in 1NF + No Partial Dependency (every non-key column depends on the FULL Primary Key).',
          '3NF: Already in 2NF + No Transitive Dependency (non-key columns must not depend on other non-key columns).'
        ]
      },
      {
        title: 'Core SQL Query Commands',
        summary: 'DDL (structure), DML (data rows), and Joins.',
        keyPoints: [
          'SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY.',
          'INNER JOIN returns matching rows from both tables; LEFT JOIN keeps all left-table rows.'
        ]
      }
    ],
    stepByStep: [
      'List all data fields and choose a clean Primary Key (like Student_ID).',
      'Remove repeating multi-value groups into separate rows (1NF).',
      'If a table has a composite key (A+B), move columns depending only on A into a separate table (2NF).',
      'Move columns depending on another non-key attribute (e.g., Dept_Name -> Dept_HOD) into their own table (3NF).'
    ],
    formulas: [
      {
        label: 'SQL Query Logical Execution Order',
        expression: 'FROM / JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
        explanation: 'Knowing execution order explains why column aliases work in ORDER BY, not WHERE.'
      }
    ],
    solvedExamples: [
      {
        title: 'Normalizing an Unnormalized Student-Course Table to 3NF',
        problemOrScenario: 'Table Enrollment(StudentID, StudentName, DeptID, DeptLocation, CourseID, Grade) has composite PK (StudentID, CourseID). Normalize it to 3NF.',
        steps: [
          '1NF: Ensure single CourseID and Grade per row.',
          '2NF fix (Partial Dependency): StudentName & DeptID depend ONLY on StudentID, not CourseID -> split into Students(StudentID, StudentName, DeptID) and Grades(StudentID, CourseID, Grade).',
          '3NF fix (Transitive Dependency): DeptLocation depends on DeptID (non-key in Students) -> move to Departments(DeptID, DeptLocation).'
        ],
        solution: 'Clean 3NF design: Students(StudentID PK, StudentName, DeptID FK), Departments(DeptID PK, DeptLocation), Grades(StudentID+CourseID PK, Grade).'
      }
    ],
    realLifeApplications: [
      'IRCTC railway booking uses ACID transactions so two passengers never get assigned the exact same berth.',
      'UPI and banking ledgers run relational PostgreSQL/Oracle databases with strict Foreign Key constraints.',
      'E-commerce catalogs join Orders, Users, and Inventory tables millions of times per hour.'
    ],
    keyTakeaways: [
      'Primary Key = Unique + Not Null; Foreign Key enforces Referential Integrity.',
      '1NF = atomic values; 2NF = no partial dependency; 3NF = no transitive dependency.',
      'ACID guarantees all-or-nothing database transactions.'
    ],
    quiz: [
      {
        id: 'ts_db_q1',
        question: 'In ACID properties of database transactions, what does "A" stand for?',
        options: ['Availability', 'Atomicity', 'Authorization', 'Aggregation'],
        correctIndex: 1,
        explanation: 'Atomicity ensures a transaction executes completely ("all or nothing")—if one step fails, the entire transaction rolls back.'
      },
      {
        id: 'ts_db_q2',
        question: 'A table is in 1NF if:',
        options: [
          'It has zero Foreign Keys',
          'Every column stores atomic (indivisible) single values with no repeating groups',
          'It contains at least 3 indexes',
          'Every row has NULL values'
        ],
        correctIndex: 1,
        explanation: 'First Normal Form requires atomic single-valued attributes in every cell.'
      },
      {
        id: 'ts_db_q3',
        question: 'Which SQL keyword filters grouped aggregate results (like COUNT > 5) AFTER GROUP BY?',
        options: ['WHERE', 'HAVING', 'DISTINCT', 'ORDER BY'],
        correctIndex: 1,
        explanation: 'WHERE filters individual rows before grouping; HAVING filters groups after GROUP BY.'
      },
      {
        id: 'ts_db_q4',
        question: 'Removing transitive dependencies (non-key -> non-key) brings a 2NF table into:',
        options: ['0NF', '1NF', '3NF', 'Unnormalized form'],
        correctIndex: 2,
        explanation: 'Third Normal Form (3NF) eliminates transitive functional dependencies among non-key attributes.'
      },
      {
        id: 'ts_db_q5',
        question: 'Which constraint ensures a Foreign Key value matches an existing Primary Key in the parent table?',
        options: ['Referential Integrity', 'Entity Polymorphism', 'Horizontal Partitioning', 'Deadlock Prevention'],
        correctIndex: 0,
        explanation: 'Referential Integrity prevents orphan child records pointing to non-existent parent keys.'
      }
    ]
  },
  {
    id: 'ts_os_networks_cyber_cloud',
    title: 'Operating Systems, Computer Networks (OSI/TCP-IP), Cloud & Cybersecurity',
    subjectName: 'Systems, Networks & Security',
    semesterHint: 'Semester 4–5 (Year 2–3)',
    domain: 'cs_tech',
    tags: ['bca', 'cse', 'it', 'cybersecurity', 'cloud', 'networking', 'iot', 'blockchain', 'ece', 'btech', 'bsc'],
    introduction: 'Operating Systems manage CPU & memory locally, Computer Networks move packets across the internet, Cloud Computing rents elastic servers, and Cybersecurity defends them.',
    beginnerExplanation: 'Think of an Operating System like a smart traffic officer inside your laptop: 20 apps want the CPU and RAM at the same time, so the OS schedules turns fairly without crashes. Computer Networks are the highways and postal rules (IP addresses + TCP/UDP) delivering packets safely, while Cybersecurity puts locks and encryption on every envelope.',
    definitions: [
      { term: 'Process vs Thread', meaning: 'A Process is an independent running program with its own memory; Threads are lightweight workers sharing memory inside one process.' },
      { term: 'Deadlock', meaning: 'Stalemate where two or more processes wait forever for resources locked by each other.' },
      { term: 'TCP vs UDP', meaning: 'TCP guarantees reliable, ordered packet delivery (web, email); UDP sends fast packets without handshakes (live video calls, gaming).' },
      { term: 'CIA Triad', meaning: 'Confidentiality (privacy via encryption), Integrity (tamper-proof hashes), Availability (uptime & DDoS defense).' }
    ],
    mainConcepts: [
      {
        title: 'OSI 7-Layer vs TCP/IP 4-Layer Model',
        summary: 'Standard networking stack from physical cables up to your browser.',
        keyPoints: [
          'Application (HTTP, DNS, SMTP) -> Transport (TCP/UDP Port numbers) -> Network (IP Routing) -> Data Link (MAC address/Switch) -> Physical (Fiber/Wi-Fi).'
        ]
      },
      {
        title: 'OS CPU Scheduling & Virtual Memory',
        summary: 'How single or multi-core CPUs multitask smoothly.',
        keyPoints: [
          'Scheduling: FCFS, Shortest Job First (SJF), Round Robin (fair time quantum slices).',
          'Virtual Memory & Paging: Moves inactive memory pages to disk so large apps run smoothly.'
        ]
      },
      {
        title: 'Cloud Models (IaaS, PaaS, SaaS) & Asymmetric Encryption',
        summary: 'Modern distributed computing & cryptography basics.',
        keyPoints: [
          'IaaS (AWS EC2 servers), PaaS (App Engine / managed platforms), SaaS (Gmail, Figma).',
          'HTTPS combines Public-Key TLS handshake with fast Symmetric AES encryption.'
        ]
      }
    ],
    stepByStep: [
      'For Round Robin CPU scheduling: give each ready process up to quantum q milliseconds, then cycle to the next.',
      'For IP subnetting (/24, /26): count host bits (32 - prefix) and compute usable hosts = 2^(host bits) - 2.',
      'For security architecture: enforce Confidentiality (TLS/AES), Integrity (SHA-256), and Least Privilege access.'
    ],
    formulas: [
      {
        label: 'Usable IPv4 Hosts in a Subnet',
        expression: 'Usable Hosts = 2^(32 - CIDR) - 2',
        explanation: 'Subtract 2 for the Network Address and Broadcast Address.'
      },
      {
        label: 'Turnaround Time & Waiting Time',
        expression: 'Turnaround Time = Completion - Arrival  |  Waiting Time = Turnaround - Burst Time',
        explanation: 'Core OS scheduling performance formulas.'
      }
    ],
    solvedExamples: [
      {
        title: 'IPv4 /26 Subnet Host Count & Round Robin Calculation',
        problemOrScenario: 'Part A: How many usable host IPs exist in a 192.168.1.0/26 subnet? Part B: Process P1 arrives at t=0 with burst 10ms, finishes at t=18ms. Find Turnaround & Waiting time.',
        steps: [
          'Part A: Host bits = 32 - 26 = 6 bits. Total addresses = 2^6 = 64. Usable hosts = 64 - 2 = 62.',
          'Part B: Turnaround Time = 18 - 0 = 18 ms. Waiting Time = 18 - 10 = 8 ms.'
        ],
        solution: 'A /26 subnet supports 62 usable hosts; Process P1 had 18 ms turnaround and 8 ms waiting time.'
      }
    ],
    realLifeApplications: [
      'Zoom and YouTube Live run on UDP/QUIC to avoid choppy pauses; Banking and File Downloads use TCP.',
      'Kubernetes and AWS EC2 automate cloud scaling during IPL ticket sales or Flipkart Big Billion Days.',
      'Zero-Trust security and MFA protect corporate cloud dashboards from phishing attacks.'
    ],
    keyTakeaways: [
      'TCP ensures reliable ordered delivery; UDP trades guarantees for ultra-low latency.',
      'Deadlock requires Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait.',
      'CIA Triad (Confidentiality, Integrity, Availability) is the core pillar of Cybersecurity.'
    ],
    quiz: [
      {
        id: 'ts_os_q1',
        question: 'Which layer of the OSI model handles IP addressing and packet routing across networks?',
        options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
        correctIndex: 1,
        explanation: 'Layer 3 (Network Layer) uses IP addresses and routers to forward packets across networks.'
      },
      {
        id: 'ts_os_q2',
        question: 'How many usable host IP addresses are in a /25 IPv4 subnet?',
        options: ['62', '126', '254', '128'],
        correctIndex: 1,
        explanation: 'Host bits = 32 - 25 = 7. Usable hosts = 2^7 - 2 = 128 - 2 = 126.'
      },
      {
        id: 'ts_os_q3',
        question: 'Which CPU scheduling algorithm assigns a fixed time quantum to every process in cyclic order?',
        options: ['FCFS', 'Round Robin', 'Priority Non-Preemptive', 'Shortest Job First'],
        correctIndex: 1,
        explanation: 'Round Robin executes each ready process for a fixed time slice (quantum) in fair rotation.'
      },
      {
        id: 'ts_os_q4',
        question: 'In Cloud Computing, using ready-to-run online software like Google Docs or Salesforce is an example of:',
        options: ['IaaS', 'PaaS', 'SaaS', 'Bare-Metal Colocation'],
        correctIndex: 2,
        explanation: 'Software as a Service (SaaS) delivers finished applications over the browser.'
      },
      {
        id: 'ts_os_q5',
        question: 'In Cybersecurity, cryptographic hashing (like SHA-256) mainly verifies which CIA property?',
        options: ['Integrity', 'Availability', 'Bandwidth', 'Virtualization'],
        correctIndex: 0,
        explanation: 'Cryptographic hashes detect even a 1-bit modification, guaranteeing data Integrity.'
      }
    ]
  },
  {
    id: 'ts_ai_ml_datascience_stats',
    title: 'Machine Learning, Linear Regression, Probability & Statistical Inference',
    subjectName: 'Statistics, Data Science & AI/ML',
    semesterHint: 'Semester 4–6 (Year 2–3)',
    domain: 'cs_tech',
    tags: ['ai', 'machine learning', 'data science', 'statistics', 'msds', 'mscs', 'msdc', 'bca', 'bsc', 'cse', 'math'],
    introduction: 'Statistics and Machine Learning learn patterns from historical data so software can forecast trends, classify items, and test hypotheses rigorously.',
    beginnerExplanation: 'Imagine predicting house prices from square footage. Instead of writing rigid if-else rules by hand, Linear Regression draws the best straight line through past home sales so you can plug in a new area and predict its price. Statistical metrics like Mean Squared Error and p-values tell us how reliable that prediction truly is.',
    definitions: [
      { term: 'Supervised vs Unsupervised Learning', meaning: 'Supervised learns from labeled answers (spam vs not-spam); Unsupervised discovers hidden clusters without labels (K-Means).' },
      { term: 'Overfitting', meaning: 'When an ML model memorizes noise in training data, scoring 99% in practice but failing badly on unseen test data.' },
      { term: 'Mean, Variance & Std Deviation', meaning: 'Mean measures center; Variance and Standard Deviation measure how spread out data points are.' },
      { term: 'p-value & Hypothesis Test', meaning: 'Probability of seeing data as extreme as observed if the Null Hypothesis (no real effect) were true.' }
    ],
    mainConcepts: [
      {
        title: 'Linear Regression & Gradient Descent',
        summary: 'Fitting a prediction line y = mx + b by minimizing error.',
        keyPoints: [
          'Cost Function (MSE): Average squared difference between actual y and predicted y_hat.',
          'Gradient Descent updates weights step-by-step downhill using Learning Rate α.'
        ]
      },
      {
        title: 'Classification & Confusion Matrix Metrics',
        summary: 'Why Accuracy alone can mislead on imbalanced datasets.',
        keyPoints: [
          'Precision = TP / (TP + FP) -> Of items flagged positive, how many are truly positive.',
          'Recall = TP / (TP + FN) -> Of all real positives, how many did we catch (critical in medical tests).'
        ]
      },
      {
        title: 'Train / Validation / Test Split',
        summary: 'Preventing data leakage and checking generalization.',
        keyPoints: [
          'Always evaluate final model performance on unseen Test data (e.g., 70/15/15 or k-fold Cross-Validation).'
        ]
      }
    ],
    stepByStep: [
      'Clean missing values, encode categories, and scale numerical features.',
      'Split data into Training set (to learn weights) and Test set (to verify honesty).',
      'Fit a baseline model (Linear/Logistic Regression or Decision Tree) and inspect Loss / Accuracy / F1-Score.',
      'If training accuracy is high but test accuracy is low (Overfitting), regularize or gather more clean data.'
    ],
    formulas: [
      {
        label: 'Simple Linear Regression Prediction',
        expression: 'y_hat = w·x + b',
        explanation: 'w is slope/weight, b is intercept/bias.'
      },
      {
        label: 'Mean Squared Error (MSE)',
        expression: 'MSE = (1/n) · Σ (yi - y_hat_i)²',
        explanation: 'Penalizes larger prediction errors heavily.'
      },
      {
        label: 'Bayes Theorem & Precision',
        expression: 'P(A|B) = [P(B|A)·P(A)] / P(B)  |  Precision = TP / (TP + FP)',
        explanation: 'Core probability update rule and classifier quality formula.'
      }
    ],
    solvedExamples: [
      {
        title: 'Computing Precision, Recall & Linear Prediction',
        problemOrScenario: 'A spam filter flags 90 true spam emails (TP=90), falsely flags 10 genuine emails as spam (FP=10), and misses 20 real spam emails (FN=20). Find Precision and Recall.',
        steps: [
          'Precision = TP / (TP + FP) = 90 / (90 + 10) = 90 / 100 = 0.90 (90%).',
          'Recall = TP / (TP + FN) = 90 / (90 + 20) = 90 / 110 ≈ 0.818 (81.8%).'
        ],
        solution: 'Precision is 90% and Recall is 81.8%.'
      }
    ],
    realLifeApplications: [
      'UPI fraud detection scores transactions in milliseconds using classification models.',
      'Hospital screening models prioritize high Recall so dangerous illnesses are never missed.',
      'E-commerce recommendation engines cluster customer browsing patterns.'
    ],
    keyTakeaways: [
      'Never evaluate an ML model on the exact same data it trained on.',
      'High Recall matters when missing a positive case is costly (cancer test, fraud); High Precision matters when false alarms hurt.',
      'p-value < 0.05 typically rejects the Null Hypothesis at the 5% significance level.'
    ],
    quiz: [
      {
        id: 'ts_ml_q1',
        question: 'A model scores 99% on training data but only 61% on unseen test data. This problem is called:',
        options: ['Underfitting', 'Overfitting', 'Feature Scaling', 'Normalization'],
        correctIndex: 1,
        explanation: 'Overfitting occurs when a model memorizes training quirks/noise and fails to generalize to new data.'
      },
      {
        id: 'ts_ml_q2',
        question: 'Grouping 10,000 unlabeled shoppers into 4 spending clusters using K-Means is an example of:',
        options: ['Supervised Regression', 'Unsupervised Learning', 'SQL Indexing', 'Reinforcement Control'],
        correctIndex: 1,
        explanation: 'K-Means clustering finds structure in unlabeled data, making it Unsupervised Learning.'
      },
      {
        id: 'ts_ml_q3',
        question: 'If TP = 40, FP = 10, and FN = 10, what is Precision?',
        options: ['50%', '75%', '80%', '90%'],
        correctIndex: 2,
        explanation: 'Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 80%.'
      },
      {
        id: 'ts_ml_q4',
        question: 'Which hyperparameter controls step size in Gradient Descent optimization?',
        options: ['Learning Rate (α)', 'Batch Bias', 'Null Hypothesis', 'Standard Error'],
        correctIndex: 0,
        explanation: 'Learning Rate α scales each downhill update step along the negative gradient.'
      },
      {
        id: 'ts_ml_q5',
        question: 'In hypothesis testing at α = 0.05, if p-value = 0.012, you normally:',
        options: [
          'Fail to reject the Null Hypothesis',
          'Reject the Null Hypothesis (statistically significant result)',
          'Delete the dataset',
          'Increase sample variance to zero'
        ],
        correctIndex: 1,
        explanation: 'Because 0.012 < 0.05, the result is unlikely under the null hypothesis, so we reject H0.'
      }
    ]
  },
  {
    id: 'ts_math_physics_core',
    title: 'Engineering & B.Sc. Mathematics + Physics: Linear Algebra, Calculus, Mechanics & Waves',
    subjectName: 'Mathematics & Physical Sciences',
    semesterHint: 'Semester 1–2 (Year 1)',
    domain: 'science_math',
    tags: ['mathematics', 'physics', 'mpc', 'mpcs', 'mscs', 'msds', 'btech', 'bsc', 'mechanical', 'civil', 'aerospace', 'engineering physics', 'ece', 'eee'],
    introduction: 'Linear Algebra, Differential Calculus, and Classical Mechanics form the mathematical backbone of every Engineering, Physics, and Quantitative Science degree.',
    beginnerExplanation: 'Matrices let computers rotate 3D game characters or solve 100 electrical circuit equations in one shot, while Calculus measures exact rates of change (velocity, acceleration, bending force). Together with Newton’s laws and Thermodynamic energy balance, they describe how bridges carry loads, engines turn heat into work, and signals propagate.',
    definitions: [
      { term: 'Eigenvalue (λ) & Eigenvector', meaning: 'Special non-zero vectors that only get stretched by scalar λ (never rotated away from their line) when multiplied by matrix A.' },
      { term: 'Derivative & Partial Derivative', meaning: 'Instantaneous rate of change along one variable while holding other variables constant.' },
      { term: 'First Law of Thermodynamics', meaning: 'Conservation of energy: Heat added to a system equals change in internal energy plus work done (ΔQ = ΔU + W).' },
      { term: 'Moment of Inertia / Torque', meaning: 'Rotational equivalent of mass (I) and force (τ = I·α) governing spinning shafts and flywheels.' }
    ],
    mainConcepts: [
      {
        title: 'Matrices, Rank & Eigenvalues (Linear Algebra)',
        summary: 'Solving systems Ax = b and transforming vector spaces.',
        keyPoints: [
          'Characteristic Equation: det(A - λI) = 0 solves for Eigenvalues λ.',
          'Determinant != 0 guarantees a square matrix is invertible (unique solution to Ax = b).'
        ]
      },
      {
        title: 'Differential Equations & Vector Calculus',
        summary: 'Modeling vibrations, circuits, heat flow, and fluid motion.',
        keyPoints: [
          'Gradient (∇f) points in direction of steepest ascent.',
          'First/second-order ODEs describe damped springs, RC/RLC circuits, and population growth.'
        ]
      },
      {
        title: 'Mechanics, Strength of Materials & Thermodynamics',
        summary: 'Core laws for Mechanical, Civil, Aerospace, and Physics degrees.',
        keyPoints: [
          'Stress = Force / Area (N/m² or Pa); Strain = ΔL / L; Young’s Modulus E = Stress / Strain.',
          'Carnot Efficiency η_max = 1 - (T_cold / T_hot) sets theoretical ceiling for heat engines (Kelvin).'
        ]
      }
    ],
    stepByStep: [
      'For Eigenvalues of a 2×2 matrix A: write det(A - λI) = 0, expand quadratic λ² - tr(A)λ + det(A) = 0, and solve for λ.',
      'For Stress/Strain problems: convert dimensions to meters (m) and Forces to Newtons (N) first.',
      'For Carnot efficiency: always convert temperatures from °C to Kelvin (K = °C + 273.15) before dividing.'
    ],
    formulas: [
      {
        label: 'Characteristic Equation (2×2 Eigenvalues)',
        expression: 'λ² - Trace(A)·λ + det(A) = 0',
        explanation: 'Trace(A) is sum of main diagonal entries; det(A) = ad - bc.'
      },
      {
        label: 'Young’s Modulus of Elasticity',
        expression: 'E = Stress / Strain = (F / A) / (ΔL / L)',
        explanation: 'Measures stiffness of structural steel, concrete, or alloys.'
      },
      {
        label: 'Carnot Heat Engine Efficiency',
        expression: 'η_max = 1 - (T_C / T_H)   [Temperatures in Kelvin]',
        explanation: 'Maximum possible thermal efficiency between reservoirs T_H and T_C.'
      }
    ],
    solvedExamples: [
      {
        title: 'Finding Eigenvalues & Carnot Engine Efficiency',
        problemOrScenario: 'Part A: Find eigenvalues of A = [[4, 1], [2, 3]]. Part B: A steam turbine operates between 600 K and 300 K. Find max efficiency.',
        steps: [
          'Part A: Trace(A) = 4 + 3 = 7. det(A) = (4)(3) - (1)(2) = 12 - 2 = 10.',
          'Solve λ² - 7λ + 10 = 0 -> (λ - 5)(λ - 2) = 0 -> λ = 5 and λ = 2.',
          'Part B: η_max = 1 - (300 / 600) = 1 - 0.5 = 0.50 = 50%.'
        ],
        solution: 'Eigenvalues are λ = 5, 2; Maximum Carnot thermal efficiency is 50%.'
      }
    ],
    realLifeApplications: [
      'Google’s original PageRank and AI PCA compression rely directly on Matrix Eigenvalues.',
      'Civil engineers verify steel girder Stress & Strain so bridges stay safely inside the elastic limit.',
      'Automotive EVs and power plants optimize heat dissipation using Thermodynamic laws.'
    ],
    keyTakeaways: [
      'Sum of eigenvalues equals Matrix Trace; product of eigenvalues equals Determinant.',
      'Always convert °C to Kelvin before applying Thermodynamics efficiency formulas.',
      'Young’s Modulus E measures material stiffness (Stress divided by Strain).'
    ],
    quiz: [
      {
        id: 'ts_mp_q1',
        question: 'For the matrix A = [[5, 0], [0, 3]], what are the Eigenvalues?',
        options: ['1 and 8', '5 and 3', '0 and 15', '2 and 4'],
        correctIndex: 1,
        explanation: 'A diagonal matrix always has its diagonal entries (5 and 3) as its eigenvalues.'
      },
      {
        id: 'ts_mp_q2',
        question: 'A heat engine operates between T_hot = 800 K and T_cold = 200 K. What is the maximum Carnot efficiency?',
        options: ['25%', '50%', '75%', '100%'],
        correctIndex: 2,
        explanation: 'η_max = 1 - (200 / 800) = 1 - 0.25 = 0.75 = 75%.'
      },
      {
        id: 'ts_mp_q3',
        question: 'Tensile Stress is defined as:',
        options: ['Force × Area', 'Force / Cross-sectional Area', 'Change in Length / Original Length', 'Mass × Acceleration'],
        correctIndex: 1,
        explanation: 'Stress = Internal Resisting Force / Area (measured in Pascals or N/m²).'
      },
      {
        id: 'ts_mp_q4',
        question: 'If det(A) = 0 for a square matrix A, then A is:',
        options: ['Singular and NOT invertible', 'Always equal to Identity matrix', 'Guaranteed orthogonal', 'Having all positive eigenvalues'],
        correctIndex: 0,
        explanation: 'A zero determinant means rows/columns are linearly dependent, so A⁻¹ does not exist.'
      },
      {
        id: 'ts_mp_q5',
        question: 'In the First Law of Thermodynamics (ΔQ = ΔU + W), ΔU represents change in:',
        options: ['Electric charge', 'Internal energy', 'Gravitational height', 'Fluid viscosity'],
        correctIndex: 1,
        explanation: 'ΔU denotes the change in internal thermal energy of the system.'
      }
    ]
  },
  {
    id: 'ts_ece_eee_circuits_signals',
    title: 'Electrical, Electronics, Digital Logic & Semiconductor Circuits',
    subjectName: 'Electronics, Circuits & Digital Systems',
    semesterHint: 'Semester 2–3 (Year 1–2)',
    domain: 'engineering',
    tags: ['ece', 'eee', 'electronics', 'vlsi', 'embedded', 'instrumentation', 'robotics', 'mechatronics', 'mecs', 'mcde', 'btech', 'bsc'],
    introduction: 'Electrical & Electronics Engineering covers circuit analysis (KCL/KVL), semiconductor diodes/transistors, and Boolean digital logic powering chips and embedded devices.',
    beginnerExplanation: 'Think of electricity like water flowing in pipes: Voltage (V) is water pressure, Current (I) is flow rate, and Resistance (R) is pipe narrowness. Using Kirchhoff’s laws and logic gates (AND, OR, NOT), engineers design everything from solar power inverters to smartphone microchips.',
    definitions: [
      { term: 'Kirchhoff’s Current Law (KCL)', meaning: 'Total electric current entering any circuit junction equals total current leaving it (conservation of charge).' },
      { term: 'Kirchhoff’s Voltage Law (KVL)', meaning: 'Sum of all voltage rises and drops around any closed circuit loop equals zero (conservation of energy).' },
      { term: 'Boolean Logic Gate', meaning: 'Electronic switch building block (AND, OR, NOT, NAND, XOR) operating on binary 0s and 1s.' },
      { term: 'MOSFET / BJT Transistor', meaning: 'Semiconductor switch and amplifier acting as the fundamental building block of modern VLSI chips.' }
    ],
    mainConcepts: [
      {
        title: 'DC/AC Circuit Analysis & Power',
        summary: 'Solving series, parallel, and node-voltage circuits accurately.',
        keyPoints: [
          'Series Resistors add directly: R_eq = R1 + R2. Parallel Resistors: 1/R_eq = 1/R1 + 1/R2.',
          'Ohms Law V = I·R; Electric Power P = V·I = I²R.'
        ]
      },
      {
        title: 'Digital Logic & Universal Gates',
        summary: 'Turning binary truth tables into real hardware.',
        keyPoints: [
          'NAND and NOR are Universal Gates—any Boolean logic function can be built solely from NANDs or NORs.',
          'Combinational circuits (Adders, Multiplexers) depend only on current inputs; Sequential circuits (Flip-Flops) store memory.'
        ]
      }
    ],
    stepByStep: [
      'Label node voltages and branch current directions clearly on the circuit diagram.',
      'Combine obvious series or parallel resistors before applying KCL/KVL equations.',
      'For Digital Logic simplification: apply De Morgan’s laws: (A·B)\' = A\' + B\' and (A+B)\' = A\'·B\'.'
    ],
    formulas: [
      {
        label: 'Ohm’s Law & Electrical Power',
        expression: 'V = I · R   |   P = V · I = I² · R = V² / R',
        explanation: 'Relates Voltage (V), Current (I), Resistance (R), and Power (Watts).'
      },
      {
        label: 'Parallel Equivalent Resistance',
        expression: 'R_eq = (R1 · R2) / (R1 + R2)',
        explanation: 'Quick formula for two resistors connected in parallel.'
      },
      {
        label: 'De Morgan’s Boolean Theorems',
        expression: '(A · B)\' = A\' + B\'   |   (A + B)\' = A\' · B\'',
        explanation: 'Essential rule for converting between NAND/NOR and AND/OR logic.'
      }
    ],
    solvedExamples: [
      {
        title: 'Parallel-Series Circuit Current & Power',
        problemOrScenario: 'Two resistors 6Ω and 3Ω are connected in parallel, then placed in series with a 4Ω resistor across a 12V DC battery. Find total current and battery power.',
        steps: [
          'Parallel combo of 6Ω and 3Ω: R_p = (6 × 3) / (6 + 3) = 18 / 9 = 2Ω.',
          'Add 4Ω in series: R_total = 2Ω + 4Ω = 6Ω.',
          'Total Current I = V / R_total = 12V / 6Ω = 2 A.',
          'Total Power P = V × I = 12V × 2A = 24 Watts.'
        ],
        solution: 'Total current is 2 A and total power delivered is 24 W.'
      }
    ],
    realLifeApplications: [
      'Smartphones pack billions of MOSFET transistors switching 0s and 1s inside ARM processors.',
      'EV motors and renewable solar microgrids rely on power electronics inverters and KVL/KCL protection.',
      'Arduino & ESP32 embedded controllers combine ADC sensors with digital PWM output.'
    ],
    keyTakeaways: [
      'KCL conserves electric charge at a node; KVL conserves energy around a closed loop.',
      'NAND and NOR are universal digital gates.',
      'Parallel equivalent resistance is always smaller than the smallest individual resistor.'
    ],
    quiz: [
      {
        id: 'ts_ec_q1',
        question: 'Two 10Ω resistors connected in parallel have an equivalent resistance of:',
        options: ['20Ω', '10Ω', '5Ω', '2Ω'],
        correctIndex: 2,
        explanation: 'R_eq = (10 × 10) / (10 + 10) = 100 / 20 = 5Ω.'
      },
      {
        id: 'ts_ec_q2',
        question: 'Which pair of logic gates are known as Universal Gates?',
        options: ['AND and OR', 'XOR and XNOR', 'NAND and NOR', 'NOT and Buffer'],
        correctIndex: 2,
        explanation: 'Any Boolean gate or digital circuit can be constructed entirely using only NAND gates or only NOR gates.'
      },
      {
        id: 'ts_ec_q3',
        question: 'Kirchhoff’s Current Law (KCL) states that the algebraic sum of currents meeting at a node is:',
        options: ['Infinite', 'Zero', 'Equal to resistance', 'Always positive'],
        correctIndex: 1,
        explanation: 'Incoming currents equal outgoing currents, so algebraic sum at a node equals zero.'
      },
      {
        id: 'ts_ec_q4',
        question: 'If a 24V source drives 3A of current through a load, what power is consumed?',
        options: ['8 W', '27 W', '72 W', '216 W'],
        correctIndex: 2,
        explanation: 'Power P = V × I = 24V × 3A = 72 Watts.'
      },
      {
        id: 'ts_ec_q5',
        question: 'According to De Morgan’s Theorem, (A + B)\' simplifies to:',
        options: ['A\' + B\'', 'A\' · B\'', 'A · B', '(A · B)\''],
        correctIndex: 1,
        explanation: 'Complement of a sum equals product of complements: (A + B)\' = A\' · B\'.'
      }
    ]
  },
  {
    id: 'ts_chem_bio_biotech',
    title: 'Chemistry, Molecular Biology, Genetics & Biotechnology Principles',
    subjectName: 'Chemistry & Life Sciences',
    semesterHint: 'Semester 2–4 (Year 1–2)',
    domain: 'life_science_medical',
    tags: ['chemistry', 'biology', 'botany', 'zoology', 'biotechnology', 'microbiology', 'biochemistry', 'genetics', 'bioinformatics', 'bzc', 'pcb', 'chemical engineering', 'food technology', 'forensic', 'bsc', 'btech', 'environmental', 'agriculture'],
    introduction: 'Chemical kinetics, thermodynamics, cellular DNA replication, and recombinant biotechnology explain life processes and industrial bio-chemical synthesis.',
    beginnerExplanation: 'Inside every living cell, DNA holds the master instruction book using just four chemical letters (A, T, C, G). Enzymes act like fast biological catalysts speeding up chemical reactions millions of times, while Biotechnology tools like PCR copy specific DNA segments for medicine, agriculture, and forensic testing.',
    definitions: [
      { term: 'Central Dogma of Molecular Biology', meaning: 'Genetic information flows from DNA -> transcribed to mRNA -> translated into functional Proteins.' },
      { term: 'PCR (Polymerase Chain Reaction)', meaning: 'Lab technique that amplifies a tiny sample of DNA into millions of copies through thermal cycling.' },
      { term: 'pH & Buffer Solution', meaning: 'pH = -log10[H+]; Buffers resist sudden pH changes when small amounts of acid or base are added.' },
      { term: 'Michaelis-Menten Enzyme Kinetics', meaning: 'Describes how enzyme reaction speed rises with substrate until reaching saturation velocity (V_max).' }
    ],
    mainConcepts: [
      {
        title: 'Chemical Equilibrium, pH & Reaction Rates',
        summary: 'Core physical and analytical chemistry used across B.Sc. and Chemical/Food Tech.',
        keyPoints: [
          'Le Chatelier’s Principle: A system at equilibrium shifts to oppose temperature, pressure, or concentration changes.',
          'Henderson-Hasselbalch Equation links buffer pH to weak acid pKa and conjugate base ratio.'
        ]
      },
      {
        title: 'DNA Replication, Transcription & Recombinant DNA',
        summary: 'Molecular genetics & genetic engineering foundations.',
        keyPoints: [
          'Base pairing: Adenine pairs with Thymine (A=T, 2 H-bonds); Guanine pairs with Cytosine (G≡C, 3 H-bonds).',
          'Restriction Enzymes cut DNA at palindromic sites; DNA Ligase joins gene fragments into plasmid vectors.'
        ]
      }
    ],
    stepByStep: [
      'For pH calculations: find [H+] in mol/L and take -log10[H+]; remember pH + pOH = 14 at 25°C.',
      'For Mendelian dihybrid/monohybrid crosses: draw a Punnett square and check phenotype vs genotype ratios.',
      'For PCR steps: remember the three repeating temperatures—Denaturation (~94°C), Annealing (~55°C), Extension (~72°C with Taq polymerase).'
    ],
    formulas: [
      {
        label: 'pH & pOH Relationship (25°C)',
        expression: 'pH = -log10[H+]   |   pH + pOH = 14',
        explanation: 'Lower pH (<7) is acidic; higher pH (>7) is basic; 7 is neutral.'
      },
      {
        label: 'PCR DNA Copy Amplification',
        expression: 'DNA Copies after n cycles = Initial_Copies × 2^n',
        explanation: 'Every thermal cycle theoretically doubles the target DNA segment.'
      },
      {
        label: 'Gibbs Free Energy Spontaneity',
        expression: 'ΔG = ΔH - T·ΔS',
        explanation: 'A chemical/biochemical reaction is thermodynamically spontaneous when ΔG < 0.'
      }
    ],
    solvedExamples: [
      {
        title: 'Computing pH & PCR DNA Amplification Yield',
        problemOrScenario: 'Part A: Find pH of a 0.001 M HCl solution. Part B: Starting from 1 double-stranded DNA template, how many copies exist after 5 PCR cycles?',
        steps: [
          'Part A: HCl is a strong acid, so [H+] = 0.001 M = 10⁻³ M. pH = -log10(10⁻³) = 3.',
          'Part B: After 5 cycles, Copies = 1 × 2⁵ = 32 DNA copies.'
        ],
        solution: 'The HCl solution has pH 3, and 5 PCR cycles yield 32 DNA copies.'
      }
    ],
    realLifeApplications: [
      'Human insulin for diabetes is mass-produced safely using recombinant E. coli bacteria.',
      'RT-PCR and Forensic DNA profiling rely directly on exponential PCR amplification.',
      'Environmental and Soil Science labs monitor pH buffers to protect crops and aquatic ecosystems.'
    ],
    keyTakeaways: [
      'Central Dogma: DNA -> (Transcription) -> RNA -> (Translation) -> Protein.',
      'Restriction enzymes act as molecular scissors; DNA ligase acts as molecular glue.',
      'Spontaneous reactions at constant T and P always have ΔG < 0.'
    ],
    quiz: [
      {
        id: 'ts_cb_q1',
        question: 'In the Central Dogma of Molecular Biology, making an mRNA copy from a DNA template is called:',
        options: ['Translation', 'Transcription', 'Ligation', 'Fermentation'],
        correctIndex: 1,
        explanation: 'Transcription synthesizes mRNA from DNA; Translation decodes mRNA into amino acids/protein.'
      },
      {
        id: 'ts_cb_q2',
        question: 'What is the pH of an aqueous solution with [H+] = 10⁻⁴ M at 25°C?',
        options: ['2', '4', '7', '10'],
        correctIndex: 1,
        explanation: 'pH = -log10(10⁻⁴) = 4.'
      },
      {
        id: 'ts_cb_q3',
        question: 'Starting with 1 DNA copy, how many target copies are produced after 4 ideal PCR cycles?',
        options: ['8', '16', '32', '64'],
        correctIndex: 1,
        explanation: '2^4 = 16 copies.'
      },
      {
        id: 'ts_cb_q4',
        question: 'Which enzyme seals nicks and joins DNA fragments together in recombinant DNA cloning?',
        options: ['Amylase', 'DNA Ligase', 'Pepsin', 'Catalase'],
        correctIndex: 1,
        explanation: 'DNA Ligase forms phosphodiester bonds to join DNA fragments into vectors.'
      },
      {
        id: 'ts_cb_q5',
        question: 'For a chemical process to be thermodynamically spontaneous at constant temperature and pressure, ΔG must be:',
        options: ['Positive (> 0)', 'Zero (= 0)', 'Negative (< 0)', 'Infinite'],
        correctIndex: 2,
        explanation: 'A negative Gibbs free energy change (ΔG < 0) indicates an exergonic, spontaneous reaction.'
      }
    ]
  }
];

export const DEGREE_TECH_SCIENCE_TOPICS: DegreeTopicRecord[] = hydrateDegreeTopics(TECH_SCIENCE_INPUTS);
