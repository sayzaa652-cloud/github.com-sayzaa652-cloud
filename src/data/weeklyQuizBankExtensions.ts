import { DiplomaBranchKey } from '../utils/studentEligibility';
import { WeeklyQuizQuestionCategory } from './weeklyQuizData';

export interface ExtensionRawMCQ {
  id: string;
  question: string;
  options: [string, string, string, string]; // index 0 is ALWAYS canonical correct answer before deterministic shuffle
  explanation: string;
  category: WeeklyQuizQuestionCategory;
  minYear?: 1 | 2 | 3; // optional academic year tier hint
}

/**
 * Branch-specific Diploma / Polytechnic Practical & Technical Fundamentals Bank.
 * Supplements the existing `diploma_*` and `TECH_*` banks with hands-on workshop,
 * lab, field, and practical troubleshooting items across all supported Polytechnic branches.
 */
export const DIPLOMA_BRANCH_EXTENSION_BANK: Record<
  Exclude<DiplomaBranchKey, 'general_polytechnic'>,
  ExtensionRawMCQ[]
> = {
  computer: [
    {
      id: 'dip_ext_comp_1',
      question: 'In a Linux terminal, which command lists files inside the current directory including hidden files starting with a dot (`.`)?',
      options: ['ls -la', 'cd ..', 'mkdir -p', 'rm -rf'],
      explanation: '`ls -la` lists all entries (including hidden dotfiles) in long-format detail with permissions and sizes.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_comp_2',
      question: 'When crimping a Cat6 Ethernet patch cable for a local LAN switch, which standard color-pinout is most commonly used on both ends for a straight-through cable?',
      options: ['T568B on both RJ-45 ends', 'Only 2 wires connected', 'T568A on one end and AC mains on the other', 'Coaxial BNC shielding'],
      explanation: 'A straight-through Ethernet patch cable uses the same wiring standard (typically T568B) at both RJ-45 connectors.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_comp_3',
      question: 'What does HTTP status code `404 Not Found` tell a web developer during browser DevTools debugging?',
      options: [
        'The server is reachable, but the requested URL route or file path does not exist on the server',
        'The user’s monitor brightness is zero',
        'The database SQL syntax succeeded cleanly',
        'The client computer has no power supply'
      ],
      explanation: '404 indicates the server responded normally, yet no resource matches the requested endpoint or filename.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_comp_4',
      question: 'In relational databases (SQL), why do we define a PRIMARY KEY on a `students` table?',
      options: [
        'To uniquely identify every row and prevent duplicate or NULL identity records',
        'To automatically encrypt passwords with AES-256',
        'To format font colors in HTML',
        'To delete all rows after 24 hours'
      ],
      explanation: 'A Primary Key enforces uniqueness and NOT NULL integrity so rows can be referenced reliably by Foreign Keys.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_comp_5',
      question: 'In Git version control, what is the purpose of creating a separate feature branch (`git checkout -b fix-login`) before editing code?',
      options: [
        'It isolates changes safely from `main` so you can test and review before merging',
        'It deletes the remote repository history',
        'It compiles C programs without a compiler',
        'It bypasses operating system memory protection'
      ],
      explanation: 'Feature branches keep the main stable codebase clean while new features or bug fixes are tested.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_comp_6',
      question: 'What is the subnet mask for a standard `/24` IPv4 local network (such as `192.168.1.0/24`)?',
      options: ['255.255.255.0', '255.0.0.0', '255.255.0.0', '255.255.255.255'],
      explanation: '`/24` allocates 24 network bits (three 255 octets) and 8 host bits, giving 255.255.255.0.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_comp_7',
      question: 'Which data structure follows LIFO (Last-In, First-Out) order and powers function call stacks and Undo buttons?',
      options: ['Stack', 'Queue', 'Hash Table', 'Binary Search Tree'],
      explanation: 'A Stack pushes and pops elements from the top, returning the most recently added item first.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_comp_8',
      question: 'Why should an application never store raw plain-text user passwords in a database table?',
      options: [
        'If the database leaks, attackers immediately read every password; passwords must use salted cryptographic hashing (e.g., bcrypt/Argon2)',
        'Plain text passwords use 10 GB of RAM per user',
        'SQL databases cannot store letters',
        'Plain text stops CSS from loading'
      ],
      explanation: 'Salted slow password hashes protect user credentials even if database backups are compromised.',
      category: 'Technical Fundamentals',
      minYear: 3
    }
  ],

  electrical: [
    {
      id: 'dip_ext_elec_1',
      question: 'What is the purpose of an Earth Leakage Circuit Breaker (ELCB / RCCB) on a workshop distribution board?',
      options: [
        'It senses tiny current imbalance between Phase and Neutral and trips within milliseconds to prevent fatal electric shock',
        'It increases supply voltage from 230 V to 440 V',
        'It stores DC solar power inside copper bars',
        'It converts 50 Hz AC into 60 Hz'
      ],
      explanation: 'An RCCB compares outgoing Phase current against returning Neutral current and disconnects immediately if leakage flows to earth/human body.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_elec_2',
      question: 'In India, what is the standard nominal single-phase domestic AC voltage and supply frequency?',
      options: ['230 V at 50 Hz', '110 V at 60 Hz', '48 V DC at 0 Hz', '1,000 V at 100 Hz'],
      explanation: 'Indian power distribution supplies 230 V RMS single-phase (400/415 V three-phase) at 50 Hz.',
      category: 'Technical Fundamentals',
      minYear: 1
    },
    {
      id: 'dip_ext_elec_3',
      question: 'How must an Ammeter be connected in a DC motor test bench circuit to measure armature current safely?',
      options: [
        'In SERIES with the load so total load current passes through the low-resistance ammeter path',
        'In PARALLEL across the supply terminals directly',
        'Connected only to the motor metal frame',
        'Across the Earth pit rod'
      ],
      explanation: 'An ammeter has very low internal resistance; connecting it in parallel across a voltage source would create a short circuit.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_elec_4',
      question: 'Why do industrial plants install capacitor banks across inductive motor loads?',
      options: [
        'To improve lagging Power Factor closer to unity, reducing line current and utility penalty charges',
        'To increase motor shaft friction',
        'To reverse 3-phase motor rotation permanently',
        'To convert AC motors into DC batteries'
      ],
      explanation: 'Capacitors supply leading reactive VARs locally to offset inductive motor VARs, cutting kVA demand and I²R losses.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_elec_5',
      question: 'What is the main function of silica gel crystals inside a power transformer’s breather?',
      options: [
        'To absorb moisture from incoming air as transformer oil expands and contracts, keeping insulating oil dry',
        'To lubricate cooling fan bearings',
        'To increase copper winding resistance',
        'To filter harmonics from the grid'
      ],
      explanation: 'Moisture drastically lowers transformer oil dielectric strength; dry blue/orange silica gel traps humidity during breathing.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_elec_6',
      question: 'To reverse the direction of rotation of a 3-phase squirrel-cage induction motor, what simple wiring change is done?',
      options: [
        'Interchange any two of the three supply phase leads (e.g., swap R and Y)',
        'Disconnect the earth wire',
        'Double the supply frequency',
        'Replace the rotor shaft with plastic'
      ],
      explanation: 'Swapping any two phases reverses the stator rotating magnetic field direction and thus rotor rotation.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_elec_7',
      question: 'What instrument is used in electrical maintenance to test insulation resistance (in Megaohms) of motor windings or cables?',
      options: ['Megger (Insulation Tester)', 'Clamp-on Thermometer', 'Hydrometer', 'Tachometer'],
      explanation: 'A Megger applies a high DC test voltage (e.g., 500 V or 1,000 V) safely to check winding-to-earth insulation health.',
      category: 'Practical Concepts',
      minYear: 3
    },
    {
      id: 'dip_ext_elec_8',
      question: 'In a Star–Delta starter for a medium 3-phase induction motor, why does starting in Star reduce inrush current?',
      options: [
        'Each phase winding receives 1/√3 (57.7%) of line voltage during Star start, cutting starting current to one-third of Direct-On-Line Delta start',
        'Star connection doubles supply frequency',
        'Star connection shorts all three phases to ground',
        'Delta mode disconnects the stator completely'
      ],
      explanation: 'Reduced phase voltage during Star acceleration limits high starting surge before switching to full-voltage Delta run.',
      category: 'Technical Fundamentals',
      minYear: 3
    }
  ],

  electronics: [
    {
      id: 'dip_ext_ece_1',
      question: 'When soldering components onto a copper-clad PCB, why is rosin flux applied or included in solder wire?',
      options: [
        'Flux removes surface oxides as it heats so molten solder wets and bonds cleanly to copper pads and leads',
        'Flux cools the soldering iron tip to 0°C',
        'Flux turns plastic IC cases into copper',
        'Flux increases electrical resistance intentionally'
      ],
      explanation: 'Clean oxide-free metal surfaces are essential for shiny, reliable, non-cold solder joints.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_ece_2',
      question: 'A 4-band resistor has color bands Brown – Black – Red – Gold. What is its resistance and tolerance?',
      options: ['1,000 Ω (1 kΩ) ±5%', '100 Ω ±5%', '10 kΩ ±10%', '220 Ω ±1%'],
      explanation: 'Brown=1, Black=0, Red multiplier=10² (×100), Gold=±5% → 10 × 100 = 1,000 Ω = 1 kΩ ±5%.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_ece_3',
      question: 'Which logic gate outputs HIGH (`1`) ONLY when ALL of its inputs are HIGH (`1`)?',
      options: ['AND gate', 'OR gate', 'XOR gate', 'NAND gate'],
      explanation: 'An AND gate outputs 1 solely when every input is 1; NAND is its inverted complement.',
      category: 'Technical Fundamentals',
      minYear: 1
    },
    {
      id: 'dip_ext_ece_4',
      question: 'In a microcontroller circuit (like Arduino or ESP32), why do we place a 220 Ω–330 Ω resistor in series with an indicator LED?',
      options: [
        'To limit current safely (e.g., ~10–15 mA) so neither the LED nor the GPIO output pin burns out',
        'To convert DC into 230 V AC',
        'To store firmware code permanently',
        'To amplify Wi-Fi antenna power 100×'
      ],
      explanation: 'Once forward-biased (~2 V), an LED draws excessive current without a current-limiting series resistor.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_ece_5',
      question: 'What does an Oscilloscope (DSO) display that a basic digital multimeter cannot clearly visualize?',
      options: [
        'Real-time voltage waveform shape vs. time (frequency, rise time, ripple, PWM duty cycle, and noise spikes)',
        'Copper wire weight in grams',
        'Ambient room humidity only',
        'Resistor color bands visually'
      ],
      explanation: 'An oscilloscope plots signal amplitude over time, revealing glitches, pulses, and AC waveform distortion.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_ece_6',
      question: 'In a 7805 linear voltage regulator IC (`Vin = 12 V`, `Vout = 5 V`), why do we connect small decoupling capacitors near input and output pins?',
      options: [
        'To suppress high-frequency oscillation and stabilize output voltage against sudden load transients',
        'To step voltage up from 5 V to 24 V',
        'To measure room temperature',
        'To convert UART into HDMI'
      ],
      explanation: 'Input and output ceramic/electrolytic bypass capacitors prevent regulator ringing and ripple.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_ece_7',
      question: 'Which serial communication bus uses only two bidirectional open-drain lines (`SDA` and `SCL`) with device addresses to connect multiple sensors to one microcontroller?',
      options: ['I2C (Inter-Integrated Circuit)', 'VGA Analog Video', 'Parallel Centronics', 'Coaxial RF'],
      explanation: 'I2C uses Serial Data (SDA) and Serial Clock (SCL) with 7-bit/10-bit addresses to share one bus across multiple chips.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_ece_8',
      question: 'When handling CMOS ICs or FPGA boards on a lab workbench, why is an ESD wrist strap connected to ground?',
      options: [
        'To safely bleed static electricity from your body before electrostatic discharge damages microscopic gate oxides',
        'To power the IC from body heat',
        'To increase clock frequency',
        'To solder leads without heat'
      ],
      explanation: 'Static discharges of a few hundred volts can silently rupture thin MOSFET gate insulation in CMOS chips.',
      category: 'Practical Concepts',
      minYear: 3
    }
  ],

  mechanical: [
    {
      id: 'dip_ext_mech_1',
      question: 'When measuring the outside diameter of a machined steel pin accurately to 0.02 mm in the metrology lab, which instrument is used?',
      options: ['Vernier Caliper (or Micrometer Screw Gauge)', 'Plastic school ruler', 'Spirit bubble level', 'Measuring tape'],
      explanation: 'A Vernier caliper typically resolves 0.02 mm and an outside micrometer resolves 0.01 mm precision.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_mech_2',
      question: 'In a four-stroke petrol (SI) engine, what is the correct sequence of strokes in one cycle?',
      options: [
        'Intake → Compression → Power (Expansion) → Exhaust',
        'Power → Intake → Exhaust → Compression',
        'Compression → Exhaust → Intake → Power',
        'Exhaust → Power → Compression → Intake'
      ],
      explanation: 'Air-fuel mixture enters on Intake, compresses on Compression, ignites to produce work on Power, and exits on Exhaust.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_mech_3',
      question: 'On a workshop centre lathe, why is cutting fluid (coolant) directed continuously onto the tool tip during steel turning?',
      options: [
        'To carry away cutting heat, lubricate the chip-tool interface, improve surface finish, and extend tool life',
        'To rust the chuck jaws intentionally',
        'To slow spindle motor voltage',
        'To glue metal chips onto the workpiece'
      ],
      explanation: 'Cutting fluids control thermal distortion, prevent built-up edge, and flush chips safely away from the cut zone.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_mech_4',
      question: 'In Engineering Drawing, what is the key difference between First-Angle Projection (commonly used in India/ISO) and Third-Angle Projection?',
      options: [
        'In First-Angle projection, the object sits between observer and plane so Top View appears BELOW Front View; in Third-Angle, Top View appears ABOVE Front View',
        'First-Angle projection omits all dimensions',
        'Third-Angle projection can only draw spheres',
        'Both produce identical view positions with no symbol difference'
      ],
      explanation: 'Always check the projection symbol in the title block so shop-floor views are read in the right orientation.',
      category: 'Technical Fundamentals',
      minYear: 1
    },
    {
      id: 'dip_ext_mech_5',
      question: 'What does a dial test indicator check when setting up a round bar inside a lathe 4-jaw independent chuck?',
      options: [
        'Concentricity / runout so the workpiece axis aligns cleanly with the spindle rotation axis',
        'Carbon percentage of steel',
        'Coolant pH level',
        'Motor winding insulation'
      ],
      explanation: 'Dial indicators detect radial eccentricity (runout) in hundredths of a millimeter during 4-jaw truing.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_mech_6',
      question: 'In CNC G-code part programming, what does `G01` command the machine tool to execute?',
      options: [
        'Linear interpolation (straight-line cutting move) at the programmed feed rate `F`',
        'Emergency spindle power off',
        'Clockwise circular arc interpolation',
        'Coolant tank drain'
      ],
      explanation: '`G00` is rapid non-cutting positioning, whereas `G01` executes controlled straight-line feed motion.',
      category: 'Technical Fundamentals',
      minYear: 3
    },
    {
      id: 'dip_ext_mech_7',
      question: 'Why are helical gears generally quieter and capable of carrying smoother loads than straight-cut spur gears at high speed?',
      options: [
        'Angled teeth engage gradually along the tooth face rather than slamming across the full width simultaneously',
        'Helical gears have zero teeth',
        'Helical gears are always made of rubber',
        'Spur gears cannot mesh on parallel shafts'
      ],
      explanation: 'Gradual line contact across the helix angle reduces impact noise and vibration, though it introduces axial thrust.',
      category: 'Technical Fundamentals',
      minYear: 3
    },
    {
      id: 'dip_ext_mech_8',
      question: 'Why must a grinding wheel be "ring-tested" (gently tapped) and inspected before mounting on a pedestal grinder?',
      options: [
        'A dull thud instead of a clear ring signals an internal crack that could shatter dangerously at high RPM',
        'To measure electrical conductivity of abrasive grit',
        'To sharpen the shaft keyway',
        'To paint the safety guard'
      ],
      explanation: 'Centrifugal stress on a cracked abrasive wheel causes explosive failure; ring-testing and guard adjustment are mandatory.',
      category: 'Practical Concepts',
      minYear: 1
    }
  ],

  civil: [
    {
      id: 'dip_ext_civ_1',
      question: 'Why must freshly poured Portland cement concrete slabs be kept moist (cured) for at least 7–14 days?',
      options: [
        'Cement gains strength through chemical hydration with water; premature drying causes shrinkage cracks and weak concrete',
        'Water washes away coarse gravel stones',
        'Wet concrete stays permanently soft like clay',
        'Curing keeps steel rebar cold forever'
      ],
      explanation: 'Continuous moisture supports complete tricalcium/dicalcium silicate hydration and maximizes compressive strength.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_civ_2',
      question: 'What does the concrete Slump Cone Test measure on a construction site before pouring structural columns?',
      options: [
        'Workability and consistency (water-cement fluidity) of the fresh concrete batch',
        '28-day hardened tensile strength',
        'Steel rebar yield stress',
        'Soil bearing capacity at 10 m depth'
      ],
      explanation: 'The slump cone checks batch-to-batch uniformity and flowability so concrete compacts without honeycombing or segregation.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_civ_3',
      question: 'In levelling surveys using a Dumpy Level or Auto Level, what is a "Bench Mark (BM)"?',
      options: [
        'A fixed reference point of known elevation (Reduced Level) from which survey heights are carried forward',
        'A wooden seat for construction workers',
        'The highest roof parapet brick',
        'A concrete mix grade'
      ],
      explanation: 'Surveyors start from a permanent Bench Mark with known RL to determine accurate elevations across the site.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_civ_4',
      question: 'In reinforced concrete (RCC) columns and beams, why are PVC or mortar "cover blocks" placed under steel reinforcement bars before pouring?',
      options: [
        'To maintain uniform concrete cover around rebar, protecting steel from moisture corrosion and fire',
        'To reduce cement quantity by half',
        'To make formwork boards float',
        'To block concrete from reaching the bottom'
      ],
      explanation: 'Specified clear cover (e.g., 25–40 mm) shields embedded steel from rusting and ensures proper bond transfer.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_civ_5',
      question: 'What does an M20 grade concrete mix signify according to IS 456 standards?',
      options: [
        'Concrete with a characteristic 28-day compressive strength of 20 MPa (20 N/mm²) tested on 150 mm cubes',
        '20 bags of cement per bucket of sand',
        'Concrete that dries in 20 minutes',
        'Maximum aggregate size of 20 meters'
      ],
      explanation: 'In IS 456, M stands for Mix and the number indicates characteristic compressive strength in N/mm² at 28 days.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_civ_6',
      question: 'Why are bricks soaked in clean water before laying masonry walls with cement mortar?',
      options: [
        'Dry porous bricks suck mixing water out of mortar, weakening the mortar bond and hydration',
        'Wet bricks expand to double size',
        'Water dissolves clay bricks into plaster',
        'Soaking removes iron completely'
      ],
      explanation: 'Saturated-surface-dry bricks prevent rapid moisture loss from fresh cement mortar.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_civ_7',
      question: 'In quantity surveying, if a room floor measures 6 m × 4 m and each ceramic tile is 0.5 m × 0.5 m (0.25 m²), how many tiles cover the floor exactly (before wastage)?',
      options: ['96 tiles', '48 tiles', '24 tiles', '120 tiles'],
      explanation: 'Floor area = 24 m². Area per tile = 0.25 m². Tiles = 24 / 0.25 = 96 tiles.',
      category: 'Technical Fundamentals',
      minYear: 1
    },
    {
      id: 'dip_ext_civ_8',
      question: 'When using a Total Station in modern surveying, what two quantities does the instrument measure electronically to compute 3D coordinates?',
      options: [
        'Horizontal/vertical angles and EDM slope distance to the prism',
        'Concrete slump and water pH',
        'Wind speed and soil color',
        'Steel bar weight and rebar diameter'
      ],
      explanation: 'A Total Station combines an electronic theodolite (angles) with Electronic Distance Measurement (EDM) to compute X, Y, Z.',
      category: 'Practical Concepts',
      minYear: 3
    }
  ],

  chemical: [
    {
      id: 'dip_ext_chem_1',
      question: 'When diluting concentrated sulfuric acid with water in a lab or plant, what is the ONLY safe mixing order?',
      options: [
        'Add acid slowly into a larger volume of cold water with gentle stirring — never pour water onto concentrated acid',
        'Pour water quickly into concentrated acid',
        'Boil the acid first then add ice cubes',
        'Seal both inside a glass bottle and shake'
      ],
      explanation: 'Hydration of concentrated acid is strongly exothermic; adding water onto acid can boil locally and splash corrosive mist.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_chem_2',
      question: 'Which separation unit operation separates miscible liquids (like ethanol and water) based on differences in boiling points / volatility?',
      options: ['Distillation', 'Magnetic separation', 'Sieving', 'Gravity settling'],
      explanation: 'Distillation vaporizes the more volatile component first and condenses it separately.',
      category: 'Technical Fundamentals',
      minYear: 1
    },
    {
      id: 'dip_ext_chem_3',
      question: 'In a shell-and-tube heat exchanger, why is counter-current flow usually preferred over co-current flow?',
      options: [
        'Counter-current flow maintains a larger log-mean temperature difference (LMTD) along the length and achieves closer approach temperatures',
        'Co-current flow freezes the tubes',
        'Counter-current eliminates pipe insulation',
        'Counter-current reverses chemical valence'
      ],
      explanation: 'Counter-current arrangement maximizes thermal driving force and lets the cold outlet approach the hot inlet temperature.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_chem_4',
      question: 'Why must a centrifugal pump’s casing and suction line be "primed" (filled with liquid) before starting?',
      options: [
        'Centrifugal impellers cannot develop sufficient suction head with air/vapor alone and dry running overheats mechanical seals',
        'Air increases pump flow rate 10×',
        'Priming cools the motor cooling fan',
        'Dry impellers generate electricity'
      ],
      explanation: 'Liquid density is ~800× air density; without priming, centrifugal pumps fail to lift liquid and suffer seal/cavitation damage.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_chem_5',
      question: 'What is "Lockout / Tagout (LOTO)" before opening a chemical reactor valve or pump for maintenance?',
      options: [
        'Physically isolating and padlocking energy/feed sources with warning tags so equipment cannot accidentally start or pressurize',
        'Locking the plant main gate at night',
        'Painting pipes bright orange',
        'Logging out of email'
      ],
      explanation: 'LOTO prevents fatal releases of hazardous fluids or unexpected motor startup during maintenance.',
      category: 'Practical Concepts',
      minYear: 3
    },
    {
      id: 'dip_ext_chem_6',
      question: 'What does a Rotameter measure in a chemical pilot plant line?',
      options: [
        'Volumetric flow rate of a fluid using a tapered vertical tube and float',
        'Rotational speed of motors in RPM',
        'Solution pH directly',
        'Electrical voltage'
      ],
      explanation: 'Fluid pushes the float upward in a variable-area tapered glass/metal tube until weight balances drag and buoyancy.',
      category: 'Practical Concepts',
      minYear: 2
    }
  ],

  health_pharma: [
    {
      id: 'dip_ext_hp_1',
      question: 'When reading a glass graduated cylinder or pipette for an accurate liquid volume in a lab, where should your eye level be?',
      options: [
        'Level with the bottom of the curved liquid meniscus (for aqueous solutions)',
        'Looking sharply down from above the rim',
        'Holding the cylinder high above your head',
        'Estimating by bottle weight alone'
      ],
      explanation: 'Aligning eye level with the bottom of the concave meniscus avoids parallax reading errors.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_hp_2',
      question: 'Why must test tubes placed opposite each other in a clinical centrifuge rotor be balanced to equal mass/volume?',
      options: [
        'Unbalanced tubes create severe vibration that can damage rotor bearings or shatter tubes inside the chamber',
        'Unbalanced tubes change blood group ABO',
        'Centrifuges spin slower when balanced',
        'Balancing prevents serum color change'
      ],
      explanation: 'Symmetric weight distribution keeps high-RPM centrifugation smooth, quiet, and safe against aerosol leaks.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_hp_3',
      question: 'Under cold-chain pharmacy storage guidelines, what temperature range is standard for storing most heat-sensitive vaccines and insulins?',
      options: ['2°C to 8°C (refrigerated, never frozen)', '−40°C deep freeze', '25°C to 37°C', '60°C warm cabinet'],
      explanation: 'Refrigerated storage between 2°C and 8°C preserves potency while avoiding freezing damage.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_hp_4',
      question: 'What is the difference between a standard steam autoclave cycle (121°C at 15 psi for 15–20 min) and wiping a table with 70% isopropyl alcohol?',
      options: [
        'Autoclaving achieves true sterilization (killing bacterial spores), whereas alcohol is surface disinfection that does not kill all spores',
        'Alcohol sterilizes metal scalpels better than steam',
        'Autoclaving only cools instruments',
        'Both are identical in sporicidal power'
      ],
      explanation: 'Pressurized saturated steam destroys heat-resistant bacterial endospores on surgical and lab tools.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_hp_5',
      question: 'Before a patient enters an MRI scanner room, why is a strict metallic screening checklist mandatory?',
      options: [
        'The continuous superconducting magnet can turn ferromagnetic items (oxygen cylinders, scissors, implants) into dangerous projectiles or cause heating',
        'Metal dims the MRI room lights',
        'MRI uses high-dose X-rays that melt gold',
        'Metal blocks ultrasound gel'
      ],
      explanation: 'MRI magnets remain energized 24/7; projectile and thermal implant hazards require strict Zone-III/IV screening.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_hp_6',
      question: 'In a pharmacy dosage calculation, a syrup contains `100 mg per 5 mL`. If a child is prescribed `150 mg`, what volume should be measured?',
      options: ['7.5 mL', '5.0 mL', '10.0 mL', '3.0 mL'],
      explanation: 'Concentration = 20 mg/mL. Required volume = 150 mg / 20 mg/mL = 7.5 mL.',
      category: 'Practical Concepts',
      minYear: 2
    }
  ],

  agri_biotech: [
    {
      id: 'dip_ext_ag_1',
      question: 'Why does drip irrigation save 30–50% more water than open flood irrigation in vegetable and orchard farming?',
      options: [
        'Drip emitters deliver water slowly directly to the plant root zone, minimizing evaporation and runoff losses',
        'Drip pipes freeze water overnight',
        'Flood irrigation uses no water',
        'Drip emitters turn clay into sand'
      ],
      explanation: 'Targeted root-zone delivery improves water-use efficiency and allows precise fertigation.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_ag_2',
      question: 'In a microbiology or biotech lab, why is a Laminar Air Flow (LAF) cabinet sprayed with 70% ethanol and run before opening sterile culture plates?',
      options: [
        'HEPA-filtered positive airflow and surface disinfection keep airborne dust and fungal spores out of sterile cultures',
        'To warm the agar until it boils',
        'To attract room insects',
        'To lower microscope magnification'
      ],
      explanation: 'HEPA filtration and aseptic swabbing protect nutrient media from microbial contamination.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_ag_3',
      question: 'When collecting a representative soil sample from a 1-acre farm field for NPK and pH testing, how should samples be taken?',
      options: [
        'Collect 8–10 zig-zag sub-samples at root depth (0–15 cm), mix thoroughly in a clean bucket, and quarter down to a composite sample',
        'Scoop only one handful from beside a fertilizer bag',
        'Take only surface dry leaves',
        'Mix with engine oil before testing'
      ],
      explanation: 'Composite zig-zag sampling avoids localized bias and represents the average field nutrient status.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_ag_4',
      question: 'Why do farmers treat leguminous crop seeds (such as groundnut or chickpea) with *Rhizobium* biofertilizer before sowing?',
      options: [
        'To enhance root nodule formation that fixes atmospheric nitrogen into plant-usable ammonia naturally',
        'To stop rain from wetting seeds',
        'To replace sunlight during photosynthesis',
        'To increase soil acidity drastically'
      ],
      explanation: 'Symbiotic *Rhizobium* lowers urea fertilizer costs and enriches soil nitrogen for subsequent crops.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_ag_5',
      question: 'In a biotech lab, why are micropipette tips changed between every different reagent or DNA sample?',
      options: [
        'To prevent cross-contamination that would invalidate assays or amplify wrong templates (e.g., in PCR)',
        'Because plastic tips dissolve in water',
        'To double the pipette volume range',
        'To calibrate room temperature'
      ],
      explanation: 'Fresh sterile tips maintain sample purity and quantitative precision across transfers.',
      category: 'Practical Concepts',
      minYear: 3
    },
    {
      id: 'dip_ext_ag_6',
      question: 'What does a farm soil Electrical Conductivity (EC) test primarily indicate?',
      options: [
        'Total dissolved soluble salts (salinity) in the soil root zone',
        'Depth of underground granite rock',
        'Number of earthworms per square meter',
        'Seed germination color'
      ],
      explanation: 'High EC signals excess salinity that creates osmotic stress and reduces crop water uptake.',
      category: 'Technical Fundamentals',
      minYear: 3
    }
  ],

  vocational_mgmt: [
    {
      id: 'dip_ext_voc_1',
      question: 'In commercial warehouse and hotel kitchen stores, what does FIFO ("First-In, First-Out") stock rotation prevent?',
      options: [
        'Older perishable stock sitting behind new deliveries and spoiling past expiry dates',
        'Employees arriving on time',
        'Receiving vendor invoices',
        'Calculating GST discounts'
      ],
      explanation: 'Placing older stock at the front ensures items are used before quality or shelf-life expires.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_voc_2',
      question: 'In spreadsheet billing sheets, why is using `=SUM(C2:C15)` safer than manually typing `=C2+C3+...+C15` or a hardcoded total?',
      options: [
        'Range formulas update automatically if row values change or rows are inserted inside the range, preventing manual arithmetic errors',
        'SUM automatically prints PDF invoices',
        'SUM deletes negative discounts',
        'Hardcoded totals never need checking'
      ],
      explanation: 'Dynamic range formulas preserve auditability and recalculate accurately when line items change.',
      category: 'Practical Concepts',
      minYear: 1
    },
    {
      id: 'dip_ext_voc_3',
      question: 'If a retail invoice has a base subtotal of ₹2,000, a 5% trade discount, and 12% GST on the net value, what is the GST amount?',
      options: ['₹228', '₹240', '₹100', '₹1,900'],
      explanation: 'Net value after 5% discount = 2,000 − 100 = ₹1,900. 12% GST on ₹1,900 = 0.12 × 1,900 = ₹228.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_voc_4',
      question: 'In logistics and supply chain operations, what is a "Bill of Lading" or "Delivery Challan"?',
      options: [
        'An official transport document listing shipped goods, quantities, origin/destination, and transfer responsibility',
        'A hotel breakfast menu',
        'A sewing machine tension dial',
        'A bank fixed-deposit receipt'
      ],
      explanation: 'Waybills and delivery challans provide legal proof of dispatch, custody, and quantity verification at receiving docks.',
      category: 'Technical Fundamentals',
      minYear: 2
    },
    {
      id: 'dip_ext_voc_5',
      question: 'When handling an unhappy customer in hospitality or retail, what does the "LAST" service recovery framework stand for?',
      options: [
        'Listen, Apologize, Solve, Thank',
        'Leave, Argue, Shout, Terminate',
        'Log, Archive, Skip, Transfer',
        'Limit, Avoid, Stall, Tax'
      ],
      explanation: 'Active listening, sincere empathy, prompt resolution, and thanking feedback rebuild customer trust.',
      category: 'Practical Concepts',
      minYear: 2
    },
    {
      id: 'dip_ext_voc_6',
      question: 'Why do apparel and textile exporters inspect finished garments under standardized D65 daylight lightboxes?',
      options: [
        'Color shades look different under warm tungsten vs. fluorescent lamps (metamerism); D65 ensures consistent shade matching for buyers',
        'Lightboxes shrink cotton sleeves',
        'D65 lightboxes weigh fabric rolls',
        'To iron collars automatically'
      ],
      explanation: 'Controlled daylight illumination prevents dye-lot shade mismatches across panels and shipments.',
      category: 'Practical Concepts',
      minYear: 3
    }
  ]
};

/**
 * Continuous Weekly General Knowledge Bank (non-dated enduring GK across science,
 * Indian institutions, geography, economics, standards, and tech milestones).
 */
export const CONTINUOUS_GK_BANK: ExtensionRawMCQ[] = [
  {
    id: 'gk_cont_1',
    question: 'Which Indian space research body operates launch vehicles like PSLV, GSLV, and LVM3 from Sriharikota?',
    options: ['ISRO (Indian Space Research Organisation)', 'DRDO', 'BARC', 'CSIR'],
    explanation: 'ISRO conducts India’s orbital launch missions from Satish Dhawan Space Centre, Sriharikota.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_2',
    question: 'Which constitutional body audits the receipts and expenditures of the Union and State Governments of India?',
    options: [
      'Comptroller and Auditor General of India (CAG)',
      'Election Commission of India',
      'Finance Commission',
      'SEBI'
    ],
    explanation: 'Under Article 148, the CAG serves as the supreme audit institution safeguarding public funds.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_3',
    question: 'What does the Bureau of Indian Standards (BIS) ISI mark on electrical appliances, helmets, and cement signify?',
    options: [
      'Compliance with certified Indian safety and quality standards',
      'An imported luxury tax sticker',
      'A promotional holiday discount code',
      'A warranty expiration tag'
    ],
    explanation: 'The ISI mark certifies that industrial and consumer products meet mandatory BIS safety and performance norms.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_4',
    question: 'Which Indian digital public infrastructure enables instant real-time bank-to-bank mobile payments across apps via NPCI?',
    options: ['UPI (Unified Payments Interface)', 'SWIFT Paper Draft', 'MICR Cheque Clearing', 'NEFT Batch Mail'],
    explanation: 'UPI, developed by the National Payments Corporation of India (NPCI), powers interoperable instant bank transfers.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_5',
    question: 'Which gas is primarily responsible for the greenhouse effect enhancement from burning fossil fuels?',
    options: ['Carbon dioxide (CO₂)', 'Nitrogen (N₂)', 'Argon (Ar)', 'Neon (Ne)'],
    explanation: 'Carbon dioxide traps outgoing infrared thermal radiation in Earth’s atmosphere, driving climate warming.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_6',
    question: 'What is the SI unit of electrical resistance?',
    options: ['Ohm (Ω)', 'Volt (V)', 'Ampere (A)', 'Joule (J)'],
    explanation: 'Electrical resistance is measured in Ohms (Ω = Volts / Amperes).',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_7',
    question: 'Which Indian mountain range separates the Indo-Gangetic Plain from the Tibetan Plateau?',
    options: ['The Himalayas', 'The Western Ghats', 'The Vindhya Range', 'The Aravalli Range'],
    explanation: 'The Himalayas form India’s northern mountain barrier influencing monsoons and perennial river systems.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_8',
    question: 'In international trade, what does the abbreviation "WTO" stand for?',
    options: [
      'World Trade Organization',
      'World Technology Office',
      'Western Tariff Organization',
      'World Transport Order'
    ],
    explanation: 'The World Trade Organization (headquartered in Geneva) oversees global trade rules and dispute resolution.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_9',
    question: 'Which vitamin is synthesized in human skin when exposed to moderate sunlight and helps calcium absorption?',
    options: ['Vitamin D', 'Vitamin C', 'Vitamin B12', 'Vitamin K'],
    explanation: 'UVB sunlight converts skin precursors into Vitamin D, essential for bone mineralization.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_10',
    question: 'Which Indian city is widely nicknamed the "Silicon Valley of India" for its software engineering and R&D ecosystem?',
    options: ['Bengaluru', 'Jaipur', 'Patna', 'Shimla'],
    explanation: 'Bengaluru hosts major software services, semiconductor, aerospace, and startup R&D hubs.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_11',
    question: 'What does "ISO 9001" certification certify for a manufacturing plant or service organization?',
    options: [
      'A documented Quality Management System focused on consistent process quality and customer satisfaction',
      'An electricity tariff discount',
      'Zero raw material inventory',
      'Free export customs clearance'
    ],
    explanation: 'ISO 9001 is the international standard specifying requirements for a reliable Quality Management System (QMS).',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_12',
    question: 'Which metal is liquid at standard room temperature (~25 °C) and was historically used in clinical thermometers and barometers?',
    options: ['Mercury', 'Aluminum', 'Titanium', 'Zinc'],
    explanation: 'Mercury (Hg) melts at −38.8 °C, making it a liquid metal at room temperature.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_13',
    question: 'Which institution sets engineering and polytechnic diploma curriculum standards and institutional approvals across India?',
    options: ['AICTE (All India Council for Technical Education)', 'NCERT', 'FSSAI', 'IRDAI'],
    explanation: 'AICTE regulates technical education, including Engineering, Polytechnic Diplomas, Management, and MCA programs.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_14',
    question: 'What is the largest freshwater lake in Northeast India, famous for its floating phumdis (Keibul Lamjao National Park)?',
    options: ['Loktak Lake (Manipur)', 'Chilika Lake', 'Sambhar Lake', 'Vembanad Lake'],
    explanation: 'Loktak Lake in Manipur is the largest natural freshwater lake in Northeast India.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_15',
    question: 'Which element has atomic number 6 and forms the backbone of all organic molecules and steel alloys?',
    options: ['Carbon (C)', 'Silicon (Si)', 'Nitrogen (N)', 'Calcium (Ca)'],
    explanation: 'Carbon forms stable covalent chains in organic chemistry and strengthens iron into steel.',
    category: 'General Knowledge'
  },
  {
    id: 'gk_cont_16',
    question: 'What does "kWh" (kilowatt-hour) on a home or factory electricity bill measure?',
    options: ['Electrical energy consumed over time', 'Instantaneous voltage spike', 'Wire thickness in mm', 'Power factor angle'],
    explanation: '1 kWh equals using 1,000 watts of power continuously for 1 hour (3.6 megajoules of energy).',
    category: 'General Knowledge'
  }
];

/**
 * Continuous AI & Technology Awareness Bank for all tracks (Intermediate, Degree, MBA, Diploma, General).
 */
export const CONTINUOUS_AI_TECH_BANK: ExtensionRawMCQ[] = [
  {
    id: 'ai_cont_1',
    question: 'In machine learning, why is a dataset split into separate Training and Test sets before reporting model accuracy?',
    options: [
      'To measure how well the model generalizes to unseen data instead of memorizing training examples (overfitting)',
      'To delete half of the customer records permanently',
      'To double hardware CPU clock speed',
      'Because computers cannot read more than 100 rows'
    ],
    explanation: 'Evaluating on held-out test data reveals overfitting when a model scores high on training data yet fails on new inputs.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_2',
    question: 'What is "phishing" in everyday cybersecurity awareness?',
    options: [
      'Deceptive emails, SMS, or lookalike login pages trying to trick people into revealing passwords, OTPs, or bank details',
      'Compressing large PDF files into ZIP archives',
      'Updating antivirus definitions automatically',
      'Backing up photos to an encrypted drive'
    ],
    explanation: 'Phishing relies on urgency or spoofed sender links; always verify the exact domain and never share OTPs.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_3',
    question: 'What does "Edge AI" mean in modern smart cameras, factory sensors, and IoT devices?',
    options: [
      'Running AI inference locally on the device/microcontroller for low latency and privacy without sending every frame to the cloud',
      'Printing AI summaries on paper borders',
      'Storing passwords in browser bookmarks',
      'Connecting monitors with longer HDMI cables'
    ],
    explanation: 'Edge AI processes sensor or vision data right on the local hardware, cutting bandwidth cost and response delay.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_4',
    question: 'Why does "prompt specificity" (providing role, context, constraints, and desired output format) improve AI assistant responses?',
    options: [
      'Clear context narrows ambiguity so the model aligns output depth, tone, and structure to your exact task',
      'Longer prompts bypass internet bandwidth limits',
      'Models ignore everything except punctuation marks',
      'Adding random emojis guarantees mathematical proofs'
    ],
    explanation: 'Explicit constraints and examples guide probabilistic generation toward accurate, structured results.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_5',
    question: 'In industrial predictive maintenance, how do vibration and temperature sensors combined with AI save factory downtime?',
    options: [
      'They detect subtle bearing wear or overheating anomalies early so maintenance is scheduled before a sudden breakdown',
      'They paint factory walls automatically',
      'They turn off all safety relays during shifts',
      'They replace steel shafts with plastic'
    ],
    explanation: 'Predictive maintenance forecasts impending equipment failure from sensor trends rather than waiting for costly crashes.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_6',
    question: 'What is the main risk of pasting confidential company client lists or personal Aadhaar/PAN numbers into unapproved public AI chatbots?',
    options: [
      'Sensitive data may be logged, retained, or used outside organizational privacy and compliance controls',
      'The keyboard keys wear out faster',
      'The spreadsheet automatically converts to audio',
      'Public chatbots delete local hard drives'
    ],
    explanation: 'Always redact PII and follow institutional data-privacy policies before sharing prompts with external tools.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_7',
    question: 'In cloud computing, what is the practical advantage of automated versioned backups ("3-2-1 rule")?',
    options: [
      'Keeping multiple copies across separate media and an offsite/cloud location protects against accidental deletion, hardware failure, and ransomware',
      'It triples Wi-Fi download speed',
      'It removes the need for operating systems',
      'It converts JPG files into Excel sheets'
    ],
    explanation: '3 copies, 2 different media types, 1 offsite copy ensures rapid recovery from single-point failures.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_8',
    question: 'What does "Computer Vision" enable in automated quality inspection on manufacturing lines?',
    options: [
      'Cameras + trained vision models inspect products at high speed to flag surface cracks, missing parts, or label defects',
      'Monitors automatically turn off when operators blink',
      'Printers scan barcodes only once a week',
      'Routers block Wi-Fi signals'
    ],
    explanation: 'Vision inspection catches micro-defects consistently at line speeds beyond manual human fatigue limits.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_9',
    question: 'What is "Overfitting" in predictive modeling?',
    options: [
      'When a model memorizes noise in training examples so tightly that its accuracy drops sharply on real-world new inputs',
      'When a server rack is physically too tall for a room',
      'When a battery charges beyond 80%',
      'When a CSV file has column headers'
    ],
    explanation: 'Overfitted models lack generalization; regularization, simpler features, and cross-validation prevent it.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_10',
    question: 'Why does HTTPS (indicated by TLS encryption) matter when submitting forms or logging into portals on public Wi-Fi?',
    options: [
      'TLS encrypts traffic between your browser and the server so eavesdroppers on the same Wi-Fi cannot read passwords or tokens in plain text',
      'HTTPS doubles battery capacity',
      'HTTPS turns HTTP 404 errors into 200 OK',
      'HTTPS blocks all JavaScript from running'
    ],
    explanation: 'Transport Layer Security (TLS) guarantees confidentiality, integrity, and server identity verification.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_11',
    question: 'In generative AI tools, why should code or formulas generated by an LLM always be tested before deployment?',
    options: [
      'Generated code can contain subtle edge-case bugs, outdated APIs, or security vulnerabilities even when syntax looks clean',
      'Compilers refuse to run AI-written files unless printed',
      'Testing deletes syntax errors automatically without running',
      'LLMs cannot output Python or C keywords'
    ],
    explanation: 'Human code review, unit tests, and input validation remain essential whenever using AI coding assistants.',
    category: 'AI & Technology'
  },
  {
    id: 'ai_cont_12',
    question: 'What is "Digital Twin" technology used in smart factories, civil bridges, and power grids?',
    options: [
      'A live virtual software replica fed by real-time IoT sensor data to simulate performance, stress, and maintenance scenarios safely',
      'Buying two identical laptops for backup',
      'Mirroring a smartphone screen to a TV',
      'Duplicating customer invoices twice'
    ],
    explanation: 'Digital twins let engineers test "what-if" changes and detect faults virtually before touching physical assets.',
    category: 'AI & Technology'
  }
];

/**
 * Continuous Career & Industry Readiness Bank.
 */
export const CONTINUOUS_CAREER_BANK: ExtensionRawMCQ[] = [
  {
    id: 'car_cont_1',
    question: 'For Polytechnic Diploma and Engineering students, why is documenting hands-on lab builds and troubleshooting logs valuable during interviews?',
    options: [
      'Concrete build logs and failure-diagnosis stories prove practical shop-floor/lab competence beyond marks alone',
      'Interviewers never ask about practical skills',
      'Logs replace safety shoes in factories',
      'Documentation lowers practical exam marks'
    ],
    explanation: 'Employers hire technicians and junior engineers who can clearly explain how they diagnose, measure, and verify real systems.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_2',
    question: 'When a technical issue occurs in a team project, what should you bring when escalating the problem to a senior engineer or mentor?',
    options: [
      'Exact symptoms, what checks/measurements you already tried, and the specific blocker rather than just "it doesn’t work"',
      'Zero details and no error messages',
      'Blame another department immediately',
      'Wait until the final deadline day without mentioning it'
    ],
    explanation: 'Structured escalation saves everyone’s time and demonstrates ownership and analytical discipline.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_3',
    question: 'What is the purpose of an "Apprenticeship" (such as NATS in India) after a Diploma or Degree?',
    options: [
      'Structured paid on-the-job industrial training bridging classroom concepts with live plant, lab, or office workflows',
      'Repeating Class 10 board exams',
      'An unpaid permanent vacation',
      'Cancelling academic certificates'
    ],
    explanation: 'National Apprenticeship Training Scheme (NATS) placements build real industry experience and often lead to full-time offers.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_4',
    question: 'Why do modern employers evaluate "cross-functional communication" alongside technical/domain knowledge?',
    options: [
      'Engineers, analysts, and managers must translate technical findings clearly for clients, finance, and operations teams',
      'Cross-functional teams avoid writing reports',
      'Technical accuracy does not matter in industry',
      'Communication only applies to marketing roles'
    ],
    explanation: 'Explaining trade-offs, costs, and risks plainly to non-specialists multiplies the impact of technical work.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_5',
    question: 'In workplace safety culture across labs, clinics, and manufacturing plants, what is a "Near-Miss Report"?',
    options: [
      'Reporting an unplanned event that did not cause injury this time so the hazard is fixed before a serious accident happens',
      'Ignoring minor sparks or spills',
      'Arriving 5 minutes late to a shift',
      'Skipping PPE because a task takes 2 minutes'
    ],
    explanation: 'Proactive near-miss reporting eliminates root hazards before injuries occur.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_6',
    question: 'Which approach best prepares students for lateral-entry exams (e.g., ECET after Diploma) or campus placements?',
    options: [
      'Consistent weekly revision of core fundamentals paired with timed practice quizzes and error-log review',
      'Cramming all subjects only during the final 48 hours',
      'Skipping aptitude and reasoning practice',
      'Memorizing answers without reading explanations'
    ],
    explanation: 'Weekly spaced diagnostics expose weak topics early so steady improvement compounds across months.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_7',
    question: 'When updating a resume or LinkedIn profile for technical/management roles, what makes skills credible?',
    options: [
      'Pairing listed tools/skills with specific projects, deliverables, or certifications where you applied them',
      'Listing 50 buzzwords you have never used',
      'Using bright neon fonts and no dates',
      'Leaving out all project outcomes'
    ],
    explanation: 'Verified outcomes and concise project evidence give recruiters confidence during shortlisting.',
    category: 'Career & Industry'
  },
  {
    id: 'car_cont_8',
    question: 'Why is lifelong weekly upskilling essential across Intermediate, Diploma, Degree, and MBA tracks?',
    options: [
      'Tools, regulations, and AI workflows evolve continuously, rewarding professionals who refresh both fundamentals and emerging tools',
      'Once a single degree finishes, industry technology stops changing forever',
      'Weekly learning prevents completing projects',
      'Fundamentals become useless as soon as AI arrives'
    ],
    explanation: 'Strong core fundamentals combined with continuous weekly adaptation keep careers resilient.',
    category: 'Career & Industry'
  }
];
