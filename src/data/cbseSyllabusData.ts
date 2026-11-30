import { SubjectCurriculumData } from './mpcLearningHubData';
import { buildRichChapters } from './boardChapterBuilder';

export const CBSE_OFFICIAL_SOURCES = {
  curriculumIndex: 'https://cbseacademic.nic.in/curriculum_2027.html',
  mathsPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Maths_SecP2_2026-27.pdf',
  appliedMathsPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Applied_Mathematics_SecP2_2026-27.pdf',
  physicsPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf',
  chemistryPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Chemistry_SecP2_2026-27.pdf',
  biologyPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Biology_SecP2_2026-27.pdf',
  accountancyPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Accountancy_SecP2_2026-27.pdf',
  businessStudiesPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/BusinessStudies_SecP2_2026-27.pdf',
  economicsPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf',
  historyPdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/History_SecP2_2026-27.pdf',
  politicalSciencePdf: 'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/PoliticalScience_SecP2_2026-27.pdf'
};

// ============================================================================
// CBSE CLASS XI (2026–27) — VERIFIED FROM OFFICIAL CBSE 2026–27 PDFs
// ============================================================================

const CBSE_11_MATH = buildRichChapters('cbse11', 'CBSE Class 11 (2026–27)', 'Mathematics', [
  {
    num: 1,
    name: 'Sets',
    unitLabel: 'Unit I: Sets and Functions',
    formula: 'n(P(A)) = 2^n  |  (A ∪ B)′ = A′ ∩ B′',
    tip: 'Sets and representations, empty/finite/infinite/equal sets, subsets, real intervals, universal set, Venn diagrams, union, intersection, difference, and complement.',
    keyTopics: [
      'Roster and set-builder representations; empty, finite, infinite, and equal sets',
      'Subsets and subsets of real numbers R using open/closed interval notations',
      'Universal set, Venn diagrams, union, intersection, difference, and De Morgan complement laws'
    ],
    example: 'If A = {1, 2, 3}, then power set P(A) has 2³ = 8 subsets.'
  },
  {
    num: 2,
    name: 'Relations and Functions',
    unitLabel: 'Unit I: Sets and Functions',
    formula: 'n(A × B) = n(A) · n(B)  |  Total Relations = 2^(pq)',
    tip: 'Ordered pairs, Cartesian products (up to R × R × R), domain, co-domain, range, real-valued functions (identity, constant, polynomial, rational, modulus, signum, exponential, logarithmic, greatest integer) and algebra of functions.',
    keyTopics: [
      'Cartesian product A × B and relation as a subset with domain, co-domain, and range',
      'Standard real functions with graphs: modulus |x|, signum, exponential, log, and greatest integer [x]',
      'Sum, difference, product, and quotient of real functions'
    ],
    example: 'For f(x) = √(9 − x²), real domain is [−3, 3] and range is [0, 3].'
  },
  {
    num: 3,
    name: 'Trigonometric Functions',
    unitLabel: 'Unit I: Sets and Functions',
    formula: 'π rad = 180°  |  sin²x + cos²x = 1  |  cos 2x = 1 − 2sin²x',
    tip: 'Degree-radian conversion, unit-circle definitions, signs, domain/range/graphs, compound angles (x ± y), transformation formulas, and 2x/3x identities.',
    keyTopics: [
      'Positive/negative angles, radian-degree conversion, unit circle definition and graphs',
      'Compound angle identities for sin(x ± y), cos(x ± y), tan(x ± y), and cot(x ± y)',
      'Sum-to-product identities and multiple angle formulas for 2x and 3x'
    ],
    example: 'sin 75° = sin(45° + 30°) = (√3 + 1) / (2√2).'
  },
  {
    num: 4,
    name: 'Complex Numbers and Quadratic Equations',
    unitLabel: 'Unit II: Algebra',
    formula: 'z = a + ib  |  i² = −1  |  |z| = √(a² + b²)',
    tip: 'Need for complex numbers (√−1), algebraic properties (addition, multiplication, conjugate, inverse), and Argand plane representation.',
    keyTopics: [
      'Imaginary unit i = √−1 and standard form z = a + ib',
      'Algebraic operations, modulus |z|, and conjugate z̄ = a − ib',
      'Geometric representation of complex numbers on the Argand plane'
    ],
    example: 'If z = 3 − 4i, then |z| = √(3² + (−4)²) = 5 and z̄ = 3 + 4i.'
  },
  {
    num: 5,
    name: 'Linear Inequalities',
    unitLabel: 'Unit II: Algebra',
    formula: 'ax + b < 0  ⇒  inequality reverses when multiplying/dividing by negative',
    tip: 'Linear inequalities in one variable, algebraic solution rules, and graphical representation of solution intervals on the number line.',
    keyTopics: [
      'Rules of inequality manipulation for addition, subtraction, and negative multiplication',
      'Solving linear inequalities in one variable algebraically',
      'Representing interval solutions accurately on the real number line'
    ],
    example: '−3x + 12 < 0 ⇒ 3x > 12 ⇒ x ∈ (4, ∞).'
  },
  {
    num: 6,
    name: 'Permutations and Combinations',
    unitLabel: 'Unit II: Algebra',
    formula: 'nPr = n! / (n − r)!  |  nCr = n! / (r!(n − r)!)',
    tip: 'Fundamental principle of counting, factorial notation (n!), derivations of nPr and nCr, nCr + nC(r−1) = (n+1)Cr, and simple applications.',
    keyTopics: [
      'Fundamental principle of counting (multiplication and addition rules) and n!',
      'Permutations nPr (ordered arrangements, repeated objects)',
      'Combinations nCr (unordered selections) and Pascal relation nCr + nC(r−1) = (n+1)Cr'
    ],
    example: 'Number of ways to select 3 students out of 8 is 8C3 = 56.'
  },
  {
    num: 7,
    name: 'Binomial Theorem',
    unitLabel: 'Unit II: Algebra',
    formula: '(a + b)^n = Σ(r=0..n) nCr a^(n−r) b^r',
    tip: 'Historical perspective, statement and proof of the Binomial Theorem for positive integral indices, Pascal’s triangle, and simple applications.',
    keyTopics: [
      'Binomial expansion of (a + b)^n for positive integer n',
      'Pascal’s triangle symmetry of binomial coefficients nCr = nC(n−r)',
      'Applications to numerical approximations and divisibility proofs'
    ],
    example: '(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴.'
  },
  {
    num: 8,
    name: 'Sequence and Series',
    unitLabel: 'Unit II: Algebra',
    formula: 'G.P. a_n = a r^(n−1)  |  S_∞ = a / (1 − r) (|r| < 1)  |  AM ≥ GM',
    tip: 'Sequences and series, Arithmetic Mean (A.M.), Geometric Progression (G.P.) general term, sum of n terms, infinite G.P., Geometric Mean (G.M.), and AM–GM relation.',
    keyTopics: [
      'Geometric Progression (G.P.): nth term, sum of n terms, and infinite G.P. sum',
      'Arithmetic Mean (A.M.) and Geometric Mean (G.M.) between positive numbers',
      'Inequality relation A.M. ≥ G.M. for positive real numbers'
    ],
    example: 'For numbers 4 and 16, AM = 10 and GM = √(4 × 16) = 8, confirming AM ≥ GM.'
  },
  {
    num: 9,
    name: 'Straight Lines',
    unitLabel: 'Unit III: Coordinate Geometry',
    formula: 'y − y₁ = m(x − x₁)  |  d = |Ax₁ + By₁ + C| / √(A² + B²)',
    tip: 'Slope of a line, angle between two lines, parallel/perpendicular conditions, point-slope, slope-intercept, two-point, intercept forms, and distance of a point from a line.',
    keyTopics: [
      'Slope m = tan θ, parallel (m₁ = m₂) & perpendicular (m₁m₂ = −1) lines, angle between lines',
      'Equations of a line: horizontal/vertical, point-slope, slope-intercept, two-point, intercept forms',
      'Perpendicular distance of a point from a line and distance between parallel lines'
    ],
    example: 'Line with slope 2 passing through (1, 3) is y − 3 = 2(x − 1) ⇒ 2x − y + 1 = 0.'
  },
  {
    num: 10,
    name: 'Conic Sections',
    unitLabel: 'Unit III: Coordinate Geometry',
    formula: '(x−h)² + (y−k)² = r²  |  y² = 4ax  |  x²/a² ± y²/b² = 1',
    tip: 'Sections of a cone (circle, parabola, ellipse, hyperbola, degenerate cases) and standard equations & properties (focus, directrix, latus rectum, eccentricity).',
    keyTopics: [
      'Circle: standard equation (x − h)² + (y − k)² = r² and degenerate cone sections',
      'Parabola y² = 4ax: vertex, focus, axis, directrix, and latus rectum',
      'Ellipse x²/a² + y²/b² = 1 and Hyperbola x²/a² − y²/b² = 1 (eccentricity, foci, vertices)'
    ],
    example: 'For parabola y² = 12x, 4a = 12 ⇒ a = 3, focus is (3, 0), directrix is x = −3.'
  },
  {
    num: 11,
    name: 'Introduction to Three-dimensional Geometry',
    unitLabel: 'Unit III: Coordinate Geometry',
    formula: 'd = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²)',
    tip: 'Coordinate axes and three mutually perpendicular coordinate planes, eight octants, coordinates of a point in 3D space, and 3D distance formula.',
    keyTopics: [
      'Three mutually perpendicular axes (X, Y, Z), coordinate planes, and sign rules of 8 octants',
      'Coordinates of points on axes and planes (e.g. XY-plane has z = 0)',
      'Distance formula between two points P(x₁, y₁, z₁) and Q(x₂, y₂, z₂)'
    ],
    example: 'Distance between (1, 2, 3) and (4, 6, 3) is √(3² + 4² + 0²) = 5.'
  },
  {
    num: 12,
    name: 'Limits and Derivatives',
    unitLabel: 'Unit IV: Calculus',
    formula: 'lim(x→0) (sin x)/x = 1  |  d/dx(x^n) = n x^(n−1)',
    tip: 'Intuitive idea of limit, algebraic, trigonometric, exponential, and logarithmic limits; derivative as rate of change & tangent slope; sum, difference, product, and quotient rules.',
    keyTopics: [
      'Limits of polynomials, rational, trigonometric, exponential, and logarithmic functions',
      'First-principle definition of derivative and geometrical meaning (tangent slope)',
      'Product rule, quotient rule, and derivatives of polynomial and trigonometric functions'
    ],
    example: 'd/dx (x³ sin x) = 3x² sin x + x³ cos x.'
  },
  {
    num: 13,
    name: 'Statistics',
    unitLabel: 'Unit V: Statistics and Probability',
    formula: 'σ² = (1/N) Σ f_i(x_i − x̄)²  |  MD(x̄) = (1/N) Σ f_i|x_i − x̄|',
    tip: 'Measures of dispersion: range, mean deviation about mean and median, variance, and standard deviation of ungrouped and grouped data.',
    keyTopics: [
      'Range and Mean Deviation about mean and median for ungrouped & grouped data',
      'Variance σ² and Standard Deviation σ using direct and shortcut step-deviation formulas',
      'Comparing consistency of two distributions using standard deviation'
    ],
    example: 'For data {2, 4, 6}, mean x̄ = 4, variance σ² = ((−2)² + 0² + 2²)/3 = 8/3.'
  },
  {
    num: 14,
    name: 'Probability',
    unitLabel: 'Unit V: Statistics and Probability',
    formula: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)  |  P(not A) = 1 − P(A)',
    tip: 'Events, occurrence of events (not, and, or), exhaustive and mutually exclusive events, and axiomatic (set-theoretic) probability.',
    keyTopics: [
      'Mutually exclusive (A ∩ B = ∅) and exhaustive (E₁ ∪ E₂ ∪ ... = S) events',
      'Axiomatic probability rules: 0 ≤ P(E) ≤ 1 and P(S) = 1',
      'Probability of "not", "and", and "or" events via set operations'
    ],
    example: 'If P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2, then P(A ∪ B) = 0.7.'
  }
]);

const CBSE_11_PHYSICS = buildRichChapters('cbse11', 'CBSE Class 11 (2026–27)', 'Physics', [
  {
    num: 1,
    name: 'Units and Measurements',
    unitLabel: 'Unit I: Physical World and Measurements',
    formula: '[Force] = [M¹ L¹ T⁻²]  |  Significant Figures & Dimensions',
    tip: 'Need for measurement, SI fundamental and derived units, significant figures, uncertainty in results, dimensions, and dimensional analysis.',
    keyTopics: [
      'SI base and supplementary units; derived units across mechanics and electromagnetism',
      'Significant figures and determining uncertainty in experimental results',
      'Dimensional analysis: checking equation homogeneity and deriving physical relations'
    ]
  },
  {
    num: 2,
    name: 'Motion in a Straight Line',
    unitLabel: 'Unit II: Kinematics',
    formula: 'v = u + at  |  s = ut + ½at²  |  v² − u² = 2as',
    tip: 'Frame of reference, elementary calculus for motion, average vs instantaneous speed & velocity, position-time & velocity-time graphs, and uniformly accelerated motion.',
    keyTopics: [
      'Differentiation (v = dx/dt, a = dv/dt) and integration for 1D kinematics',
      'Position-time (x–t) and velocity-time (v–t) graphs (slope and area)',
      'Graphical and calculus derivation of kinematic equations for constant acceleration'
    ]
  },
  {
    num: 3,
    name: 'Motion in a Plane',
    unitLabel: 'Unit II: Kinematics',
    formula: 'R = (u² sin 2θ)/g  |  a_c = v²/r',
    tip: 'Scalars vs vectors, vector addition/subtraction, unit vectors, rectangular components, dot & cross products, projectile motion, and uniform circular motion.',
    keyTopics: [
      'Vector resolution in 2D, scalar (dot) product A·B, and vector (cross) product A × B',
      'Projectile motion: parabolic trajectory, time of flight, maximum height, and range',
      'Uniform circular motion: angular velocity ω and centripetal acceleration'
    ]
  },
  {
    num: 4,
    name: 'Laws of Motion',
    unitLabel: 'Unit III: Laws of Motion',
    formula: 'F = dp/dt = ma  |  f_s ≤ μ_s N  |  tan θ = v²/(rg)',
    tip: 'Inertia, Newton’s 1st, 2nd & 3rd laws, impulse, conservation of linear momentum, equilibrium of concurrent forces, friction, lubrication, and banked circular roads.',
    keyTopics: [
      'Newton’s three laws, impulse J = F Δt = Δp, and linear momentum conservation',
      'Static, kinetic, and rolling friction laws with lubrication principles',
      'Dynamics of uniform circular motion on level and banked roads'
    ]
  },
  {
    num: 5,
    name: 'Work, Energy and Power',
    unitLabel: 'Unit IV: Work, Energy and Power',
    formula: 'W = ∫ F·dx  |  ΔK = W_net  |  U_spring = ½kx²',
    tip: 'Work by constant & variable forces, kinetic energy, work-energy theorem, power, spring potential energy, conservative/non-conservative forces, vertical circle, and collisions.',
    keyTopics: [
      'Work-energy theorem and variable-force work calculation',
      'Conservative forces, mechanical energy conservation, and vertical circular motion',
      'Elastic and inelastic collisions in one and two dimensions'
    ]
  },
  {
    num: 6,
    name: 'System of Particles and Rotational Motion',
    unitLabel: 'Unit V: Motion of System of Particles and Rigid Body',
    formula: 'τ = r × F = Iα  |  L = Iω  |  I = Σ m_i r_i²',
    tip: 'Centre of mass of two-particle system and uniform rod, torque, angular momentum conservation, rigid-body equilibrium, rotational equations, moment of inertia, and radius of gyration.',
    keyTopics: [
      'Centre of mass motion and linear momentum conservation of a system',
      'Torque τ = r × F, angular momentum L = r × p, and conservation of L',
      'Moment of inertia I, radius of gyration k, and equations of rotational motion'
    ]
  },
  {
    num: 7,
    name: 'Gravitation',
    unitLabel: 'Unit VI: Gravitation',
    formula: 'F = G m₁m₂ / r²  |  v_e = √(2GM / R)  |  v_o = √(GM / r)',
    tip: 'Kepler’s planetary laws, universal law of gravitation, variation of g with altitude & depth, gravitational potential & potential energy, escape speed, and orbital satellite energy.',
    keyTopics: [
      'Kepler’s three laws and Newton’s universal law of gravitation',
      'Variation of acceleration due to gravity g with height h and depth d',
      'Gravitational potential energy, escape speed, orbital velocity, and total satellite energy'
    ]
  },
  {
    num: 8,
    name: 'Mechanical Properties of Solids',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    formula: 'Y = Stress / Strain = (F/A) / (ΔL/L)  |  u = ½ Stress × Strain',
    tip: 'Elasticity, stress-strain curve, Hooke’s law, Young’s modulus, bulk modulus, shear modulus of rigidity, Poisson’s ratio, and elastic potential energy.',
    keyTopics: [
      'Stress-strain diagram (proportional limit, yield point, fracture point) and Hooke’s law',
      'Young’s modulus, bulk modulus, shear modulus, and Poisson’s ratio',
      'Elastic energy density and structural applications of elastic behavior'
    ]
  },
  {
    num: 9,
    name: 'Mechanical Properties of Fluids',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    formula: 'P = P₀ + ρgh  |  P + ½ρv² + ρgh = const  |  h = 2T cos θ / (rρg)',
    tip: 'Fluid pressure, Pascal’s law (hydraulic lift/brakes), viscosity, Stokes’ law, terminal velocity, Bernoulli’s theorem (Torricelli & dynamic lift), surface tension, and capillary rise.',
    keyTopics: [
      'Pascal’s law, hydraulic lift/brakes, and pressure variation with depth',
      'Viscosity, Stokes’ law F = 6πηrv, streamline/turbulent flow, and Bernoulli’s theorem',
      'Surface energy, surface tension, excess pressure in drops/bubbles, and capillary rise'
    ]
  },
  {
    num: 10,
    name: 'Thermal Properties of Matter',
    unitLabel: 'Unit VII: Properties of Bulk Matter',
    formula: 'ΔL = LαΔT  |  Q = mcΔT  |  λ_m T = b (Wien’s Law)',
    tip: 'Heat, temperature, thermal expansion, anomalous expansion of water, specific heat (Cp, Cv), calorimetry, latent heat, conduction, convection, radiation, Wien’s & Stefan’s laws.',
    keyTopics: [
      'Linear, area, and volume thermal expansion plus anomalous expansion of water',
      'Calorimetry, specific heat capacities, and latent heat of fusion/vaporization',
      'Heat transfer modes, thermal conductivity, blackbody radiation, Wien’s and Stefan’s laws'
    ]
  },
  {
    num: 11,
    name: 'Thermodynamics',
    unitLabel: 'Unit VIII: Thermodynamics',
    formula: 'ΔQ = ΔU + ΔW  |  PV = μRT  |  PV^γ = constant',
    tip: 'Thermal equilibrium, Zeroth law, internal energy, First law, Second law of thermodynamics, state variables, isothermal, adiabatic, reversible, irreversible, and cyclic processes.',
    keyTopics: [
      'Zeroth law of thermodynamics and concept of temperature',
      'First law ΔQ = ΔU + ΔW applied to isothermal and adiabatic processes',
      'Second law of thermodynamics and reversible vs irreversible cyclic processes'
    ]
  },
  {
    num: 12,
    name: 'Kinetic Theory',
    unitLabel: 'Unit IX: Behavior of Perfect Gases and Kinetic Theory of Gases',
    formula: 'P = (1/3) ρ v²_rms  |  E_avg = (f/2) k_B T',
    tip: 'Ideal gas equation, work in gas compression, kinetic pressure assumptions, kinetic temperature, RMS speed, degrees of freedom, equipartition of energy, and mean free path.',
    keyTopics: [
      'Kinetic theory assumptions and pressure derivation P = (1/3)nmv²_rms',
      'Kinetic interpretation of temperature and RMS speed v_rms = √(3RT/M)',
      'Degrees of freedom, law of equipartition of energy, specific heats, and mean free path'
    ]
  },
  {
    num: 13,
    name: 'Oscillations',
    unitLabel: 'Unit X: Oscillations and Waves',
    formula: 'x(t) = A sin(ωt + φ)  |  a = −ω²x  |  T = 2π √(l/g)',
    tip: 'Periodic motion (time period, frequency), SHM equations & uniform circular projection, phase, velocity/acceleration/energy in SHM, spring oscillations, and simple pendulum.',
    keyTopics: [
      'Simple Harmonic Motion (SHM): displacement, velocity, acceleration, and phase',
      'Kinetic and potential energy conservation in SHM',
      'Restoring force in spring-mass system and simple pendulum period T = 2π√(l/g)'
    ]
  },
  {
    num: 14,
    name: 'Waves',
    unitLabel: 'Unit X: Oscillations and Waves',
    formula: 'v = νλ  |  y = A sin(kx − ωt)  |  f_beat = |ν₁ − ν₂|',
    tip: 'Transverse & longitudinal waves, wave speed in media, displacement relation for progressive wave, superposition principle, reflection, standing waves in strings/organ pipes, and beats.',
    keyTopics: [
      'Progressive wave equation, speed v = √(T/μ) on strings and v = √(γP/ρ) in gases',
      'Superposition principle, wave reflection, and standing waves (nodes & antinodes)',
      'Harmonics in stretched strings, closed/open organ pipes, and beats'
    ]
  }
]);

const CBSE_11_CHEMISTRY = buildRichChapters('cbse11', 'CBSE Class 11 (2026–27)', 'Chemistry', [
  {
    num: 1,
    name: 'Some Basic Concepts of Chemistry',
    unitLabel: 'Unit 1',
    formula: 'n = Mass / Molar Mass  |  Molarity M = n / V(L)',
    tip: 'Importance of chemistry, nature & properties of matter, uncertainty in measurement, laws of chemical combination, Dalton’s theory, mole concept, percentage composition, and stoichiometry.',
    keyTopics: [
      'Laws of chemical combination and Dalton’s atomic theory',
      'Mole concept, molar mass, Avogadro number, and empirical vs molecular formula',
      'Stoichiometry, limiting reagent, and solution concentration terms'
    ]
  },
  {
    num: 2,
    name: 'Structure of Atom',
    unitLabel: 'Unit 2',
    formula: 'E = hν  |  λ = h/(mv)  |  Δx · Δp ≥ h/(4π)',
    tip: 'Sub-atomic particles, atomic models, Bohr’s model for hydrogen, de Broglie dual behavior, Heisenberg uncertainty principle, quantum numbers, orbital shapes, and electronic configurations.',
    keyTopics: [
      'Bohr model energy levels and hydrogen emission spectrum',
      'de Broglie matter waves and Heisenberg’s uncertainty principle',
      'Quantum numbers (n, l, m, s), s/p/d orbitals, Aufbau, Pauli, and Hund’s rules'
    ]
  },
  {
    num: 3,
    name: 'Classification of Elements and Periodicity in Properties',
    unitLabel: 'Unit 3',
    formula: 'Atomic Radius ↓ across period  |  Ionization Enthalpy ↑ across period',
    tip: 'Genesis of periodic table, modern periodic law, IUPAC nomenclature (Z > 100), s/p/d/f block configurations, and periodic trends in radius, ionization enthalpy, electron gain, and electronegativity.',
    keyTopics: [
      'Modern periodic law, IUPAC naming for Z > 100, and s/p/d/f block classification',
      'Periodic trends in atomic/ionic radii and ionization enthalpy',
      'Electron gain enthalpy, electronegativity, and periodic valency trends'
    ]
  },
  {
    num: 4,
    name: 'Chemical Bonding and Molecular Structure',
    unitLabel: 'Unit 4',
    formula: 'Bond Order = ½(N_b − N_a)  |  μ = q × d',
    tip: 'Kossel-Lewis octet approach, ionic bond, bond parameters, VSEPR theory, Valence Bond Theory, hybridization (sp, sp², sp³), Molecular Orbital Theory (diatomics), and hydrogen bonding.',
    keyTopics: [
      'Ionic/covalent bond parameters, dipole moment, and Fajan’s rules',
      'VSEPR molecular shapes and sp, sp², sp³ hybridization',
      'Molecular Orbital Theory (MOT) for homonuclear diatomics and hydrogen bonding'
    ]
  },
  {
    num: 5,
    name: 'Thermodynamics',
    unitLabel: 'Unit 5',
    formula: 'ΔU = q + w  |  ΔH = ΔU + Δn_g RT  |  ΔG = ΔH − TΔS',
    tip: 'Thermodynamic state variables, calorimetry (ΔU, ΔH), reaction enthalpies (combustion, formation, bond, Hess’s law), entropy, spontaneity, and Gibbs energy relation to equilibrium.',
    keyTopics: [
      'First law ΔU = q + w and calorimetry for ΔU and enthalpy ΔH',
      'Hess’s law of constant heat summation and standard reaction enthalpies',
      'Entropy ΔS, Gibbs free energy ΔG = ΔH − TΔS, and spontaneity criterion (ΔG < 0)'
    ]
  },
  {
    num: 6,
    name: 'Equilibrium',
    unitLabel: 'Unit 6',
    formula: 'K_p = K_c (RT)^Δn  |  pH = −log[H⁺]  |  ΔG° = −RT ln K',
    tip: 'Physical & chemical dynamic equilibrium, law of mass action, Kp vs Kc, Le Chatelier’s principle, Arrhenius/Bronsted/Lewis acids & bases, ionization, buffers, and solubility product K_sp.',
    keyTopics: [
      'Dynamic equilibrium, equilibrium constants Kc & Kp, and reaction quotient Q',
      'Le Chatelier’s principle (temperature, pressure, concentration effects)',
      'Ionic equilibrium: pH scale, weak acid/base Ka/Kb, buffer solutions, and K_sp'
    ]
  },
  {
    num: 7,
    name: 'Redox Reactions',
    unitLabel: 'Unit 7',
    formula: 'Oxidation = Loss of e⁻ (↑ ON)  |  Reduction = Gain of e⁻ (↓ ON)',
    tip: 'Classical & electronic concepts of oxidation/reduction, oxidation numbers, balancing redox equations, types of redox reactions, and standard electrode processes.',
    keyTopics: [
      'Electron-transfer definition of oxidation, reduction, oxidizing & reducing agents',
      'Assigning oxidation numbers and balancing by ion-electron / ON methods',
      'Redox reactions in electrochemical cells and standard electrode potentials'
    ]
  },
  {
    num: 8,
    name: 'Organic Chemistry – Some Basic Principles and Techniques',
    unitLabel: 'Unit 8',
    formula: 'IUPAC: Secondary Prefix + Primary Prefix + Word Root + Suffix',
    tip: 'Tetravalence of carbon, structural representations, IUPAC nomenclature, isomerism, reaction mechanisms (inductive, resonance, hyperconjugation, carbocations), purification, and elemental analysis.',
    keyTopics: [
      'Hybridization in organic molecules, structural formulas, and IUPAC nomenclature',
      'Structural & stereoisomerism; inductive, electromeric, resonance & hyperconjugation effects',
      'Purification (crystallization, distillation, chromatography) and qualitative/quantitative analysis'
    ]
  },
  {
    num: 9,
    name: 'Hydrocarbons',
    unitLabel: 'Unit 9',
    formula: 'Alkanes C_nH_(2n+2)  |  Alkenes C_nH_(2n)  |  Alkynes C_nH_(2n−2)',
    tip: 'Classification, alkanes (conformations, halogenation), alkenes (geometrical isomerism, Markovnikov addition, ozonolysis), alkynes (acidic character), and aromatic benzene (electrophilic substitution).',
    keyTopics: [
      'Alkanes: nomenclature, conformations of ethane, combustion & free-radical halogenation',
      'Alkenes & Alkynes: cis-trans isomerism, Markovnikov/peroxide addition, ozonolysis',
      'Aromatic hydrocarbons: Huckel aromaticity (4n+2 π e⁻) and benzene electrophilic substitution'
    ]
  }
]);

const CBSE_11_BIOLOGY = buildRichChapters('cbse11', 'CBSE Class 11 (2026–27)', 'Biology', [
  {
    num: 1,
    name: 'The Living World',
    unitLabel: 'Unit I: Diversity of Living Organisms',
    formula: 'Taxonomic Hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species',
    tip: 'Biodiversity, need for classification, three domains of life, taxonomy and systematics, species concept, taxonomical hierarchy, and binomial nomenclature.',
    keyTopics: [
      'Biodiversity and the three domains of life (Archaea, Bacteria, Eukarya)',
      'Taxonomy vs systematics, species concept, and 7-rank taxonomic hierarchy',
      'Binomial nomenclature rules (ICBN / ICZN)'
    ]
  },
  {
    num: 2,
    name: 'Biological Classification',
    unitLabel: 'Unit I: Diversity of Living Organisms',
    formula: 'Whittaker’s 5 Kingdoms: Monera, Protista, Fungi, Plantae, Animalia',
    tip: 'Five kingdom classification, Monera (bacteria/cyanobacteria), Protista, Fungi (Phycomycetes, Ascomycetes, Basidiomycetes, Deuteromycetes), Lichens, Viruses, and Viroids.',
    keyTopics: [
      'Five-kingdom classification criteria (cell type, body organization, nutrition)',
      'Characteristics of Monera, Protista, and major classes of Fungi',
      'Acellular entities and symbioses: Viruses, Viroids, Prions, and Lichens'
    ]
  },
  {
    num: 3,
    name: 'Plant Kingdom',
    unitLabel: 'Unit I: Diversity of Living Organisms',
    formula: 'Plant Groups: Algae → Bryophyta → Pteridophyta → Gymnospermae → Angiospermae',
    tip: 'Classification of plants into major groups with salient features and examples of Algae (Chlorophyceae, Phaeophyceae, Rhodophyceae), Bryophytes, Pteridophytes, Gymnosperms, and Angiosperms.',
    keyTopics: [
      'Algae (green, brown, red) pigments, storage food, and ecological roles',
      'Bryophytes (amphibians of plant kingdom) and Pteridophytes (first vascular plants)',
      'Gymnosperms (naked seeds) and Angiosperms (flowering plants)'
    ]
  },
  {
    num: 4,
    name: 'Animal Kingdom',
    unitLabel: 'Unit I: Diversity of Living Organisms',
    formula: 'Basis: Symmetry, Coelom, Germ Layers, Segmentation, Notochord',
    tip: 'Salient features and classification of non-chordates up to phyla level and chordates up to class level with diagnostic examples.',
    keyTopics: [
      'Classification bases: symmetry, diploblastic/triploblastic, acoelomate/pseudocoelomate/coelomate',
      'Non-chordate phyla from Porifera to Hemichordata',
      'Chordates: Urochordata, Cephalochordata, and Vertebrata classes (Cyclostomata to Mammalia)'
    ]
  },
  {
    num: 5,
    name: 'Morphology of Flowering Plants',
    unitLabel: 'Unit II: Structural Organization in Plants and Animals',
    formula: 'Floral Formula Symbols: ⊕ (Actinomorphic), % (Zygomorphic), K, C, A, G',
    tip: 'Morphology of root, stem, leaf, racemose/cymose inflorescence, flower, placentation, fruit, and seed, with family Solanaceae description.',
    keyTopics: [
      'Regions and modifications of root, stem, leaf venation, and phyllotaxy',
      'Inflorescence types, floral parts, aestivation, and placentation',
      'Seed structure (monocot/dicot) and floral description of family Solanaceae'
    ]
  },
  {
    num: 6,
    name: 'Anatomy of Flowering Plants',
    unitLabel: 'Unit II: Structural Organization in Plants and Animals',
    formula: 'Tissue Systems: Epidermal | Ground | Vascular (Xylem + Phloem)',
    tip: 'Anatomy and functions of epidermal, ground, and vascular tissue systems in dicot and monocot roots, stems, and leaves.',
    keyTopics: [
      'Epidermal tissue system (stomata, trichomes) and ground tissue',
      'Vascular bundles: open/closed, conjoint/radial, exarch vs endarch xylem',
      'Internal anatomical differences between dicot and monocot roots, stems, and leaves'
    ]
  },
  {
    num: 7,
    name: 'Structural Organisation in Animals',
    unitLabel: 'Unit II: Structural Organization in Plants and Animals',
    formula: 'Frog (Rana tigrina): Cutaneous, Buccopharyngeal & Pulmonary Respiration',
    tip: 'Morphology, anatomy, and functions of digestive, circulatory, respiratory, nervous, and reproductive systems of frog.',
    keyTopics: [
      'External morphology and sexual dimorphism in frog',
      'Digestive, respiratory, and 3-chambered heart circulatory system of frog',
      'Excretory, neural, and reproductive anatomy of frog'
    ]
  },
  {
    num: 8,
    name: 'Cell-The Unit of Life',
    unitLabel: 'Unit III: Cell: Structure and Function',
    formula: 'Prokaryotes (70S ribosomes) vs Eukaryotes (80S ribosomes + membrane organelles)',
    tip: 'Cell theory, prokaryotic vs eukaryotic cells, plant vs animal cell, plasma membrane (fluid mosaic model), endomembrane system (ER, Golgi, lysosomes, vacuoles), mitochondria, plastids, and nucleus.',
    keyTopics: [
      'Cell theory, prokaryotic cell envelope, mesosomes, and plasmids',
      'Fluid mosaic model of cell membrane, cell wall, and endomembrane system',
      'Ultrastructure and functions of mitochondria, chloroplasts, ribosomes, cytoskeleton, and nucleus'
    ]
  },
  {
    num: 9,
    name: 'Biomolecules',
    unitLabel: 'Unit III: Cell: Structure and Function',
    formula: 'Lock-and-Key / Induced Fit  |  V_max & K_m (Michaelis Constant)',
    tip: 'Chemical constituents of living cells: structure and function of proteins, carbohydrates, lipids, and nucleic acids; enzyme classification, properties, and mechanism of enzyme action.',
    keyTopics: [
      'Primary & secondary metabolites; amino acids, proteins (primary–quaternary structure)',
      'Polysaccharides, lipids, and nucleic acids (DNA/RNA nucleotides)',
      'Enzymes: activation energy lowering, temperature/pH/substrate effects, and 6 IUB classes'
    ]
  },
  {
    num: 10,
    name: 'Cell Cycle and Cell Division',
    unitLabel: 'Unit III: Cell: Structure and Function',
    formula: 'Interphase (G₁ → S → G₂) → M-Phase (Mitosis / Meiosis I & II)',
    tip: 'Phases of cell cycle (G₁, S DNA replication, G₂, G₀), equational division (mitosis), reductional division (meiosis I & II including crossing over), and biological significance.',
    keyTopics: [
      'Interphase checkpoints and DNA doubling during S phase',
      'Mitosis stages (Prophase, Metaphase, Anaphase, Telophase) and cytokinesis',
      'Meiosis I (Prophase I: Leptotene–Diakinesis crossing over) and Meiosis II significance'
    ]
  },
  {
    num: 11,
    name: 'Photosynthesis in Higher Plants',
    unitLabel: 'Unit IV: Plant Physiology',
    formula: '6CO₂ + 12H₂O —(Light, Chl a)→ C₆H₁₂O₆ + 6H₂O + 6O₂',
    tip: 'Site of photosynthesis, pigments, light reaction (cyclic & non-cyclic photophosphorylation), chemiosmotic ATP synthesis, Calvin (C3) & Hatch-Slack (C4) pathways, photorespiration, and limiting factors.',
    keyTopics: [
      'Chloroplast structure, photosystems PS I & PS II, and Z-scheme electron transport',
      'Chemiosmotic hypothesis for ATP synthesis and Calvin cycle (RuBisCO)',
      'C4 pathway (Kranz anatomy), C2 photorespiration, and Blackman’s law of limiting factors'
    ]
  },
  {
    num: 12,
    name: 'Respiration in Plants',
    unitLabel: 'Unit IV: Plant Physiology',
    formula: 'RQ = Volume of CO₂ evolved / Volume of O₂ consumed',
    tip: 'Gaseous exchange, glycolysis (EMP pathway), anaerobic fermentation, Krebs (TCA) cycle, mitochondrial electron transport system (ETS), ATP yield, amphibolic pathway, and respiratory quotient.',
    keyTopics: [
      'Glycolysis (glucose → 2 pyruvate) and alcoholic/lactic acid fermentation',
      'Aerobic respiration: Link reaction, Krebs TCA cycle, and oxidative phosphorylation ETS',
      'Net ATP balance sheet, amphibolic nature of respiration, and RQ values'
    ]
  },
  {
    num: 13,
    name: 'Plant - Growth and Development',
    unitLabel: 'Unit IV: Plant Physiology',
    formula: 'Absolute Growth Rate & Relative Growth Rate  |  S-shaped Sigmoid Curve',
    tip: 'Seed germination, arithmetic & geometric growth phases, differentiation/dedifferentiation/redifferentiation, and five plant growth regulators (Auxin, Gibberellin, Cytokinin, Ethylene, ABA).',
    keyTopics: [
      'Phases of growth (meristematic, elongation, maturation) and sigmoid growth curve',
      'Plasticity, differentiation, dedifferentiation, and redifferentiation',
      'Physiological roles of Auxin, Gibberellins, Cytokinins, Ethylene, and Abscisic acid'
    ]
  },
  {
    num: 14,
    name: 'Breathing and Exchange of Gases',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Vital Capacity (VC) = ERV + TV + IRV  |  Hb + 4O₂ ⇌ Hb(O₂)₄',
    tip: 'Human respiratory tract, breathing mechanism & regulation, pulmonary volumes & capacities, alveolar gas exchange, O₂ & CO₂ transport, and respiratory disorders.',
    keyTopics: [
      'Mechanism of inspiration/expiration and spirometry respiratory volumes/capacities',
      'Partial pressures (pO₂, pCO₂), oxygen-haemoglobin dissociation curve, and CO₂ bicarbonate transport',
      'Neural regulation and disorders: asthma, emphysema, occupational respiratory diseases'
    ]
  },
  {
    num: 15,
    name: 'Body Fluids and Circulation',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Cardiac Output = Stroke Volume × Heart Rate (≈ 70 mL × 72 ≈ 5 L/min)',
    tip: 'Blood plasma, formed elements, ABO/Rh blood groups, coagulation, lymph, human heart structure, cardiac cycle, ECG (P-QRS-T), double circulation, and circulatory disorders.',
    keyTopics: [
      'Blood composition, ABO/Rh compatibility, clotting cascade, and lymphatic system',
      'Human heart conducting system (SA/AV node), cardiac cycle (0.8 s), and ECG waves',
      'Double circulation and disorders: hypertension, CAD, angina pectoris, heart failure'
    ]
  },
  {
    num: 16,
    name: 'Excretory Products and their Elimination',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Normal GFR ≈ 125 mL/min (180 L/day)  |  RAAS & ADH Osmoregulation',
    tip: 'Ammonotelism, ureotelism, uricotelism, human kidney & nephron structure, urine formation (filtration, reabsorption, secretion), counter-current mechanism, RAAS/ANF/ADH regulation, and dialysis.',
    keyTopics: [
      'Nitrogenous waste modes and structure of nephron (Malpighian body, Loop of Henle)',
      'Glomerular filtration (GFR), tubular reabsorption/secretion, and counter-current concentration',
      'Hormonal kidney regulation (ADH, RAAS, ANF) and renal disorders / hemodialysis'
    ]
  },
  {
    num: 17,
    name: 'Locomotion and Movement',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Sarcomere (Z-line to Z-line)  |  206 Bones (80 Axial + 126 Appendicular)',
    tip: 'Amoeboid, ciliary & muscular movement, skeletal muscle ultrastructure (actin/myosin), sliding filament mechanism, human skeletal system, joints, and muscular/skeletal disorders.',
    keyTopics: [
      'Contractile proteins (actin, myosin, troponin, tropomyosin) and sliding filament theory',
      'Axial and appendicular skeleton and classification of fibrous, cartilaginous, & synovial joints',
      'Disorders: myasthenia gravis, tetany, muscular dystrophy, arthritis, osteoporosis, gout'
    ]
  },
  {
    num: 18,
    name: 'Neural Control and Coordination',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Resting Potential ≈ −70 mV  |  Depolarization (Na⁺ influx) → Repolarization (K⁺ efflux)',
    tip: 'Neuron structure, human CNS (brain regions) & PNS/visceral nervous system, resting membrane potential, action potential propagation, and synaptic transmission.',
    keyTopics: [
      'Myelinated vs non-myelinated neurons and electrical/chemical synapses',
      'Generation and conduction of nerve impulse across axon membrane',
      'Forebrain (cerebrum, thalamus, hypothalamus), midbrain, and hindbrain functions'
    ]
  },
  {
    num: 19,
    name: 'Chemical Coordination and Integration',
    unitLabel: 'Unit V: Human Physiology',
    formula: 'Feedback Axes: Hypothalamus → Pituitary → Target Endocrine Glands',
    tip: 'Endocrine glands and hormones (hypothalamus, pituitary, pineal, thyroid, parathyroid, thymus, adrenal, pancreas, gonads), hormone action mechanism, and hypo/hypersecretion disorders.',
    keyTopics: [
      'Hypothalamic releasing/inhibiting hormones and anterior/posterior pituitary hormones',
      'Thyroid, parathyroid, adrenal cortex/medulla, insulin/glucagon, and gonadal hormones',
      'Mechanism of steroid vs peptide hormone action and endocrine disorders (diabetes, goitre, Addison’s)'
    ]
  }
]);

// ============================================================================
// CBSE CLASS XII (2026–27) — VERIFIED FROM OFFICIAL CBSE 2026–27 PDFs
// ============================================================================

const CBSE_12_MATH = buildRichChapters('cbse12', 'CBSE Class 12 (2026–27)', 'Mathematics', [
  {
    num: 1,
    name: 'Relations and Functions',
    unitLabel: 'Unit I: Relations and Functions',
    formula: 'Equivalence = Reflexive + Symmetric + Transitive  |  Bijective = One-One + Onto',
    tip: 'Types of relations (reflexive, symmetric, transitive, equivalence) and types of functions (one-one/injective, onto/surjective, bijective).',
    keyTopics: [
      'Testing reflexive, symmetric, and transitive relations for equivalence classes',
      'Proving one-one (injective) and onto (surjective) functions',
      'Bijective mappings on finite and real sets'
    ]
  },
  {
    num: 2,
    name: 'Inverse Trigonometric Functions',
    unitLabel: 'Unit I: Relations and Functions',
    formula: 'sin⁻¹x ∈ [−π/2, π/2]  |  cos⁻¹x ∈ [0, π]  |  tan⁻¹x ∈ (−π/2, π/2)',
    tip: 'Definition, domain, range, principal value branches, and graphs of inverse trigonometric functions.',
    keyTopics: [
      'Domain restrictions that make trigonometric functions invertible',
      'Principal value branches for sin⁻¹x, cos⁻¹x, tan⁻¹x, cosec⁻¹x, sec⁻¹x, cot⁻¹x',
      'Graphs and elementary principal-value evaluations'
    ]
  },
  {
    num: 3,
    name: 'Matrices',
    unitLabel: 'Unit II: Algebra',
    formula: '(AB)ᵀ = BᵀAᵀ  |  A = ½(A + Aᵀ) + ½(A − Aᵀ)',
    tip: 'Order, types of matrices, zero/identity matrices, transpose, symmetric & skew-symmetric matrices, matrix addition/multiplication/scalar properties, and uniqueness of inverse.',
    keyTopics: [
      'Matrix algebra, non-commutativity AB ≠ BA, and zero-product divisors',
      'Transpose, symmetric (Aᵀ = A), and skew-symmetric (Aᵀ = −A) decomposition',
      'Invertible matrices and uniqueness of inverse A⁻¹'
    ]
  },
  {
    num: 4,
    name: 'Determinants',
    unitLabel: 'Unit II: Algebra',
    formula: 'A⁻¹ = adj(A) / |A| (|A| ≠ 0)  |  X = A⁻¹B',
    tip: 'Determinants up to 3 × 3, minors, co-factors, area of triangle, adjoint & inverse of square matrix, consistency of linear equations, and solving AX = B.',
    keyTopics: [
      'Determinants of order 1, 2, 3, minors, cofactors, and triangle area application',
      'Adjoint adj(A), inverse A⁻¹ = adj(A)/|A|, and property |adj A| = |A|^(n−1)',
      'Consistency/inconsistency and matrix-inverse solution of linear systems in 2 or 3 variables'
    ]
  },
  {
    num: 5,
    name: 'Continuity and Differentiability',
    unitLabel: 'Unit III: Calculus',
    formula: 'd/dx(f(g(x))) = f′(g(x)) g′(x)  |  d/dx(sin⁻¹x) = 1/√(1 − x²)',
    tip: 'Continuity, differentiability, chain rule, derivatives of inverse trig, implicit, exponential, logarithmic, and parametric functions, logarithmic differentiation, and second-order derivatives.',
    keyTopics: [
      'Left/right limits for continuity and differentiability of functions',
      'Chain rule, implicit differentiation, inverse trig derivatives, and logarithmic differentiation',
      'Parametric derivatives (dy/dx = (dy/dt)/(dx/dt)) and second-order derivative d²y/dx²'
    ]
  },
  {
    num: 6,
    name: 'Applications of Derivatives',
    unitLabel: 'Unit III: Calculus',
    formula: 'f′(x) > 0 ⇒ Increasing  |  f′(c) = 0, f″(c) < 0 ⇒ Local Maximum',
    tip: 'Rate of change of quantities, strictly increasing/decreasing intervals, local & absolute maxima/minima (first and second derivative tests), and optimization word problems.',
    keyTopics: [
      'Rate of change dy/dt in geometry and related-rate physical problems',
      'Increasing and decreasing function intervals using sign of f′(x)',
      'First & second derivative tests for local/absolute extrema and applied optimization'
    ]
  },
  {
    num: 7,
    name: 'Integrals',
    unitLabel: 'Unit III: Calculus',
    formula: '∫ u v dx = u ∫v dx − ∫(u′ ∫v dx) dx  |  ∫_a^b f(x) dx = F(b) − F(a)',
    tip: 'Integration as antiderivative, substitution, partial fractions, integration by parts, standard quadratic/radical forms, Fundamental Theorem of Calculus, and definite integral properties.',
    keyTopics: [
      'Indefinite integration by substitution, partial fractions, and by parts (ILATE)',
      'Standard forms ∫dx/(x²±a²), ∫dx/√(a²−x²), ∫√(a²±x²)dx, and linear/quadratic forms',
      'Definite integrals, Fundamental Theorem of Calculus, and King’s/even-odd properties'
    ]
  },
  {
    num: 8,
    name: 'Application of the Integrals',
    unitLabel: 'Unit III: Calculus',
    formula: 'Area = ∫_a^b |y| dx  or  ∫_c^d |x| dy',
    tip: 'Finding the area bounded under simple curves in standard form: straight lines, circles, parabolas, and ellipses.',
    keyTopics: [
      'Sketching standard curves (lines, circles, parabolas, ellipses) and finding limits',
      'Computing area enclosed between a curve and coordinate axes using vertical/horizontal strips',
      'Symmetry shortcuts for closed areas of circles and ellipses'
    ]
  },
  {
    num: 9,
    name: 'Differential Equations',
    unitLabel: 'Unit III: Calculus',
    formula: 'dy/dx + Py = Q  ⇒  I.F. = e^(∫P dx),  y·(I.F.) = ∫ Q·(I.F.) dx + C',
    tip: 'Order & degree, general/particular solutions, separation of variables, homogeneous first-order DEs, and linear differential equations dy/dx + Py = Q and dx/dy + Px = Q.',
    keyTopics: [
      'Identifying order and degree of differential equations',
      'Solving variable-separable and homogeneous equations (y = vx)',
      'Integrating factor method for first-order linear differential equations'
    ]
  },
  {
    num: 10,
    name: 'Vectors',
    unitLabel: 'Unit IV: Vectors and Three-dimensional Geometry',
    formula: 'a · b = |a||b| cos θ  |  |a × b| = |a||b| sin θ',
    tip: 'Magnitude, direction cosines/ratios, types of vectors, addition, scalar multiplication, section formula, dot product, and cross product applications.',
    keyTopics: [
      'Position vectors, unit vectors, direction cosines (l² + m² + n² = 1), and section formula',
      'Scalar (dot) product, projection of a vector on another, and perpendicularity',
      'Vector (cross) product, parallelogram/triangle area, and unit normal vector'
    ]
  },
  {
    num: 11,
    name: 'Three-dimensional Geometry',
    unitLabel: 'Unit IV: Vectors and Three-dimensional Geometry',
    formula: 'r = a + λb  |  d = | (a₂ − a₁) · (b₁ × b₂) | / |b₁ × b₂|',
    tip: 'Direction cosines/ratios of line joining two points, Cartesian and vector equations of a line, angle between two lines, skew lines, and shortest distance between two lines.',
    keyTopics: [
      'Vector equation r = a + λb and Cartesian symmetric form of a straight line',
      'Angle between two lines using direction ratios/vectors',
      'Coplanar, parallel, and skew lines; shortest distance between two skew or parallel lines'
    ]
  },
  {
    num: 12,
    name: 'Linear Programming',
    unitLabel: 'Unit V: Linear Programming Problem',
    formula: 'Maximize/Minimize Z = ax + by subject to linear constraints (x ≥ 0, y ≥ 0)',
    tip: 'Constraints, objective function, optimization, graphical corner-point method in two variables, bounded/unbounded feasible regions, and optimal solutions.',
    keyTopics: [
      'Identifying constraints, objective function Z, and non-negativity conditions',
      'Plotting half-planes to find bounded or unbounded feasible regions',
      'Corner-point theorem to find maximum and minimum values of Z'
    ]
  },
  {
    num: 13,
    name: 'Probability',
    unitLabel: 'Unit VI: Probability',
    formula: 'P(A|B) = P(A ∩ B)/P(B)  |  P(E_i|A) = P(E_i)P(A|E_i) / Σ P(E_j)P(A|E_j)',
    tip: 'Conditional probability, multiplication theorem, independent events, Law of Total Probability, and Bayes’ theorem.',
    keyTopics: [
      'Conditional probability P(A|B) and multiplication theorem for dependent events',
      'Independent events: P(A ∩ B) = P(A)·P(B)',
      'Law of Total Probability and Bayes’ theorem for posterior probability'
    ]
  }
]);

const CBSE_12_PHYSICS = buildRichChapters('cbse12', 'CBSE Class 12 (2026–27)', 'Physics', [
  {
    num: 1,
    name: 'Electric Charges and Fields',
    unitLabel: 'Unit I: Electrostatics',
    formula: 'F = k q₁q₂ / r²  |  Φ = ∮ E·dS = q_enclosed / ε₀',
    tip: 'Charge conservation, Coulomb’s law, superposition, electric field & lines, electric dipole & torque, electric flux, and Gauss’s theorem applications (wire, plane sheet, spherical shell).',
    keyTopics: [
      'Coulomb’s law, superposition principle, and electric field due to point charge & dipole',
      'Torque τ = p × E on an electric dipole in uniform electric field',
      'Gauss’s law and fields of infinite wire, infinite sheet, and thin spherical shell'
    ]
  },
  {
    num: 2,
    name: 'Electrostatic Potential and Capacitance',
    unitLabel: 'Unit I: Electrostatics',
    formula: 'V = kq/r  |  C = ε₀A/d  |  U = ½CV²',
    tip: 'Electric potential & equipotential surfaces, dipole/system potential energy, conductors & dielectrics, polarization, series/parallel capacitors, parallel-plate capacitor with dielectric, and stored energy.',
    keyTopics: [
      'Electrostatic potential due to point charge, dipole, and equipotential surfaces',
      'Dielectrics, polarization, and parallel-plate capacitor with/without dielectric slab',
      'Series/parallel capacitor combinations and electrostatic energy density'
    ]
  },
  {
    num: 3,
    name: 'Current Electricity',
    unitLabel: 'Unit II: Current Electricity',
    formula: 'I = n e A v_d  |  V = E − Ir  |  P/Q = R/S (Wheatstone)',
    tip: 'Drift velocity & mobility, Ohm’s law, linear/non-linear V-I curves, resistivity & temperature dependence, EMF & internal resistance, cell combinations, Kirchhoff’s rules, and Wheatstone bridge.',
    keyTopics: [
      'Drift velocity, mobility, Ohm’s law, and temperature dependence of resistivity',
      'Internal resistance, terminal potential difference, and series/parallel cells',
      'Kirchhoff’s Junction & Loop laws and balanced Wheatstone bridge'
    ]
  },
  {
    num: 4,
    name: 'Moving Charges and Magnetism',
    unitLabel: 'Unit III: Magnetic Effects of Current and Magnetism',
    formula: 'dB = (μ₀/4π)(I dl sin θ)/r²  |  F = q(v × B)  |  ∮ B·dl = μ₀I',
    tip: 'Biot-Savart law, Ampere’s circuital law (wire, solenoid), Lorentz force, force between parallel currents, torque on current loop, magnetic dipole moment, and moving coil galvanometer.',
    keyTopics: [
      'Biot-Savart law for circular current loop and Ampere’s law for wire & solenoid',
      'Lorentz force, force between two parallel currents (definition of ampere)',
      'Moving coil galvanometer, current sensitivity, and conversion to ammeter/voltmeter'
    ]
  },
  {
    num: 5,
    name: 'Magnetism and Matter',
    unitLabel: 'Unit III: Magnetic Effects of Current and Magnetism',
    formula: 'B_axial = (μ₀/4π)(2m/r³)  |  M = m_net / V',
    tip: 'Bar magnet as equivalent solenoid, axial & equatorial magnetic dipole field, torque on magnetic dipole, field lines, and para-, dia-, ferro-magnetic substances & temperature effects.',
    keyTopics: [
      'Bar magnet field lines and qualitative equivalence with a current solenoid',
      'Magnetic properties of diamagnetic, paramagnetic, and ferromagnetic materials',
      'Magnetization and Curie-type temperature dependence of susceptibility'
    ]
  },
  {
    num: 6,
    name: 'Electromagnetic Induction',
    unitLabel: 'Unit IV: Electromagnetic Induction and Alternating Currents',
    formula: 'ε = −dΦ_B/dt  |  ε = −L dI/dt  |  U = ½LI²',
    tip: 'Magnetic flux, Faraday’s laws of electromagnetic induction, Lenz’s law (energy conservation), self-induction, and mutual induction.',
    keyTopics: [
      'Faraday’s laws of induced EMF and Lenz’s law direction conservation',
      'Self-inductance L of a long solenoid and energy stored in magnetic field',
      'Mutual inductance M of coaxial solenoids and coupling'
    ]
  },
  {
    num: 7,
    name: 'Alternating Current',
    unitLabel: 'Unit IV: Electromagnetic Induction and Alternating Currents',
    formula: 'I_rms = I₀/√2  |  Z = √(R² + (X_L − X_C)²)  |  P_avg = V_rms I_rms cos φ',
    tip: 'Peak & RMS AC values, inductive/capacitive reactance, series LCR phasor analysis, resonance, power factor, wattless current, AC generator, and transformer.',
    keyTopics: [
      'RMS/peak values and phase relations in pure R, L, and C AC circuits',
      'Series LCR circuit impedance Z, resonance frequency ω₀ = 1/√(LC), and power factor',
      'Principle and working of AC generator and step-up/step-down transformer'
    ]
  },
  {
    num: 8,
    name: 'Electromagnetic Waves',
    unitLabel: 'Unit V: Electromagnetic waves',
    formula: 'I_d = ε₀ dΦ_E/dt  |  c = 1/√(μ₀ε₀) = E₀/B₀',
    tip: 'Displacement current, transverse nature and properties of EM waves, and the complete electromagnetic spectrum (radio to gamma rays) with applications.',
    keyTopics: [
      'Maxwell’s displacement current and Ampere-Maxwell consistency',
      'Transverse wave nature (E ⊥ B ⊥ propagation) and speed c in vacuum',
      'EM spectrum regions (radio, microwave, IR, visible, UV, X-ray, gamma) and uses'
    ]
  },
  {
    num: 9,
    name: 'Ray Optics and Optical Instruments',
    unitLabel: 'Unit VI: Optics',
    formula: '1/v + 1/u = 1/f (mirror)  |  1/f = (n−1)(1/R₁ − 1/R₂) (lens)',
    tip: 'Spherical mirrors, refraction, total internal reflection & optical fibers, spherical refraction, lens maker’s formula, lens combinations, prism dispersion/deviation, microscopes, and telescopes.',
    keyTopics: [
      'Mirror formula, Snell’s law, total internal reflection, and optical fibers',
      'Refraction at curved surfaces, lens maker’s formula, power, and prism formula',
      'Compound microscope and astronomical telescopes (refracting & reflecting) magnifying power'
    ]
  },
  {
    num: 10,
    name: 'Wave Optics',
    unitLabel: 'Unit VI: Optics',
    formula: 'Fringe Width β = λD/d  |  Single Slit First Min: a sin θ = λ',
    tip: 'Wavefront & Huygens’ principle, reflection/refraction proofs, coherent sources, Young’s double-slit interference fringe width, and single-slit diffraction central maximum width.',
    keyTopics: [
      'Huygens’ principle and wavefront proof of laws of reflection and refraction',
      'Young’s double-slit experiment (YDSE): constructive/destructive conditions and β = λD/d',
      'Single-slit Fraunhofer diffraction and qualitative width of central maximum'
    ]
  },
  {
    num: 11,
    name: 'Dual Nature of Radiation and Matter',
    unitLabel: 'Unit VII: Dual Nature of Radiation and Matter',
    formula: 'K_max = hν − φ₀ = eV₀  |  λ = h / p = h / √(2m eV)',
    tip: 'Photoelectric effect, Hertz & Lenard’s observations, Einstein’s photoelectric equation, threshold frequency & stopping potential, and de Broglie matter waves.',
    keyTopics: [
      'Photoelectric effect curves: photocurrent vs intensity, frequency, and collector potential',
      'Einstein’s photon theory K_max = hν − φ₀ and failure of classical wave theory',
      'de Broglie wavelength of electrons and matter waves'
    ]
  },
  {
    num: 12,
    name: 'Atoms',
    unitLabel: 'Unit VIII: Atoms and Nuclei',
    formula: 'r_n = 0.529 n² Å  |  E_n = −13.6 / n² eV',
    tip: 'Alpha-particle scattering, Rutherford nuclear model, Bohr’s model of hydrogen atom (radius, velocity, and energy of nth orbit), and hydrogen line spectra.',
    keyTopics: [
      'Rutherford alpha-scattering experiment and distance of closest approach',
      'Bohr’s quantization postulates, nth orbit radius r_n ∝ n², and energy E_n ∝ −1/n²',
      'Hydrogen spectral series (Lyman, Balmer, Paschen) qualitative treatment'
    ]
  },
  {
    num: 13,
    name: 'Nuclei',
    unitLabel: 'Unit VIII: Atoms and Nuclei',
    formula: 'R = R₀ A^(1/3)  |  ΔE = Δm · c²',
    tip: 'Nuclear composition & size, nuclear force, Einstein mass-energy equivalence, mass defect, binding energy per nucleon curve, nuclear fission, and nuclear fusion.',
    keyTopics: [
      'Nuclear radius R = R₀A^(1/3), constant nuclear density, and short-range nuclear force',
      'Mass defect Δm and binding energy per nucleon curve stability peaks',
      'Energy release in heavy-nucleus fission and light-nucleus thermonuclear fusion'
    ]
  },
  {
    num: 14,
    name: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
    unitLabel: 'Unit IX: Electronic Devices',
    formula: 'n_e · n_h = n_i²  |  p-n Junction Diode: Half-Wave & Full-Wave Rectifier',
    tip: 'Energy bands in conductors, semiconductors & insulators; intrinsic & extrinsic (p-type, n-type) semiconductors; p-n junction I-V characteristics in forward/reverse bias; and diode rectifier.',
    keyTopics: [
      'Valence band, conduction band, and forbidden energy gap classification',
      'Intrinsic semiconductors and p-type (trivalent) / n-type (pentavalent) doping',
      'p-n junction depletion layer, forward/reverse V-I curves, and rectifier circuits'
    ]
  }
]);

const CBSE_12_CHEMISTRY = buildRichChapters('cbse12', 'CBSE Class 12 (2026–27)', 'Chemistry', [
  {
    num: 1,
    name: 'Solutions',
    unitLabel: 'Unit 1',
    formula: 'p₁ = p₁° x₁ (Raoult)  |  ΔT_b = K_b m  |  π = iCRT',
    tip: 'Concentration expressions, solubility (Henry’s law), vapour pressure & Raoult’s law, ideal/non-ideal solutions, colligative properties (RLVP, ΔTb, ΔTf, osmotic pressure), and van ’t Hoff factor i.',
    keyTopics: [
      'Molarity, molality, mole fraction, Henry’s law, and Raoult’s law',
      'Ideal vs positive/negative deviation azeotropes',
      'Colligative properties, molar mass determination, and abnormal van ’t Hoff factor i'
    ]
  },
  {
    num: 2,
    name: 'Electrochemistry',
    unitLabel: 'Unit 2',
    formula: 'E_cell = E°_cell − (0.059/n) log Q  |  Λ°_m = ν_+ λ°_+ + ν_- λ°_-',
    tip: 'Galvanic cells, Nernst equation, ΔG° = −nFE°, conductance & Kohlrausch’s law, Faraday’s electrolysis laws, primary/secondary batteries, fuel cells, and corrosion.',
    keyTopics: [
      'Galvanic cells, standard electrode potential, and Nernst equation at 298 K',
      'Molar conductivity Λ_m, variation with dilution, and Kohlrausch’s law',
      'Faraday’s laws of electrolysis, lead-acid/Li batteries, H₂–O₂ fuel cell, and rusting'
    ]
  },
  {
    num: 3,
    name: 'Chemical Kinetics',
    unitLabel: 'Unit 3',
    formula: 'k₁ = (2.303/t) log([R]₀/[R])  |  k = A e^(−E_a/RT)',
    tip: 'Reaction rate, rate law, order & molecularity, integrated rate laws for zero & first-order reactions, half-life, Arrhenius activation energy, and collision theory.',
    keyTopics: [
      'Rate law expression, order vs molecularity, and units of rate constant k',
      'Zero-order & first-order integrated equations and half-life (t_1/2 = 0.693/k)',
      'Arrhenius equation for temperature dependence, catalyst effect, and collision theory'
    ]
  },
  {
    num: 4,
    name: 'd and f Block Elements',
    unitLabel: 'Unit 4',
    formula: 'Spin-only Magnetic Moment μ = √(n(n + 2)) BM',
    tip: 'd-block electronic configurations & general trends (oxidation states, color, catalysis, alloys), K₂Cr₂O₇ & KMnO₄, lanthanoid contraction, and actinoids.',
    keyTopics: [
      'Transition element electronic configurations, variable oxidation states, and magnetic moment',
      'Preparation & oxidizing reactions of K₂Cr₂O₇ and KMnO₄',
      'Lanthanoid contraction causes/consequences and actinoid comparison'
    ]
  },
  {
    num: 5,
    name: 'Coordination Compounds',
    unitLabel: 'Unit 5',
    formula: 'Δ_t = (4/9) Δ_o  |  IUPAC: Ligands alphabetically before Central Metal',
    tip: 'Werner’s theory, coordination number, IUPAC nomenclature, structural & stereoisomerism, VBT & Crystal Field Theory (octahedral/tetrahedral splitting), metal carbonyls, and applications.',
    keyTopics: [
      'Werner’s primary/secondary valency, ligands, chelates, and IUPAC naming',
      'Linkage, coordination, ionization, geometrical, and optical isomerism',
      'VBT hybridization, Crystal Field Splitting (Δ_o), and metal carbonyl synergic bonding'
    ]
  },
  {
    num: 6,
    name: 'Haloalkanes and Haloarenes',
    unitLabel: 'Unit 6',
    formula: 'S_N2 (1-step inversion) vs S_N1 (2-step carbocation racemization)',
    tip: 'Classification, nomenclature, C–X bond nature, preparations, S_N1/S_N2 nucleophilic substitution, elimination (Saytzeff), aryl halide resonance stability, and polyhalogen compounds.',
    keyTopics: [
      'Preparation from alcohols/hydrocarbons and C–X bond polarity',
      'S_N1 vs S_N2 mechanisms, optical stereochemistry, and Saytzeff elimination',
      'Low reactivity of haloarenes, Wurtz-Fittig/Fittig reactions, and polyhalogens'
    ]
  },
  {
    num: 7,
    name: 'Alcohols, Phenols and Ethers',
    unitLabel: 'Unit 7',
    formula: 'Williamson Synthesis: R–X + R′–ONa → R–O–R′ + NaX',
    tip: 'Nomenclature, C–O–H / C–O–C structures, preparation & reactions of alcohols and phenols (acidity, Reimer-Tiemann, Kolbe), methanol/ethanol, and Williamson ether synthesis.',
    keyTopics: [
      'Distinguishing 1°, 2°, 3° alcohols (Lucas test, dehydration, oxidation)',
      'Acidity of phenol, electrophilic substitution, Kolbe’s & Reimer-Tiemann reactions',
      'Williamson synthesis of ethers and C–O cleavage by HI'
    ]
  },
  {
    num: 8,
    name: 'Aldehydes, Ketones and Carboxylic Acids',
    unitLabel: 'Unit 8',
    formula: 'Aldol Condensation (α-H)  |  Cannizzaro Reaction (no α-H)',
    tip: 'Carbonyl group polarity, preparations (Rosenmund, Stephen, Etard), nucleophilic addition (HCN, Grignard, NH₂OH), Aldol & Cannizzaro reactions, Tollens/Fehling tests, and carboxylic acid acidity.',
    keyTopics: [
      'Carbonyl preparation methods and nucleophilic addition reactivity order',
      'Aldol condensation, Cannizzaro reaction, Tollens’/Fehling’s/iodoform tests',
      'Carboxylic acid preparation, resonance-stabilized acidity, and HVZ reaction'
    ]
  },
  {
    num: 9,
    name: 'Amines',
    unitLabel: 'Unit 9',
    formula: 'Basicity Order in Aq: 2° > 1° > 3° (Ethyl)  |  ArN₂⁺Cl⁻ Diazonium Coupling',
    tip: 'Classification & structure of amines, Gabriel phthalimide & Hofmann bromamide synthesis, basicity in gas/aqueous phase, Hinsberg test, carbylamine reaction, and diazonium salts.',
    keyTopics: [
      'Preparation via reduction, Gabriel phthalimide, and Hofmann bromamide degradation',
      'Basic strength comparison (inductive + solvation + steric effects) and Hinsberg test',
      'Diazonium salt preparation, Sandmeyer/Gattermann reactions, and azo dye coupling'
    ]
  },
  {
    num: 10,
    name: 'Biomolecules',
    unitLabel: 'Unit 10',
    formula: 'Glucose (Aldohexose)  |  Peptide Bond (–CONH–)  |  DNA Base Pairing (A=T, G≡C)',
    tip: 'Carbohydrates (monosaccharides, glucose cyclic structure, disaccharides, starch/cellulose), amino acids & protein 1°–4° structures, enzymes, vitamins (fat/water soluble), nucleic acids, and hormones.',
    keyTopics: [
      'Open-chain & Haworth pyranose structures of glucose/fructose, reducing vs non-reducing sugars',
      'Zwitterion amino acids, peptide linkage, fibrous/globular proteins, and denaturation',
      'Vitamins (A, B, C, D, E, K), DNA vs RNA nucleotides, and hormones'
    ]
  }
]);

const CBSE_12_BIOLOGY = buildRichChapters('cbse12', 'CBSE Class 12 (2026–27)', 'Biology', [
  {
    num: 1,
    name: 'Sexual Reproduction in Flowering Plants',
    unitLabel: 'Unit VI: Reproduction',
    formula: 'Double Fertilization = Syngamy (2n Zygote) + Triple Fusion (3n PEN)',
    tip: 'Flower structure, micro/megasporogenesis, pollination agencies, outbreeding devices, pollen-pistil interaction, double fertilization, endosperm/embryo/seed/fruit development, apomixis, and polyembryony.',
    keyTopics: [
      'Anther/ovule structure, 7-celled 8-nucleate embryo sac, and pollination types',
      'Outbreeding devices, double fertilization, and 3n endosperm development',
      'Apomixis, parthenocarpy, polyembryony, and seed viability significance'
    ]
  },
  {
    num: 2,
    name: 'Human Reproduction',
    unitLabel: 'Unit VI: Reproduction',
    formula: 'Spermatogenesis (1 → 4 Sperms) vs Oogenesis (1 → 1 Ovum + Polar Bodies)',
    tip: 'Male & female reproductive systems, testis & ovary histology, spermatogenesis, oogenesis, menstrual cycle phases, fertilization, cleavage to blastocyst, implantation, placenta, parturition, and lactation.',
    keyTopics: [
      'Reproductive anatomy and microscopic T.S. of seminiferous tubule & Graafian follicle',
      'Gametogenesis hormonal control (GnRH, LH, FSH) and menstrual cycle',
      'Fertilization, blastocyst implantation, placenta hormones, parturition, and colostrum'
    ]
  },
  {
    num: 3,
    name: 'Reproductive Health',
    unitLabel: 'Unit VI: Reproduction',
    formula: 'ARTs: IVF–ET (ZIFT / IUT), GIFT, ICSI, AI',
    tip: 'Reproductive health awareness, STI prevention, natural/barrier/IUD/oral/surgical contraception, MTP, amniocentesis misuse ban, and assisted reproductive technologies (IVF, ZIFT, GIFT).',
    keyTopics: [
      'Birth control methods (barrier, IUDs, oral pills, vasectomy/tubectomy)',
      'Medical Termination of Pregnancy (MTP) safety and amniocentesis regulation',
      'Infertility causes and ART procedures: IVF, ZIFT, GIFT, and ICSI'
    ]
  },
  {
    num: 4,
    name: 'Principles of Inheritance and Variation',
    unitLabel: 'Unit VII: Genetics and Evolution',
    formula: 'Monohybrid 3:1 | Dihybrid 9:3:3:1 | Incomplete Dominance 1:2:1',
    tip: 'Mendelian laws, incomplete dominance, co-dominance (ABO blood groups), multiple alleles, pleiotropy, polygenic inheritance, chromosomal theory, linkage/crossing over, sex determination, and genetic disorders.',
    keyTopics: [
      'Mendel’s laws, test cross, incomplete dominance, co-dominance, and ABO multiple alleles',
      'Sex determination (XY humans, ZW birds, haplodiploid honey bee) and Morgan’s linkage',
      'Pedigree analysis: haemophilia, colour blindness, thalassemia, Down’s, Turner’s & Klinefelter’s'
    ]
  },
  {
    num: 5,
    name: 'Molecular Basis of Inheritance',
    unitLabel: 'Unit VII: Genetics and Evolution',
    formula: 'Central Dogma: DNA —(Transcription)→ mRNA —(Translation)→ Protein',
    tip: 'DNA/RNA structure & nucleosome packaging, Hershey-Chase proof, Meselson-Stahl semi-conservative replication, transcription, 64-codon genetic code, translation, lac operon, Human/Rice Genome Projects, and DNA fingerprinting.',
    keyTopics: [
      'Watson-Crick DNA double helix, histone octamer nucleosome, and DNA replication enzymes',
      'Transcription unit, mRNA capping/tailing/splicing, genetic code properties, and translation',
      'Lac operon regulation, Human Genome Project (HGP), and VNTR DNA fingerprinting'
    ]
  },
  {
    num: 6,
    name: 'Evolution',
    unitLabel: 'Unit VII: Genetics and Evolution',
    formula: 'Hardy–Weinberg Equilibrium: p² + 2pq + q² = 1  (p + q = 1)',
    tip: 'Origin of life (Oparin-Haldane, Miller experiment), paleontological/anatomical/molecular evidences, Darwin’s natural selection, modern synthetic theory, gene flow, genetic drift, Hardy-Weinberg principle, adaptive radiation, and human evolution.',
    keyTopics: [
      'Chemical evolution & evidences: homologous (divergent) vs analogous (convergent) organs',
      'Natural selection types (stabilizing, directional, disruptive) and adaptive radiation',
      'Hardy-Weinberg factors (drift, gene flow, mutation, recombination) and hominid timeline'
    ]
  },
  {
    num: 7,
    name: 'Human Health and Diseases',
    unitLabel: 'Unit VIII: Biology and Human Welfare',
    formula: 'Immunity: Innate (Barriers) + Acquired (B-Cell Humoral & T-Cell CMI)',
    tip: 'Human pathogens (malaria, dengue, chikungunya, filariasis, ascariasis, typhoid, pneumonia, amoebiasis, ringworm), innate/acquired immunity, vaccines, allergies, cancer, HIV/AIDS, and drug/alcohol abuse.',
    keyTopics: [
      'Life cycle of Plasmodium (malaria) and bacterial/viral/helminth/fungal diseases',
      'Antibody structure (H₂L₂), active vs passive vaccination, and primary/secondary lymphoid organs',
      'HIV retrovirus replication, benign vs malignant cancer metastasis, and addiction prevention'
    ]
  },
  {
    num: 8,
    name: 'Microbes in Human Welfare',
    unitLabel: 'Unit VIII: Biology and Human Welfare',
    formula: 'Biogas: Methanogens (CH₄ + CO₂ + H₂)  |  BOD ↓ after Secondary Sewage Treatment',
    tip: 'Microbes in household foods, industrial fermenters (antibiotics, organic acids, enzymes), primary & secondary sewage treatment, biogas production, biocontrol agents (Bt, Trichoderma), and biofertilizers.',
    keyTopics: [
      'Lactic acid bacteria, Saccharomyces cerevisiae, Penicillium notatum, and cyclosporin/statins',
      'Sewage treatment plant: primary settling, aeration flocs, BOD reduction, anaerobic sludge',
      'Biocontrol agents (Bacillus thuringiensis, Baculoviruses) and biofertilizers (Rhizobium, Mycorrhiza)'
    ]
  },
  {
    num: 9,
    name: 'Biotechnology - Principles and Processes',
    unitLabel: 'Unit IX: Biotechnology and its Applications',
    formula: 'rDNA = Restriction Endonuclease + Vector Plasmid + DNA Ligase + PCR',
    tip: 'Principles of genetic engineering, restriction enzymes (palindromic EcoRI), gel electrophoresis, cloning vectors (pBR322, selectable markers), competent host transformation, PCR amplification, and bioreactors.',
    keyTopics: [
      'Restriction endonucleases (sticky/blunt ends), DNA ligase, and agarose gel electrophoresis',
      'Cloning vectors (ori, rop, amp^R/tet^R selectable markers) and Agrobacterium Ti plasmid',
      'PCR (Denaturation, Annealing, Extension with Taq polymerase) and stirred-tank bioreactors'
    ]
  },
  {
    num: 10,
    name: 'Biotechnology and its Applications',
    unitLabel: 'Unit IX: Biotechnology and its Applications',
    formula: 'Humulin (A & B Chains via E. coli)  |  Bt Cotton (cry1Ac / cry2Ab)',
    tip: 'Biotech in agriculture (Bt cotton, RNAi pest-resistant tobacco), medicine (recombinant human insulin, ADA gene therapy, ELISA/PCR molecular diagnostics), transgenic animals, biosafety, and biopiracy.',
    keyTopics: [
      'Bt toxin protoxin activation in insect alkaline gut and RNA interference (RNAi)',
      'Genetically engineered insulin maturation and ADA-SCID gene therapy',
      'Transgenic mice/Rosie cow, GEAC biosafety regulations, and biopiracy patents (Basmati/turmeric)'
    ]
  },
  {
    num: 11,
    name: 'Organisms and Populations',
    unitLabel: 'Unit X: Ecology and Environment',
    formula: 'Exponential: dN/dt = rN  |  Logistic: dN/dt = rN((K − N)/K)',
    tip: 'Population attributes (birth/death rates, sex ratio, age pyramids), exponential & logistic growth curves, and population interactions (mutualism, competition, predation, parasitism, commensalism, amensalism).',
    keyTopics: [
      'Population density changes (Natality, Mortality, Immigration, Emigration)',
      'J-shaped exponential vs S-shaped Verhulst-Pearl logistic growth (carrying capacity K)',
      'Interspecific interactions: (+,+), (+,−), (−,−), (+,0), (−,0) with ecological examples'
    ]
  },
  {
    num: 12,
    name: 'Ecosystem',
    unitLabel: 'Unit X: Ecology and Environment',
    formula: 'NPP = GPP − R  |  10% Energy Transfer Law across Trophic Levels',
    tip: 'Ecosystem structure & components, GPP/NPP & secondary productivity, decomposition steps, 10% energy flow & food chains, and upright/inverted ecological pyramids of number, biomass, and energy.',
    keyTopics: [
      'Primary productivity (GPP, NPP) and decomposition (fragmentation, leaching, catabolism)',
      'Unidirectional energy flow (10% law) and grazing vs detritus food chains',
      'Ecological pyramids of number, biomass (inverted in sea), and energy (always upright)'
    ]
  },
  {
    num: 13,
    name: 'Biodiversity and its Conservation',
    unitLabel: 'Unit X: Ecology and Environment',
    formula: 'Species–Area Relation: log S = log C + Z log A',
    tip: 'Genetic, species, and ecological diversity; latitudinal gradients; species-area relationship; Evil Quartet of biodiversity loss; and in-situ (hotspots, biosphere reserves, sacred groves) vs ex-situ conservation.',
    keyTopics: [
      'Three levels of biodiversity, Alexander von Humboldt’s species-area curve, and Red Data Book',
      'Four major causes of extinction: habitat loss, over-exploitation, alien species, co-extinction',
      'In-situ (national parks, hotspots, sacred groves) vs ex-situ (cryopreservation, seed banks) conservation'
    ]
  }
]);

const CBSE_11_ACC = buildRichChapters('cbse11', 'CBSE Class 11', 'Accountancy', [
  { num: 1, name: 'Introduction to Accounting', formula: 'Assets = Liabilities + Capital', tip: 'Meaning, objectives, advantages, and limitations of accounting, accounting terms.', keyTopics: ['Accounting cycle', 'Users of accounting information', 'Basic accounting terminology'] },
  { num: 2, name: 'Theory Base of Accounting', formula: 'GAAP: Accounting Entity, Money Measurement, Going Concern', tip: 'Generally Accepted Accounting Principles (GAAP), accounting standards, IFRS, and GST.', keyTopics: ['Accounting principles and concepts', 'Accounting standards and IFRS', 'Introduction to GST basics'] },
  { num: 3, name: 'Recording of Transactions - I & II', formula: 'Debit what comes in, Credit what goes out', tip: 'Journal entries, ledger posting, cash book, and subsidiary books.', keyTopics: ['Rules of debit and credit', 'Journalizing and ledger posting', 'Cash book and subsidiary books'] },
  { num: 4, name: 'Bank Reconciliation Statement', formula: 'Cashbook Balance ± Timing Differences = Passbook Balance', tip: 'Causes of difference between cash book and bank passbook, preparation of BRS.', keyTopics: ['Causes of differences', 'Favorable and overdraft balances', 'Preparation of BRS'] },
  { num: 5, name: 'Trial Balance and Rectification of Errors', formula: 'Total Debits = Total Credits', tip: 'Preparation of trial balance, detection and rectification of errors (one-sided and two-sided).', keyTopics: ['Trial balance objectives', 'Types of accounting errors', 'Suspense account and rectification entries'] },
  { num: 6, name: 'Depreciation, Provisions and Reserves', formula: 'Straight Line Method vs Written Down Value Method', tip: 'Meaning of depreciation, causes, SLM and WDV methods, provisions, and reserves.', keyTopics: ['Causes of depreciation', 'SLM and WDV methods calculation', 'Difference between provision and reserve'] },
  { num: 7, name: 'Financial Statements of Sole Proprietorship', formula: 'Trading & P&L Account + Balance Sheet', tip: 'Preparation of trading and profit & loss account, balance sheet with adjustments.', keyTopics: ['Gross profit and net profit computation', 'Adjustments (closing stock, depreciation, prepaid expenses)', 'Balance sheet presentation'] }
]);

const CBSE_12_ACC = buildRichChapters('cbse12', 'CBSE Class 12', 'Accountancy', [
  { num: 1, name: 'Accounting for Partnership Firms - Fundamentals', formula: 'Profit Sharing Ratio | Interest on Capital & Drawings', tip: 'Partnership deed, capital accounts (fixed vs fluctuating), profit and loss appropriation account, and goodwill valuation.', keyTopics: ['Partnership deed essentials', 'P&L Appropriation Account', 'Goodwill valuation methods (average profit, super profit, capitalization)'] },
  { num: 2, name: 'Change in Profit Sharing Ratio & Admission of a Partner', formula: 'Sacrificing Ratio = Old Ratio - New Ratio', tip: 'Revaluation of assets and liabilities, treatment of reserves, and admission of a new partner.', keyTopics: ['Sacrificing and gaining ratios', 'Revaluation account preparation', 'Treatment of accumulated profits and reserves'] },
  { num: 3, name: 'Retirement and Death of a Partner', formula: 'Gaining Ratio = New Ratio - Old Ratio', tip: 'Calculation of gaining ratio, treatment of goodwill, revaluation, retirement payout, and deceased partner dues.', keyTopics: ['Gaining ratio calculation', 'Retiring partner\'s capital account settlement', 'Deceased partner\'s share of profit'] },
  { num: 4, name: 'Dissolution of Partnership Firm', formula: 'Realization Account = Assets Realized - Liabilities Paid', tip: 'Dissolution accounting procedures, Realization Account, partner\'s loan account, and settlement.', keyTopics: ['Realization account preparation', 'Treatment of unrecorded assets and liabilities', 'Settlement of firm accounts'] },
  { num: 5, name: 'Accounting for Share Capital', formula: 'Share Capital = Authorised, Issued, Subscribed & Paid-up', tip: 'Issue of shares at par, premium, oversubscription, calls-in-arrears, forfeiture, and reissue of shares.', keyTopics: ['Issue of shares at par and premium', 'Oversubscription and pro-rata allotment', 'Forfeiture and reissue of shares'] },
  { num: 6, name: 'Issue and Redemption of Debentures', formula: 'Debentures as Collateral Security | Redemption Methods', tip: 'Issue of debentures, terms of issue, interest on debentures, and methods of redemption.', keyTopics: ['Issue of debentures at par, premium, and discount', 'Debentures as collateral security', 'Redemption of debentures out of profits/capital'] },
  { num: 7, name: 'Financial Statements of a Company', formula: 'Balance Sheet Schedule III & Statement of P&L', tip: 'Financial statements format as per Schedule III of Companies Act 2013.', keyTopics: ['Schedule III Balance Sheet format', 'Statement of Profit and Loss structure', 'Financial statement objectives'] },
  { num: 8, name: 'Analysis of Financial Statements', formula: 'Comparative & Common-Size Statements | Ratios | Cash Flow (AS-3)', tip: 'Financial analysis tools, comparative statements, common-size statements, accounting ratios, and Cash Flow Statement (AS-3).', keyTopics: ['Comparative and common-size statements', 'Accounting ratios (liquidity, solvency, activity, profitability)', 'Cash Flow Statement operating, investing, financing activities'] }
]);

const CBSE_11_BUS = buildRichChapters('cbse11', 'CBSE Class 11', 'Business Studies', [
  { num: 1, name: 'Nature and Purpose of Business', formula: 'Business = Industry + Commerce + Trade', tip: 'Concept of business, economic and non-economic activities, characteristics of business, and business risks.', keyTopics: ['Characteristics of business', 'Business, profession, and employment', 'Causes of business risks'] },
  { num: 2, name: 'Forms of Business Organisation', formula: 'Sole Proprietorship, Partnership, HUF, Co-operative, Company', tip: 'Sole proprietorship, partnership, HUF, co-operative societies, and joint stock company formation.', keyTopics: ['Sole proprietorship and partnership merits/limitations', 'Co-operative societies', 'Joint stock company choice of form'] },
  { num: 3, name: 'Public, Private and Global Enterprises', formula: 'Departmental Undertakings + Statutory Corporations + Government Companies', tip: 'Forms of public sector enterprises, global enterprises (MNCs), and joint ventures.', keyTopics: ['Departmental undertakings and statutory corporations', 'Government companies', 'Multinational corporations (MNCs) and joint ventures'] },
  { num: 4, name: 'Business Services', formula: 'Banking + Insurance + Transport + Warehousing + Communication', tip: 'Banking services, types of insurance (life, fire, marine), postal and telecom services, and warehousing.', keyTopics: ['Commercial banks and e-banking services', 'Principles and types of insurance', 'Warehousing and transport logistics'] },
  { num: 5, name: 'Emerging Modes of Business', formula: 'E-Business = B2B + B2C + C2C + B2C | Outsourcing (BPO/KPO)', tip: 'E-business scope and benefits, online transactions, security, and outsourcing (BPO, KPO).', keyTopics: ['E-business vs traditional business', 'Online transaction security and payment', 'Business Process Outsourcing (BPO) and KPO'] },
  { num: 6, name: 'Social Responsibility of Business and Business Ethics', formula: 'CSR = Triple Bottom Line (People, Planet, Profit)', tip: 'Concept of social responsibility, responsibility towards owners, workers, consumers, government, and society, business ethics.', keyTopics: ['Arguments for and against social responsibility', 'Social responsibility towards different interest groups', 'Business ethics and environmental protection'] },
  { num: 7, name: 'Sources of Business Finance', formula: 'Owners Funds vs Borrowed Funds', tip: 'Sources of finance, equity shares, debentures, trade credit, commercial paper, inter-corporate deposits, and international finance.', keyTopics: ['Owners funds vs borrowed funds', 'Equity, preference shares, and debentures', 'Commercial banks, financial institutions, and GDR/ADR'] },
  { num: 8, name: 'Small Business and Entrepreneurship', formula: 'MSME Development Act | Startup India', tip: 'Entrepreneurship development, role of small business in India, MSME, and intellectual property rights.', keyTopics: ['Entrepreneurship process and startup ecosystem', 'Role of small business in rural India', 'MSME support schemes and intellectual property'] },
  { num: 9, name: 'Internal Trade', formula: 'Wholesale Trade + Retail Trade (Itinerant & Fixed Shop)', tip: 'Services of wholesalers and retailers, types of retail trade, chambers of commerce, and GST.', keyTopics: ['Wholesale and retail trade functions', 'Itinerant retailers and fixed shop retailers', 'GST structure and internal trade documents'] },
  { num: 10, name: 'International Business', formula: 'Exports + Imports + Entrepot | WTO & IMF', tip: 'Nature and importance of international business, export-import procedures, documents, and WTO/IMF.', keyTopics: ['Reasons for international business', 'Export and import procedure and documentation', 'World Trade Organization (WTO) and international trade bodies'] }
]);

const CBSE_12_BUS = buildRichChapters('cbse12', 'CBSE Class 12', 'Business Studies', [
  { num: 1, name: 'Nature and Significance of Management', formula: 'Management = Planning + Organizing + Staffing + Directing + Controlling', tip: 'Management definition, characteristics, objectives, importance, levels, and coordination.', keyTopics: ['Management as art, science, and profession', 'Levels of management and functions', 'Coordination as the essence of management'] },
  { num: 2, name: 'Principles of Management', formula: 'Fayol\'s 14 Principles & Taylor\'s Scientific Management', tip: 'Fayol\'s principles of management and Taylor\'s scientific management techniques.', keyTopics: ['Fayol\'s 14 principles of management', 'Taylor\'s scientific management principles and techniques', 'Comparison of Fayol and Taylor'] },
  { num: 3, name: 'Business Environment', formula: 'PESTLE: Political, Economic, Social, Technological, Legal, Environmental', tip: 'Meaning, importance, dimensions of business environment, and economic environment in India (LPG).', keyTopics: ['Dimensions of business environment', 'Economic environment in India and LPG policy', 'Impact of government policy on business'] },
  { num: 4, name: 'Planning', formula: 'Planning Process: Objectives → Premises → Alternatives → Implementation', tip: 'Concept, importance, limitations, planning process, and types of plans (objective, policy, procedure, budget).', keyTopics: ['Importance and limitations of planning', 'Planning process steps', 'Types of plans (single-use and standing plans)'] },
  { num: 5, name: 'Organising', formula: 'Organising Structure: Functional vs Divisional', tip: 'Organising process, span of management, organizational structure (functional and divisional), delegation, and decentralization.', keyTopics: ['Organising process and delegation of authority', 'Functional and divisional organizational structures', 'Centralisation vs decentralisation'] },
  { num: 6, name: 'Staffing', formula: 'Staffing = Recruitment + Selection + Training + Development', tip: 'Staffing concept, staffing process, recruitment sources, selection process, and training/development methods.', keyTopics: ['Staffing process and human resource management', 'Recruitment sources (internal and external)', 'Selection process and training methods'] },
  { num: 7, name: 'Directing', formula: 'Directing = Supervision + Motivation + Leadership + Communication', tip: 'Elements of directing, motivation theories (Maslow), leadership styles, and communication barriers.', keyTopics: ['Elements of directing and supervision', 'Maslow\'s hierarchy of needs motivation theory', 'Leadership styles and communication barriers/solutions'] },
  { num: 8, name: 'Controlling', formula: 'Controlling Process: Standards → Measurement → Comparison → Deviation Correction', tip: 'Controlling concept, importance, limitations, and controlling process (Management by Exception).', keyTopics: ['Importance and limitations of controlling', 'Controlling process steps', 'Relationship between planning and controlling'] },
  { num: 9, name: 'Financial Management', formula: 'Wealth Maximisation | Capital Budgeting & Working Capital', tip: 'Financial management role, financial decisions (investment, financing, dividend), capital structure, and working capital.', keyTopics: ['Financial decisions: Investment, financing, and dividend', 'Factors affecting capital structure', 'Fixed and working capital requirements'] },
  { num: 10, name: 'Financial Markets', formula: 'Financial Market = Money Market (Short-term) + Capital Market (Long-term)', tip: 'Concept of financial market, money market instruments, capital market (primary and secondary), and SEBI functions.', keyTopics: ['Money market instruments (Treasury bill, commercial paper)', 'Primary and secondary capital market (NSE, BSE)', 'Securities and Exchange Board of India (SEBI) functions'] },
  { num: 11, name: 'Marketing Management', formula: 'Marketing Mix = Product + Price + Place + Promotion', tip: 'Marketing concepts, marketing mix (4 Ps), branding, packaging, pricing, channels of distribution, and consumer protection.', keyTopics: ['Marketing philosophies and marketing mix', 'Product branding, packaging, and labeling', 'Pricing methods and physical distribution channels'] },
  { num: 12, name: 'Consumer Protection', formula: 'Consumer Rights Act 2019 | Redressal Forums', tip: 'Importance of consumer protection, consumer rights, responsibilities, legal redressal machinery, and consumer awareness.', keyTopics: ['Consumer rights and responsibilities', 'Consumer protection act 2019 redressal machinery', 'Role of consumer organizations and NGOs'] }
]);

const CBSE_11_ECO = buildRichChapters('cbse11', 'CBSE Class 11', 'Economics', [
  { num: 1, name: 'Statistics for Economics - Introduction & Collection of Data', formula: 'Statistics = Collection + Organization + Presentation + Analysis + Interpretation', tip: 'Meaning and scope of statistics in economics, collection of data (primary and secondary), census and sample surveys.', keyTopics: ['Scope of statistics in economics', 'Primary and secondary data collection methods', 'Census and sampling survey techniques'] },
  { num: 2, name: 'Organization, Presentation and Analysis of Data', formula: 'Frequency Distribution | Tabulation & Diagrams', tip: 'Organization of data, frequency distribution, graphical presentation (bar diagrams, pie charts, histograms), measures of central tendency (mean, median, mode).', keyTopics: ['Classification and tabulation of data', 'Diagrammatic and graphical presentation', 'Measures of central tendency (Arithmetic mean, median, mode)'] },
  { num: 3, name: 'Measures of Dispersion and Correlation', formula: 'Range, Quartile Deviation, Standard Deviation | Karl Pearson Correlation r', tip: 'Range, quartile deviation, mean deviation, standard deviation, Lorenz curve, and Karl Pearson\'s coefficient of correlation.', keyTopics: ['Measures of dispersion (Range, SD, variance)', 'Lorenz curve graphical representation', 'Karl Pearson\'s correlation coefficient'] },
  { num: 4, name: 'Microeconomics - Introduction', formula: 'Central Problems: What, How, For Whom to Produce', tip: 'Central problems of an economy, production possibility curve (PPC), and opportunity cost.', keyTopics: ['Central problems of economy (allocation of resources)', 'Production Possibility Curve (PPC) and marginal opportunity cost', 'Microeconomics vs macroeconomics'] },
  { num: 5, name: 'Consumer Equilibrium and Demand', formula: 'Utility MU_x / P_x = MU_y / P_y | Elasticity E_d = (%ΔQ)/(%ΔP)', tip: 'Consumer equilibrium (utility approach & indifference curve), law of demand, demand elasticity.', keyTopics: ['Law of diminishing marginal utility and consumer equilibrium', 'Indifference curve analysis and budget line', 'Law of demand and price elasticity of demand'] },
  { num: 6, name: 'Producer Behaviour and Supply', formula: 'Production Function Q = f(L, K) | Returns to Scale | Supply Elasticity', tip: 'Production function, law of variable proportions, returns to scale, cost and revenue curves, producer equilibrium, and supply analysis.', keyTopics: ['Law of variable proportions and returns to scale', 'Cost and revenue curves relationships', 'Producer equilibrium condition (MR = MC) and supply elasticity'] },
  { num: 7, name: 'Forms of Market and Price Determination', formula: 'Perfect Competition: Equilibrium Price where D = S', tip: 'Market structures (perfect competition, monopoly, monopolistic competition, oligopoly) and price determination under perfect competition.', keyTopics: ['Features of perfect competition', 'Market equilibrium under demand and supply shifts', 'Monopoly, monopolistic competition, and oligopoly'] }
]);

const CBSE_12_ECO = buildRichChapters('cbse12', 'CBSE Class 12', 'Economics', [
  { num: 1, name: 'National Income and Related Aggregates', formula: 'GDPMP = C + I + G + (X-M) | NNPFC = National Income', tip: 'Macroeconomics basics, circular flow of income, concepts of GDP, GNP, NNP, and methods of calculating national income.', keyTopics: ['Circular flow of income in two-sector model', 'GDP, GNP, NNP at factor cost and market price', 'Methods of calculating national income (Value added, Income, Expenditure)'] },
  { num: 2, name: 'Money and Banking', formula: 'Money Multiplier m = 1/RR | Central Bank Repo & CRR', tip: 'Money definition, money supply components (M₁), commercial bank credit creation, and central bank (RBI) monetary tools.', keyTopics: ['Money supply components (M1, M2, M3, M4)', 'Commercial bank credit creation multiplier', 'Central bank monetary policy tools (Repo rate, CRR, SLR, OMO)'] },
  { num: 3, name: 'Determination of Income and Employment', formula: 'Aggregate Demand AD = C + I | Multiplier k = 1/(1-MPC)', tip: 'Aggregate demand and its components, propensity to consume and save (APC, APS, MPC, MPS), investment multiplier, and equilibrium output.', keyTopics: ['Aggregate demand and aggregate supply components', 'Consumption function and propensity to consume (MPC)', 'Investment multiplier formula and working mechanism', 'Excess and deficient demand and fiscal/monetary remedies'] },
  { num: 4, name: 'Government Budget and the Economy', formula: 'Fiscal Deficit = Total Exp - Total Receipts (excl. borrowings)', tip: 'Government budget meaning, objectives, revenue receipts vs capital receipts, revenue deficit, fiscal deficit, and primary deficit.', keyTopics: ['Objectives of government budget', 'Revenue receipts vs capital receipts and expenditure', 'Revenue deficit, fiscal deficit, and primary deficit implications'] },
  { num: 5, name: 'Open Economy Macroeconomics', formula: 'Balance of Payments (BoP) = Current Account + Capital Account', tip: 'Foreign exchange rate (fixed, flexible, managed floating), balance of trade, and balance of payments (current and capital accounts).', keyTopics: ['Foreign exchange rate determination and demand/supply', 'Managed floating and fixed exchange rate systems', 'Balance of Payments (BoP) current and capital account components'] },
  { num: 6, name: 'Development Experience (1947–1990) and Economic Reforms since 1991', formula: 'LPG Policy: Liberalisation + Privatisation + Globalisation', tip: 'State of Indian economy on eve of independence, five-year plans, agriculture and industrial policies, and 1991 economic reforms (LPG).', keyTopics: ['Indian economy on eve of independence', 'Five-year plans goals (growth, modernization, self-reliance, equity)', '1991 Economic Reforms: Liberalisation, Privatisation, Globalisation (LPG)'] },
  { num: 7, name: 'Current Challenges facing Indian Economy', formula: 'Poverty Line | Human Capital Formation | Sustainable Development', tip: 'Poverty alleviation, human capital formation, rural development, employment, infrastructure, and environment/sustainable development.', keyTopics: ['Poverty estimation and alleviation programs', 'Human capital formation and education sector', 'Rural development and agricultural diversification', 'Employment trends and informalization', 'Environment and sustainable development challenges'] }
]);

const CBSE_11_HIST = buildRichChapters('cbse11', 'CBSE Class 11', 'History', [
  { num: 1, name: 'Writing and City Life', formula: 'Mesopotamian Civilization | Cuneiform Script', tip: 'Mesopotamian civilization, writing system, urbanization in southern Mesopotamia, and trade.', keyTopics: ['Mesopotamian geography and cities (Uruk, Ur, Babylon)', 'Cuneiform script and development of writing', 'Social structure and temple institution'] },
  { num: 2, name: 'An Empire Across Three Continents', formula: 'Roman Empire | Mediterranean Basin', tip: 'Roman empire political evolution, economic expansion, social hierarchy, and third-century crisis.', keyTopics: ['Roman empire geography across Europe, North Africa, and Middle East', 'Economic expansion, slavery, and trade', 'Cultural life, religion, and the third-century crisis'] },
  { num: 3, name: 'Nomadic Empires', formula: 'Mongol Empire | Genghis Khan', tip: 'Nomadic pastoral societies of Central Asia, rise of Mongol empire under Genghis Khan, and military organization.', keyTopics: ['Nomadic pastoralist lifestyle in Eurasian steppes', 'Genghis Khan and unification of Mongol tribes', 'Military tactics and administration of Mongol empire'] },
  { num: 4, name: 'The Three Orders', formula: 'Feudalism: Lords, Clergy & Peasantry', tip: 'European feudal society from ninth to sixteenth century, three orders, crisis of fourteenth century.', keyTopics: ['Feudal society structure (Nobility, Church, Peasantry)', 'Manorial estate system and serfdom', 'Crisis of 14th century and rise of nation-states'] },
  { num: 5, name: 'Changing Cultural Traditions', formula: 'European Renaissance | Humanism', tip: 'Cultural changes in Europe between 14th and 17th centuries, Renaissance humanism, art, science, and Reformation.', keyTopics: ['Italian Renaissance and rise of humanism', 'Art, architecture, and scientific revolution (Copernicus, Galileo)', 'Protestant Reformation and Catholic Counter-Reformation'] },
  { num: 6, name: 'Displacing Indigenous Peoples', formula: 'North America & Australia Colonization', tip: 'European colonization of North America and Australia, displacement of indigenous native populations.', keyTopics: ['Native peoples of North America and Australia', 'European settlement and displacement policies', 'Gold rushes and formation of settler societies'] },
  { num: 7, name: 'Paths to Modernization', formula: 'East Asia: Japan & China Modernization', tip: 'Transformation of East Asia in 19th and 20th centuries, Meiji restoration in Japan, and rise of Chinese republic.', keyTopics: ['Japan\'s Meiji restoration and modernization', 'Rise of Chinese nationalism and Communist revolution (1949)', 'Comparison of Japanese and Chinese paths to modernization'] }
]);

const CBSE_12_HIST = buildRichChapters('cbse12', 'CBSE Class 12', 'History', [
  { num: 1, name: 'Bricks, Beads and Bones - The Harappan Civilisation', formula: 'Indus Valley Civilization | Urban Archaeology', tip: 'Harappan archaeology, settlement patterns, subsistence strategies, craft production, and decline.', keyTopics: ['Harappan town planning, citadel, and drainage system', 'Subsistence strategies, agriculture, and trade', 'Decline and deciphering the Harappan script'] },
  { num: 2, name: 'Kings, Farmers and Towns - Early States and Economies', formula: 'Mauryan Empire | Inscriptions & Epigraphy', tip: 'Political and economic history from 600 BCE to 600 CE, Mauryan empire, inscriptions, coins, and trade.', keyTopics: ['Sixteen Mahajanapadas and rise of Magadha', 'Mauryan administration and Ashokan inscriptions', 'New agrarian technologies and coinage'] },
  { num: 3, name: 'Kinship, Caste and Class - Early Societies', formula: 'Mahabharata Critical Edition | Social Stratification', tip: 'Social histories from 600 BCE to 600 CE, Mahabharata critical edition, rules of marriage, caste, and gender.', keyTopics: ['Mahabharata critical edition project', 'Rules of marriage, gotra, and patriarchal society', 'Caste hierarchy and untouchability'] },
  { num: 4, name: 'Thinkers, Beliefs and Buildings - Cultural Developments', formula: 'Buddhism, Jainism & Stupa Architecture', tip: 'Religious developments from 600 BCE to 600 CE, Jainism, Buddhism (Sanchi Stupa), and growth of Puranic Hinduism.', keyTopics: ['Sramana tradition and teachings of Buddha and Mahavira', 'Stupa architecture at Sanchi and Amaravati', 'Development of Puranic Hinduism, Bhakti, and temple architecture'] },
  { num: 5, name: 'Through the Eyes of Travellers - Perceptions of Society', formula: 'Al-Biruni, Ibn Battuta & François Bernier', tip: 'Accounts of foreign travellers (Al-Biruni, Ibn Battuta, François Bernier) on medieval Indian society.', keyTopics: ['Al-Biruni\'s Kitab-ul-Hind and caste system observations', 'Ibn Battuta\'s Rihla and Indian postal/trade system', 'François Bernier\'s comparison of Mughal India and Europe'] },
  { num: 6, name: 'Bhakti-Sufi Traditions - Changes in Religious Beliefs', formula: 'Alvars, Nayanars & Sufi Silsilas', tip: 'Religious developments in medieval period, Bhakti saints, Sufi silsilas, and Kabir/Mirabai.', keyTopics: ['Alvars and Nayanars in South India', 'Sufi silsilas (Chisti order) and khanqahs', 'Saguna and Nirguna Bhakti (Kabir, Guru Nanak, Mirabai)'] },
  { num: 7, name: 'An Imperial Capital - Vijayanagara', formula: 'Hampi Ruins | Rayas of Vijayanagara', tip: 'Capital city of Vijayanagara empire, architectural style, nayaka system, and Hampi ruins.', keyTopics: ['Rise of Vijayanagara empire (Harihara and Bukka)', 'Royal center, sacred center, and water reservoirs', 'Nayaka administrative system and foreign travellers accounts'] },
  { num: 8, name: 'Peasants, Zamindars and the State - Agrarian Society', formula: 'Ain-i-Akbari | Mughal Agrarian Relations', tip: 'Agrarian society under Mughals, Ain-i-Akbari, agrarian relations, zamindars, and revenue administration.', keyTopics: ['Mughal agrarian society: Peasants and zamindars', 'Land revenue system and Ain-i-Akbari document', 'Towns, trade, and monetary circulation'] },
  { num: 9, name: 'Colonialism and the Countryside - Exploring Official Archives', formula: 'Permanent Settlement | Santhal Rebellion', tip: 'Colonial rule in rural Bengal, Permanent Settlement, Santhal rebellion, and Deccan riots commission.', keyTopics: ['Permanent Settlement in Bengal and zamindar auction sales', 'Paharias and Santhal rebellion in Rajmahal hills', 'Deccan Riots Commission report on ryotwari system'] },
  { num: 10, name: 'Rebels and the Raj - 1857 Revolt and its Representations', formula: 'Mutiny of 1857 | Subsidiary Alliance & Doctrine of Lapse', tip: 'Revolt of 1857, causes, spread, centres of revolt (Jhansi, Awadh, Delhi), and British suppression.', keyTopics: ['Causes of 1857 revolt (greased cartridges, annexations)', 'Centers of revolt and leadership (Rani Laxmibai, Bahadur Shah Zafar)', 'Visual representations and colonial archives'] },
  { num: 11, name: 'Mahatma Gandhi and the Nationalist Movement', formula: 'Civil Disobedience & Quit India Movement', tip: 'Nationalist movement under Mahatma Gandhi, Non-Cooperation, Salt March, Quit India, and partition of India.', keyTopics: ['Gandhi\'s emergence and Champaran/Kheda satyagrahas', 'Non-cooperation and Civil Disobedience movements', 'Quit India movement and negotiations leading to partition'] },
  { num: 12, name: 'Framing the Constitution - The Beginning of a New Era', formula: 'Constituent Assembly Debates | Fundamental Rights', tip: 'Making of the Indian Constitution, Constituent Assembly debates, universal adult franchise, and federalism.', keyTopics: ['Making of the Constituent Assembly', 'Visions of the new nation and fundamental rights', 'Federal power division and national language debates'] }
]);

const CBSE_11_POL = buildRichChapters('cbse11', 'CBSE Class 11', 'Political Science', [
  { num: 1, name: 'Constitution why and How and Rights in Indian Constitution', formula: 'Part III: Fundamental Rights | Judicial Review', tip: 'Philosophy and making of the Indian Constitution, Fundamental Rights, Directive Principles, and constitutional remedies.', keyTopics: ['Why do we need a constitution?', 'Making of the Indian Constitution and institutional design', 'Fundamental Rights and writs under Article 32'] },
  { num: 2, name: 'Election and Representation', formula: 'First-Past-The-Post (FPTP) vs Proportional Representation', tip: 'Elections and democracy in India, election system, Election Commission, and electoral reforms.', keyTopics: ['Election systems (FPTP vs PR)', 'Reservation of constituencies', 'Election Commission of India powers and independence'] },
  { num: 3, name: 'Executive and Legislature', formula: 'Parliamentary Executive | Lok Sabha vs Rajya Sabha', tip: 'Parliamentary executive in India, prime minister, president, bicameral parliament, and legislative control.', keyTopics: ['President and Prime Minister executive roles', 'Bicameral parliament structure (Lok Sabha and Rajya Sabha)', 'Parliamentary control over executive'] },
  { num: 4, name: 'Judiciary and Federalism', formula: 'Supreme Court Original/Appellate Jurisdiction | Federal Balance', tip: 'Indian judiciary, Supreme Court, judicial activism, federalism, Centre-State relations, and special provisions.', keyTopics: ['Supreme Court jurisdiction and judicial review', 'Judicial activism and PIL', 'Federalism and Centre-State legislative/financial relations'] },
  { num: 5, name: 'Local Governments and Constitution as a Living Document', formula: '73rd & 74th Amendments | Constitutional Amendments', tip: 'Local governance in rural (Panchayati Raj) and urban areas, and the Constitution as a living document.', keyTopics: ['73rd and 74th Constitutional Amendment Acts', 'Local self-government functions and finances', 'Amendment procedure and basic structure doctrine'] },
  { num: 6, name: 'Political Theory - An Introduction and Freedom', formula: 'Liberty & Freedom | Negative vs Positive Freedom', tip: 'What is political theory? Liberty, freedom, freedom of expression, and harm principle.', keyTopics: ['Significance of political theory', 'Freedom and liberty definitions', 'John Stuart Mill\'s harm principle'] },
  { num: 7, name: 'Equality, Justice and Rights', formula: 'Social Justice (John Rawls) | Human Rights', tip: 'Dimensions of equality, social justice, distributive justice, and human rights.', keyTopics: ['Natural and social inequality', 'Dimensions of equality and affirmative action', 'John Rawls theory of justice'] },
  { num: 8, name: 'Citizenship, Nationalism and Secularism', formula: 'Secularism = Sarva Dharma Sambhava / Principled Distance', tip: 'Citizenship rights and obligations, nationalism, self-determination, and Indian secularism.', keyTopics: ['Citizenship and universal adult suffrage', 'Nationalism and nation-state', 'Indian secularism and principled distance'] },
  { num: 9, name: 'Peace and Development', formula: 'Structural Violence & Sustainable Development', tip: 'Meaning of peace, violence, structural violence, development, and welfare state.', keyTopics: ['Causes of violence and approaches to peace', 'Development models and social costs', 'Sustainable human development'] }
]);

const CBSE_12_POL = buildRichChapters('cbse12', 'CBSE Class 12', 'Political Science', [
  { num: 1, name: 'The Cold War Era and End of Bipolarity', formula: 'US vs USSR | Fall of Berlin Wall (1989)', tip: 'Cold War global politics, non-aligned movement, collapse of Soviet Union, and unipolar world.', keyTopics: ['Emergence of two power blocs and Cuban missile crisis', 'Non-Aligned Movement (NAM) relevance', 'Disintegration of Soviet Union (USSR) and shock therapy'] },
  { num: 2, name: 'Contemporary Centres of Power', formula: 'European Union + ASEAN + BRICS + Rising China', tip: 'New centers of power: European Union, ASEAN, BRICS, China, and India-China relations.', keyTopics: ['European Union and ASEAN economic/political integration', 'Rise of China\'s economy', 'India\'s changing geopolitical relations'] },
  { num: 3, name: 'Contemporary South Asia and International Organisations', formula: 'SAARC | UN Organs & Security Council', tip: 'Conflicts and cooperation in South Asia, democratization in Pakistan/Nepal, UN system, and global governance.', keyTopics: ['Ethnic conflict and democracy in South Asia (Pakistan, Nepal, Sri Lanka)', 'United Nations organs and security council reform', 'International agencies (IMF, World Bank, WTO)'] },
  { num: 4, name: 'Security in the Contemporary World and Environment', formula: 'Traditional vs Non-Traditional Security | Climate Change', tip: 'Security challenges, traditional and non-traditional threats, global environmental politics, and global commons.', keyTopics: ['Traditional vs non-traditional security threats', 'Global environmental concerns and Kyoto/Paris climate agreements', 'Global commons and resource geopolitics'] },
  { num: 5, name: 'Globalisation', formula: 'Economic, Cultural & Political Globalisation', tip: 'Globalisation meaning, causes, economic/cultural/political consequences, and anti-globalisation movements.', keyTopics: ['Globalisation dimensions and drivers', 'Economic, cultural, and political impacts', 'Resistance and anti-globalisation protests'] },
  { num: 6, name: 'Challenges of Nation-Building', formula: 'Integration of Princely States & Linguistic Reorganisation', tip: 'Challenges at independence, partition, integration of princely states, and States Reorganisation Act (1956).', keyTopics: ['Three challenges at independence (unity, democracy, development)', 'Integration of princely states (Hyderabad, Junagadh, Kashmir)', 'Linguistic reorganisation of states and SRC'] },
  { num: 7, name: 'Era of One-Party Dominance and Politics of Planned Development', formula: 'Congress System | Five Year Plans & Green Revolution', tip: 'First three general elections, Congress system dominance, socialist pattern of society, and planning commission.', keyTopics: ['Congress party dominance in early general elections', 'Nature of Congress dominance ("Congress System")', 'Planning Commission and Five-Year Plans'] },
  { num: 8, name: 'India\'s Foreign Policy', formula: 'Panchsheel | Non-Alignment | Nuclear Policy', tip: 'Evolution of India\'s foreign policy, NAM, relations with neighbors and superpowers, and nuclear doctrine.', keyTopics: ['Principles of India\'s foreign policy (Panchsheel)', 'Wars and peace treaties with Pakistan and China', 'India\'s nuclear weapons policy'] },
  { num: 9, name: 'Parties and Party Systems in India and Democratic Resurgence', formula: 'Coalition Politics | Emergency (1975–77)', tip: 'Rise of coalitions, regional parties, 1975 Emergency, democratic upsurge, and Mandal commission.', keyTopics: ['From one-party dominance to multi-party coalition era', 'The Emergency (1975–1977) background and consequences', 'Rise of regional parties and coalition politics'] },
  { num: 10, name: 'Recent Issues and Trends in Indian Politics', formula: 'Coalition Era | Mandal Commission | Ayodhya & Coalition Politics', tip: 'Rise of new social movements, coalition politics in 1990s, regional aspirations, and recent political trends.', keyTopics: ['Era of coalition governments (1989 onwards)', 'Mandela commission and reservations', 'Regional aspirations in Punjab, Assam, and Kashmir'] }
]);

export const CBSE_CLASS_11_SUBJECTS: SubjectCurriculumData[] = [
  {
    subjectId: 'cbse_11_math',
    subjectTitle: 'Mathematics',
    shortLabel: 'Maths (Code 041)',
    description: 'CBSE Class XI (2026–27) NCERT Mathematics covering Sets & Functions, Algebra, Coordinate Geometry, Calculus, Statistics & Probability (14 Chapters).',
    chapters: CBSE_11_MATH
  },
  {
    subjectId: 'cbse_11_physics',
    subjectTitle: 'Physics',
    shortLabel: 'Physics (Code 042)',
    description: 'CBSE Class XI (2026–27) NCERT Physics covering Units, Kinematics, Laws of Motion, Work-Energy, Rotational Motion, Gravitation, Bulk Matter, Thermodynamics, Oscillations & Waves (14 Chapters).',
    chapters: CBSE_11_PHYSICS
  },
  {
    subjectId: 'cbse_11_chemistry',
    subjectTitle: 'Chemistry',
    shortLabel: 'Chemistry (Code 043)',
    description: 'CBSE Class XI (2026–27) NCERT Chemistry covering Basic Concepts, Atomic Structure, Periodicity, Bonding, Thermodynamics, Equilibrium, Redox & Hydrocarbons (9 Units).',
    chapters: CBSE_11_CHEMISTRY
  },
  {
    subjectId: 'cbse_11_biology',
    subjectTitle: 'Biology',
    shortLabel: 'Biology (Code 044)',
    description: 'CBSE Class XI (2026–27) NCERT Biology covering Diversity of Living Organisms, Plant/Animal Structural Organization, Cell Biology, Plant Physiology & Human Physiology (19 Chapters).',
    chapters: CBSE_11_BIOLOGY
  },
  {
    subjectId: 'cbse_11_accountancy',
    subjectTitle: 'Accountancy',
    shortLabel: 'Accountancy',
    description: 'CBSE Class XI Accountancy covering Financial Accounting I (Recording of Transactions, BRS, Trial Balance, Depreciation & Financial Statements).',
    chapters: CBSE_11_ACC
  },
  {
    subjectId: 'cbse_11_business_studies',
    subjectTitle: 'Business Studies',
    shortLabel: 'Business Studies',
    description: 'CBSE Class XI Business Studies covering Foundations of Business, Forms of Organisation, Public/Global Enterprises, Business Services & Finance.',
    chapters: CBSE_11_BUS
  },
  {
    subjectId: 'cbse_11_economics',
    subjectTitle: 'Economics',
    shortLabel: 'Economics',
    description: 'CBSE Class XI Economics covering Statistics for Economics and Introductory Microeconomics.',
    chapters: CBSE_11_ECO
  },
  {
    subjectId: 'cbse_11_history',
    subjectTitle: 'History',
    shortLabel: 'History',
    description: 'CBSE Class XI History covering Themes in World History (Mesopotamia, Roman Empire, Nomadic Empires, Three Orders, Renaissance).',
    chapters: CBSE_11_HIST
  },
  {
    subjectId: 'cbse_11_political_science',
    subjectTitle: 'Political Science',
    shortLabel: 'Political Science',
    description: 'CBSE Class XI Political Science covering Indian Constitution at Work and Political Theory.',
    chapters: CBSE_11_POL
  }
];

export const CBSE_CLASS_12_SUBJECTS: SubjectCurriculumData[] = [
  {
    subjectId: 'cbse_12_math',
    subjectTitle: 'Mathematics',
    shortLabel: 'Maths (Code 041)',
    description: 'CBSE Class XII (2026–27) NCERT Mathematics covering Relations & Inverse Trig, Matrices & Determinants, Calculus, Vectors & 3D, Linear Programming & Probability (13 Chapters).',
    chapters: CBSE_12_MATH
  },
  {
    subjectId: 'cbse_12_physics',
    subjectTitle: 'Physics',
    shortLabel: 'Physics (Code 042)',
    description: 'CBSE Class XII (2026–27) NCERT Physics covering Electrostatics, Current Electricity, Magnetism, EMI & AC, EM Waves, Ray/Wave Optics, Dual Nature, Atoms, Nuclei & Semiconductors (14 Chapters).',
    chapters: CBSE_12_PHYSICS
  },
  {
    subjectId: 'cbse_12_chemistry',
    subjectTitle: 'Chemistry',
    shortLabel: 'Chemistry (Code 043)',
    description: 'CBSE Class XII (2026–27) NCERT Chemistry covering Solutions, Electrochemistry, Chemical Kinetics, d & f Block, Coordination Compounds, Organic Functional Groups & Biomolecules (10 Units).',
    chapters: CBSE_12_CHEMISTRY
  },
  {
    subjectId: 'cbse_12_biology',
    subjectTitle: 'Biology',
    shortLabel: 'Biology (Code 044)',
    description: 'CBSE Class XII (2026–27) NCERT Biology covering Reproduction, Genetics & Evolution, Human Welfare, Biotechnology & Ecology (13 Chapters).',
    chapters: CBSE_12_BIOLOGY
  },
  {
    subjectId: 'cbse_12_accountancy',
    subjectTitle: 'Accountancy',
    shortLabel: 'Accountancy',
    description: 'CBSE Class XII Accountancy covering Partnership Accounts, Company Accounts, Financial Statement Analysis, Ratios, and Cash Flow Statement.',
    chapters: CBSE_12_ACC
  },
  {
    subjectId: 'cbse_12_business_studies',
    subjectTitle: 'Business Studies',
    shortLabel: 'Business Studies',
    description: 'CBSE Class XII Business Studies covering Principles & Functions of Management, Business Finance, Financial Markets, Marketing, and Consumer Protection.',
    chapters: CBSE_12_BUS
  },
  {
    subjectId: 'cbse_12_economics',
    subjectTitle: 'Economics',
    shortLabel: 'Economics',
    description: 'CBSE Class XII Economics covering Introductory Macroeconomics and Indian Economic Development.',
    chapters: CBSE_12_ECO
  },
  {
    subjectId: 'cbse_12_history',
    subjectTitle: 'History',
    shortLabel: 'History',
    description: 'CBSE Class XII History covering Themes in Indian History (Harappan, Mauryan, Mughal, 1857 Revolt, National Movement, Constitution).',
    chapters: CBSE_12_HIST
  },
  {
    subjectId: 'cbse_12_political_science',
    subjectTitle: 'Political Science',
    shortLabel: 'Political Science',
    description: 'CBSE Class XII Political Science covering Contemporary World Politics and Politics in India Since Independence.',
    chapters: CBSE_12_POL
  }
];
