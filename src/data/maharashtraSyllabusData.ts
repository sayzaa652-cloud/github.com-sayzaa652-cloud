import { SubjectCurriculumData } from './mpcLearningHubData';
import { buildRichChapters } from './boardChapterBuilder';

export const MH_OFFICIAL_SOURCES = {
  portal: 'https://ebooks.ebalbharati.in/ebook.aspx',
  dikshaPortal: 'https://diksha.gov.in/explore?board=State%20(Maharashtra)',
  class11Math1: 'https://ebooks.ebalbharati.in/pdfs/1103020423.pdf',
  class11Math2: 'https://ebooks.ebalbharati.in/pdfs/1103020424.pdf',
  class11Physics: 'https://ebooks.ebalbharati.in/pdfs/1103020415.pdf',
  class11Chemistry: 'https://ebooks.ebalbharati.in/pdfs/1103030414.pdf',
  class11Biology: 'https://ebooks.ebalbharati.in/pdfs/1103030421.pdf',
  class11BookKeeping: 'https://diksha.gov.in/play/collection/do_31290674422403891213163',
  class11Economics: 'https://diksha.gov.in/play/collection/do_31291033934013235217565',
  class11OCM: 'https://diksha.gov.in/play/collection/do_31290684793847808013276',
  class11SP: 'https://diksha.gov.in/play/collection/do_31290683508384563212619',
  class11History: 'https://diksha.gov.in/play/collection/do_31290605187712614412320',
  class11PolSci: 'https://diksha.gov.in/play/collection/do_313045410298077184181',
  class11Sociology: 'https://diksha.gov.in/play/collection/do_3129053965689241601763',
  class12Math1: 'https://ebooks.ebalbharati.in/pdfs/1203020423.pdf',
  class12Math2: 'https://ebooks.ebalbharati.in/pdfs/1203020424.pdf',
  class12Physics: 'https://ebooks.ebalbharati.in/pdfs/1203020415.pdf',
  class12Chemistry: 'https://ebooks.ebalbharati.in/pdfs/1203030414.pdf',
  class12Biology: 'https://ebooks.ebalbharati.in/pdfs/1203030421.pdf',
  class12Sociology: 'https://diksha.gov.in/play/collection/do_31308445381089689611389',
  class11CommMath1: 'https://diksha.gov.in/play/collection/do_31290617558613196812316',
  class11CommMath2: 'https://diksha.gov.in/play/collection/do_31290676464544972812515',
  class12CommMath1: 'https://diksha.gov.in/play/collection/do_3130454302649548801120',
  class12CommMath2: 'https://diksha.gov.in/play/collection/do_3130454325691514881121'
};

// ============================================================================
// MAHARASHTRA HSC CLASS 11 (STANDARD XI — BALBHARATI)
// ============================================================================

const MH_11_MATH = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Mathematics', [
  // Part I (1103020423.pdf)
  {
    num: 1,
    name: 'Part I — Angle and its Measurement',
    unitLabel: 'Maths & Statistics Part I (Ch. 1)',
    formula: '180° = π rad  |  s = rθ  |  Area of Sector = ½r²θ',
    tip: 'Directed angles, co-terminal angles, degree-minute-second and radian systems, arc length, and area of a circular sector.',
    keyTopics: [
      'Positive (anticlockwise) and negative (clockwise) directed angles',
      'Sexagesimal (degree) and circular (radian) angle systems',
      'Arc length s = rθ and sector area A = ½r²θ'
    ]
  },
  {
    num: 2,
    name: 'Part I — Trigonometry - I',
    unitLabel: 'Maths & Statistics Part I (Ch. 2)',
    formula: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
    tip: 'Trigonometric functions via standard unit circle, quadrant sign rules, fundamental identities, domain/range, and periodicity.',
    keyTopics: [
      'Unit circle coordinates (cos θ, sin θ) for any angle θ',
      'Fundamental Pythagorean identities and elimination problems',
      'Domain, range, and ASTC sign rules across quadrants'
    ]
  },
  {
    num: 3,
    name: 'Part I — Trigonometry - II',
    unitLabel: 'Maths & Statistics Part I (Ch. 3)',
    formula: 'sin(A ± B) = sin A cos B ± cos A sin B  |  cos 2θ = 2cos²θ − 1',
    tip: 'Compound angles, allied angles, double & triple angle identities, factorization/defactorization formulas, and trigonometric ratios of angles of a triangle.',
    keyTopics: [
      'Allied angle reductions (n·π/2 ± θ) and compound angle formulas',
      'Multiple (2θ, 3θ) and sub-multiple (θ/2) angle formulas',
      'Sum-to-product and product-to-sum (factorization) identities'
    ]
  },
  {
    num: 4,
    name: 'Part I — Determinants and Matrices',
    unitLabel: 'Maths & Statistics Part I (Ch. 4)',
    formula: 'Cramer’s Rule: x = D_x / D, y = D_y / D, z = D_z / D',
    tip: 'Determinants of order 2 and 3, Cramer’s rule, consistency of equations, area of triangle, and matrix types, transpose & algebra.',
    keyTopics: [
      'Determinant properties, row/column operations, and Cramer’s rule',
      'Condition for consistency of three linear equations in two variables',
      'Types of matrices, scalar multiplication, matrix multiplication, and transpose'
    ]
  },
  {
    num: 5,
    name: 'Part I — Straight Line',
    unitLabel: 'Maths & Statistics Part I (Ch. 5)',
    formula: 'y − y₁ = m(x − x₁)  |  p = |Ax₁ + By₁ + C| / √(A² + B²)',
    tip: 'Locus of a point, inclination & slope, standard line forms (including normal form x cos α + y sin α = p), family of lines, and distance of point from a line.',
    keyTopics: [
      'Locus equation and slope-based parallel/perpendicular conditions',
      'Point-slope, two-point, slope-intercept, double-intercept, and normal forms',
      'Angle between lines, point-to-line distance, and distance between parallel lines'
    ]
  },
  {
    num: 6,
    name: 'Part I — Circle',
    unitLabel: 'Maths & Statistics Part I (Ch. 6)',
    formula: 'x² + y² + 2gx + 2fy + c = 0  |  r = √(g² + f² − c)',
    tip: 'Standard, centre-radius, diameter, and general equations of a circle, parametric form, tangent equation, and condition of tangency.',
    keyTopics: [
      'Centre-radius, diameter form (x−x₁)(x−x₂)+(y−y₁)(y−y₂)=0, and general form',
      'Parametric equations x = h + r cos θ, y = k + r sin θ',
      'Tangent to a circle at a point and slope condition c² = a²(1 + m²)'
    ]
  },
  {
    num: 7,
    name: 'Part I — Conic Sections',
    unitLabel: 'Maths & Statistics Part I (Ch. 7)',
    formula: 'SP = e · PM  |  Parabola (e = 1), Ellipse (e < 1), Hyperbola (e > 1)',
    tip: 'Focus-directrix definition of conic sections, standard forms & tangents to parabola, ellipse, and hyperbola.',
    keyTopics: [
      'Parabola y² = 4ax: focus, directrix, latus rectum, and parametric equations',
      'Ellipse x²/a² + y²/b² = 1: eccentricity, foci, auxiliary circle, and tangents',
      'Hyperbola x²/a² − y²/b² = 1: asymptotes, conjugate hyperbola, and tangents'
    ]
  },
  {
    num: 8,
    name: 'Part I — Measures of Dispersion',
    unitLabel: 'Maths & Statistics Part I (Ch. 8)',
    formula: 'σ² = (1/N) Σ f_i x_i² − x̄²  |  CV = (σ / x̄) × 100',
    tip: 'Range, variance, standard deviation for ungrouped and grouped data, combined SD, and coefficient of variation (CV).',
    keyTopics: [
      'Range and absolute vs relative dispersion measures',
      'Variance and standard deviation by direct and change-of-origin-scale methods',
      'Combined standard deviation and Coefficient of Variation (CV)'
    ]
  },
  {
    num: 9,
    name: 'Part I — Probability',
    unitLabel: 'Maths & Statistics Part I (Ch. 9)',
    formula: 'P(A|B) = P(A ∩ B) / P(B)  |  P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
    tip: 'Random experiments, algebra of events, axiomatic probability, addition theorem, conditional probability, multiplication rule, and Bayes’ theorem basics.',
    keyTopics: [
      'Types of events, addition theorem, and odds in favour / against',
      'Conditional probability and independent events',
      'Partition of sample space and Bayes’ theorem'
    ]
  },
  // Part II (1103020424.pdf)
  {
    num: 10,
    name: 'Part II — Complex Numbers',
    unitLabel: 'Maths & Statistics Part II (Ch. 1)',
    formula: 'z = r(cos θ + i sin θ) = r e^(iθ)  |  ω³ = 1, 1 + ω + ω² = 0',
    tip: 'Algebra of complex numbers, square root of complex number, Argand diagram, polar/exponential form, De Moivre’s theorem, and cube roots of unity.',
    keyTopics: [
      'Conjugate, modulus, argument, and square root of a + ib',
      'Argand diagram, polar & exponential representation, and De Moivre’s theorem',
      'Cube roots of unity (1, ω, ω²) and complex quadratic equations'
    ]
  },
  {
    num: 11,
    name: 'Part II — Sequences and Series',
    unitLabel: 'Maths & Statistics Part II (Ch. 2)',
    formula: 'T_n = a r^(n−1)  |  Σ r = n(n+1)/2  |  Σ r² = n(n+1)(2n+1)/6',
    tip: 'Geometric progression (GP), Harmonic progression (HP), AGP, AM ≥ GM ≥ HM, and sum of special series (Σr, Σr², Σr³).',
    keyTopics: [
      'G.P., H.P., and Arithmetic-Geometric Progression (A.G.P.)',
      'AM, GM, HM relations and G² = A·H',
      'Special sigma sums and method of differences'
    ]
  },
  {
    num: 12,
    name: 'Part II — Permutations and Combination',
    unitLabel: 'Maths & Statistics Part II (Ch. 3)',
    formula: 'nPr = n! / (n − r)!  |  Circular Permutations = (n − 1)!',
    tip: 'Addition & multiplication counting rules, permutations with repetition & circular arrangements, and combinations with properties.',
    keyTopics: [
      'Fundamental principles of counting and factorial arithmetic',
      'Permutations of distinct, repeated, and circular arrangements',
      'Combinations nCr and geometric counting applications'
    ]
  },
  {
    num: 13,
    name: 'Part II — Methods of Induction and Binomial Theorem',
    unitLabel: 'Maths & Statistics Part II (Ch. 4)',
    formula: 'T_(r+1) = nCr a^(n−r) b^r  |  (1 + x)^n = 1 + nx + n(n−1)x²/2! + ... (|x| < 1)',
    tip: 'Principle of Mathematical Induction (PMI), Binomial theorem for positive integers, general & middle terms, and binomial series for negative/fractional index.',
    keyTopics: [
      'Proof by Principle of Mathematical Induction (base case + inductive step)',
      'General term T_(r+1), middle term(s), and binomial coefficient properties',
      'Binomial theorem for any rational index (|x| < 1)'
    ]
  },
  {
    num: 14,
    name: 'Part II — Sets and Relations',
    unitLabel: 'Maths & Statistics Part II (Ch. 5)',
    formula: 'Equivalence Relation: Reflexive + Symmetric + Transitive',
    tip: 'Operations on sets, power set, Cartesian product, domain/co-domain/range of relations, and equivalence relations.',
    keyTopics: [
      'Intervals, set operations, symmetric difference, and counting formulas',
      'Cartesian products and types of relations (empty, universal, identity)',
      'Reflexive, symmetric, transitive, and equivalence relations'
    ]
  },
  {
    num: 15,
    name: 'Part II — Functions',
    unitLabel: 'Maths & Statistics Part II (Ch. 6)',
    formula: '(f ∘ g)(x) = f(g(x))  |  f⁻¹ exists iff f is Bijective',
    tip: 'One-one, onto, bijective, inverse & composite functions, and piecewise/transcendental graphs (modulus, signum, greatest integer, exponential, log).',
    keyTopics: [
      'Domain, range, and standard function graphs (|x|, [x], e^x, log x)',
      'One-one (injective), onto (surjective), and inverse functions',
      'Composition of functions (f ∘ g) and algebraic operations'
    ]
  },
  {
    num: 16,
    name: 'Part II — Limits',
    unitLabel: 'Maths & Statistics Part II (Ch. 7)',
    formula: 'lim(x→a)(x^n−a^n)/(x−a) = na^(n−1)  |  lim(x→0)(e^x−1)/x = 1',
    tip: 'Algebra of limits, factorization/rationalization, trigonometric limits, exponential & logarithmic limits, and limits at infinity.',
    keyTopics: [
      'One-sided limits and existence of limit at a point',
      'Algebraic, trigonometric, exponential, and logarithmic standard limits',
      'Evaluating limits as x → ∞'
    ]
  },
  {
    num: 17,
    name: 'Part II — Continuity',
    unitLabel: 'Maths & Statistics Part II (Ch. 8)',
    formula: 'Continuous at a ⇔ lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = f(a)',
    tip: 'Continuity at a point and on an interval, removable & jump discontinuities, and Intermediate Value Theorem.',
    keyTopics: [
      'Left-hand limit, right-hand limit, and function value condition',
      'Types of discontinuity (removable vs irremovable)',
      'Continuity on open/closed intervals and algebra of continuous functions'
    ]
  },
  {
    num: 18,
    name: 'Part II — Differentiation',
    unitLabel: 'Maths & Statistics Part II (Ch. 9)',
    formula: 'f′(x) = lim(h→0) [f(x+h) − f(x)] / h  |  (u/v)′ = (vu′ − uv′)/v²',
    tip: 'Derivative from first principle, geometrical meaning, derivatives of algebraic/trigonometric/exponential/log functions, and product/quotient/chain rules.',
    keyTopics: [
      'First principle definition and physical rate-of-change meaning',
      'Standard derivatives of x^n, sin x, cos x, tan x, e^x, a^x, log x',
      'Sum, difference, product, quotient, and composite chain rules'
    ]
  }
]);

const MH_11_PHYSICS = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Physics', [
  { num: 1, name: 'Units and Measurements', formula: 'Relative Error = Δa / a_mean  |  [M^a L^b T^c]', tip: 'SI units, parallax measurement of astronomical distances, dimensional analysis, accuracy, precision, error propagation, and significant figures.', keyTopics: ['SI units and length/mass/time measurement', 'Dimensional analysis and error estimation', 'Significant figures and order of magnitude'] },
  { num: 2, name: 'Mathematical Methods', formula: 'A·B = AB cos θ  |  |A × B| = AB sin θ  |  ∫ x^n dx = x^(n+1)/(n+1)', tip: 'Vector addition (triangle & parallelogram laws), resolution, dot and cross products, and elementary calculus (derivatives & integrals) for physics.', keyTopics: ['Scalars, vectors, triangle & parallelogram laws', 'Dot product and cross product properties', 'Basic differential and integral calculus tools'] },
  { num: 3, name: 'Motion in a Plane', formula: 'R = (u² sin 2θ)/g  |  a_c = ω²r = v²/r', tip: 'Rectilinear motion graphs, relative velocity, projectile motion (trajectory, time of flight, range), and uniform circular motion with conical pendulum.', keyTopics: ['Kinematic equations and motion graphs', 'Relative velocity and projectile motion', 'Uniform circular motion and centripetal acceleration'] },
  { num: 4, name: 'Laws of Motion', formula: 'F = dp/dt  |  e = (v₂ − v₁)/(u₁ − u₂)  |  τ = r × F', tip: 'Aristotelian fallacy, Newton’s laws, inertial/non-inertial frames, real vs pseudo forces, conservative forces, elastic/inelastic collisions, impulse, and couple/centre of mass.', keyTopics: ['Newton’s laws, linear momentum conservation & impulse', 'Elastic/inelastic collisions and coefficient of restitution', 'Centre of mass, moment of force (torque), and centre of gravity'] },
  { num: 5, name: 'Gravitation', formula: 'F = G m₁m₂/r²  |  v_c = √(GM/(R+h))  |  v_e = √(2GM/R)', tip: 'Kepler’s laws, universal law of gravitation, variation of g with altitude/depth/latitude, gravitational potential energy, escape velocity, and satellites.', keyTopics: ['Kepler’s laws and universal gravitation', 'Variation of g with altitude, depth, and Earth’s rotation', 'Communication/polar satellites, critical & escape velocities'] },
  { num: 6, name: 'Mechanical Properties of Solids', formula: 'Y = FL/(Al)  |  Poisson’s Ratio σ = Lateral Strain / Longitudinal Strain', tip: 'Elasticity, plasticity, Hooke’s law, Young’s, bulk, and shear moduli, stress-strain curve, strain energy, and hardness/friction.', keyTopics: ['Stress, strain, and Hooke’s law', 'Young’s, bulk, and rigidity moduli + Poisson’s ratio', 'Elastic strain energy and static/kinetic friction'] },
  { num: 7, name: 'Thermal Properties of Matter', formula: 'ΔL = LαΔT  |  dQ/dt = kA(T₁ − T₂)/L  |  dθ/dt ∝ (θ − θ₀)', tip: 'Temperature scales, ideal gas equation, thermal expansion, specific & latent heats, phase changes, conduction, convection, radiation, and Newton’s law of cooling.', keyTopics: ['Thermometry, ideal gas law, and thermal expansion (α, β, γ)', 'Calorimetry, specific heat, and latent heat', 'Heat transfer modes, thermal conductivity, and Newton’s cooling law'] },
  { num: 8, name: 'Sound', formula: 'v_Newton-Laplace = √(γP/ρ)  |  f′ = f (v ± v_o)/(v ∓ v_s)', tip: 'Transverse/longitudinal waves, Newton’s formula with Laplace correction, factors affecting speed of sound in air, echo/reverberation, and Doppler effect.', keyTopics: ['Speed of sound (Newton’s formula and Laplace correction)', 'Effect of pressure, temperature, and humidity on sound speed', 'Echo, reverberation, acoustics, and Doppler effect'] },
  { num: 9, name: 'Optics', formula: '1/v − 1/u = 1/f  |  δ_m = (A + δ_m) via Prism Formula', tip: 'Ray vs wave nature, spherical mirrors, refraction, total internal reflection, prism dispersion & angular dispersion, rainbow formation, and optical instruments.', keyTopics: ['Spherical mirrors, refraction, and total internal reflection', 'Prism deviation, dispersion, and achromatic combinations', 'Simple/compound microscope and refracting telescope'] },
  { num: 10, name: 'Electrostatics', formula: 'F = (1/4πε₀) q₁q₂/r²  |  Φ = q_enc / ε₀  |  τ = pE sin θ', tip: 'Charging, Coulomb’s law, principle of superposition, electric field lines, electric flux, Gauss’s law, and electric dipole torque.', keyTopics: ['Additive nature, quantization, and conservation of charge', 'Coulomb’s law and electric field intensity', 'Electric flux, Gauss’s law, and dipole in uniform electric field'] },
  { num: 11, name: 'Electric Current Through Conductors', formula: 'I = nAe v_d  |  R = ρL/A  |  R_T = R₀(1 + αΔT)', tip: 'Electric current, drift speed, Ohm’s law, ohmic/non-ohmic devices, colour code for resistors, temperature dependence, internal resistance, and heating effect.', keyTopics: ['Drift velocity, Ohm’s law, and electrical conductivity', 'Series/parallel resistors, colour code, and rheostat', 'EMF, internal resistance, and Joule heating power'] },
  { num: 12, name: 'Magnetism', formula: 'B_axial = (μ₀/4π)(2M/r³)  |  F_m = q_m B', tip: 'Bar magnet, magnetic lines of force, magnetic dipole moment, Gauss’s law of magnetism, Earth’s magnetism (declination, dip, horizontal component), and tangent law.', keyTopics: ['Properties of bar magnet and magnetic field due to dipole', 'Gauss’s law in magnetism', 'Earth’s magnetic elements (angle of declination & inclination/dip)'] },
  { num: 13, name: 'Electromagnetic Waves and Communication System', formula: 'c = E₀ / B₀  |  Elements: Transmitter → Channel → Receiver', tip: 'EM spectrum (radio to gamma), properties of EM waves, atmospheric propagation (ground, sky, space waves), and communication system blocks.', keyTopics: ['Properties and spectrum of electromagnetic waves', 'Ground wave, sky wave, and space wave propagation', 'Elements of communication system and modulation basics'] },
  { num: 14, name: 'Semiconductors', formula: 'p-n Junction: Forward Bias (Low R) vs Reverse Bias (High R)', tip: 'Electrical conduction in solids, band theory, intrinsic & extrinsic (p-type, n-type) semiconductors, p-n junction barrier potential, and I-V characteristics.', keyTopics: ['Band theory of conductors, insulators, and semiconductors', 'Intrinsic vs n-type (donor) and p-type (acceptor) doping', 'p-n junction diode depletion region and forward/reverse bias'] }
]);

const MH_11_CHEMISTRY = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Chemistry', [
  { num: 1, name: 'Some Basic Concepts of Chemistry', formula: 'n = Mass / Molar Mass  |  % Yield = (Actual / Theoretical) × 100', tip: 'Classification of matter, SI units, laws of chemical combination, Dalton’s theory, atomic/molecular masses, and mole concept.', keyTopics: ['Classification of matter and SI physical quantities', 'Laws of chemical combination and Avogadro’s law', 'Mole concept and molar volume of gases at STP'] },
  { num: 2, name: 'Introduction to Analytical Chemistry', formula: 'M = n/V(L)  |  m = n/W_solvent(kg)  |  Empirical vs Molecular Formula', tip: 'Precision & accuracy, significant figures, empirical/molecular formulas, stoichiometry, limiting reagent, and concentration units.', keyTopics: ['Errors, precision, accuracy, and significant figures', 'Empirical and molecular formula determination', 'Limiting reactant and solution concentration units'] },
  { num: 3, name: 'Some Analytical Techniques', formula: 'R_f = Distance moved by solute / Distance moved by solvent front', tip: 'Purification by crystallization, simple/fractional/vacuum distillation, solvent extraction, and chromatographic techniques (adsorption, partition, TLC).', keyTopics: ['Filtration, crystallization, and fractional/steam distillation', 'Differential solvent extraction', 'Column, paper, and thin-layer chromatography (TLC)'] },
  { num: 4, name: 'Structure of Atom', formula: 'E_n = −13.6/n² eV  |  λ = h/(mv)  |  Ψ² = Probability Density', tip: 'Subatomic particles, Thomson/Rutherford/Bohr models, de Broglie relation, Heisenberg principle, quantum numbers (n, l, m, s), and Aufbau filling.', keyTopics: ['Atomic number, isotopes, isobars, and Bohr’s hydrogen atom', 'Wave-particle duality and uncertainty principle', 'Orbitals, quantum numbers, and electronic configurations'] },
  { num: 5, name: 'Chemical Bonding', formula: 'Bond Order = ½(N_b − N_a)  |  Dipole Moment μ = q × r', tip: 'Kossel-Lewis structures, formal charge, ionic/covalent parameters, Fajan’s rules, VSEPR geometries, VBT hybridization, MOT, and hydrogen bonding.', keyTopics: ['Octet rule, formal charge, and Fajan’s polarization rules', 'VSEPR shapes and hybridization (sp, sp², sp³, sp³d, sp³d²)', 'Molecular Orbital Theory and hydrogen bonding'] },
  { num: 6, name: 'Redox Reactions', formula: 'Oxidant gains e⁻ (Reduced)  |  Reductant loses e⁻ (Oxidized)', tip: 'Classical and electronic redox concepts, oxidation number rules, balancing by oxidation-number and half-reaction methods, and redox titrations.', keyTopics: ['Oxidation number assignment rules', 'Balancing redox equations in acidic and basic media', 'Redox electrode potentials and Daniell cell'] },
  { num: 7, name: 'Modern Periodic Table', formula: 'Periodic Law: Properties are periodic functions of Atomic Number Z', tip: 'Mendeleev to modern periodic table, s/p/d/f block electronic configurations, and periodic trends (atomic/ionic radius, IE, ΔH_eg, electronegativity).', keyTopics: ['Long-form periodic table and s/p/d/f block features', 'Trends in atomic radius, ionization enthalpy, and electron gain enthalpy', 'Electronegativity scales and diagonal relationships'] },
  { num: 8, name: 'Elements of Group 1 and 2', formula: '2M + 2H₂O → 2MOH + H₂↑  |  Anomalous Li & Be Behavior', tip: 'Alkali (Group 1) and alkaline earth (Group 2) metals, hydrogen, diagonal relationships (Li–Mg, Be–Al), and compounds like Na₂CO₃, NaOH, CaCO₃, Plaster of Paris.', keyTopics: ['Physical & chemical trends of Group 1 & Group 2 metals', 'Anomalous behavior of Li & Be and diagonal relationships', 'Industrial compounds: washing soda, caustic soda, quicklime, Plaster of Paris'] },
  { num: 9, name: 'Elements of Group 13, 14 and 15', formula: 'Inert Pair Effect ↑ down group  |  Catenation in C > Si', tip: 'Trends in oxidation states, inert pair effect, allotropes of carbon, borax, diborane, silicones, ammonia, and nitric acid.', keyTopics: ['Group 13–15 oxidation states and inert pair effect', 'Borax, boric acid, diborane, allotropes of carbon, and silicates', 'Nitrogen reactivity, ammonia, and phosphorus allotropes'] },
  { num: 10, name: 'States of Matter', formula: 'PV = nRT  |  (P + an²/V²)(V − nb) = nRT', tip: 'Intermolecular forces, Boyle’s, Charles’, Gay-Lussac’s, Avogadro’s gas laws, ideal gas law, kinetic theory, van der Waals real gas equation, and liquid viscosity/surface tension.', keyTopics: ['Gas laws, Dalton’s partial pressure, and Graham’s diffusion', 'Ideal gas equation and compressibility factor Z for real gases', 'Liquid properties: vapour pressure, surface tension, and viscosity'] },
  { num: 11, name: 'Adsorption and Colloids', formula: 'Freundlich Isotherm: x/m = k P^(1/n)  |  Tyndall Effect & Hardy–Schulze Rule', tip: 'Physisorption vs chemisorption, Freundlich isotherm, catalysis, classification of colloids, Brownian motion, electrophoresis, coagulation, and emulsions.', keyTopics: ['Adsorption isotherms and heterogeneous catalysis', 'Lyophilic vs lyophobic, multimolecular, macromolecular & associated colloids', 'Tyndall effect, zeta potential, Hardy-Schulze coagulation, and emulsions'] },
  { num: 12, name: 'Chemical Equilibrium', formula: 'K_p = K_c (RT)^Δn  |  Le Chatelier’s Principle', tip: 'Reversible reactions, law of mass action, equilibrium constants Kp & Kc, characteristics of K, Le Chatelier’s principle, and industrial Haber process application.', keyTopics: ['Law of mass action and relation between Kp and Kc', 'Reaction quotient Q vs K for predicting direction', 'Le Chatelier’s principle (T, P, concentration, catalyst)'] },
  { num: 13, name: 'Nuclear Chemistry and Radioactivity', formula: 'N = N₀ e^(−λt)  |  t_(1/2) = 0.693 / λ', tip: 'Nuclear stability (N/Z belt), α/β/γ decay, half-life & decay kinetics, carbon-14 dating, nuclear fission, and nuclear fusion.', keyTopics: ['Nuclear binding energy and N/Z stability belt', 'Types of radioactive decay and first-order decay law', 'Radioisotopes, radiocarbon dating, fission, and fusion'] },
  { num: 14, name: 'Basic Principles of Organic Chemistry', formula: 'Structural & Stereoisomerism  |  +I / −I, +R / −R, Hyperconjugation', tip: 'Classification, IUPAC nomenclature, structural & geometric isomerism, homolytic/heterolytic fission, electrophiles/nucleophiles, and electronic effects.', keyTopics: ['IUPAC naming of polyfunctional organic compounds', 'Isomerism, carbocations, carbanions, and free radicals', 'Inductive, resonance, electromeric, and hyperconjugation effects'] },
  { num: 15, name: 'Hydrocarbons', formula: 'Alkanes (Wurtz)  |  Alkenes (Markovnikov)  |  Benzene (Aromatic SE)', tip: 'Alkanes (Wurtz, Kolbe, halogenation), alkenes (Saytzeff elimination, Markovnikov/Kharasch addition, ozonolysis), alkynes, and aromatic benzene substitution.', keyTopics: ['Alkanes: preparation, conformations, and free-radical substitution', 'Alkenes & alkynes: electrophilic addition, ozonolysis, and polymerization', 'Benzene Huckel rule and nitration/halogenation/Friedel-Crafts reactions'] },
  { num: 16, name: 'Chemistry in Everyday Life', formula: 'Food Preservatives & Antioxidants  |  Analgesics & Antiseptics  |  Soaps & Detergents', tip: 'Basics of food chemistry (preservatives, artificial sweeteners, antioxidants), medicinal chemistry (analgesics, antibiotics, antiseptics), and cleansing agents.', keyTopics: ['BHA/BHT antioxidants, saccharin/aspartame sweeteners, and preservatives', 'Analgesics, antipyretics, antiseptics, disinfectants, and antibiotics', 'Saponification of soaps vs synthetic anionic/cationic detergents'] }
]);

const MH_11_BIOLOGY = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Biology', [
  { num: 1, name: 'Living World', formula: 'Taxonomic Aids: Herbarium, Botanical Gardens, Museums, Zoological Parks, Keys', tip: 'Basic characteristics of living organisms, biodiversity conservation, and taxonomic aids used to identify and classify species.', keyTopics: ['Metabolism, growth, reproduction, and consciousness in living beings', 'Taxonomic aids: herbarium, botanical gardens, museums, zoological parks', 'Biodiversity parks and taxonomic keys'] },
  { num: 2, name: 'Systematics of Living Organisms', formula: 'Three Domains → Five Kingdoms (Monera, Protista, Plantae, Fungi, Animalia)', tip: 'Systematics, taxonomy, binomial nomenclature, five-kingdom classification, viruses, viroids, and lichens.', keyTopics: ['Three domains of life and chemotaxonomy/numerical taxonomy', 'Salient features of Monera, Protista, and Fungi', 'Viruses, viroids, and lichen symbiosis'] },
  { num: 3, name: 'Kingdom Plantae', formula: 'Cryptogams (Algae, Bryophyta, Pteridophyta) + Phanerogams (Gymnosperms, Angiosperms)', tip: 'Diagnostic traits, economic importance, and alternation of generations across Algae, Bryophytes, Pteridophytes, Gymnosperms, and Angiosperms.', keyTopics: ['Algae (Chlorophyceae, Phaeophyceae, Rhodophyceae) and Bryophytes', 'Pteridophytes and Gymnosperms', 'Angiosperms (Dicotyledonae vs Monocotyledonae) & life-cycle alternation'] },
  { num: 4, name: 'Kingdom Animalia', formula: 'Non-Chordata (Porifera → Hemichordata) + Chordata (Uro-, Cephalo-, Vertebrata)', tip: 'Animal classification criteria and phylum/class diagnostic characters from sponges to mammals.', keyTopics: ['Body plan, symmetry, coelom, and segmentation criteria', 'Non-chordate phyla characteristics and examples', 'Chordata subphyla and Vertebrata classes (Cyclostomata to Mammalia)'] },
  { num: 5, name: 'Cell Structure and Organization', formula: '70S (Prokaryotic) vs 80S (Eukaryotic)  |  Fluid Mosaic Membrane Model', tip: 'Prokaryotic vs eukaryotic cells, plant/animal cell wall & plasma membrane, ER, Golgi, lysosomes, mitochondria, plastids, and nucleus.', keyTopics: ['Cell theory and prokaryotic vs eukaryotic ultrastructure', 'Plasma membrane fluid mosaic model and cell wall', 'Organelles: ER, Golgi, mitochondria, chloroplasts, lysosomes, and nucleus'] },
  { num: 6, name: 'Biomolecules', formula: 'Monosaccharides → Polysaccharides  |  Amino Acids → Proteins  |  Nucleotides → DNA/RNA', tip: 'Carbohydrates, lipids, proteins (peptide bond), nucleic acids (DNA/RNA), and enzyme properties & lock-and-key / induced-fit models.', keyTopics: ['Structure & roles of carbohydrates, lipids, and proteins', 'Nucleotides, Watson-Crick DNA, and types of RNA', 'Enzymes, factors affecting activity, and enzyme nomenclature'] },
  { num: 7, name: 'Cell Division', formula: 'Cell Cycle: G₁ → S → G₂ → M (Mitosis / Meiosis)', tip: 'Cell cycle phases, stages of mitosis & cytokinesis, meiosis I & II crossing over, and significance of both divisions.', keyTopics: ['Interphase (G₁, S, G₂) and amitosis overview', 'Mitosis stages (karyokinesis & cytokinesis)', 'Meiosis I (Prophase I substages) and Meiosis II genetic variation'] },
  { num: 8, name: 'Plant Tissues and Anatomy', formula: 'Meristematic (Apical, Intercalary, Lateral) → Permanent (Simple & Complex)', tip: 'Meristematic & permanent plant tissues, vascular bundles, internal structure of dicot/monocot root, stem, leaf, and secondary growth.', keyTopics: ['Simple (parenchyma, collenchyma, sclerenchyma) & complex (xylem, phloem) tissues', 'Tissue systems and anatomy of dicot vs monocot root, stem, leaf', 'Vascular cambium and cork cambium secondary growth'] },
  { num: 9, name: 'Morphology of Flowering Plants', formula: 'Floral Formula & Diagram: Fabaceae & Solanaceae', tip: 'Root, stem, leaf modifications, inflorescence, flower symmetry, aestivation, placentation, fruit, seed, and Fabaceae/Solanaceae families.', keyTopics: ['Tap vs fibrous roots, stem/leaf modifications, and venation', 'Flower parts, aestivation, placentation, and fruit/seed types', 'Taxonomic description of family Fabaceae and Solanaceae'] },
  { num: 10, name: 'Animal Tissue', formula: '4 Animal Tissues: Epithelial | Connective | Muscular | Nervous', tip: 'Structure, location, and functions of epithelial, connective (areolar, adipose, cartilage, bone, blood), muscular (skeletal, smooth, cardiac), and nervous tissues.', keyTopics: ['Simple and compound epithelial tissues & cell junctions', 'Connective tissues proper, supportive (cartilage/bone), and fluid (blood)', 'Striated, non-striated, cardiac muscles, and neuron/neuroglia'] },
  { num: 11, name: 'Study of Animal Type : Cockroach', formula: 'Periplaneta americana: 10 Abdominal Segments | Malpighian Tubules | Open Circulation', tip: 'External morphology, body wall, digestive, open circulatory (13-chambered heart), tracheal respiratory, Malpighian excretory, nervous, and reproductive systems of cockroach.', keyTopics: ['Habit, habitat, and external morphology (head, thorax, abdomen)', 'Digestive, tracheal respiratory, and 13-chambered heart systems', 'Malpighian tubule excretion, nervous system, and reproduction'] },
  { num: 12, name: 'Photosynthesis', formula: '6CO₂ + 12H₂O —(Light, Chlorophyll)→ C₆H₁₂O₆ + 6H₂O + 6O₂', tip: 'Chloroplast ultrastructure, photosynthetic pigments, Hill reaction, cyclic/non-cyclic photophosphorylation, Calvin cycle, C4 Hatch-Slack pathway, photorespiration, and Blackman’s factors.', keyTopics: ['Chloroplast pigments and absorption/action spectra', 'Light reaction (PS I, PS II, ATP & NADPH₂) and chemiosmosis', 'C3 Calvin cycle, C4 Kranz anatomy, CAM pathway, and limiting factors'] },
  { num: 13, name: 'Respiration and Energy Transfer', formula: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP (Aerobic)', tip: 'ATP as energy currency, glycolysis, anaerobic fermentation, Krebs cycle, electron transport system & oxidative phosphorylation, ATP balance sheet, and RQ.', keyTopics: ['Glycolysis (EMP pathway) and anaerobic respiration', 'Pyruvate oxidation, Krebs TCA cycle, and mitochondrial ETS', 'ATP yield calculation and respiratory quotient (RQ)'] },
  { num: 14, name: 'Human Nutrition', formula: 'Dental Formula: 2123 / 2123  |  Enzymatic Digestion of Starch, Protein, Lipid', tip: 'Alimentary canal, digestive glands (salivary, liver, pancreas), mechanical & enzymatic digestion, absorption, assimilation, and nutritional disorders.', keyTopics: ['Histology of alimentary canal, teeth, and digestive glands', 'Physiology of digestion in mouth, stomach, and small intestine', 'Absorption/assimilation and disorders (PEM, jaundice, indigestion)'] },
  { num: 15, name: 'Excretion and Osmoregulation', formula: 'Nephron Urine Formation: Ultrafiltration → Selective Reabsorption → Tubular Secretion', tip: 'Modes of excretion, human excretory organs, nephron structure, urine formation, counter-current mechanism, osmoregulation (ADH, RAAS), and kidney disorders.', keyTopics: ['Ammonotelism, ureotelism, uricotelism across animal groups', 'Human kidney and juxtamedullary/cortical nephron structure', 'Urine formation steps, osmoregulation, and dialysis/kidney stones'] },
  { num: 16, name: 'Skeleton and Movement', formula: 'Sliding Filament Mechanism: Actin slides over Myosin using ATP + Ca²⁺', tip: 'Types of movement, muscle contraction biochemistry (sliding filament theory), red vs white muscle fibers, human axial/appendicular skeleton, joints, and disorders.', keyTopics: ['Structure of striated muscle sarcomere and sliding filament theory', 'Axial skeleton (skull, vertebral column, ribs) and appendicular bones', 'Fibrous, cartilaginous, synovial joints, and arthritis/osteoporosis'] }
]);

// ============================================================================
// MAHARASHTRA HSC CLASS 12 (STANDARD XII — BALBHARATI)
// ============================================================================

const MH_12_MATH = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Mathematics', [
  // Part I (1203020423.pdf)
  { num: 1, name: 'Part I — Mathematical Logic', formula: '~(p ∧ q) ≡ ~p ∨ ~q  |  p → q ≡ ~p ∨ q', tip: 'Statements, truth tables, logical connectives, tautology/contradiction/contingency, quantifiers, duality, and switching circuits.', keyTopics: ['Logical connectives, truth tables, and statement equivalences', 'Negation of compound statements and quantifiers', 'Switching circuits using series (AND) and parallel (OR) logic'] },
  { num: 2, name: 'Part I — Matrices', formula: 'A⁻¹ = (1/|A|) adj(A)  |  Elementary Row Transformations: A·A⁻¹ = I', tip: 'Elementary row/column transformations, inverse by elementary transformations & adjoint method, and solving linear equations (inversion & reduction).', keyTopics: ['Elementary transformations to find inverse of a square matrix', 'Adjoint method for A⁻¹', 'Solving AX = B via Matrix Inversion and Reduction methods'] },
  { num: 3, name: 'Part I — Trigonometric Functions', formula: 'sin θ = sin α ⇒ θ = nπ + (−1)^n α  |  Sine Rule: a/sin A = b/sin B = c/sin C = 2R', tip: 'Trigonometric equations (principal & general solutions), solution of a triangle (sine, cosine, projection rules, Heron’s formula), and inverse trigonometric functions.', keyTopics: ['Principal and general solutions of trigonometric equations', 'Sine, Cosine, Projection rules & half-angle formulas in triangles', 'Domain, range, and properties of inverse trigonometric functions'] },
  { num: 4, name: 'Part I — Pair of Straight Lines', formula: 'ax² + 2hxy + by² = 0  |  tan θ = |2√(h² − ab) / (a + b)|', tip: 'Combined equation of two lines, homogeneous second-degree equation passing through origin, angle between lines, and general second-degree condition.', keyTopics: ['Joint equation of two lines and slopes m₁ + m₂ = −2h/b, m₁m₂ = a/b', 'Acute angle between lines and perpendicular/coincident conditions', 'General second-degree equation condition Δ = 0'] },
  { num: 5, name: 'Part I — Vectors', formula: 'Section: r = (mb + na)/(m+n)  |  [a b c] = a · (b × c)', tip: 'Scalars & vectors in 2D/3D, collinearity & coplanarity, section formula, dot & cross products, scalar triple product (box volume), and vector triple product.', keyTopics: ['Collinearity, coplanarity, and internal/external section formulas', 'Scalar (dot) product and vector (cross) product applications', 'Scalar triple product [a b c] for parallelepiped/tetrahedron volume'] },
  { num: 6, name: 'Part I — Line and Plane', formula: 'Line: r = a + λb  |  Plane: r · n = d', tip: 'Vector & Cartesian equations of a line, distance of point/skew lines, equations of a plane (normal, passing through point, intercept), and angle/coplanarity of line & plane.', keyTopics: ['Cartesian and vector equations of 3D lines & shortest distance between skew lines', 'Normal, three-point, and intersection forms of a plane', 'Angle between two planes, angle between line & plane, and distance to plane'] },
  { num: 7, name: 'Part I — Linear Programming', formula: 'Optimize Z = ax + by over Convex Feasible Polygon', tip: 'Linear inequations in two variables, mathematical formulation of LPP, and graphical corner-point solution method.', keyTopics: ['Graphical solution of linear inequalities in two variables', 'Formulating real-life optimization problems (constraints + objective Z)', 'Corner-point method for bounded and unbounded feasible regions'] },
  // Part II (1203020424.pdf)
  { num: 8, name: 'Part II — Differentiation', formula: 'dy/dx = (dy/du)(du/dx)  |  d/dx(f⁻¹(y)) = 1 / f′(x)', tip: 'Chain rule for composite functions, derivatives of inverse functions, logarithmic differentiation, implicit functions, parametric functions, and higher-order derivatives.', keyTopics: ['Chain rule and derivatives of inverse trigonometric functions', 'Logarithmic differentiation (u(x)^v(x)) and implicit functions', 'Parametric differentiation and nth/second-order derivatives'] },
  { num: 9, name: 'Part II — Applications of Derivatives', formula: 'Tangent: y − y₁ = f′(x₁)(x − x₁)  |  Rolle’s & Lagrange’s MVT', tip: 'Tangents & normals, rate measure, approximation, Rolle’s & Lagrange’s Mean Value Theorems, increasing/decreasing functions, and maxima/minima.', keyTopics: ['Equations of tangent & normal and physical rate of change', 'Approximations, Rolle’s Theorem, and Lagrange’s Mean Value Theorem', 'Increasing/decreasing intervals and first/second derivative extrema tests'] },
  { num: 10, name: 'Part II — Indefinite Integration', formula: '∫ u v dx = u ∫v dx − ∫(u′ ∫v dx) dx  |  ∫ e^x [f(x) + f′(x)] dx = e^x f(x) + c', tip: 'Standard integral formulas, integration by substitution, special quadratic/trigonometric forms, integration by parts, and partial fractions.', keyTopics: ['Integration by substitution and trigonometric manipulations', 'Special integrals involving 1/(ax²+bx+c) and √(ax²+bx+c)', 'Integration by parts and rational decomposition by partial fractions'] },
  { num: 11, name: 'Part II — Definite Integration', formula: '∫_a^b f(x) dx = ∫_a^b f(a + b − x) dx', tip: 'Definite integral as limit of a sum, Fundamental Theorem of Integral Calculus, substitution in definite integrals, and symmetry/reduction properties.', keyTopics: ['Definite integral as limit of a sum and FTC evaluation', 'Properties of definite integrals (even/odd, King’s rule, periodic)', 'Reduction formulas and symmetry evaluations'] },
  { num: 12, name: 'Part II — Application of Definite Integration', formula: 'Area = ∫_a^b |f(x) − g(x)| dx', tip: 'Area under a curve with respect to X-axis or Y-axis, and area enclosed between two intersecting curves.', keyTopics: ['Area bounded by curve, coordinate axis, and ordinates', 'Area enclosed between two curves (parabola, line, circle, ellipse)', 'Handling curves crossing the axis with absolute intervals'] },
  { num: 13, name: 'Part II — Differential Equations', formula: 'dy/dx + Py = Q  ⇒  y e^(∫P dx) = ∫ Q e^(∫P dx) dx + c', tip: 'Order & degree, formation of DEs, variable separable, homogeneous DEs, linear first-order DEs, and growth/decay/cooling applications.', keyTopics: ['Formation of differential equations by eliminating arbitrary constants', 'Variable separable, homogeneous, and linear differential equations', 'Applications to population growth, radioactive decay, and Newton’s cooling'] },
  { num: 14, name: 'Part II — Probability Distributions', formula: 'E(X) = Σ x_i p_i  |  Var(X) = Σ x_i² p_i − [E(X)]²', tip: 'Random variables (discrete & continuous), Probability Mass Function (PMF), Cumulative Distribution Function (CDF), expected value, variance, and PDF.', keyTopics: ['Discrete random variable, PMF, and CDF', 'Mean (expected value) and variance of a discrete distribution', 'Continuous random variable and Probability Density Function (PDF)'] },
  { num: 15, name: 'Part II — Binomial Distribution', formula: 'P(X = x) = nCx p^x q^(n−x)  |  Mean = np, Var = npq', tip: 'Bernoulli trials, Binomial distribution X ~ B(n, p), probability formula, and mean & variance calculations.', keyTopics: ['Conditions for Bernoulli trials and Binomial distribution', 'Computing P(X = x), P(X ≥ k), and cumulative probabilities', 'Mean E(X) = np and Variance Var(X) = npq'] }
]);

const MH_12_PHYSICS = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Physics', [
  { num: 1, name: 'Rotational Dynamics', formula: 'v_max = √(rg tan θ) (Banked)  |  L = Iω  |  K_roll = ½Mv²(1 + K²/R²)', tip: 'Circular motion, banking of roads, vertical circular motion, moment of inertia (parallel & perpendicular axes theorems), angular momentum conservation, and rolling motion.', keyTopics: ['Uniform circular motion, conical pendulum, and banked curved roads', 'Moment of inertia for ring, disc, sphere, rod, and parallel/perpendicular axes', 'Conservation of angular momentum and kinetic energy of rolling bodies'] },
  { num: 2, name: 'Mechanical Properties of Fluids', formula: 'ΔP = 2T/R  |  v_t = 2r²(ρ − σ)g / (9η)  |  P + ½ρv² + ρgh = const', tip: 'Fluid pressure, Pascal’s law, surface tension & surface energy, angle of contact, capillary rise, Stokes’ law, terminal velocity, and Bernoulli’s equation.', keyTopics: ['Hydrostatic pressure, Pascal’s law, and hydraulic machines', 'Surface tension, excess pressure across curved meniscus, and capillary rise', 'Viscosity, Newton’s viscous force, Stokes’ law, and Bernoulli’s theorem'] },
  { num: 3, name: 'Kinetic Theory of Gases and Radiation', formula: 'P = (1/3) ρ v²_rms  |  a + r + t = 1  |  R = σT⁴ (Stefan–Boltzmann)', tip: 'Ideal gas kinetic pressure, RMS speed, degrees of freedom, specific heats (Mayer’s relation Cp − Cv = R), blackbody radiation, Kirchhoff’s, Wien’s & Stefan-Boltzmann laws.', keyTopics: ['Kinetic pressure derivation, RMS speed, and equipartition of energy', 'Specific heat capacities of monatomic, diatomic, and polyatomic gases', 'Athermanous/diathermanous media, Prevost theory, Wien’s & Stefan’s laws'] },
  { num: 4, name: 'Thermodynamics', formula: 'ΔQ = ΔU + W  |  η = 1 − T_C/T_H (Carnot)', tip: 'Thermal equilibrium, Zeroth & First laws, thermodynamic processes (isobaric, isochoric, isothermal, adiabatic), heat engines, refrigerators, and Carnot cycle.', keyTopics: ['Thermodynamic work ∫P dV and indicator (P–V) diagrams', 'Isothermal, adiabatic, isobaric, and isochoric state equations', 'Second law, heat engines, refrigerators (COP), and Carnot efficiency'] },
  { num: 5, name: 'Oscillations', formula: 'd²x/dt² + ω²x = 0  |  T = 2π √(L/g)  |  E_total = ½kA²', tip: 'Linear SHM differential equation, UCM projection, phase, kinetic & potential energy in SHM, simple pendulum, seconds pendulum, and damped oscillations.', keyTopics: ['Differential equation of SHM and graphical displacement/velocity/acceleration', 'Total mechanical energy conservation in SHM', 'Simple pendulum, magnet in uniform B-field, and damped/forced oscillations'] },
  { num: 6, name: 'Superposition of Waves', formula: 'y = 2A cos(kx) sin(ωt)  |  f_beat = |n₁ − n₂|  |  n = (p/2l)√(T/m)', tip: 'Progressive waves, superposition & reflection, stationary waves on strings and in air columns (end correction), beats, and laws of vibrating strings (sonometer).', keyTopics: ['Principle of superposition and standing wave nodes/antinodes', 'Harmonics & overtones in open and closed organ pipes with end correction', 'Beats phenomenon, sonometer laws, and musical sound characteristics'] },
  { num: 7, name: 'Wave Optics', formula: 'β = λD/d (YDSE)  |  n = tan θ_p (Brewster)  |  a sin θ = nλ (Diffraction)', tip: 'Huygens’ principle, reflection/refraction wavefront proof, interference (YDSE fringe width, biprism), Fraunhofer single-slit diffraction, resolving power, and polarization (Malus/Brewster).', keyTopics: ['Huygens’ wave theory proofs for reflection and Snell’s refraction', 'Young’s double-slit interference and Rayleigh/diffraction resolving power', 'Polarization of light, Malus’ law, and Brewster’s polarizing angle'] },
  { num: 8, name: 'Electrostatics', formula: 'E_wire = λ/(2πε₀r)  |  C = k ε₀ A / d  |  U = ½CV²', tip: 'Gauss’s law applications (sphere, cylinder, plane sheet), electric potential & energy, equipotential surfaces, dielectrics, parallel-plate capacitors, and Van de Graaff generator.', keyTopics: ['Gauss’s theorem electric fields for charged sphere, cylinder, and sheet', 'Electric potential due to dipole and electrostatic potential energy', 'Dielectric polarization, capacitor combinations, and Van de Graaff generator'] },
  { num: 9, name: 'Current Electricity', formula: 'Σ I = 0, Σ IR = Σ E (Kirchhoff)  |  E₁/E₂ = l₁/l₂ (Potentiometer)', tip: 'Kirchhoff’s junction and voltage laws, balanced Wheatstone bridge, meter bridge, Kelvin’s method, potentiometer, and galvanometer-to-ammeter/voltmeter conversion.', keyTopics: ['Kirchhoff’s KCL & KVL circuit solving', 'Wheatstone network, metre bridge, and potentiometer applications', 'Moving coil galvanometer shunt (ammeter) and series high resistance (voltmeter)'] },
  { num: 10, name: 'Magnetic Fields due to Electric Current', formula: 'F = q(v × B)  |  dB = (μ₀/4π)(I dl sin θ)/r²  |  B_solenoid = μ₀ n I', tip: 'Lorentz force, cyclotron motion, Biot-Savart law, force between parallel wires, moving coil galvanometer, Ampere’s law, solenoid, and toroid.', keyTopics: ['Magnetic force on moving charge/conductor and cyclotron frequency', 'Biot-Savart law for straight wire and circular arc/loop', 'Ampere’s circuital law for long straight solenoid and toroid'] },
  { num: 11, name: 'Magnetic Materials', formula: 'M = m_net / V  |  B = μ₀(H + M)  |  χ = C / T (Curie Law)', tip: 'Torque on magnetic dipole, orbital magnetic dipole moment (Bohr magneton), magnetization, susceptibility, diamagnetism/paramagnetism/ferromagnetism, and hysteresis.', keyTopics: ['Orbital magnetic moment of electron and Bohr magneton', 'Magnetization M, magnetic intensity H, and susceptibility χ', 'Dia-, para-, and ferromagnetic domain theory and hysteresis loop'] },
  { num: 12, name: 'Electromagnetic induction', formula: 'e = −dΦ/dt = B l v (Motional)  |  e = −L dI/dt  |  M = k √(L₁L₂)', tip: 'Faraday’s laws, Lenz’s law, motional EMF, eddy currents, self-inductance, mutual inductance, energy density in magnetic field, and transformer.', keyTopics: ['Faraday’s laws, Lenz’s law, and motional EMF across translating/rotating rods', 'Self and mutual inductance and energy stored U = ½LI²', 'Transformer turns ratio, losses, and eddy current braking/induction furnace'] },
  { num: 13, name: 'AC Circuits', formula: 'Z = √(R² + (X_L − X_C)²)  |  f_r = 1/(2π√(LC))  |  Q = (1/R)√(L/C)', tip: 'Average and RMS AC values, phasors for pure R/L/C, series LCR circuit impedance, series & parallel resonance, sharpness (Q-factor), power, and choke coil.', keyTopics: ['RMS & average values of sinusoidal current and voltage', 'Phasor diagrams and impedance triangle for series LCR circuit', 'Series & parallel resonance, Q-factor, and true vs apparent power'] },
  { num: 14, name: 'Dual Nature of Radiation and Matter', formula: 'hν = φ₀ + eV₀  |  λ = h / p = 12.27 / √V Å', tip: 'Photoelectric effect experimental observations, Einstein’s photon equation, failure of wave theory, photocell applications, and de Broglie Davisson-Germer experiment.', keyTopics: ['Threshold frequency, work function, stopping potential, and Einstein’s equation', 'Photoelectric cell applications and light quanta properties', 'de Broglie wavelength and Davisson-Germer electron diffraction'] },
  { num: 15, name: 'Structure of Atoms and Nuclei', formula: '1/λ = R_H (1/n² − 1/m²)  |  N(t) = N₀ e^(−λt)', tip: 'Geiger-Marsden α-scattering, Bohr’s atomic model & hydrogen spectral series, nuclear size & binding energy, α/β/γ radioactivity, half-life, fission, and fusion.', keyTopics: ['Bohr’s postulates, orbit radii, energy levels, and hydrogen spectral series', 'Nuclear mass defect, binding energy curve, and nuclear forces', 'Radioactive decay law, half-life, fission chain reaction, and solar fusion'] },
  { num: 16, name: 'Semiconductor Devices', formula: 'Ripple Factor & Rectification  |  Transistor β = I_C / I_B  |  Logic Gates (AND, OR, NOT, NAND, NOR)', tip: 'Half-wave & full-wave rectifiers, Zener diode voltage regulator, photodiode, solar cell, LED, BJT (CE configuration & amplifier), and digital logic gates.', keyTopics: ['p-n junction half-wave/full-wave rectifiers and capacitor filter', 'Special diodes: Zener voltage regulator, photodiode, solar cell, LED', 'BJT working (α, β), CE amplifier, and digital logic gates (NAND/NOR universal)'] }
]);

const MH_12_CHEMISTRY = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Chemistry', [
  { num: 1, name: 'Solid State', formula: 'Density ρ = (z · M) / (a³ · N_A)  |  Packing Efficiency: SC 52.4%, BCC 68%, FCC 74%', tip: 'Crystalline vs amorphous solids, unit cells (SC, BCC, FCC), packing efficiency, Schottky & Frenkel point defects, and electrical/magnetic properties.', keyTopics: ['Types of crystalline solids (ionic, covalent, molecular, metallic)', 'Crystal lattices, packing efficiency, and unit-cell density formula', 'Stoichiometric/non-stoichiometric defects and band conduction'] },
  { num: 2, name: 'Solutions', formula: 'P = P₁°x₁ + P₂°x₂  |  ΔT_f = K_f m  |  π = iMRT', tip: 'Types of solutions, solubility (Henry’s law), vapour pressure (Raoult’s law), colligative properties (ΔP, ΔTb, ΔTf, osmotic pressure), and van ’t Hoff factor.', keyTopics: ['Henry’s law, Raoult’s law, and ideal vs non-ideal deviations', 'Four colligative properties and molar mass determination', 'Abnormal molar masses and degree of dissociation/association via i'] },
  { num: 3, name: 'Ionic Equilibria', formula: 'K_a = α²c / (1 − α)  |  pH + pOH = 14  |  pH = pK_a + log([Salt]/[Acid])', tip: 'Electrolytes, Arrhenius/Bronsted-Lowry/Lewis theories, Ostwald dilution law, autoionization of water, pH scale, salt hydrolysis, buffer solutions, common ion effect, and K_sp.', keyTopics: ['Ostwald dilution law for weak acids/bases and pH/pOH calculations', 'Hydrolysis of four salt types and acidic/basic buffer action', 'Solubility product K_sp and precipitation conditions'] },
  { num: 4, name: 'Chemical Thermodynamics', formula: 'ΔU = q + w  |  ΔH = ΔU + Δn_g RT  |  ΔG = ΔH − TΔS', tip: 'System/surroundings, PV work, First law, enthalpy (bond, combustion, Hess’s law), entropy Second law, and Gibbs energy spontaneity criterion.', keyTopics: ['Reversible isothermal work W_max = −2.303 nRT log(V₂/V₁)', 'Standard enthalpies of formation, combustion, atomization, and Hess’s law', 'Entropy change, Gibbs energy ΔG, and equilibrium relation ΔG° = −RT ln K'] },
  { num: 5, name: 'Electrochemistry', formula: 'κ = G · (l/a)  |  E_cell = E°_cell − (0.0592/n) log Q', tip: 'Molar conductivity & Kohlrausch’s law, Faraday’s electrolysis laws, galvanic cells, Nernst equation, SHE, dry cell, lead storage battery, H₂–O₂ fuel cell, and electrochemical series.', keyTopics: ['Conductance, cell constant, molar conductivity, and Kohlrausch’s law', 'Faraday’s laws and standard hydrogen/calomel reference electrodes', 'Nernst equation, batteries (dry, lead-acid, NICAD), and fuel cells'] },
  { num: 6, name: 'Chemical Kinetics', formula: 'k = (2.303/t) log([A]₀/[A])  |  log(k₂/k₁) = (E_a / 2.303R)(1/T₁ − 1/T₂)', tip: 'Average/instantaneous rate, rate law, order & molecularity, integrated first & zero order equations, pseudo-first-order reactions, Arrhenius equation, and collision theory.', keyTopics: ['Order vs molecularity and half-life of zero & first-order reactions', 'Graphical determination of rate constant and pseudo-first-order hydrolysis', 'Arrhenius activation energy E_a and catalyst effect'] },
  { num: 7, name: 'Elements of Groups 16, 17 and 18', formula: 'O₂/O₃ & H₂SO₄ (Contact Process)  |  Cl₂ & Interhalogens  |  XeF₂, XeF₄, XeF₆', tip: 'Periodic trends in groups 16, 17, 18; anomalous O & F; dioxygen, ozone, SO₂, H₂SO₄ contact process; chlorine, HCl, oxoacids, interhalogens; and noble gas xenon compounds.', keyTopics: ['Group 16: dioxygen, ozone, sulphur allotropes, SO₂, and H₂SO₄', 'Group 17: halogen reactivity, Cl₂, oxoacids of halogens, and interhalogens', 'Group 18: inertness and structures/uses of XeF₂, XeF₄, XeF₆, XeOF₄'] },
  { num: 8, name: 'Transition and Inner transition Elements', formula: 'μ = √(n(n + 2)) BM  |  Lanthanoid Contraction: 4f poor shielding', tip: '3d series properties (ionization enthalpy, oxidation states, magnetic & catalytic behavior, coloured ions, alloys), KMnO₄ & K₂Cr₂O₇, metallurgy blast furnace, lanthanoids, and actinoids.', keyTopics: ['3d transition trends: variable valency, colour, magnetism, and interstitial alloys', 'Preparation & properties of KMnO₄ and K₂Cr₂O₇ + iron extraction', 'Lanthanoid contraction and comparison of lanthanoids vs actinoids'] },
  { num: 9, name: 'Coordination Compounds', formula: 'EAN = Z − O.N. + 2(C.N.)  |  Crystal Field Splitting Δ_o', tip: 'Werner’s theory, double salts vs complexes, ligands, Effective Atomic Number (EAN), IUPAC nomenclature, stereoisomerism & structural isomerism, VBT, CFT, and applications.', keyTopics: ['Ligands, coordination number, EAN rule, and IUPAC nomenclature', 'Ionization, hydrate, linkage, coordination, cis-trans & optical isomerism', 'VBT inner/outer orbital complexes and CFT colour/stability'] },
  { num: 10, name: 'Halogen Derivatives', formula: 'R–X: S_N2 (Backside Inversion) vs S_N1 (Carbocation)  |  Grignard R–Mg–X', tip: 'Alkyl & aryl halide preparation, optical activity (chiral carbon, enantiomers), S_N1/S_N2 mechanisms, β-elimination, Grignard reagents, haloarenes resonance, and polyhalogens.', keyTopics: ['Preparation from alcohols, alkanes, and halogen exchange (Finkelstein/Swarts)', 'Optical isomerism (enantiomers, racemic mixture) and S_N1/S_N2', 'Wurtz, Wurtz-Fittig, Sandmeyer reactions, and DDT/CFC environmental impact'] },
  { num: 11, name: 'Alcohols, Phenols and Ethers', formula: 'Cumene → Phenol + Acetone  |  R–ONa + R′–X → R–O–R′', tip: 'Alcohol & phenol preparations (hydration, hydroboration, Grignard, cumene), acidity, esterification, Lucas test, Kolbe/Reimer-Tiemann, and Williamson ether synthesis.', keyTopics: ['Preparation & distinguishing tests for 1°, 2°, 3° alcohols', 'Acidity of phenols, nitration, bromination, Kolbe, and Reimer-Tiemann reactions', 'Williamson synthesis and reactions of symmetric/unsymmetric ethers'] },
  { num: 12, name: 'Aldehydes, Ketones and Carboxylic acids', formula: 'Aldol Condensation  |  Cannizzaro  |  Clemmensen / Wolff-Kishner Reduction', tip: 'Nomenclature, carbonyl preparations (Rosenmund, Stephen, Etard, Friedel-Crafts), nucleophilic addition, Aldol/Cannizzaro/haloform reactions, and carboxylic acid acidity & derivatives.', keyTopics: ['Preparation of aldehydes/ketones and Tollens’/Fehling’s/Schiff tests', 'Nucleophilic additions, Aldol, Cross-Aldol, and Cannizzaro reactions', 'Carboxylic acid acidity (substituent effects), esterification, and decarboxylation'] },
  { num: 13, name: 'Amines', formula: 'Gabriel Synthesis (1° Alkyl)  |  Hofmann Bromamide  |  Carbylamine Test', tip: 'Classification, Mendius, Gabriel phthalimide & Hofmann bromamide synthesis, aqueous basicity trends, Hinsberg test, diazonium salt coupling, and electrophilic substitution on aniline.', keyTopics: ['Preparation via nitro reduction, ammonolysis, Gabriel, and Hofmann degradation', 'Basicity trends in aliphatic & aromatic amines and Hinsberg separation', 'Arenediazonium chloride reactions (Sandmeyer, Gattermann, azo dyes)'] },
  { num: 14, name: 'Biomolecules', formula: 'Glucose + Br₂/H₂O → Gluconic Acid  |  Peptide Bond  |  DNA Double Helix', tip: 'Carbohydrates (monosaccharides, Haworth structures of glucose/fructose, sucrose/maltose/lactose, starch/cellulose), proteins & enzymes, and DNA/RNA nucleic acids.', keyTopics: ['Classification of carbohydrates and open/cyclic structures of glucose & fructose', 'Disaccharides (sucrose, maltose, lactose) and polysaccharides', 'Amino acids, zwitterions, protein denaturation, enzymes, and DNA/RNA'] },
  { num: 15, name: 'Introduction to Polymer Chemistry', formula: 'Addition (Polythene, PVC, Teflon) vs Condensation (Nylon 6,6, Terylene, Bakelite)', tip: 'Classification by source, structure, polymerization mode & molecular forces; rubber vulcanization; synthetic polymers (Nylon, Dacron, Bakelite); and biodegradable PHBV.', keyTopics: ['Classification of polymers and free-radical addition mechanism', 'Preparation & uses of polythene, Teflon, Nylon 6, Nylon 6,6, Terylene, Bakelite', 'Natural/synthetic rubber vulcanization and biodegradable polymers (PHBV, Nylon 2-6)'] },
  { num: 16, name: 'Green Chemistry and Nanochemistry', formula: 'Atom Economy (%) = (FW of desired product / Σ FW of all reactants) × 100', tip: '12 Principles of Green Chemistry, atom economy, green catalysts, and nanochemistry (1–100 nm scale, ZOT/bottom-up/top-down synthesis, SEM/TEM/XRD characterization, applications).', keyTopics: ['Twelve principles of green chemistry and atom economy calculations', 'Nanoscale properties (surface area/volume ratio, optical/catalytic effects)', 'Synthesis & characterization of nanomaterials and medical/electronic uses'] }
]);

const MH_12_BIOLOGY = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Biology', [
  { num: 1, name: 'Reproduction in Lower and Higher Plants', formula: 'Double Fertilization: Syngamy (2n) + Triple Fusion (3n PEN)', tip: 'Asexual/vegetative propagation, microsporangium & megasporangium, pollination types, outbreeding devices, double fertilization, endosperm/embryo, apomixis, and polyembryony.', keyTopics: ['Development of male (pollen) and female (7-celled embryo sac) gametophytes', 'Pollination agencies (anemophily, hydrophily, entomophily) and outbreeding devices', 'Double fertilization, post-fertilization seed/fruit changes, and apomixis'] },
  { num: 2, name: 'Reproduction in Lower and Higher Animals', formula: 'Menstrual Cycle (28 Days) → Fertilization (Ampulla) → Blastocyst Implantation', tip: 'Asexual animal reproduction, human male/female reproductive anatomy, gametogenesis, menstrual cycle hormones, fertilization, cleavage, gastrulation, parturition, and birth control/ART.', keyTopics: ['Histology of testis & ovary and hormonal control of spermatogenesis/oogenesis', 'Menstrual cycle phases, fertilization, cleavage, and embryonic germ layers', 'Parturition, lactation, contraception, and IVF/ZIFT/GIFT'] },
  { num: 3, name: 'Inheritance and Variation', formula: 'Mendel 3:1 & 9:3:3:1  |  Sex Chromosomes (XX–XY, ZZ–ZW, XO)', tip: 'Mendelian laws & back/test cross, deviations (incomplete dominance, co-dominance, multiple alleles, pleiotropy), chromosomal theory, linkage/crossing over, sex determination, and disorders.', keyTopics: ['Mendel’s laws, test cross, and neo-Mendelian incomplete/co-dominance', 'Morgan’s Drosophila linkage, crossing over, and chromosome structure', 'Sex-linked inheritance (colour blindness, haemophilia) & chromosomal syndromes'] },
  { num: 4, name: 'Molecular Basis of Inheritance', formula: 'DNA Replication (Semiconservative) → Transcription → Translation (64 Codons)', tip: 'Griffith/Avery/Hershey-Chase proofs, DNA nucleosome packaging, semiconservative replication, transcription, genetic code, translation, lac operon, genomics (HGP), and DNA fingerprinting.', keyTopics: ['Experimental proofs of DNA as genetic material and nucleosome packaging', 'Enzymes of DNA replication, transcription, splicing, and protein synthesis', 'Lac operon gene regulation, Human Genome Project, and DNA fingerprinting'] },
  { num: 5, name: 'Origin and Evolution of Life', formula: 'Hardy–Weinberg: p² + 2pq + q² = 1  |  Natural Selection & Speciation', tip: 'Chemical origin of life (Urey-Miller), Darwinism, mutation theory, modern synthetic theory, Hardy-Weinberg equilibrium, natural selection, evidences, adaptive radiation, and human evolution.', keyTopics: ['Oparin-Haldane chemical evolution and Darwinian vs Modern Synthetic theory', 'Hardy-Weinberg equilibrium, genetic drift, founder effect, and speciation', 'Evidences of evolution and human evolutionary fossil timeline'] },
  { num: 6, name: 'Plant Water Relation', formula: 'DPD = OP − TP  |  Ψ_w = Ψ_s + Ψ_p', tip: 'Water properties, root hair absorption, imbibition, diffusion, osmosis, water potential (Ψ_w), plasmolysis, apoplast/symplast paths, root pressure, transpiration pull, and guttation.', keyTopics: ['Imbibition, diffusion, osmosis, turgor pressure, and DPD / water potential', 'Apoplast vs symplast pathways and ascent of sap (cohesion-tension theory)', 'Stomatal opening/closing mechanism, transpiration significance, and guttation'] },
  { num: 7, name: 'Plant Growth and Mineral Nutrition', formula: 'N₂ + 8H⁺ + 8e⁻ + 16ATP —(Nitrogenase)→ 2NH₃ + H₂ + 16ADP + 16P_i', tip: 'Growth phases, sigmoid curve, differentiation/redifferentiation, 5 PGRs (Auxin, GA, Cytokinin, Ethylene, ABA), photoperiodism, vernalization, macro/micronutrients, and N₂ fixation.', keyTopics: ['Phases & measurement of plant growth and roles of 5 plant hormones', 'Photoperiodism (SDP, LDP, DNP) and vernalization', 'Essential mineral elements, deficiency symptoms, and biological N₂ cycle'] },
  { num: 8, name: 'Respiration and Circulation', formula: 'Cardiac Output = SV × HR  |  Normal BP = 120/80 mmHg', tip: 'Human respiratory system, breathing mechanism, Bohr/Haldane O₂-CO₂ transport, respiratory disorders; blood, heart anatomy, cardiac cycle, ECG, blood pressure, and lymphatic system.', keyTopics: ['Human breathing mechanism, alveolar gas exchange, and O₂/CO₂ transport', 'Blood cells, clotting, human heart valves, conducting system, and ECG', 'Double circulation, blood pressure disorders, and lymphatic drainage'] },
  { num: 9, name: 'Control and Co-ordination', formula: 'Synapse Transmission  |  Hypothalamus–Pituitary Endocrine Axis', tip: 'Human nervous system (brain, spinal cord, cranial/spinal nerves, reflex arc, eye & ear sensory organs) and endocrine glands with hormone mechanisms & disorders.', keyTopics: ['Nerve impulse conduction, synapse, human brain lobes, and reflex action', 'Structure and working of human eye and ear', 'Endocrine glands (pituitary, thyroid, adrenal, pancreas, gonads) & disorders'] },
  { num: 10, name: 'Human Health and Diseases', formula: 'Humoral (B-Cells/Ig) & Cell-Mediated (T-Cells) Immunity', tip: 'Innate & acquired immunity, antibody structure (IgG, IgA, IgM, IgE, IgD), ABO blood groups, pathogens (malaria, amoebiasis, ascariasis, filariasis, typhoid, pneumonia, dengue, HIV/AIDS), cancer, and addiction.', keyTopics: ['Antigen-antibody structure, innate barriers, and vaccination', 'Common parasitic/bacterial/viral diseases and life cycle of Plasmodium', 'Cancer oncogenes, HIV-AIDS pathogenesis, and adolescence substance abuse'] },
  { num: 11, name: 'Enhancement of Food Production', formula: 'Plant Breeding Steps → Biofortification & Tissue Culture (Totipotency)', tip: 'Plant breeding, mutation breeding, biofortification, plant tissue culture & micropropagation, single cell protein (SCP), animal husbandry, and microbes in food, biofertilizers & biogas.', keyTopics: ['Hybridization, Green Revolution varieties, biofortification, and SCP', 'Micropropagation via tissue culture and dairy/poultry/apiculture/sericulture', 'Microbes in industrial fermentation, sewage treatment, biocontrol, and biofertilizers'] },
  { num: 12, name: 'Biotechnology', formula: 'rDNA Steps: Restriction Digestion → Ligation → Transformation → PCR → Bioreactor', tip: 'Principles of rDNA technology, restriction enzymes, cloning vectors, PCR, applications in healthcare (insulin, vaccines, gene therapy) & Bt agriculture, transgenic animals, and bioethics.', keyTopics: ['PCR amplification, restriction enzymes, plasmids, and chimeric DNA', 'Humulin insulin, recombinant vaccines, gene therapy, and Bt crops', 'Transgenic animals, biosafety, and biopiracy prevention'] },
  { num: 13, name: 'Organisms and Populations', formula: 'dN/dt = rN  |  dN/dt = rN((K − N)/K)', tip: 'Organism & abiotic environment (temperature, water, light, soil), adaptations, population attributes & age pyramids, exponential/logistic growth, and population interactions.', keyTopics: ['Abiotic niche factors and physiological/behavioural adaptations', 'Population growth models (J-shaped and S-shaped curves)', 'Mutualism, commensalism, parasitism, predation, competition, and amensalism'] },
  { num: 14, name: 'Ecosystems and Energy Flow', formula: 'NPP = GPP − R  |  10% Energy Law  |  Ecological Succession (Hydrarch/Xerarch)', tip: 'Ecosystem structure, productivity & decomposition, 10% energy flow & pyramids, carbon & phosphorus nutrient cycles, ecological succession, and ecosystem services.', keyTopics: ['GPP, NPP, decomposition stages, and ecological pyramids', 'Gaseous (Carbon) and sedimentary (Phosphorus) biogeochemical cycles', 'Primary/secondary succession (hydrarch/xerarch) and ecosystem services'] },
  { num: 15, name: 'Biodiversity, Conservation and Environmental Issues', formula: 'log S = log C + Z log A  |  In-Situ (Hotspots/Parks) & Ex-Situ Conservation', tip: 'Levels & patterns of biodiversity, Evil Quartet of extinction, Red Data Book, in-situ & ex-situ conservation, air/water/noise pollution, greenhouse warming, ozone depletion, and solid waste.', keyTopics: ['Species-area relationship, biodiversity hotspots, and Red Data Book', 'In-situ vs ex-situ conservation (Ramsar wetlands, Sacred Groves, cryo-banks)', 'Global warming, Montreal Protocol ozone protection, and e-waste management'] }
]);

// ============================================================================
// MAHARASHTRA HSC CLASS 11 — COMMERCE & ARTS (BALBHARATI / DIKSHA VERIFIED)
// ============================================================================

const MH_11_BOOKKEEPING = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Book-Keeping and Accountancy', [
  { num: 1, name: 'Introduction to Book-Keeping and Accountancy', formula: 'Assets = Capital + Liabilities', tip: 'Meaning, objectives, importance, utility of book-keeping & accountancy, basis of accounting, and basic accounting terms (transaction, voucher, debtor, creditor, goodwill).', keyTopics: ['Book-keeping vs Accountancy', 'Cash vs Accrual basis & Ind AS concepts', 'Basic accounting terminology'] },
  { num: 2, name: 'Meaning and Fundamentals of Double Entry Book-Keeping', formula: 'Every Debit has a Corresponding Equal Credit', tip: 'Indian system vs English double entry system, classification of accounts (Personal, Real, Nominal), golden rules of debit & credit, and accounting equation.', keyTopics: ['Traditional vs Modern classification of accounts', 'Golden rules of Debit & Credit', 'Accounting equation derivations'] },
  { num: 3, name: 'Journal', formula: 'Journalising Source Vouchers with GST', tip: 'Meaning, utility, and format of Journal, recording cash, credit, banking, discount, bad debts, and GST (CGST, SGST, IGST) transactions.', keyTopics: ['Trade discount vs Cash discount', 'Simple & compound journal entries', 'GST journalising (Input & Output GST)'] },
  { num: 4, name: 'Ledger', formula: 'Journal → Ledger Posting → Account Balancing', tip: 'Need for Ledger, format of T-account, posting journal entries into personal, real, and nominal accounts, balancing accounts, and preparing Trial Balance.', keyTopics: ['Posting from Journal to Ledger', 'Balancing & closing Ledger accounts', 'Trial Balance preparation from Ledger'] },
  { num: 5, name: 'Subsidiary Books', formula: 'Cash Book (Simple/Two-Column/Petty) + Day Books', tip: 'Special purpose subsidiary books: Simple Cash Book, Two-Column Cash Book (Cash & Bank with contra entries), Analytical Petty Cash Book, Purchase, Sales, Returns Books & Journal Proper.', keyTopics: ['Two-Column Cash Book & contra entries', 'Analytical Petty Cash Book (Imprest system)', 'Purchase, Sales, Returns Books & Journal Proper'] },
  { num: 6, name: 'Bank Reconciliation Statement', formula: 'Cash Book Bank Balance ± Timing/Error Differences = Pass Book Balance', tip: 'Causes of disagreement between Cash Book and Bank Pass Book, and preparing BRS starting with favourable or overdraft balance of either book.', keyTopics: ['Cheques issued/deposited not cleared', 'Bank charges, direct credits & dishonour', 'Favourable & Overdraft BRS'] },
  { num: 7, name: 'Depreciation', formula: 'Fixed Instalment (SLM) vs Written Down Value (WDV)', tip: 'Causes & need for depreciation, Straight Line Method and Diminishing Balance Method, Machinery Account, Provision, and sale/disposal of fixed assets.', keyTopics: ['Straight Line Method (SLM)', 'Reducing Balance Method (WDV)', 'Profit/Loss on sale of depreciable asset'] },
  { num: 8, name: 'Rectification of Errors', formula: 'Errors Not Disclosed vs Disclosed by Trial Balance', tip: 'Classification of accounting errors (omission, commission, principle, compensating), rectifying entries before and after Trial Balance using Suspense Account.', keyTopics: ['One-sided vs two-sided errors', 'Errors of principle, omission & commission', 'Suspense Account & rectification'] },
  { num: 9, name: 'Final Accounts of a Proprietary Concern', formula: 'Trading A/c → Profit & Loss A/c → Balance Sheet', tip: 'Capital & revenue items, Trading Account, P&L Account, Balance Sheet, and mandatory adjustments (closing stock, outstanding/prepaid, depreciation, RDD, bad debts).', keyTopics: ['Trading & Profit & Loss Account format', 'Adjustments: RDD, Bad Debts & Accruals', 'Balance Sheet marshalling (Liquidity/Permanency)'] },
  { num: 10, name: 'Single Entry System', formula: 'Profit = Closing Capital + Drawings − Additional Capital − Opening Capital', tip: 'Meaning and limitations of incomplete records, preparing Opening & Closing Statement of Affairs, and Statement of Profit/Loss with adjustments.', keyTopics: ['Single entry vs Double entry', 'Statement of Affairs method', 'Statement of Profit or Loss adjustments'] }
]);

const MH_11_ECONOMICS = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Economics', [
  { num: 1, name: 'Basic Concepts in Economics', formula: 'Scarcity + Unlimited Wants → Choice (Micro & Macro)', tip: 'Meaning of economics (Kautilya, Adam Smith, Alfred Marshall, Lionel Robbins), Microeconomics vs Macroeconomics basic concepts (utility, value, wealth, income, trade cycle).', keyTopics: ['Classical, Neoclassical & Scarcity definitions', 'Microeconomic concepts (Utility, Wealth, Price)', 'Macroeconomic concepts (National Income, Savings, Trade Cycle)'] },
  { num: 2, name: 'Money', formula: 'M = Currency + Bank Deposits • Primary, Secondary & Contingent Functions', tip: 'Difficulties of Barter System, evolution of money (commodity to plastic & e-money), qualities, functions of money, and black money.', keyTopics: ['Barter system limitations', 'Evolution & types of money', 'Primary, secondary & contingent functions'] },
  { num: 3, name: 'Partition Values', formula: 'Q_k = L + [(kN/4 − cf)/f] × h  |  Deciles & Percentiles', tip: 'Statistical measures dividing an ordered series into equal parts: Quartiles (Q₁, Q₂, Q₃), Deciles (D₁–D₉), and Percentiles (P₁–P₉₉) for individual, discrete & grouped data.', keyTopics: ['Quartiles for grouped & ungrouped data', 'Deciles calculation & interpretation', 'Percentiles in economic income analysis'] },
  { num: 4, name: 'The Economy of Maharashtra', formula: 'GSDP Growth: Agriculture + Industry (MIDC) + Services (BFSI/IT)', tip: 'Salient features of Maharashtra’s economy: agrarian productivity, industrial corridors (MIDC, SEZ), cooperative movement, infrastructure, services, and tourism.', keyTopics: ['Agricultural & cooperative strength', 'Industrial sector, FDI & MIDC zones', 'Service sector, transport & human development'] },
  { num: 5, name: 'Rural Development in India', formula: 'Agricultural Credit (NABARD/RRB) + Infrastructure + Diversification', tip: 'Concept and significance of rural development, classification of agricultural credit sources, rural infrastructure, and diversification into dairy/horticulture.', keyTopics: ['Short, medium & long-term rural credit', 'Institutional (NABARD/Cooperative) vs Non-institutional credit', 'Rural infrastructure & employment'] },
  { num: 6, name: 'Population in India', formula: 'Theory of Demographic Transition: Stage I → Stage II (Population Explosion) → Stage III', tip: 'Population growth trends from Census data, Theory of Demographic Transition, causes of high birth rate & falling death rate, and population control measures.', keyTopics: ['Census population trends & density', 'Theory of Demographic Transition', 'Demographic dividend & population policy'] },
  { num: 7, name: 'Unemployment in India', formula: 'Rural (Seasonal/Disguised) vs Urban (Educated/Industrial/Cyclical)', tip: 'Meaning and types of unemployment (open, disguised, seasonal, frictional, structural), causes, and major government employment schemes (MGNREGA, Skill India, PMEGP).', keyTopics: ['Types of rural & urban unemployment', 'Structural & technological causes', 'Employment generation programs (MGNREGA, Startup India)'] },
  { num: 8, name: 'Poverty in India', formula: 'Absolute Poverty (Calorie / Tendulkar / Rangarajan Line) vs Relative Poverty', tip: 'Meaning and multidimensional concept of poverty, poverty line criteria (2400/2100 kcal), rural & urban poverty causes, and poverty alleviation schemes.', keyTopics: ['Absolute vs Relative poverty', 'Poverty estimation & causes', 'Poverty alleviation & welfare policies'] },
  { num: 9, name: 'Economic Policy of India Since 1991', formula: 'NEP 1991: Liberalisation + Privatisation + Globalisation (LPG)', tip: 'Crisis of 1991, features of New Economic Policy, industrial delicensing, banking/SEBI reforms, disinvestment, FDI & WTO, and impact on Indian economy.', keyTopics: ['1991 Balance of Payments crisis', 'Liberalisation, Privatisation & Disinvestment', 'Globalisation, FDI & critical appraisal'] },
  { num: 10, name: 'Economic Planning in India', formula: 'Five-Year Plans (1951–2017) → NITI Aayog (2015)', tip: 'Meaning and objectives of economic planning, highlights of 1st to 12th Five-Year Plans, and structure, pillars, and functions of NITI Aayog.', keyTopics: ['Objectives & achievements of Five-Year Plans', '11th & 12th Plan inclusive growth targets', 'NITI Aayog structure & cooperative federalism'] }
]);

const MH_11_OCM = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Organisation of Commerce and Management (OCM)', [
  { num: 1, name: 'Introduction of Commerce and Business', formula: 'Business = Industry + Commerce (Trade + Auxiliaries to Trade)', tip: 'Economic vs non-economic activities, business vs profession vs employment, business objectives, classification of industries, and auxiliaries to trade.', keyTopics: ['Business, Profession & Employment comparison', 'Primary, Secondary & Tertiary industries', 'Trade & Auxiliaries (Banking, Insurance, Warehousing)'] },
  { num: 2, name: 'Trade', formula: 'Internal Trade (Wholesale & Retail) + External Trade (Import, Export & Entrepot)', tip: 'Wholesale vs retail services, itinerant retailers, small & large fixed-shop retailers (departmental stores, chains, supermarkets, malls), and export-import procedures.', keyTopics: ['Services of wholesalers & retailers', 'Departmental stores, chain stores & supermarkets', 'Import, Export & Entrepot trade procedures'] },
  { num: 3, name: 'Small Scale Industry and Business', formula: 'MSME Investment & Turnover Classification', tip: 'Meaning, definition, and classification of Small Scale Industries, importance in employment & exports, advantages, challenges, and step-by-step setup.', keyTopics: ['Importance of SSI in Indian economy', 'Challenges faced by small enterprises', 'Steps in setting up a small business'] },
  { num: 4, name: 'Forms of Business Organisation - I', formula: 'Sole Trading • Partnership (1932 Act) • Joint Hindu Family • Cooperative • JSC', tip: 'Private sector business organisations: Sole Proprietorship, Partnership Firm, Joint Hindu Family (Karta), Cooperative Societies, and Joint Stock Company (Companies Act 2013).', keyTopics: ['Sole Trading, HUF & Partnership firms', 'Types & principles of Cooperative Societies', 'Public, Private & One-Person Companies'] },
  { num: 5, name: 'Forms of Business Organisation - II', formula: 'Departmental Undertaking • Statutory Corporation • Government Company • MNC', tip: 'Public sector enterprises, departmental undertakings (Railways/Post), statutory corporations (LIC/RBI), government companies, and Multinational Corporations (MNCs).', keyTopics: ['Departmental vs Statutory Corporations', 'Government Companies & public accountability', 'Multinational Corporations (MNCs) impact'] },
  { num: 6, name: 'Institutes Supporting Business', formula: 'SIDBI • NABARD • KVIC • DIC • World Bank', tip: 'Functions and financial/technical assistance provided by SIDBI, NABARD, Khadi & Village Industries Commission (KVIC), Mahila Bachat Gat (SHGs), and World Bank.', keyTopics: ['SIDBI & NABARD rural/MSME support', 'KVIC & Women Self-Help Groups (Bachat Gat)', 'World Bank development assistance'] },
  { num: 7, name: 'Business Environment', formula: 'Internal (Controllable) + External Micro/Macro (PESTLE)', tip: 'Dimensions of business environment (Natural, Social, Political, Economic, Legal), New Economic Policy (LPG), and impact on Indian enterprises.', keyTopics: ['Features & importance of Business Environment', 'Political, Economic, Social & Legal dimensions', 'New Economic Policy & liberalisation impact'] },
  { num: 8, name: 'Introduction to Management', formula: 'Management as Art, Science & Profession • Levels of Management', tip: 'Meaning, characteristics, levels (Top, Middle, Lower), management vs administration, and functional areas (Production, Finance, HR, Marketing).', keyTopics: ['Characteristics & importance of Management', 'Top, Middle & Lower management levels', 'Management vs Administration'] }
]);

const MH_11_SP = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Secretarial Practice (SP)', [
  { num: 1, name: 'Secretary', formula: 'Personal Secretary + Institutional Secretary (Company Secretary / ICSI)', tip: 'Origin, meaning, features, importance, types of secretaries (Personal, Non-profit, Cooperative, Company, Government Dept), and statutory qualifications/qualities.', keyTopics: ['Qualities & functions of a Secretary', 'Company Secretary under Companies Act 2013', 'Non-profit & Cooperative secretaries'] },
  { num: 2, name: 'Joint Stock Company', formula: 'Corporate Entity: Separate Legal Status + Limited Liability + Perpetual Succession', tip: 'Evolution of business forms, characteristics of Joint Stock Company, and detailed classification (Statutory, Registered, Public, Private, OPC, Holding/Subsidiary).', keyTopics: ['Features of Joint Stock Company', 'Private vs Public vs OPC Companies', 'Holding, Subsidiary & Listed companies'] },
  { num: 3, name: 'Formation of a Company', formula: 'Promotion → Incorporation (ROC / SPICe+) → Commencement', tip: 'Stages in forming a company, role of promoters, Registrar of Companies (ROC), online SPICe+ incorporation, CIN, and Commencement of Business.', keyTopics: ['Promotion stage & role of Promoters', 'Incorporation via MCA / SPICe+ filing', 'Certificate of Incorporation & CIN'] },
  { num: 4, name: 'Documents Related to Formation of a Company', formula: 'Memorandum of Association (MOA) + Articles of Association (AOA) + Prospectus', tip: 'Clauses of Memorandum of Association (Name, Domicile, Object, Liability, Capital, Association), Doctrine of Ultra Vires, Articles of Association, and types of Prospectus.', keyTopics: ['Six clauses of Memorandum of Association', 'Articles of Association & Doctrine of Indoor Management', 'Shelf, Red Herring & Abridged Prospectus'] },
  { num: 5, name: 'Members of a Company', formula: 'Subscriber to MOA / Allotment / Transfer → Register of Members', tip: 'Member vs Shareholder, eligibility, modes of acquiring and ceasing membership, and statutory rights, duties, and liabilities of members.', keyTopics: ['Member vs Shareholder distinction', 'Acquisition & cessation of membership', 'Rights & liabilities of company members'] },
  { num: 6, name: 'Directors and Key Managerial Personnel of a Company', formula: 'Board of Directors (DIN) + KMP (MD, WTD, CEO, CFO, CS)', tip: 'Appointment, DIN, qualifications, disqualifications, vacation/removal, powers & duties of Directors, Managing Director, CFO, and Statutory Company Secretary role.', keyTopics: ['Types of Directors (Independent, Woman, Nominee)', 'DIN, powers, duties & liabilities of Board', 'Key Managerial Personnel (MD, CEO, CFO, CS)'] },
  { num: 7, name: 'Company Meetings - I', formula: 'Notice + Agenda + Quorum (Sec. 103) + Proxy + Voting + Minutes', tip: 'Importance of corporate meetings, proper Notice (21 clear days), Quorum rules, Chairman’s casting vote, Proxy, Motions, Amendments, Resolutions (Ordinary/Special), and Minutes.', keyTopics: ['Notice, Agenda & Quorum requisites', 'Voting methods (Show of Hands, Poll, E-Voting)', 'Ordinary vs Special Resolutions & Minutes'] },
  { num: 8, name: 'Company Meetings - II', formula: 'Shareholders Meetings (AGM & EGM) + Board / Committee Meetings', tip: 'Annual General Meeting (AGM Sec. 96), Extraordinary General Meeting (EGM), Class Meetings, Board Meetings (Sec. 173), and secretarial duties before/during/after meetings.', keyTopics: ['AGM statutory provisions & business transacted', 'EGM convening & Board Meetings', 'Secretary’s duties across meeting lifecycle'] },
  { num: 9, name: 'Business Communication Skills of Secretary', formula: 'Written / Electronic Business Letters • 7 Cs of Communication', tip: 'Meaning, types, merits of written & digital communication, layout of a formal business letter, and essential qualities (clarity, conciseness, courtesy, correctness).', keyTopics: ['Role of digital & formal communication', 'Layout & parts of a business letter', 'Principles of effective secretarial drafting'] },
  { num: 10, name: 'Correspondence with Directors', formula: 'Board Meeting Notice • Disclosure of Interest • Director Report Letters', tip: 'Precautions and specimen letters written by Company Secretary to Directors: Board Meeting notice, requesting consent/disclosure of interest, and absenteeism report.', keyTopics: ['Precautions while writing to Directors', 'Specimen: Notice & Agenda of Board Meeting', 'Specimen: Absence approval & report to Board'] },
  { num: 11, name: 'Correspondence with Banks', formula: 'Current Account Opening • Stop Payment • Letter of Credit • Overdraft', tip: 'Specimen letters from Company Secretary to Bankers: opening Current Account, issuing stop-payment instructions, requesting Overdraft/Cash Credit, and Letter of Credit.', keyTopics: ['Bank opening Board resolution letter', 'Stop-payment & Overdraft facility letters', 'Requesting Letter of Credit for imports'] },
  { num: 12, name: 'Correspondence with Statutory Authorities', formula: 'ROC (MCA Filing) • NCLT • SEBI • Stock Exchange', tip: 'Role of ROC, NCLT, SEBI & Stock Exchanges, and specimen statutory letters for extension of AGM, alteration of Object Clause, and listing/annual compliance.', keyTopics: ['Extension of AGM letter to ROC', 'Filing altered MOA/AOA with ROC', 'Listing & compliance correspondence with SEBI/Stock Exchange'] }
]);

const MH_11_HISTORY = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'History', [
  { num: 1, name: 'First Farmers', unitLabel: 'Prehistory', formula: 'Mesolithic Transitions → Neolithic Agriculture (Mehrgarh)', tip: 'River valley transitions from hunting-gathering to settled agriculture, Neolithic tools, pottery, domestication of plants/animals, and first villages on the Nile, Tigris-Euphrates, and Indus.', keyTopics: ['Climate shift & Mesolithic-Neolithic transition', 'Agricultural beginnings (Mehrgarh & River Valleys)', 'Early village architecture & pottery'] },
  { num: 2, name: 'First Cities of India', unitLabel: 'Harappan Era', formula: 'Harappa • Mohenjo-Daro • Lothal • Dholavira (Grid Urbanism)', tip: 'Indus-Saraswati urban civilization: citadel & lower town planning, Great Bath, covered drainage, standardized weights, lapis/copper trade, seals, and decline.', keyTopics: ['Harappan urban grid & sanitation', 'Craft specialisation, seals & Mesopotamian trade', 'Dholavira water reservoirs & decline theories'] },
  { num: 3, name: 'Chalcolithic Villages in India', unitLabel: 'Chalcolithic', formula: 'Ahar • Malwa • Jorwe Culture (Daimabad, Inamgaon)', tip: 'Copper-stone age rural settlements across Rajasthan, Madhya Pradesh, and Maharashtra (Savalda, Malwa, and Jorwe cultures at Inamgaon and Daimabad).', keyTopics: ['Chalcolithic cultures of Rajasthan & Malwa', 'Jorwe culture in Maharashtra (Inamgaon, Daimabad)', 'Terracotta, pottery & burial practices'] },
  { num: 4, name: 'Vedic Period', unitLabel: 'Ancient India', formula: 'Early Rigvedic (Sapta-Sindhu) → Later Vedic (Gangetic Iron Age)', tip: 'Vedic literature (Samhitas, Brahmanas, Aranyakas, Upanishads), shift from pastoral tribes (Sabha/Samiti) to territorial kingdoms, varna, and ashrama systems.', keyTopics: ['Early vs Later Vedic polity & economy', 'Sabha, Samiti & Ashrama system', 'Vedic philosophical texts (Upanishads)'] },
  { num: 5, name: 'Janapadas and Republics', unitLabel: '6th Century BCE', formula: '16 Mahajanapadas • Gana-Sanghas (Vajji) vs Monarchies (Magadha)', tip: 'Emergence of Janapadas and 16 Mahajanapadas, democratic Gana-Sanghas (Lichchhavis, Shakyas), and Ashmaka Janapada on the Godavari in Maharashtra.', keyTopics: ['Janapadas & 16 Mahajanapadas', 'Oligarchic Republics (Gana-Sanghas)', 'Rise of Ashmaka in Maharashtra'] },
  { num: 6, name: 'Second Urbanisation in India', unitLabel: '6th Century BCE', formula: 'Iron Ploughshare + Punch-Marked Coins + Buddhism & Jainism', tip: 'Urban expansion in the Gangetic plains, guild (Shreni) trade, punch-marked silver/copper coins, Upanishadic thought, Charvaka, Jainism (Mahavira), and Buddhism (Gautama Buddha).', keyTopics: ['Iron technology & Shreni trade guilds', 'Heterodox philosophies (Charvaka, Ajivika)', 'Teachings of Vardhamana Mahavira & Gautama Buddha'] },
  { num: 7, name: 'India and Iran (Persia)', unitLabel: 'Classical Contacts', formula: 'Achaemenid Empire (Darius I) • Takshashila • Aramaic / Kharoshthi Script', tip: 'Cyrus & Darius I conquests up to Gandhara/Sindhu, Indo-Persian trade, Kharoshthi script, and Persian influence on Indian stone pillars and coinage.', keyTopics: ['Achaemenid satrapies in Northwest India', 'Takshashila cultural exchange', 'Kharoshthi script & architectural influence'] },
  { num: 8, name: 'India During Mauryan Period', unitLabel: 'Ancient Empire', formula: 'Chandragupta Maurya • Kautilya’s Arthashastra • Ashoka’s Dhamma', tip: 'Alexander’s invasion, Nanda fall, Chandragupta Maurya’s unification, Megasthenes’ Indica, Arthashastra governance, Ashoka’s Kalinga War & edicts (Sopara in Maharashtra).', keyTopics: ['Chandragupta Maurya & Kautilya’s Arthashastra', 'Mauryan central, municipal & military administration', 'Ashoka’s Dhamma, Rock Edicts (Sopara) & Sarnath art'] },
  { num: 9, name: 'Post-Mauryan India', unitLabel: 'Classical India', formula: 'Shungas • Indo-Greeks (Menander) • Shakas • Kushanas (Kanishka)', tip: 'Post-Mauryan fragmentation, Menander (Milinda Panha), Shakas (Rudradaman), Kushana Silk Route prosperity, Kanishka’s 4th Buddhist Council, and Gandhara/Mathura art.', keyTopics: ['Indo-Greek coinage & Shunga revival', 'Kushanas, Silk Route & 4th Buddhist Council', 'Gandhara vs Mathura sculpture schools'] },
  { num: 10, name: 'Changing Times', unitLabel: 'Classical Empire', formula: 'Gupta Empire (Samudragupta / Chandragupta II) • Vakatakas (Ajanta)', tip: 'Imperial Guptas, Allahabad Prashasti, Vakataka allies in Vidarbha/Maharashtra (Prabhavati Gupta, Ajanta caves), Huna invasions, and Vardhana empire under Harshavardhana.', keyTopics: ['Gupta Golden Age: Kalidasa, Aryabhata & Nalanda', 'Vakatakas of Maharashtra & Ajanta paintings', 'Harshavardhana & Xuanzang accounts'] },
  { num: 11, name: 'Kingdoms in South India', unitLabel: 'Deccan & South', formula: 'Satavahanas (Paithan) • Chalukyas (Badami) • Rashtrakutas (Ellora) • Cholas', tip: 'Satavahana rule (Pratishthana/Paithan, Nanaghat inscriptions, Roman trade), Vakatakas, Badami Chalukyas, Rashtrakutas (Ellora Kailasa), Yadavas of Devagiri, and Cholas.', keyTopics: ['Satavahanas of Paithan & Nanaghat caves', 'Chalukyas, Pallavas & Rashtrakutas (Ellora)', 'Shilaharas, Yadavas of Devagiri & Chola navy'] },
  { num: 12, name: 'India, Nations in the Northwest of the Indian Subcontinent and China', unitLabel: 'Cross-Cultural', formula: 'Gandhara → Silk Route → Dunhuang & Tang China', tip: 'Cultural dissemination along Central Asian Silk Route oases (Bamiyan, Khotan, Kucha), transmission of Buddhism, medicine, and astronomy to China (Kumarajiva, Faxian, Xuanzang).', keyTopics: ['Bamiyan & Central Asian Buddhist centres', 'Silk Route trade & monks (Kumarajiva, Bodhidharma)', 'Sino-Indian cultural & scientific exchange'] },
  { num: 13, name: 'India, Sri Lanka and Southeast Asia', unitLabel: 'Maritime Legacy', formula: 'Mahinda & Sanghamitta → Suvarnabhumi (Angkor Wat & Borobudur)', tip: 'Maritime cultural, linguistic, and artistic links between India and Sri Lanka (Anuradhapura, Sigiriya) as well as Southeast Asia (Funan, Srivijaya, Champa, Angkor Wat, Borobudur).', keyTopics: ['Ashokan missions to Sri Lanka', 'Maritime trade to Suvarnabhumi', 'Angkor Wat (Cambodia) & Borobudur (Indonesia)'] },
  { num: 14, name: 'Delhi Sultanate, Vijayanagar and Bahamani Kingdom', unitLabel: 'Medieval India', formula: 'Delhi Sultanate (1206–1526) • Vijayanagar (Hampi) • Bahamani (Gulbarga/Bidar)', tip: 'Arab-Turkish invasions, Slave/Khalji/Tughlaq/Lodi dynasties, Alauddin Khalji’s Deccan campaigns, Vijayanagara empire (Harihara-Bukka, Krishnadevaraya), and Bahamani/Deccan Sultanates.', keyTopics: ['Delhi Sultanate dynasties & administration', 'Alauddin Khalji’s Devagiri campaign & market controls', 'Vijayanagara & Bahmani / Nizamshahi / Adilshahi'] },
  { num: 15, name: 'India During Mughal Period', unitLabel: 'Medieval India', formula: 'Babur → Akbar (Mansabdari & Sulh-i-Kul) → Shah Jahan → Aurangzeb', tip: 'Establishment of Mughal Empire, Sher Shah Suri, Akbar’s Rajputs & religious policy, Mansabdari & revenue system, Mughal art/architecture, and decline in Deccan.', keyTopics: ['Babur, Humayun & Sher Shah Suri', 'Akbar’s administration & Mansabdari system', 'Mughal trade, art & Deccan policy'] },
  { num: 16, name: 'Swarajya to Empire (Maratha Period)', unitLabel: 'Maratha History', formula: 'Chhatrapati Shivaji Maharaj → Ashtapradhan → Peshwas → Panipat', tip: 'Foundation of Hindavi Swarajya by Chhatrapati Shivaji Maharaj, Ashtapradhan Mandal, fort & naval administration, Chhatrapati Sambhaji/Rajaram/Tarabai, and Peshwa expansion.', keyTopics: ['Chhatrapati Shivaji Maharaj’s Swarajya & navy', 'Ashtapradhan Council & Ryotwari revenue', 'Chhatrapati Sambhaji, Maharani Tarabai & Peshwas'] }
]);

const MH_11_POLITICAL_SCIENCE = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Political Science', [
  { num: 1, name: 'The State', unitLabel: 'Section I: Concepts', formula: 'State = Population + Territory + Government + Sovereignty', tip: 'Meaning and essential elements of State, distinction between State, Nation, Nationalism, and Government.', keyTopics: ['Elements of the State', 'Nation vs State & Nationalism', 'Functions of modern State'] },
  { num: 2, name: 'Liberty and Rights', unitLabel: 'Section I: Concepts', formula: 'Negative Liberty vs Positive Liberty • Natural, Moral & Legal Rights', tip: 'Concept of Liberty (Hobbes, Locke, Mill, Gandhi’s Swaraj), safeguards of liberty, classification of Rights, and Indian Fundamental Rights.', keyTopics: ['Negative & positive liberty', 'Human Rights & Legal Rights', 'Constitutional Fundamental Rights'] },
  { num: 3, name: 'Equality and Justice', unitLabel: 'Section I: Concepts', formula: 'Formal & Substantive Equality • Distributive Justice (Rawls)', tip: 'Dimensions of Equality (civil, political, economic, social), affirmative action, and theories of Justice (Plato, Aristotle, John Rawls).', keyTopics: ['Dimensions of Equality & Equality before Law', 'Social Justice & Dr. Ambedkar’s vision', 'Rawls’ Fairness & Distributive Justice'] },
  { num: 4, name: 'Constitutional Government', unitLabel: 'Section II: Comparative Politics', formula: 'Written/Unwritten • Parliamentary vs Presidential • Unitary vs Federal', tip: 'Meaning of Constitutionalism, Parliamentary vs Presidential forms of government, Unitary vs Federal features, and Indian quasi-federal framework.', keyTopics: ['Constitutionalism & Rule of Law', 'Parliamentary vs Presidential systems', 'Indian Federalism characteristics'] },
  { num: 5, name: 'Concept of Representation', unitLabel: 'Section II: Comparative Politics', formula: 'Adult Franchise • Direct vs Indirect Elections • Pressure Groups', tip: 'Evolution of political representation, constituencies, Election Commission of India, political party systems, and civil society/pressure groups.', keyTopics: ['Electoral process & Election Commission', 'Single, Bi-party & Multi-party systems', 'Role of NGOs & Interest Groups'] },
  { num: 6, name: 'Role of the Judiciary', unitLabel: 'Section II: Comparative Politics', formula: 'Independent Judiciary + Judicial Review + PIL', tip: 'Hierarchy of Indian courts (Supreme Court, High Courts, Subordinate Courts), powers & functions, Judicial Review, and Public Interest Litigation (PIL).', keyTopics: ['Supreme Court original & appellate jurisdiction', 'Judicial Independence safeguards', 'Judicial Activism & PIL'] },
  { num: 7, name: 'Public Administration', unitLabel: 'Section III: Administration', formula: 'POSDCORB • Line & Staff • Bureaucracy (UPSC / MPSC)', tip: 'Meaning, evolution, and scope of Public Administration, bureaucracy features, recruitment (UPSC/MPSC), and administrative hierarchy from Secretariat to District.', keyTopics: ['Meaning & scope of Public Administration', 'Max Weber’s Bureaucracy & POSDCORB', 'UPSC, MPSC & District Collector'] },
  { num: 8, name: 'Development Administration', unitLabel: 'Section III: Administration', formula: 'Citizen-Centric Governance + Panchayati Raj + E-Governance', tip: 'Traditional vs Development Administration, welfare state goals, 73rd/74th Amendment decentralisation (Gram Panchayat, Zilla Parishad), and E-Governance.', keyTopics: ['Welfare vs Development Administration', 'Maharashtra Panchayat Raj (Zilla Parishad)', 'Transparency & E-Governance initiatives'] },
  { num: 9, name: 'The World Since 1945 - I', unitLabel: 'Section IV: International Relations', formula: 'Yalta / Potsdam → Cold War (NATO vs Warsaw) • Bipolarity', tip: 'Post-WWII international order, UNO origins, ideological rivalry between USA & USSR, military alliances (NATO, SEATO, Warsaw Pact), and Cold War crises.', keyTopics: ['Origins of Cold War & Containment', 'NATO, Warsaw Pact & Arms Race', 'Berlin, Korea & Cuban Missile Crises'] },
  { num: 10, name: 'The World Since 1945 - II', unitLabel: 'Section IV: International Relations', formula: 'NAM (Nehru) → Détente → Collapse of USSR (1991) → Regional Blocs', tip: 'Non-Aligned Movement (NAM), Détente, Gorbachev’s reforms, disintegration of USSR (1991), and rise of SAARC, ASEAN, EU & BRICS.', keyTopics: ['Non-Aligned Movement & India’s role', 'End of Cold War & USSR collapse', 'SAARC, ASEAN, European Union & BRICS'] }
]);

const MH_11_SOCIOLOGY = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati)', 'Sociology', [
  { num: 1, name: 'Introduction to Sociology', formula: 'Sociological Imagination (C.W. Mills) • Origin in Industrial/French Revolutions', tip: 'Meaning, definitions, nature & scientific scope of Sociology, emergence in 19th-century Europe, and career avenues in social sciences.', keyTopics: ['Origin & Enlightenment roots of Sociology', 'C. Wright Mills’ Sociological Imagination', 'Scope & career relevance'] },
  { num: 2, name: 'Contribution of Western and Indian Sociologists', formula: 'Comte • Durkheim • Marx • Weber • Ghurye • Srinivas • Iravati Karve', tip: 'Classical European thinkers (Comte’s positivism, Durkheim’s social facts, Marx’s class conflict, Weber’s Verstehen) and Indian pioneers (G.S. Ghurye, M.N. Srinivas, Iravati Karve).', keyTopics: ['Auguste Comte, Durkheim, Marx & Weber', 'G.S. Ghurye & Iravati Karve', 'M.N. Srinivas’ Sanskritisation & Dominant Caste'] },
  { num: 3, name: 'Basic Concepts in Sociology', formula: 'Society • Community • Social Group • Status (Ascribed/Achieved) & Role', tip: 'Fundamental building blocks of social structure: Society, Community, Association, Social Groups (in-group/out-group, primary/secondary), Status, Role & Norms.', keyTopics: ['Society, Community & Social Groups', 'Status & Role conflict/strain', 'Folkways, Mores & Laws'] },
  { num: 4, name: 'Social Institutions', formula: 'Family • Marriage • Economy • Polity • Education', tip: 'Meaning and evolving functions of core institutions: Marriage & Family transformations, Economic & Political institutions, and Formal vs Informal Education.', keyTopics: ['Changing structure of Family & Marriage', 'Political & Economic institutions', 'Role of Education in mobility'] },
  { num: 5, name: 'Culture', formula: 'Material & Non-Material Culture • Subculture • Cultural Lag', tip: 'Characteristics and components of culture (symbols, language, values, norms), ethnocentrism vs cultural relativism, subcultures, and Ogburn’s cultural lag.', keyTopics: ['Components & types of Culture', 'Ethnocentrism vs Cultural Relativism', 'Cultural Lag & Global Culture'] },
  { num: 6, name: 'Socialization', formula: 'Self Development (Cooley Looking-Glass Self / Mead) • Agencies', tip: 'Lifelong process of internalization: primary, anticipatory & resocialization, theories of self (Cooley, Mead), and agencies (family, peer group, school, digital media).', keyTopics: ['Primary, anticipatory & resocialization', 'Cooley & Mead’s theories of Self', 'Mass & digital media as socialization agents'] },
  { num: 7, name: 'Social Stratification', formula: 'Caste (Closed) vs Class (Open) • Gender Stratification', tip: 'Meaning and bases of social hierarchy: Caste inequality in India, Economic Class system, Gender stratification, and functional/conflict theories.', keyTopics: ['Bases of social stratification', 'Caste vs Class characteristics', 'Gender equality & social mobility'] },
  { num: 8, name: 'Social Change', formula: 'Linear vs Cyclical • Demographic, Technological & Cultural Factors', tip: 'Characteristics and theories of social change, drivers (industrialisation, urbanisation, digital tech, education), and resistance to social change.', keyTopics: ['Characteristics & causes of social change', 'Urbanisation, technology & social media', 'Resistance & planned social transformation'] }
]);

// ============================================================================
// MAHARASHTRA HSC CLASS 12 — COMMERCE & ARTS (BALBHARATI / DIKSHA VERIFIED)
// ============================================================================

const MH_12_BOOKKEEPING = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Book-Keeping and Accountancy', [
  { num: 1, name: 'Introduction to Partnership and Partnership Final Accounts', formula: 'Trading A/c → P&L A/c → Partners Capital/Current A/cs → Balance Sheet', tip: 'Indian Partnership Act 1932, Partnership Deed provisions, Fixed vs Fluctuating Capital methods, and Partnership Final Accounts with year-end adjustments.', keyTopics: ['Partnership Deed & Act 1932 rules', 'Fixed vs Fluctuating Capital accounts', 'Final Accounts & interest/commission adjustments'] },
  { num: 2, name: 'Accounts of "Not for Profit" Concerns', formula: 'Receipts & Payments A/c → Income & Expenditure A/c + Balance Sheet', tip: 'Preparation of Income & Expenditure Account and Balance Sheet from Receipts & Payments A/c with subscription, entrance fees, legacy, and Capital Fund.', keyTopics: ['Receipts & Payments vs Income & Expenditure', 'Subscription & Capital Fund adjustments', 'Hospital, School & Club Balance Sheet'] },
  { num: 3, name: 'Reconstitution of Partnership (Admission of a Partner)', formula: 'Sacrifice Ratio = Old Ratio − New Ratio  |  Goodwill Treatment', tip: 'New profit sharing ratio, sacrificing ratio, valuation & accounting treatment of Goodwill, Revaluation (P&L Adjustment) Account, and capital adjustment.', keyTopics: ['New & Sacrificing Ratios', 'Goodwill premium & revaluation methods', 'Accumulated reserves & Balance Sheet'] },
  { num: 4, name: 'Reconstitution of Partnership (Retirement of a Partner)', formula: 'Gain Ratio = New Ratio − Old Ratio  |  Outgoing Partner Loan A/c', tip: 'Calculation of Gain Ratio, Goodwill raising/write-off, revaluation of assets & liabilities, settlement of retiring partner’s dues via cash or Loan A/c.', keyTopics: ['Gain Ratio & Goodwill treatment', 'Revaluation Account & Reserve distribution', 'Settlement via Cash or Retiring Partner Loan'] },
  { num: 5, name: 'Reconstitution of Partnership (Death of a Partner)', formula: 'Profit up to Death + Goodwill + Executor’s Loan Account', tip: 'Computing deceased partner’s share of interim profit (time or sales basis), Goodwill, Joint Life Policy/revaluation, and Executor’s Account settlement.', keyTopics: ['Interim Profit Suspense Account calculation', 'Deceased partner Goodwill & Capital A/c', 'Settlement to Legal Heir / Executor'] },
  { num: 6, name: 'Dissolution of Partnership Firm', formula: 'Realisation Account → Partners Loan → Partners Capital → Cash/Bank', tip: 'Dissolution of partnership vs firm, Simple Dissolution (Realisation A/c), and Insolvency of one or all partners (Garner vs Murray / deficiency handling).', keyTopics: ['Simple Dissolution Realisation Account', 'Settlement order & unrecorded assets/liabilities', 'Insolvency of partner(s) accounting'] },
  { num: 7, name: 'Bills of Exchange', formula: 'Due Date = Bill Date + Tenure + 3 Days of Grace', tip: 'Drawer, Drawee, Payee, discounting with bank, endorsement, sending for collection, dishonour with noting charges, renewal, retirement, and insolvency.', keyTopics: ['Days of Grace & maturity computation', 'Retaining, Discounting & Endorsing bills', 'Dishonour, Renewal, Retirement & Insolvency'] },
  { num: 8, name: 'Company Accounts — Issue of Shares', formula: 'Application → Allotment → First & Final Call  |  Forfeiture & Reissue', tip: 'Share capital categories, public issue of equity/preference shares at par and premium, Calls-in-Arrears/Advance, pro-rata allotment, forfeiture, and reissue.', keyTopics: ['Authorised, Issued, Subscribed & Paid-up Capital', 'Issue at Par, Premium & Pro-Rata Allotment', 'Forfeiture & Reissue of shares'] },
  { num: 9, name: 'Analysis of Financial Statements', formula: 'Current Ratio = CA/CL  |  GP Ratio  |  NP Ratio  |  Comparative & Common Size', tip: 'Tools of financial analysis: Comparative Balance Sheet & Income Statement, Common-Size Statements, Cash Flow concepts, and Ratio Analysis (Liquidity, Profitability, Solvency).', keyTopics: ['Comparative & Common-Size Statements', 'Cash Flow Operating/Investing/Financing overview', 'Current, Quick, Gross Profit & Net Profit Ratios'] },
  { num: 10, name: 'Computer in Accounting', formula: 'CAS Features • Tally Grouping, Vouchers & Automated Financial Reports', tip: 'Computerised Accounting System (CAS) advantages, grouping of accounts, voucher types, automated Balance Sheet/P&L generation, and Tally/Excel usage.', keyTopics: ['Features & importance of CAS', 'Coding & grouping of Ledger accounts', 'Accounting software reports & security'] }
]);

const MH_12_ECONOMICS = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Economics', [
  { num: 1, name: 'Introduction to Micro-economics and Macro-economics', formula: 'Micro (Price Theory / Slicing) vs Macro (Income Theory / Lumping)', tip: 'Historical evolution by Ragnar Frisch & Keynes, meaning, scope, features, and importance of Microeconomics and Macroeconomics.', keyTopics: ['Scope & features of Microeconomics', 'Scope & features of Macroeconomics', 'Slicing vs Lumping methods comparison'] },
  { num: 2, name: 'Utility Analysis', formula: 'MU_n = TU_n − TU_(n−1)  |  Consumer Equilibrium: MU_x = P_x', tip: 'Features & types of utility, Total vs Marginal Utility, Law of Diminishing Marginal Utility (DMU) with exceptions, and consumer equilibrium.', keyTopics: ['Types & features of Utility', 'TU and MU relationship diagram', 'Law of Diminishing Marginal Utility'] },
  { num: 3, name: 'Demand Analysis (3A)', unitLabel: 'Ch. 3A', formula: 'Q_d = f(P, Y, T, P_r, ...)  |  Law of Demand (Ceteris Paribus)', tip: 'Desire vs Demand, Individual & Market Demand schedules, determinants of demand, Law of Demand, assumptions, exceptions (Giffen paradox), and variations/changes in demand.', keyTopics: ['Determinants of Market Demand', 'Law of Demand & Giffen exceptions', 'Expansion/Contraction vs Increase/Decrease'] },
  { num: 4, name: 'Elasticity of Demand (3B)', unitLabel: 'Ch. 3B', formula: 'E_d = (%ΔQ)/(%ΔP) = (ΔQ/ΔP) × (P/Q)', tip: 'Price, Income & Cross elasticity of demand; 5 degrees of price elasticity (Ed = ∞, 0, 1, >1, <1); and Ratio, Total Expenditure & Geometric point methods.', keyTopics: ['Price, Income & Cross Elasticity', 'Five degrees of Price Elasticity', 'Ratio, Total Outlay & Geometric methods'] },
  { num: 5, name: 'Supply Analysis', formula: 'Stock vs Supply  |  Law of Supply: Q_s = f(P)', tip: 'Total Output, Stock & Supply distinction, determinants of supply, Law of Supply with exceptions (labour/perishables), and MC/MR cost-revenue concepts.', keyTopics: ['Stock vs Supply comparison', 'Law of Supply & backward-bending labour curve', 'Total, Average & Marginal Revenue/Cost'] },
  { num: 6, name: 'Forms of Market', formula: 'Perfect Competition (P = AR = MR) • Monopoly • Oligopoly • Monopolistic Competition', tip: 'Classification by place, time & competition; price determination under Perfect Competition; features of Monopoly, Oligopoly & Monopolistic Competition (selling cost).', keyTopics: ['Equilibrium price in Perfect Competition', 'Types of Monopoly & price discrimination', 'Oligopoly & Monopolistic product differentiation'] },
  { num: 7, name: 'Index Numbers', formula: 'Laspeyres P₀₁ = (Σp₁q₀/Σp₀q₀)×100  |  Paasche P₀₁ = (Σp₁q₁/Σp₀q₁)×100', tip: 'Meaning, types (Price, Quantity, Value), construction steps, Weighted Index Numbers (Laspeyres & Paasche), Sensex/CPI uses, and limitations.', keyTopics: ['Steps in constructing Index Numbers', 'Simple vs Weighted (Laspeyres/Paasche)', 'Applications in inflation & CPI'] },
  { num: 8, name: 'National Income', formula: 'GDP = C + I + G + (X − M)  |  NNP_FC = GNP_MP − Dep − NIT', tip: 'Circular flow (two-sector), GDP/GNP/NDP/NNP identities, Output, Income & Expenditure measurement methods, and practical/theoretical difficulties.', keyTopics: ['GDP, GNP, NDP & NNP concepts', 'Product, Income & Expenditure methods', 'Double counting & estimation difficulties'] },
  { num: 9, name: 'Public Finance in India', formula: 'Revenue + Capital Budget  |  Revenue, Fiscal & Primary Deficits', tip: 'Public vs Private finance, classification of public expenditure & revenue (Direct/Indirect Taxes, GST), public debt, and Government Budget types.', keyTopics: ['Public Expenditure causes of growth', 'Tax & Non-Tax Revenue (GST structure)', 'Budget Surplus, Deficit & Fiscal Policy'] },
  { num: 10, name: 'Money Market and Capital Market in India', formula: 'Money Market (RBI, Call Money, T-Bills) + Capital Market (SEBI, Equity/Debt)', tip: 'Organised vs unorganised Money Market, RBI monetary policy & commercial banks; Capital Market primary/secondary segments, SEBI, and recent reforms.', keyTopics: ['Organised & Unorganised Money Market', 'RBI & Commercial Bank instruments', 'Capital Market, Stock Exchanges & SEBI'] },
  { num: 11, name: 'Foreign Trade of India', formula: 'Balance of Trade (Goods) vs Balance of Payments (All Transactions)', tip: 'Internal vs International trade, role in GDP growth, composition & direction of India’s exports & imports, and Balance of Trade vs Balance of Payments.', keyTopics: ['Role & importance of Foreign Trade', 'India’s export-import composition & partners', 'Balance of Trade vs Balance of Payments'] }
]);

const MH_12_OCM = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Organisation of Commerce and Management (OCM)', [
  { num: 1, name: 'Principles of Management', formula: 'Henri Fayol’s 14 Principles + F.W. Taylor’s Scientific Management', tip: 'Nature & significance of management principles, Henri Fayol’s 14 administrative principles (Division of Work to Esprit de Corps), and Taylor’s scientific techniques.', keyTopics: ['Significance & nature of Management Principles', 'Fayol’s 14 Principles of Management', 'Taylor’s Scientific Management techniques'] },
  { num: 2, name: 'Functions of Management', formula: 'Planning → Organising → Staffing → Directing → Coordinating → Controlling', tip: 'Comprehensive study of the six core managerial functions: Planning, Organising, Staffing, Directing, Co-ordinating, and Controlling.', keyTopics: ['Planning & Organising significance', 'Staffing & Directing leadership', 'Co-ordinating & Controlling corrective cycle'] },
  { num: 3, name: 'Entrepreneurship Development', formula: 'Entrepreneur → Innovation + Risk-Taking → Start-Up India / Agro-Tourism', tip: 'Characteristics & competencies of successful entrepreneurs, Entrepreneurship Development Programme (EDP), and recent trends (Start-up India, Stand-up India, Intrapreneurship).', keyTopics: ['Qualities & functions of an Entrepreneur', 'EDP training objectives', 'Start-up India, Stand-up India & Agro-tourism'] },
  { num: 4, name: 'Business Services', formula: 'Banking (E-Banking) + Insurance + Transport + Warehousing + Communication', tip: 'Characteristics of services; Banking (RTGS, NEFT, IMPS, UPI); Life, Marine & Fire Insurance principles; Road/Rail/Air/Water Transport; and Warehousing.', keyTopics: ['Digital banking (NEFT/RTGS/UPI)', 'Principles & types of Insurance', 'Transport modes, Warehousing & Communication'] },
  { num: 5, name: 'Emerging Modes of Business', formula: 'E-Business (B2B, B2C, C2C) + Outsourcing (BPO, KPO, LPO)', tip: 'Scope and benefits of E-Business, online transaction steps (Registration, Order, Payment), security/safety (SSL, encryption), and BPO/KPO/LPO outsourcing.', keyTopics: ['E-business transaction steps & safety', 'Traditional vs E-Business comparison', 'BPO, KPO & Legal Process Outsourcing'] },
  { num: 6, name: 'Social Responsibilities of Business Organisations', formula: 'CSR (Sec. 135, 2% Average Net Profit) + Stakeholder Accountability', tip: 'Need for CSR, responsibilities towards owners, investors, employees, consumers, government & society, environmental protection, and business ethics.', keyTopics: ['Responsibilities toward 6 stakeholder groups', 'Environmental protection & pollution control', 'Business ethics & Section 135 CSR'] },
  { num: 7, name: 'Consumer Protection', formula: 'Consumer Protection Act, 2019 • District → State → National Commission', tip: 'Consumer exploitation causes, 8 consumer rights, consumer responsibilities, and 3-tier Consumer Disputes Redressal Commissions (District ≤ ₹1 Cr, State, National).', keyTopics: ['Rights & responsibilities of Consumers', 'Consumer Protection Act 2019 highlights', 'Three-tier Redressal Machinery & Lok Adalat'] },
  { num: 8, name: 'Marketing', formula: '7 Ps Marketing Mix: Product, Price, Place, Promotion + People, Process, Physical Evidence', tip: 'Concept & types of markets, importance of marketing to society/firm/consumer, functions of marketing, and 4 Ps + 3 service Ps Marketing Mix.', keyTopics: ['Classification of markets & Marketing functions', '4 Ps of Product Marketing Mix', 'Service Mix: People, Process & Physical Evidence'] }
]);

const MH_12_SP = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Secretarial Practice (SP)', [
  { num: 1, name: 'Introduction to Corporate Finance', formula: 'Fixed Capital + Working Capital (CA − CL) → Capital Structure', tip: 'Meaning & decisions (Financing & Investment), factors determining Fixed Capital & Working Capital requirements, and components of Capital Structure.', keyTopics: ['Financing & Investment decisions', 'Factors affecting Fixed & Working Capital', 'Capital Structure & components'] },
  { num: 2, name: 'Sources of Corporate Finance', formula: 'Owned Capital (Equity/Preference/Retained) vs Borrowed Capital (Debentures/Deposits/ADR-GDR)', tip: 'Detailed features and types of Equity Shares, Preference Shares, Retained Earnings, Debentures, Public Deposits, Bonds, ADR/GDR, and Trade Credit.', keyTopics: ['Equity vs Preference Shares & Retained Earnings', '8 types of Debentures & Bonds', 'Deposits, Commercial Banks & ADR/GDR'] },
  { num: 3, name: 'Issue of Shares', formula: 'IPO / FPO • Rights / Bonus Issue • ESOS • Allotment & Transfer / Transmission', tip: 'Classification of Share Capital, methods of issue (Public Issue, Rights, Bonus, ESOP/ESOS, Sweat Equity, Private Placement), and allotment/transfer/forfeiture rules.', keyTopics: ['Book Building vs Fixed Price IPO/FPO', 'Bonus Shares, Rights Issue & ESOS/Sweat Equity', 'Transfer vs Transmission of Shares'] },
  { num: 4, name: 'Issue of Debentures', formula: 'Board/Special Resolution → Debenture Trust Deed → Debenture Certificate (6 Months)', tip: 'Provisions of Companies Act 2013 and SEBI rules for issuing secured/unsecured debentures, statutory procedure, and role of Debenture Trustees.', keyTopics: ['Statutory provisions under Companies Act 2013', 'Step-by-step Debenture issue procedure', 'Debenture Trustees & Trust Deed'] },
  { num: 5, name: 'Deposits', formula: 'Tenure 6–36 Months • Maximum Limit • Deposit Trust Deed & Return (DPT-3)', tip: 'Terms and conditions for accepting deposits from members (Private/Public) and public (Eligible Public Company), Deposit Insurance, and step-by-step procedure.', keyTopics: ['Limits & tenure rules for Public Deposits', 'Depositors Protection & Deposit Insurance', 'Procedure for accepting Deposits'] },
  { num: 6, name: 'Correspondence with Members', formula: 'Share Certificate • Dividend Warrant / ECS • Bonus Issue • Transfer Approval', tip: 'Precautions and specimen letters by Company Secretary to shareholders: Share Certificate issue, Dividend payment (Warrant & ECS), Bonus Shares, and Share Transfer approval.', keyTopics: ['Specimen: Dividend Warrant vs ECS letter', 'Specimen: Bonus Share allotment letter', 'Specimen: Share Transfer & Certificate letters'] },
  { num: 7, name: 'Correspondence with Debentureholders', formula: 'Debenture Allotment • Interest Warrant / ECS • Conversion • Redemption', tip: 'Precautions and specimen secretarial letters to debentureholders: Debenture allotment letter, Interest payment via ECS/Warrant, Equity Conversion, and Redemption.', keyTopics: ['Specimen: Allotment of Debentures', 'Specimen: Debenture Interest payment', 'Specimen: Conversion & Redemption of Debentures'] },
  { num: 8, name: 'Correspondence with Depositors', formula: 'Deposit Acceptance • Interest Payment • Renewal • Repayment', tip: 'Precautions and specimen secretarial letters to fixed depositors: thanking for deposit, Interest payment, Deposit Renewal notice, and Maturity Repayment.', keyTopics: ['Specimen: Acceptance of Fixed Deposit', 'Specimen: Interest Warrant / ECS', 'Specimen: Renewal & Repayment of Deposit'] },
  { num: 9, name: 'Depository System', formula: 'Depository (NSDL / CDSL) ↔ Depository Participant (DP) ↔ Beneficial Owner (Demat)', tip: 'Disadvantages of physical certificates, advantages of Dematerialisation, Constituents (NSDL/CDSL, DP, BO, Issuer), and Demat/Remat concepts.', keyTopics: ['Demat benefits over physical certificates', 'Role of NSDL, CDSL & Depository Participants', 'Dematerialisation & Fungibility concepts'] },
  { num: 10, name: 'Dividend and Interest', formula: 'Final Dividend (AGM Declaration) vs Interim Dividend (Board) • IEPF (7 Years)', tip: 'Features of Dividend, Interim vs Final Dividend, legal provisions on sources, declaration, payment within 30 days, unpaid dividend/IEPF, and Dividend vs Interest.', keyTopics: ['Interim vs Final Dividend legal rules', 'Declaration & payment timeline (5 / 30 / 37 days)', 'Unpaid Dividend Account & IEPF transfer'] },
  { num: 11, name: 'Financial Market', formula: 'Money Market (Short-Term ≤ 1 Year) + Capital Market (Primary IPO & Secondary Exchange)', tip: 'Functions of Financial Markets, Call Money/T-Bills/CP/CD instruments in Money Market, Primary vs Secondary Capital Market, and Capital raising instruments.', keyTopics: ['Money Market instruments (T-Bills, CP, CD, Repo)', 'Primary Market vs Secondary Market', 'Functions of Indian Financial Markets'] },
  { num: 12, name: 'Stock Exchange', formula: 'BSE (Sensex) & NSE (Nifty) • SEBI Regulation • Bulls, Bears & Brokers', tip: 'Functions of Stock Exchange, BSE & NSE, trading terminology (Bull, Bear, Stag, Jobber, Contract Note, T+1/T+2 Settlement), and powers/functions of SEBI.', keyTopics: ['Functions of Stock Exchange & BSE/NSE', 'Speculators (Bull, Bear, Stag) & Trading terms', 'SEBI objectives, powers & investor protection'] }
]);

const MH_12_HISTORY = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'History', [
  { num: 1, name: 'Renaissance in Europe and Development of Science', formula: 'Crusades → Printing Press (1440) → Scientific Revolution (Copernicus/Galileo)', tip: 'European Crusades, Renaissance humanism, inventions (telescope, printing press, steam engine), geographical discoveries (Dias, Columbus, Vasco da Gama), and Industrial Revolution.', keyTopics: ['Crusades & Renaissance transition', 'Copernicus, Galileo & Scientific Revolution', 'Age of Explorations & Industrial Revolution'] },
  { num: 2, name: 'European Colonialism', formula: 'Mercantilism → Colonial Expansion in Americas, Asia & Africa', tip: 'Meaning & causes of Colonialism, European imperialism in the Americas, Asia (Burma, China, Japan), and the Scramble for Africa.', keyTopics: ['Nature & causes of European Colonialism', 'Colonialism in Americas & Asia', 'Imperial partition of Africa'] },
  { num: 3, name: 'India and European Colonialism', formula: 'Portuguese (Cartaz) • Dutch • French • British East India Company', tip: 'Arrival of Portuguese (Vasco da Gama, Goa Cartaz system), Dutch, French & British trading factories, Carnatic Wars, and Anglo-Mysore/Sikh annexations.', keyTopics: ['Portuguese & Dutch settlements in India', 'Anglo-French Carnatic Wars', 'British expansion in Bengal, Mysore & Punjab'] },
  { num: 4, name: 'Colonialism and the Marathas', formula: 'Chhatrapati Shivaji’s Naval Vision → Peshwas → Anglo-Maratha Wars (1818)', tip: 'Maratha-Portuguese/Dutch/French/British diplomatic and military relations, Shivaji’s policy toward European traders, Kanhoji Angre’s naval power, and Three Anglo-Maratha Wars.', keyTopics: ['Shivaji’s Salt & Cartaz resistance + Kanhoji Angre', 'Maratha-Portuguese & French diplomacy', 'Three Anglo-Maratha Wars (1775–1818)'] },
  { num: 5, name: 'India: Social and Religious Reforms', formula: 'Ram Mohan Roy • Phule • Ambedkar • Vivekananda • Shahu Maharaj', tip: '19th–20th century reform movements: Brahmo Samaj, Prarthana Samaj, Satyashodhak Samaj (Mahatma Phule), Arya Samaj, Ramakrishna Mission, Sir Syed Ahmad Khan, Tarabai Shinde & Dr. Ambedkar.', keyTopics: ['Brahmo, Prarthana & Arya Samaj', 'Mahatma Phule, Shahu Maharaj & Dr. Ambedkar', 'Women reformers (Savitribai Phule, Pandita Ramabai)'] },
  { num: 6, name: 'Indian Struggle Against Colonialism', formula: '1857 Revolt → INC (1885) → Gandhian Satyagrahas → INA → 1947', tip: '1857 War of Independence, foundation of INC (Moderates & Extremists), Lokmanya Tilak, revolutionary movements, Gandhian mass movements (Non-Cooperation, Dandi/Shirala, Quit India), and Netaji Bose’s INA.', keyTopics: ['1857 Revolt & Maharashtra revolutionaries (Chapekar, Savarkar)', 'Tilak’s Home Rule & INC Swadeshi phase', 'Gandhian Era, Quit India (1942) & Azad Hind Fauj'] },
  { num: 7, name: 'Decolonisation to Political Integration of India', formula: 'Integration of 562 Princely States • Hyderabad, Junagadh, Kashmir & Goa Liberation (1961)', tip: 'Partition & Independence (1947), Sardar Patel’s unification of princely states, Hyderabad Police Action, Kashmir accession, Puducherry merger (1954), and Goa Liberation Movement (1961).', keyTopics: ['Sardar Patel & Instrument of Accession', 'Hyderabad, Junagadh & Kashmir integration', 'Liberation of French Puducherry & Portuguese Goa (1961)'] },
  { num: 8, name: 'World Wars and India', formula: 'WWI (1914–18) & WWII (1939–45) • Indian Soldiers & Economic Impact', tip: 'Causes & impact of World War I and World War II on Europe, Asia, and colonial India’s economy, industry, and freedom movement acceleration.', keyTopics: ['Causes & treaties of WWI and WWII', 'Indian troops in Europe, Africa & Burma', 'War impact on Indian industry & independence'] },
  { num: 9, name: 'World: Decolonisation', formula: 'Atlantic Charter → Afro-Asian Independence & Bandung (1955)', tip: 'Post-WWII decline of European colonial empires across Asia (Maldives, Sri Lanka, Myanmar, Indonesia) and Africa, and Afro-Asian solidarity.', keyTopics: ['Causes of Post-WWII Decolonisation', 'Independence in South & Southeast Asia', 'African liberation & Bandung Conference'] },
  { num: 10, name: 'Cold War', formula: 'USA vs USSR Bipolarity • NATO, Warsaw, SEATO • NAM • USSR Collapse (1991)', tip: 'Origins of Cold War, Truman Doctrine, military alliances, India’s Non-Aligned Movement (Nehru), Commonwealth, SAARC, and end of Cold War (1991).', keyTopics: ['Military pacts (NATO, Warsaw, CENTO)', 'Non-Aligned Movement & India’s diplomacy', 'Fall of Berlin Wall & End of Cold War (1991)'] },
  { num: 11, name: 'India Transformed - Part 1', formula: 'Five-Year Plans • Green/White Revolutions • Space (ISRO) & IT', tip: 'Post-independence transformation: Five-Year Plans, nationalisation of banks, 1991 Economic Liberalisation, Green & White Revolutions, ISRO, and RTI/RTE social legislation.', keyTopics: ['Economic planning & 1991 Liberalisation', 'ISRO space, nuclear & IT achievements', 'RTI (2005), RTE & Rural Employment Acts'] },
  { num: 12, name: 'India Transformed - Part 2', formula: 'National Highway Infrastructure • Health Missions • Tourism & Sports', tip: 'Social, infrastructural, public health, environmental, sports, and cultural achievements of modern India across Golden Quadrilateral, Metro rails, and heritage conservation.', keyTopics: ['Public health, polio eradication & literacy', 'Transport, Metro & Digital infrastructure', 'Heritage conservation, tourism & sports'] }
]);

const MH_12_POLITICAL_SCIENCE = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Political Science', [
  { num: 1, name: 'The World Since 1991', formula: 'Unipolar US Dominance → Multipolarity & Regional Blocs (EU, BRICS, SCO)', tip: 'Disintegration of USSR (1991), US unipolar moment, rise of multipolar powers (EU, China, India, Japan), humanitarian interventions, and regional organisations.', keyTopics: ['End of Cold War & Unipolarity', 'European Union, ASEAN, SAARC & BRICS', 'Human rights & multipolar diplomacy'] },
  { num: 2, name: 'Key Concepts and Issues Since 1991: Globalisation', formula: 'Economic (LPG/WTO) + Political + Technological + Cultural Globalisation', tip: 'Impact of globalisation on national sovereignty, GATT to WTO, multinational corporations, IT/communication networks, cultural homogenisation, and India’s LPG reforms.', keyTopics: ['WTO, FDI & economic integration', 'Impact on State sovereignty & welfare', 'Technological, social & cultural shifts'] },
  { num: 3, name: 'Key Concepts and Issues Since 1991: Humanitarian Issues', formula: 'Sustainable Development • Climate Change • Poverty & Gender Justice', tip: 'Transnational non-military challenges: environment & climate agreements (Rio, Paris), poverty & inequality, women’s empowerment, and refugee crises.', keyTopics: ['Environmental summits & sustainability', 'Poverty eradication & human security', 'Gender empowerment & human rights'] },
  { num: 4, name: 'Contemporary India: Challenges to Peace, Stability and National Integration', formula: 'National Integration • Terrorism • Naxalism • Communalism & Regionalism', tip: 'Meaning of national unity and internal security challenges facing modern India: cross-border terrorism, Left-Wing Extremism (Naxalism), separatism, and communal harmony.', keyTopics: ['Pillars of National Integration & unity', 'Cross-border terrorism & insurgency', 'Left-Wing Extremism & state response'] },
  { num: 5, name: 'Contemporary India: Good Governance', formula: 'Transparency + Accountability + RTI Act (2005) + Citizen’s Charter + E-Governance', tip: 'Meaning and 8 pillars of Good Governance, Right to Information (RTI), Citizen’s Charter, Lokpal/Lokayukta anti-corruption bodies, and Digital India e-governance.', keyTopics: ['Core values of Good Governance', 'RTI Act (2005) & Citizen’s Charter', 'Lokpal, Lokayukta & E-Governance'] },
  { num: 6, name: 'India and the World', formula: 'Non-Alignment → Strategic Autonomy • Neighbourhood First • Major Powers', tip: 'Guiding principles of Indian foreign policy (Panchsheel, NAM, Vasudhaiva Kutumbakam), relations with USA, Russia, China & neighbours, UNSC reform, and Act East policy.', keyTopics: ['Principles & evolution of Foreign Policy', 'Relations with USA, Russia, China & SAARC', 'Look East / Act East & Indian Ocean diplomacy'] }
]);

const MH_12_SOCIOLOGY = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati)', 'Sociology', [
  { num: 1, name: 'Introduction to Indian Society', unitLabel: 'Indian Society', formula: 'Indus Heritage • Vedic, Buddhist, Islamic & Colonial Transitions', tip: 'Socio-historical evolution of Indian society across Ancient, Medieval, British Colonial, and Post-Independence constitutional eras.', keyTopics: ['Ancient & Medieval pluralist society', 'Colonial impact on economy & education', 'Post-1947 constitutional modernisation'] },
  { num: 2, name: 'Segments of Indian Society', unitLabel: 'Indian Society', formula: 'Tribal • Rural • Urban Communities', tip: 'Characteristics, economy, and problems of Tribal (Adivasi), Rural agrarian, and Urban industrialised segments of India along with rural-urban continuum.', keyTopics: ['Tribal communities & Panchsheel policy', 'Rural agrarian caste & panchayat structure', 'Urbanisation features & civic challenges'] },
  { num: 3, name: 'Diversity and Unity in Indian Society', unitLabel: 'Indian Society', formula: 'Linguistic, Religious, Caste & Regional Diversity → Constitutional Unity', tip: 'Forms of Indian cultural, linguistic, religious, caste, and class diversity, alongside factors strengthening national unity and challenges (casteism, communalism, linguism).', keyTopics: ['Linguistic, religious & cultural diversity', 'Gender & caste/class intersections', 'Challenges to National Unity'] },
  { num: 4, name: 'Processes of Social Change in India', unitLabel: 'Social Change', formula: 'Industrialisation • Urbanisation • Modernisation • Globalisation • Digitalisation', tip: 'Major macro-social processes transforming Indian society: Industrialisation, Urbanisation, Modernisation, Globalisation, and Digitalisation.', keyTopics: ['Industrialisation & Urbanisation impact', 'Modernisation vs Westernisation', 'Globalisation & Digital India change'] },
  { num: 5, name: 'Social Movements in India', unitLabel: 'Social Change', formula: 'Women’s • Labour • Farmers’ • Environmental Movements', tip: 'Nature, causes, and types of collective social movements in India: Women’s emancipation, Trade Union/Labour, Farmers’ movements (Shetkari Sanghatana), and Environmental (Chipko/Narmada).', keyTopics: ['Characteristics & lifecycle of social movements', 'Women’s & Labour movements in Maharashtra', 'Farmers’ & Ecological movements'] },
  { num: 6, name: 'Social Problems in India', unitLabel: 'Social Issues', formula: 'Ageing • Unemployment • Farmer Suicides • Domestic Violence • Substance Abuse', tip: 'Sociological causes, impacts, and legal/policy remedies for contemporary challenges: Ageing, Unemployment, Farmer distress, Domestic Violence, and Youth Addiction.', keyTopics: ['Ageing & Senior Citizen welfare', 'Farmer distress & unemployment', 'Domestic violence laws & de-addiction'] }
]);

const MH_11_COMM_MATH = buildRichChapters('mh11', 'Maharashtra HSC Std XI (Balbharati Commerce)', 'Mathematics and Statistics (Commerce)', [
  { num: 1, name: 'Part I — Sets and Relations', formula: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', tip: 'Types of sets, Venn diagrams, Cartesian products, equivalence relations, and business classification.', keyTopics: ['Set notation & operations', 'Power set & Cartesian product', 'Domain, co-domain & equivalence relations'] },
  { num: 2, name: 'Part I — Functions', formula: 'f: A → B | Cost C(x), Revenue R(x), Profit P(x)', tip: 'Types of functions, composite and inverse functions, and algebraic modeling.', keyTopics: ['One-one, onto & bijective functions', 'Logarithmic, exponential & step functions', 'Composite & inverse functions'] },
  { num: 3, name: 'Part I — Complex Numbers', formula: 'z = a + ib (i² = −1) | |z| = √(a² + b²)', tip: 'Imaginary numbers, algebra of complex numbers, conjugate, modulus, and square roots.', keyTopics: ['Powers of i & conjugate', 'Modulus & amplitude basics', 'Solving quadratic equations with Δ < 0'] },
  { num: 4, name: 'Part I — Sequences and Series', formula: 'AP: a+(n−1)d | GP: a·r^(n−1) | ∑n² = n(n+1)(2n+1)/6', tip: 'AP, GP, HP, arithmetic/geometric means, and summation of finite series.', keyTopics: ['AP & GP general terms and sums', 'Harmonic progression (HP)', 'Special summation formulas'] },
  { num: 5, name: 'Part I — Locus and Straight Line', formula: 'y − y₁ = m(x − x₁) | Ax + By + C = 0', tip: 'Equation of a locus, slope of straight lines, standard line equations, and point-to-line distance.', keyTopics: ['Locus equations', 'Slope-point & two-intercept forms', 'Angle & distance between parallel lines'] },
  { num: 6, name: 'Part I — Determinants', formula: 'Cramer Rule: x = D_x / D, y = D_y / D, z = D_z / D', tip: '2×2 and 3×3 determinants, properties, area of triangle, and Cramer rule for linear equations.', keyTopics: ['Expansion & properties of determinants', 'Consistency of linear equations', "Cramer's rule"] },
  { num: 7, name: 'Part I — Limits', formula: 'lim(x→a) (xⁿ−aⁿ)/(x−a) = naⁿ⁻¹', tip: 'Algebra of limits, factorization, rationalization, and standard exponential/logarithmic limits.', keyTopics: ['Left & right hand limits', 'Factorization & rationalization limits', 'Exponential limit lim(x→0)(e^x−1)/x=1'] },
  { num: 8, name: 'Part I — Continuity', formula: 'Continuous at x = a ⇔ LHL = RHL = f(a)', tip: 'Continuity at a point and on an interval; jump and removable discontinuities.', keyTopics: ['Testing continuity at a point', 'Algebra of continuous functions', 'Finding unknown parameters for continuity'] },
  { num: 9, name: 'Part I — Differentiation', formula: 'd/dx(xⁿ) = nxⁿ⁻¹ | dy/dx = dy/du · du/dx', tip: 'First principles, product/quotient/chain rules, logarithmic, implicit, and parametric derivatives.', keyTopics: ['Standard derivatives & chain rule', 'Implicit & logarithmic differentiation', 'Rate of change applications'] },
  { num: 10, name: 'Part II — Partition Values', formula: 'Q_k = l + [((kN/4) − cf) / f] × h', tip: 'Quartiles, deciles, and percentiles for raw, ungrouped, and grouped business data.', keyTopics: ['Quartiles (Q1, Q2, Q3)', 'Deciles (D1–D9) & Percentiles (P1–P99)', 'Graphical location using ogives'] },
  { num: 11, name: 'Part II — Measures of Dispersion', formula: 'σ = √(∑fx²/N − x̄²) | CV = (σ/x̄) × 100', tip: 'Range, quartile deviation, variance, standard deviation, and coefficient of variation.', keyTopics: ['Absolute vs relative dispersion', 'Combined variance & standard deviation', 'Coefficient of variation for risk comparison'] },
  { num: 12, name: 'Part II — Skewness', formula: 'Sk_p = (Mean − Mode)/σ | Sk_B = (Q₃ + Q₁ − 2Q₂)/(Q₃ − Q₁)', tip: 'Symmetric vs positively/negatively skewed distributions, Karl Pearson and Bowley coefficients.', keyTopics: ['Direction & extent of skewness', 'Karl Pearson coefficient Sk_p', 'Bowley quartile skewness Sk_B'] },
  { num: 13, name: 'Part II — Bivariate Frequency Distribution and Chi-Square Statistic', formula: 'χ² = ∑ (O − E)² / E', tip: 'Two-way contingency tables, marginal/conditional distributions, and Chi-square test of association.', keyTopics: ['Bivariate marginal distributions', 'Expected frequencies in contingency tables', 'Chi-square test of independence'] },
  { num: 14, name: 'Part II — Correlation', formula: 'Karl Pearson r = Cov(X,Y)/(σ_x σ_y) | −1 ≤ r ≤ 1', tip: 'Scatter plots, Karl Pearson correlation coefficient, and properties of correlation.', keyTopics: ['Positive, negative & zero correlation', 'Karl Pearson r computation', 'Change of origin and scale'] },
  { num: 15, name: 'Part II — Permutations and Combinations', formula: 'ⁿP_r = n!/(n−r)! | ⁿC_r = n!/[r!(n−r)!]', tip: 'Counting principle, permutations with restrictions, circular arrangements, and combinations.', keyTopics: ['Linear & circular permutations', 'Identical object arrangements', 'Selection committees using ⁿC_r'] },
  { num: 16, name: 'Part II — Probability', formula: 'P(A ∪ B) = P(A)+P(B)−P(A∩B) | P(A|B) = P(A∩B)/P(B)', tip: 'Events, sample spaces, addition/multiplication theorems, conditional probability, and Bayes theorem.', keyTopics: ['Addition & multiplication theorems', 'Independent events', "Conditional probability & Bayes' rule"] },
  { num: 17, name: 'Part II — Linear Inequations', formula: 'ax + by ≤ c Graphical Feasible Region', tip: 'Solving 1-variable and 2-variable linear inequalities and plotting half-plane feasible sets.', keyTopics: ['Interval notation', 'Feasible region of linear constraints', 'Introductory commercial optimization setup'] },
  { num: 18, name: 'Part II — Commercial Mathematics', formula: 'GST, Shares & Dividends | SI & CI | Profit & Loss', tip: 'Percentage, profit/loss, simple & compound interest, annuity basics, shares, dividends, and GST.', keyTopics: ['Percentages, profit/loss & discount', 'Simple & compound interest', 'Shares, dividends & commercial taxes'] }
]);

const MH_12_COMM_MATH = buildRichChapters('mh12', 'Maharashtra HSC Std XII (Balbharati Commerce)', 'Mathematics and Statistics (Commerce)', [
  { num: 1, name: 'Part I — Mathematical Logic', formula: 'p → q ≡ ~p ∨ q | Quantifiers ∀, ∃', tip: 'Statements, logical connectives, truth tables, tautology/contradiction, quantifiers, and negation.', keyTopics: ['Truth tables & logical equivalences', 'Converse, inverse & contrapositive', 'Universal & existential quantifiers'] },
  { num: 2, name: 'Part I — Matrices', formula: 'A⁻¹ = adj(A)/|A| | AX = B ⇒ X = A⁻¹B', tip: 'Algebra of matrices, elementary transformations, adjoint/inversion methods, and solving linear equations.', keyTopics: ['Row/column elementary transformations', 'Adjoint & inverse of 3×3 matrix', 'Solving commercial systems AX = B'] },
  { num: 3, name: 'Part I — Differentiation', formula: 'Chain Rule, Parametric, Implicit & Higher Order Derivatives', tip: 'Derivatives of composite, inverse, logarithmic, implicit, and parametric functions.', keyTopics: ['Composite & logarithmic derivatives', 'Implicit & parametric dy/dx', 'Second-order derivatives'] },
  { num: 4, name: 'Part I — Applications of Derivatives', formula: 'MPC + MPS = 1 | Elasticity η = −(p/x)(dx/dp) | MC = dC/dx', tip: 'Tangents/normals, increasing/decreasing functions, maxima/minima, and economics elasticity/marginal functions.', keyTopics: ['Price elasticity of demand & MPC/MPS', 'Marginal cost & marginal revenue', 'Profit maximization via derivatives'] },
  { num: 5, name: 'Part I — Integration', formula: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C | ∫ u dv = uv − ∫ v du', tip: 'Standard antiderivatives, substitution, integration by parts, and partial fractions.', keyTopics: ['Integration by substitution', 'Partial fractions integration', 'Integration by parts'] },
  { num: 6, name: 'Part I — Definite Integration', formula: '∫ₐᵇ f(x) dx = F(b) − F(a)', tip: 'Definite integration rules and symmetry properties [0 to a], [−a to a].', keyTopics: ['Fundamental theorem of calculus', 'Properties of definite integrals', 'Even/odd function integration'] },
  { num: 7, name: 'Part I — Application of Definite Integration', formula: 'Area = ∫ₐᵇ y dx | Total Cost from Marginal Cost', tip: 'Area under a curve, area between two curves, and economic applications.', keyTopics: ['Area bounded by curves & axes', 'Area between line and parabola', 'Consumer surplus integrals'] },
  { num: 8, name: 'Part I — Differential Equations and Applications', formula: 'dy/dx + Py = Q (Linear DE) | Variable Separable', tip: 'Order/degree, variable separable & homogeneous/linear DEs, and population/interest growth models.', keyTopics: ['Order, degree & formation of DEs', 'Variable separable & linear DEs', 'Exponential growth & decay applications'] },
  { num: 9, name: 'Part II — Commission, Brokerage and Discount', formula: 'Cash Discount vs Trade Discount | BD = F·n·r/100 | BG = BD − TD', tip: 'Agent commission, del credere commission, trade/cash discounts, true discount, and banker discount.', keyTopics: ['Commission & brokerage problems', 'Trade discount vs cash discount', 'True discount (TD) & banker gain (BG)'] },
  { num: 10, name: 'Part II — Insurance and Annuity', formula: 'Claim = (Policy Value / Property Value) × Loss | Annuity PV & FV', tip: 'Fire/marine/life insurance claim settlement, immediate/due annuities, sinking funds, and EMI.', keyTopics: ['Proportional insurance claim calculation', 'Immediate annuity vs annuity due', 'Present value, EMI & sinking fund'] },
  { num: 11, name: 'Part II — Linear Regression', formula: 'b_yx · b_xy = r² | (y − ȳ) = b_yx (x − x̄)', tip: 'Regression lines Y on X and X on Y, regression coefficients, properties, and forecasting.', keyTopics: ['Two regression lines & point of intersection', 'Regression coefficients properties', 'Forecasting from regression equations'] },
  { num: 12, name: 'Part II — Time Series', formula: 'Y_t = T_t + S_t + C_t + I_t', tip: 'Components of time series, moving averages (3/4/5 yearly), and least squares trend equations.', keyTopics: ['Graphical & moving average trend', 'Method of least squares linear trend', 'Forecasting sales/revenue series'] },
  { num: 13, name: 'Part II — Index Numbers', formula: "Laspeyres, Paasche, Bowley, Marshall-Edgeworth & Fisher's Ideal", tip: 'Price/quantity/value indices, weighted aggregate indices, Cost of Living Index (CLI), and real wages.', keyTopics: ['Laspeyres, Paasche & Fisher Ideal indices', 'Weighted average of price relatives', 'Cost of living index (CLI) & real income'] },
  { num: 14, name: 'Part II — Linear Programming', formula: 'Max/Min Z = ax + by over Convex Feasible Polygon', tip: 'Formulating commercial LPPs and solving graphically via corner-point method.', keyTopics: ['Formulating production/diet constraints', 'Convex polygon feasible region', 'Optimal vertex solution'] },
  { num: 15, name: 'Part II — Assignment Problem and Sequencing', formula: 'Hungarian Method (Row/Col Reduction) | Johnson 2/3-Machine Rule', tip: 'Balanced/unbalanced/prohibited assignment problems and optimal job sequencing across 2 or 3 machines.', keyTopics: ['Hungarian assignment algorithm', 'Maximization & prohibited assignments', 'Job sequencing total elapsed & idle time'] },
  { num: 16, name: 'Part II — Probability Distributions', formula: 'Binomial: np, npq | Poisson: λ, λ | E(X) = ∑ x·p(x)', tip: 'Probability mass/density functions, expected value, variance, Binomial and Poisson distributions.', keyTopics: ['PMF & PDF expected value/variance', 'Binomial distribution probabilities', 'Poisson rare-event approximation'] }
]);

export const MH_CLASS_11_SUBJECTS: SubjectCurriculumData[] = [
  {
    subjectId: 'mh_11_math',
    subjectTitle: 'Mathematics',
    shortLabel: 'Maths I & II (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XI Mathematics & Statistics Part I (9 Chapters) and Part II (9 Chapters) — 18 Chapters total.',
    chapters: MH_11_MATH
  },
  {
    subjectId: 'mh_11_physics',
    subjectTitle: 'Physics',
    shortLabel: 'Physics (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XI Physics covering Units, Mathematical Methods, Motion, Gravitation, Bulk Matter, Sound, Optics, Electrostatics, Magnetism & Semiconductors (14 Chapters).',
    chapters: MH_11_PHYSICS
  },
  {
    subjectId: 'mh_11_chemistry',
    subjectTitle: 'Chemistry',
    shortLabel: 'Chemistry (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XI Chemistry covering Basic & Analytical Chemistry, Atomic Structure, Bonding, Redox, Groups 1–2 & 13–15, States of Matter, Colloids, Equilibrium, Nuclear & Organic Chemistry (16 Chapters).',
    chapters: MH_11_CHEMISTRY
  },
  {
    subjectId: 'mh_11_biology',
    subjectTitle: 'Biology',
    shortLabel: 'Biology (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XI Biology covering Living World, Plantae/Animalia, Cell Biology, Plant/Animal Tissues, Cockroach, Photosynthesis, Respiration, Nutrition, Excretion & Movement (16 Chapters).',
    chapters: MH_11_BIOLOGY
  },
  {
    subjectId: 'mh_11_bookkeeping',
    subjectTitle: 'Book-Keeping and Accountancy',
    shortLabel: 'Book-Keeping & Accountancy (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Book-Keeping & Accountancy covering Double Entry, Journal, Ledger, Subsidiary Books, BRS, Depreciation, Errors & Final Accounts (10 Chapters).',
    chapters: MH_11_BOOKKEEPING
  },
  {
    subjectId: 'mh_11_economics',
    subjectTitle: 'Economics',
    shortLabel: 'Economics (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Economics covering Basic Concepts, Money, Partition Values, Economy of Maharashtra, Rural Development, Population, Unemployment, Poverty, 1991 Policy & Planning (10 Chapters).',
    chapters: MH_11_ECONOMICS
  },
  {
    subjectId: 'mh_11_ocm',
    subjectTitle: 'Organisation of Commerce and Management',
    shortLabel: 'OCM (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Organisation of Commerce & Management (OCM) covering Business, Trade, MSMEs, Forms of Organisation, Supporting Institutes, Environment & Management (8 Chapters).',
    chapters: MH_11_OCM
  },
  {
    subjectId: 'mh_11_sp',
    subjectTitle: 'Secretarial Practice',
    shortLabel: 'Secretarial Practice (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Secretarial Practice (SP) covering Secretary, Joint Stock Company, Formation, MOA/AOA, Directors, Meetings & Business Correspondence (12 Chapters).',
    chapters: MH_11_SP
  },
  {
    subjectId: 'mh_11_history',
    subjectTitle: 'History',
    shortLabel: 'History (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI History covering Prehistory, Harappan Cities, Chalcolithic Jorwe, Vedic, Janapadas, Mauryas, Guptas/Vakatakas, Sultanate, Mughals & Maratha Swarajya (16 Chapters).',
    chapters: MH_11_HISTORY
  },
  {
    subjectId: 'mh_11_polsc',
    subjectTitle: 'Political Science',
    shortLabel: 'Political Science (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Political Science covering State, Liberty & Rights, Equality & Justice, Constitution, Judiciary, Public & Development Administration, and World Since 1945 (10 Chapters).',
    chapters: MH_11_POLITICAL_SCIENCE
  },
  {
    subjectId: 'mh_11_sociology',
    subjectTitle: 'Sociology',
    shortLabel: 'Sociology (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Sociology covering Sociological Thinkers, Basic Concepts, Institutions, Culture, Socialization, Stratification & Social Change (8 Chapters).',
    chapters: MH_11_SOCIOLOGY
  },
  {
    subjectId: 'mh_11_comm_math',
    subjectTitle: 'Mathematics and Statistics (Commerce)',
    shortLabel: 'Commerce Maths I & II (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XI Mathematics & Statistics (Commerce) Part I (9 Chapters) and Part II (9 Chapters) — 18 Chapters total.',
    chapters: MH_11_COMM_MATH
  }
];

export const MH_CLASS_12_SUBJECTS: SubjectCurriculumData[] = [
  {
    subjectId: 'mh_12_math',
    subjectTitle: 'Mathematics',
    shortLabel: 'Maths I & II (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Mathematics & Statistics Part I (7 Chapters) and Part II (8 Chapters) — 15 Chapters total.',
    chapters: MH_12_MATH
  },
  {
    subjectId: 'mh_12_physics',
    subjectTitle: 'Physics',
    shortLabel: 'Physics (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Physics covering Rotational Dynamics, Fluids, KTG, Thermodynamics, Oscillations, Superposition, Wave Optics, Electrostatics, Current, Magnetism, EMI, AC, Dual Nature, Atoms & Semiconductors (16 Chapters).',
    chapters: MH_12_PHYSICS
  },
  {
    subjectId: 'mh_12_chemistry',
    subjectTitle: 'Chemistry',
    shortLabel: 'Chemistry (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Chemistry covering Solid State, Solutions, Ionic Equilibria, Thermodynamics, Electrochemistry, Kinetics, Groups 16–18, d/f Block, Coordination, Organics, Polymers & Green Chemistry (16 Chapters).',
    chapters: MH_12_CHEMISTRY
  },
  {
    subjectId: 'mh_12_biology',
    subjectTitle: 'Biology',
    shortLabel: 'Biology (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Biology covering Plant/Animal Reproduction, Inheritance, Molecular Basis, Evolution, Plant Water/Growth, Respiration & Circulation, Control, Health, Food Production, Biotech & Ecology (15 Chapters).',
    chapters: MH_12_BIOLOGY
  },
  {
    subjectId: 'mh_12_bookkeeping',
    subjectTitle: 'Book-Keeping and Accountancy',
    shortLabel: 'Book-Keeping & Accountancy (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Book-Keeping & Accountancy covering Partnership Accounts, NPO, Admission/Retirement/Death, Dissolution, Bills of Exchange, Issue of Shares, Financial Statement Analysis & CAS (10 Chapters).',
    chapters: MH_12_BOOKKEEPING
  },
  {
    subjectId: 'mh_12_economics',
    subjectTitle: 'Economics',
    shortLabel: 'Economics (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Economics covering Micro & Macro, Utility, Demand & Elasticity (3A/3B), Supply, Markets, Index Numbers, National Income, Public Finance, Money/Capital Markets & Foreign Trade (11 Chapters).',
    chapters: MH_12_ECONOMICS
  },
  {
    subjectId: 'mh_12_ocm',
    subjectTitle: 'Organisation of Commerce and Management',
    shortLabel: 'OCM (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Organisation of Commerce & Management (OCM) covering Principles & Functions of Management, Entrepreneurship, Business Services, Emerging Modes, CSR, Consumer Protection & Marketing (8 Chapters).',
    chapters: MH_12_OCM
  },
  {
    subjectId: 'mh_12_sp',
    subjectTitle: 'Secretarial Practice',
    shortLabel: 'Secretarial Practice (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Secretarial Practice (SP) covering Corporate Finance, Sources, Issue of Shares/Debentures, Deposits, Correspondence, Depository System, Dividend/Interest, Financial Markets & Stock Exchange (12 Chapters).',
    chapters: MH_12_SP
  },
  {
    subjectId: 'mh_12_history',
    subjectTitle: 'History',
    shortLabel: 'History (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII History covering European Renaissance, Colonialism & Marathas, Social Reforms, Freedom Struggle, Integration of States & Goa, World Wars, Decolonisation, Cold War & India Transformed (12 Chapters).',
    chapters: MH_12_HISTORY
  },
  {
    subjectId: 'mh_12_polsc',
    subjectTitle: 'Political Science',
    shortLabel: 'Political Science (HSC)',
    description: 'Maharashtra State Board (Balbharati) Std XII Political Science covering The World Since 1991, Globalisation, Humanitarian Issues, National Integration Challenges, Good Governance & India and the World (6 Chapters).',
    chapters: MH_12_POLITICAL_SCIENCE
  },
  {
    subjectId: 'mh_12_sociology',
    subjectTitle: 'Sociology',
    shortLabel: 'Sociology (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XII Sociology (Understanding Indian Society) covering Indian Society, Tribal/Rural/Urban Segments, Diversity & Unity, Social Change, Movements & Social Problems (6 Chapters).',
    chapters: MH_12_SOCIOLOGY
  },
  {
    subjectId: 'mh_12_comm_math',
    subjectTitle: 'Mathematics and Statistics (Commerce)',
    shortLabel: 'Commerce Maths I & II (HSC)',
    description: 'Maharashtra State Board (Balbharati / DIKSHA) Std XII Mathematics & Statistics (Commerce) Part I (8 Chapters) and Part II (8 Chapters) — 16 Chapters total.',
    chapters: MH_12_COMM_MATH
  }
];
