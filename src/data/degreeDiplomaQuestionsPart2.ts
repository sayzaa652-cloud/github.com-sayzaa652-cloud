import { DomainQuestionBankKey } from './degreeDiplomaCatalog';
import { RawMCQ } from './degreeDiplomaQuestionsPart1';

export const DOMAIN_BANKS_PART2: Partial<Record<DomainQuestionBankKey, RawMCQ[]>> = {
  // ---------------------------------------------------------------------------
  // G. MEDICAL, NURSING, PHARMACY & ALLIED HEALTH
  // ---------------------------------------------------------------------------
  medical_clinical_core: [
    {
      id: 'med_c1',
      topic: 'Cardiovascular Physiology',
      question: 'Which chamber of the human heart pumps oxygenated blood directly out through the aorta to the entire body?',
      options: ['Left ventricle', 'Right atrium', 'Right ventricle', 'Left atrium'],
      explanation: 'The thick muscular left ventricle generates systemic pressure to push oxygenated blood through the aortic valve.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c2',
      topic: 'Renal Physiology',
      question: 'What is the functional microscopic filtration unit inside each human kidney?',
      options: ['Nephron', 'Alveolus', 'Neuron', 'Hepatocyte'],
      explanation: 'About one million nephrons per kidney filter blood plasma, reabsorb needed water/nutrients, and excrete urea.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c3',
      topic: 'Endocrine Homeostasis',
      question: 'After a carbohydrate-rich meal, which pancreatic hormone lowers elevated blood glucose by helping cells absorb glucose?',
      options: ['Insulin', 'Glucagon', 'Adrenaline', 'Melatonin'],
      explanation: 'Beta cells release insulin to promote glucose uptake into muscle and fat cells and glycogen storage in the liver.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c4',
      topic: 'Respiratory Gas Exchange',
      question: 'Where does oxygen diffuse from inhaled air into pulmonary capillary blood inside the lungs?',
      options: ['Alveoli', 'Trachea rings', 'Nasal septum', 'Pleural cavity'],
      explanation: 'Thin-walled alveoli surrounded by dense capillaries provide huge moist surface area for gas diffusion.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c5',
      topic: 'Acid-Base & pH',
      question: 'What is the normal tightly regulated pH range of healthy human arterial blood?',
      options: ['7.35 to 7.45', '5.00 to 5.50', '9.20 to 9.80', '2.00 to 3.00'],
      explanation: 'Blood pH stays slightly alkaline (7.35–7.45) via bicarbonate buffering, lungs (CO₂), and kidneys.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c6',
      topic: 'Dental & Oral Chemistry',
      question: 'Tooth enamel (hydroxyapatite) begins dissolving when mouth bacteria turn sugars into acid, dropping plaque pH below roughly:',
      options: ['5.5', '10.0', '8.5', '12.0'],
      explanation: 'Below the critical pH ~5.5, enamel minerals demineralize faster than saliva can remineralize them.',
      difficulty: 'Introductory'
    },
    {
      id: 'med_c7',
      topic: 'Immunology & Blood',
      question: 'Which blood component forms a mesh plug with fibrin to stop bleeding after a skin cut?',
      options: ['Platelets (Thrombocytes)', 'Red blood cells', 'Basophils', 'Antibodies alone'],
      explanation: 'Platelets adhere to injured vessel walls and trigger the clotting cascade to seal wounds.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c8',
      topic: 'Zoonotic & One Health',
      question: 'In veterinary and public health, why is immediate wound washing and post-exposure rabies vaccination urgent after a stray animal bite?',
      options: [
        'Rabies virus travels along nerves to the brain and becomes virtually 100% fatal once clinical symptoms start, yet vaccine prevents it beforehand',
        'Antibiotic ointment alone kills rabies instantaneously',
        'Rabies only affects birds',
        'Washing wounds closes arteries permanently'
      ],
      explanation: 'Prompt soap-water scrubbing plus post-exposure prophylaxis blocks the virus before it reaches the central nervous system.',
      difficulty: 'Applied'
    },
    {
      id: 'med_c9',
      topic: 'Digestive Physiology',
      question: 'Why does human digestion require chewing food and bile salts from the liver/gallbladder?',
      options: [
        'Chewing boosts surface area for enzymes while bile emulsifies large fat droplets into tiny micelles for lipase action',
        'Bile turns proteins into bone',
        'Stomach acid digests only metal',
        'Chewing sterilizes every bacterium'
      ],
      explanation: 'Mechanical breakdown and bile emulsification speed up enzymatic hydrolysis and intestinal absorption.',
      difficulty: 'Foundation'
    },
    {
      id: 'med_c10',
      topic: 'Clinical Ethics',
      question: 'Before performing any non-emergency medical or dental procedure on a conscious adult patient, what is ethically and legally essential?',
      options: [
        'Explaining risks, benefits, and alternatives clearly to obtain informed consent',
        'Performing the procedure secretly to save time',
        'Discussing the patient’s diagnosis on public social media',
        'Skipping hygiene steps'
      ],
      explanation: 'Respecting patient autonomy through clear informed consent is fundamental to medical professionalism.',
      difficulty: 'Introductory'
    }
  ],

  nursing_care: [
    {
      id: 'nrs_1',
      topic: 'Vital Signs',
      question: 'What is the typical normal resting heart rate range for a healthy adult?',
      options: ['60 to 100 beats per minute', '15 to 25 beats per minute', '150 to 190 beats per minute', '5 to 10 beats per minute'],
      explanation: 'Normal adult resting pulse ranges from 60 to 100 bpm; <60 is bradycardia and >100 is tachycardia.',
      difficulty: 'Foundation'
    },
    {
      id: 'nrs_2',
      topic: 'Dosage Math',
      question: 'A doctor prescribes 500 mg of an oral medicine. Available tablets are 250 mg each. How many tablets should be given?',
      options: ['2 tablets', '0.5 tablet', '4 tablets', '5 tablets'],
      explanation: 'Required dose / Strength per tablet = 500 / 250 = 2 tablets.',
      difficulty: 'Foundation'
    },
    {
      id: 'nrs_3',
      topic: 'Infection Control',
      question: 'What is the single most effective daily measure healthcare staff take to prevent hospital-acquired infections between patients?',
      options: [
        'Proper hand hygiene (soap-water washing or alcohol hand rub) before and after every patient contact',
        'Wearing the same unwashed gloves across all wards',
        'Leaving windows shut permanently',
        'Checking pulse only through sweaters'
      ],
      explanation: 'WHO’s 5 Moments of Hand Hygiene prevents cross-transmission of ward pathogens.',
      difficulty: 'Foundation'
    },
    {
      id: 'nrs_4',
      topic: 'Medication Safety',
      question: 'What do the "5 Rights" of safe medication administration require checking before giving any medicine?',
      options: [
        'Right patient, right drug, right dose, right route, and right time',
        'Right bed color, right blanket, right curtain, right floor, right clock',
        'Right speed, right price, right brand, right flavor, right box',
        'Right room number only without checking patient name'
      ],
      explanation: 'Verifying all five parameters plus documentation prevents dangerous medication errors.',
      difficulty: 'Introductory'
    },
    {
      id: 'nrs_5',
      topic: 'Oxygenation Monitoring',
      question: 'On a fingertip pulse oximeter, what SpO₂ percentage reading is typically considered normal for a healthy person breathing room air?',
      options: ['95% to 100%', '60% to 70%', '30% to 40%', '10% to 20%'],
      explanation: 'Healthy hemoglobin oxygen saturation stays at 95–100%; readings below ~92% call for prompt clinical evaluation.',
      difficulty: 'Introductory'
    },
    {
      id: 'nrs_6',
      topic: 'Liquid Dosage Math',
      question: 'A syrup label reads "100 mg per 5 mL." How many milliliters deliver a prescribed 150 mg dose?',
      options: ['7.5 mL', '15 mL', '5 mL', '3 mL'],
      explanation: '100 mg : 5 mL = 20 mg/mL. For 150 mg: 150 / 20 = 7.5 mL.',
      difficulty: 'Foundation'
    },
    {
      id: 'nrs_7',
      topic: 'Blood Pressure Vitals',
      question: 'In a blood pressure reading of 120/80 mmHg, what does 120 mmHg (systolic pressure) measure?',
      options: [
        'Peak arterial pressure when the heart ventricles contract and pump blood',
        'Lowest pressure when the heart rests',
        'Body temperature in Fahrenheit',
        'Daily water intake'
      ],
      explanation: 'Systolic (top number) reflects ventricular contraction pressure; diastolic (bottom) reflects resting arterial pressure.',
      difficulty: 'Foundation'
    },
    {
      id: 'nrs_8',
      topic: 'Patient Communication',
      question: 'Why does the SBAR framework (Situation, Background, Assessment, Recommendation) improve nurse-doctor handovers?',
      options: [
        'It organizes urgent clinical details concisely so critical changes are not buried or missed',
        'It replaces patient vital-sign charts completely',
        'It delays calls until morning',
        'It uses secret codes unknown to nurses'
      ],
      explanation: 'Standardized SBAR communication cuts handover misunderstandings in high-stress clinical wards.',
      difficulty: 'Applied'
    },
    {
      id: 'nrs_9',
      topic: 'Sharps Safety',
      question: 'After giving an injection, why should a nurse NEVER recap a used needle with two hands before discarding?',
      options: [
        'Recapping frequently causes accidental needle-stick injuries and bloodborne pathogen exposure',
        'The plastic cap melts immediately',
        'Uncapped needles cost less',
        'The syringe disappears'
      ],
      explanation: 'Used needles go directly into puncture-proof sharps containers without two-handed recapping.',
      difficulty: 'Introductory'
    },
    {
      id: 'nrs_10',
      topic: 'Fluid & Dehydration',
      question: 'Which simple clinical sign commonly alerts a nurse to dehydration in an elderly or febrile patient?',
      options: [
        'Dry mucous membranes, dark concentrated urine, and fast pulse with dizziness on standing',
        'Clear frequent urine every hour',
        'Sudden height increase',
        'Bright green fingernails'
      ],
      explanation: 'Reduced fluid volume lowers urine output, dries mucosa, and triggers compensatory tachycardia.',
      difficulty: 'Applied'
    }
  ],

  pharmacy_core: [
    {
      id: 'phr_1',
      topic: 'Pharmaceutical Math',
      question: 'How many grams of sodium chloride (NaCl) are required to prepare 500 mL of a 0.9% w/v normal saline solution?',
      options: ['4.5 grams', '9.0 grams', '0.45 grams', '45 grams'],
      explanation: '0.9% w/v means 0.9 g per 100 mL. For 500 mL (5 × 100 mL): 0.9 × 5 = 4.5 g.',
      difficulty: 'Foundation'
    },
    {
      id: 'phr_2',
      topic: 'Pharmacology ADME',
      question: 'In pharmacokinetics, what do the letters A-D-M-E stand for?',
      options: [
        'Absorption, Distribution, Metabolism, Excretion',
        'Action, Dosage, Mixing, Eating',
        'Antibody, Disease, Medicine, Energy',
        'Acid, Dilution, Mass, Evaporation'
      ],
      explanation: 'ADME describes how a drug enters the bloodstream, reaches tissues, gets chemically altered (mainly liver), and leaves the body (mainly kidneys).',
      difficulty: 'Introductory'
    },
    {
      id: 'phr_3',
      topic: 'Routes of Administration',
      question: 'Why does an Intravenous (IV) medicine act far faster than a swallowed oral tablet?',
      options: [
        'IV places drug straight into systemic blood at 100% bioavailability, bypassing gut dissolution and liver first-pass metabolism',
        'Swallowed tablets go directly into lungs',
        'IV syringes warm medicines to 100°C',
        'Oral tablets never reach blood'
      ],
      explanation: 'Oral drugs must dissolve, cross intestinal walls, and pass through the liver before reaching general circulation.',
      difficulty: 'Introductory'
    },
    {
      id: 'phr_4',
      topic: 'Dosage Form Design',
      question: 'Why should an "enteric-coated" tablet NEVER be crushed before swallowing?',
      options: [
        'The coating protects the medicine from stomach acid (or shields the stomach) until it reaches the small intestine',
        'Crushing turns aspirin into sugar',
        'Coated tablets contain tiny batteries',
        'Intestines cannot absorb small powders'
      ],
      explanation: 'Breaking enteric or extended-release coatings destroys delayed release and can cause stomach irritation or dose dumping.',
      difficulty: 'Applied'
    },
    {
      id: 'phr_5',
      topic: 'Unit Conversions',
      question: 'A pediatric dose requires 0.25 grams of an antibiotic. How many milligrams (mg) is this?',
      options: ['250 mg', '25 mg', '2,500 mg', '2.5 mg'],
      explanation: '1 gram = 1,000 mg, so 0.25 × 1,000 = 250 mg.',
      difficulty: 'Foundation'
    },
    {
      id: 'phr_6',
      topic: 'Receptor Pharmacology',
      question: 'In drug action, what is the difference between a receptor Agonist and an Antagonist?',
      options: [
        'An agonist binds and activates the receptor response; an antagonist binds and blocks the receptor from activating',
        'An agonist stops all kidneys permanently',
        'An antagonist doubles liver enzyme speed',
        'Both are inactive starch fillers'
      ],
      explanation: 'Agonists mimic natural signaling molecules while antagonists occupy the binding site to block over-activation.',
      difficulty: 'Introductory'
    },
    {
      id: 'phr_7',
      topic: 'Drug Chemistry & Solubility',
      question: 'A carboxylic acid functional group (-COOH) inside a drug molecule tends to make it behave as a:',
      options: ['Weak organic acid', 'Strong metallic base', 'Inert noble gas', 'Saturated alkane'],
      explanation: '-COOH groups can donate H⁺ ions in aqueous solution, influencing drug ionization and absorption.',
      difficulty: 'Foundation'
    },
    {
      id: 'phr_8',
      topic: 'Antibiotic Stewardship',
      question: 'Why do pharmacists advise patients to complete the full prescribed course of antibiotics even if fever stops after 2 days?',
      options: [
        'Stopping early leaves tougher surviving bacteria alive, driving drug-resistant infections and relapse',
        'Leftover pills explode in bottles',
        'Fever returns only because pills taste bitter',
        'Antibiotics work only on day 7'
      ],
      explanation: 'Sub-therapeutic duration selects for resistant bacteria while symptomatic relief occurs before complete eradication.',
      difficulty: 'Foundation'
    },
    {
      id: 'phr_9',
      topic: 'Cold-Chain Storage',
      question: 'Why must vaccines and insulin vials usually be stored at 2°C–8°C (and never frozen solid)?',
      options: [
        'Heat degrades protein structure and freezing cracks or denatures delicate biological emulsions',
        'Cold air adds extra milligrams',
        'Warm bottles change plastic color to red',
        'Insulin freezes into rock candy beneficially'
      ],
      explanation: 'Biological macromolecules require strict cold-chain stability without freeze-thaw damage.',
      difficulty: 'Introductory'
    },
    {
      id: 'phr_10',
      topic: 'Drug Interactions',
      question: 'Why shouldn’t iron supplements and calcium/antacid tablets be swallowed at the exact same minute?',
      options: [
        'Calcium and antacids reduce stomach acidity and bind iron in the gut, blocking iron absorption',
        'They combine to form pure copper',
        'Calcium turns blood green',
        'Iron stops heartbeat'
      ],
      explanation: 'Spacing doses ~2 hours apart prevents mineral chelation and pH-driven malabsorption.',
      difficulty: 'Applied'
    }
  ],

  allied_lab_imaging: [
    {
      id: 'ah_li1',
      topic: 'Blood Banking & ABO',
      question: 'A patient with Blood Group O Negative has which antigens on their red blood cells?',
      options: [
        'Neither A, B, nor Rh(D) antigens — making O Negative red cells safe for emergency universal RBC transfusion',
        'Both A and B antigens',
        'Rh(D) antigen only',
        'Platelet antigens only'
      ],
      explanation: 'Lacking A, B, and Rh(D) surface antigens prevents recipient antibodies from attacking transfused O⁻ RBCs.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_li2',
      topic: 'Lab Sample Integrity',
      question: 'Why must a phlebotomist gently invert an EDTA blood tube rather than shaking it vigorously?',
      options: [
        'Vigorous shaking ruptures red blood cells (hemolysis), releasing potassium/hemoglobin and ruining test results',
        'Shaking freezes serum',
        'EDTA turns blood into glucose',
        'Inversion removes white blood cells'
      ],
      explanation: 'Gentle 6–8 inversions mix anticoagulant cleanly without mechanically tearing RBC membranes.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_li3',
      topic: 'Biomedical Waste',
      question: 'According to standard Indian Biomedical Waste Management rules, where do blood-soaked bandages and anatomical waste go?',
      options: [
        'Yellow infectious waste bag',
        'Black general dry-paper bin',
        'Blue glass recycling bin',
        'Kitchen food compost'
      ],
      explanation: 'Yellow = infectious/anatomical dressings; Red = contaminated plastics/tubing; White = sharps; Blue = glassware.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_li4',
      topic: 'Lab Centrifugation',
      question: 'Before starting a laboratory centrifuge holding 3 sample tubes, what must the technologist always do?',
      options: [
        'Place a water-filled balance tube opposite any unpaired tube so weight is symmetrically balanced across the rotor',
        'Leave the lid open while spinning',
        'Spin all tubes grouped on one side',
        'Boil samples first'
      ],
      explanation: 'Imbalanced loads cause severe vibration, rotor damage, and broken sample tubes.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_li5',
      topic: 'Microscopy',
      question: 'If a microscope uses a 10× eyepiece and a 40× objective lens, what is the total magnification?',
      options: ['400×', '50×', '4×', '140×'],
      explanation: 'Total magnification = Eyepiece × Objective = 10 × 40 = 400×.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_li6',
      topic: 'Radiation Physics',
      question: 'Why do bright dense bones appear white on a diagnostic X-ray image while air-filled lungs appear dark?',
      options: [
        'Calcium-rich dense bone absorbs more X-ray photons, whereas low-density air lets X-rays pass straight to the detector',
        'Bones emit green glow naturally',
        'Lungs reflect magnetic waves like mirrors',
        'X-rays bounce off plastic clothes only'
      ],
      explanation: 'Differential X-ray attenuation creates grayscale contrast between bone, soft tissue, and air.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_li7',
      topic: 'ALARA Radiation Safety',
      question: 'By the Inverse-Square Law, if a radiographer steps from 1 meter away to 2 meters away from an X-ray source, radiation intensity becomes:',
      options: [
        'One-fourth (1/4) as intense',
        'Half (1/2) as intense',
        'Four times stronger',
        'Unchanged'
      ],
      explanation: 'Intensity varies as 1/d²; doubling distance (2×) cuts exposure to 1/2² = 1/4 (Time, Distance, Shielding).',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_li8',
      topic: 'MRI Safety',
      question: 'Why are metallic oxygen cylinders, scissors, and watches strictly prohibited inside an MRI scanner room?',
      options: [
        'MRI’s powerful constant magnetic field pulls ferromagnetic metal violently toward the bore like a projectile',
        'Metal blocks X-rays in MRI',
        'MRI machines run on 9V batteries',
        'Watches melt from ultrasound heat'
      ],
      explanation: 'Strong superconducting magnets (1.5–3 Tesla) stay active 24/7 and attract ferromagnetic objects dangerously.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_li9',
      topic: 'Ultrasound Physics',
      question: 'Which medical imaging modality uses harmless high-frequency sound waves (not ionizing radiation) and is safe during pregnancy?',
      options: ['Ultrasound (Sonography)', 'CT Scan', 'Conventional X-ray', 'PET-CT'],
      explanation: 'Ultrasound relies on acoustic echoes rather than ionizing X-rays or gamma rays.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_li10',
      topic: 'Anatomical Planes',
      question: 'Which anatomical plane divides the human body into FRONT (anterior) and BACK (posterior) halves?',
      options: [
        'Coronal (Frontal) plane',
        'Sagittal plane',
        'Transverse (Axial) plane',
        'Horizontal floor plane'
      ],
      explanation: 'Coronal divides front/back; Sagittal divides left/right; Transverse/Axial divides top/bottom slices.',
      difficulty: 'Introductory'
    }
  ],

  allied_rehab_physio_optom: [
    {
      id: 'ah_rp1',
      topic: 'Joint Anatomy',
      question: 'In musculoskeletal anatomy, what tissue connects BONE to BONE to stabilize a joint (such as the ACL in the knee)?',
      options: ['Ligament', 'Tendon', 'Cartilage enzyme', 'Neuron'],
      explanation: 'Ligaments join bone to bone for joint stability; Tendons attach muscle to bone to transmit pull.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp2',
      topic: 'Biomechanics & Posture',
      question: 'Why does lifting a 10 kg box with straight legs and a bent lower back strain lumbar discs far more than squatting with knees bent?',
      options: [
        'Leaning forward increases the horizontal lever arm from box to spine, multiplying spinal torque dramatically',
        'Bending knees cuts the box’s mass in half',
        'Back muscles disappear when standing',
        'Gravity disappears near the floor'
      ],
      explanation: 'Keeping loads close to the body’s center of gravity slashes the moment arm and spinal compression.',
      difficulty: 'Applied'
    },
    {
      id: 'ah_rp3',
      topic: 'Joint Movements',
      question: 'Straightening your bent knee out in front of you increases the angle at the knee joint. This motion is called:',
      options: ['Extension', 'Flexion', 'Abduction', 'Pronation'],
      explanation: 'Decreasing joint angle is flexion; increasing joint angle back toward straight is extension.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_rp4',
      topic: 'Occupational Therapy',
      question: 'What does "ADLs" stand for when an Occupational Therapist plans stroke or hand-injury rehabilitation?',
      options: [
        'Activities of Daily Living (such as bathing, dressing, eating, and grooming)',
        'Advanced Diagnostic Lasers',
        'Acute Drug Levels',
        'Annual Dental Limits'
      ],
      explanation: 'OT focuses on restoring independence in meaningful daily self-care, work, and leisure tasks.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_rp5',
      topic: 'Optometry Optics',
      question: 'In myopia (nearsightedness), distant objects blur because light focuses slightly in front of the retina. Which lens corrects it?',
      options: [
        'Concave (diverging, minus power) lens',
        'Convex (converging, plus power) lens',
        'Flat window glass',
        'Opaque mirror'
      ],
      explanation: 'A diverging concave lens spreads rays slightly so the eye’s lens places the image back cleanly onto the retina.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp6',
      topic: 'Optometry Power Math',
      question: 'A spectacle lens has a focal length of +0.5 meters. What is its optical power in Diopters (D)?',
      options: ['+2.0 D', '+0.5 D', '-2.0 D', '+5.0 D'],
      explanation: 'Optical Power P = 1 / f(in meters) = 1 / 0.5 = +2.0 Diopters.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp7',
      topic: 'Eye Anatomy',
      question: 'Which light-sensitive layer at the back of the eye converts optical images into nerve signals via rods and cones?',
      options: ['Retina', 'Cornea', 'Iris', 'Sclera'],
      explanation: 'Rods (dim-light vision) and Cones (color/sharp detail) sit in the retina and signal along the optic nerve.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp8',
      topic: 'Audiology Physics',
      question: 'Sound frequency measured in Hertz (Hz) corresponds to perceived ____, while amplitude measured in decibels (dB) corresponds to ____:',
      options: [
        'Pitch (high/low); Loudness (quiet/loud)',
        'Loudness; Color',
        'Speed; Temperature',
        'Mass; Pitch'
      ],
      explanation: 'Higher Hz produces higher pitch; higher dB reflects greater acoustic pressure amplitude (loudness).',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp9',
      topic: 'Hearing Conservation',
      question: 'Where do microscopic hair cells convert fluid vibrations into auditory nerve signals inside the inner ear?',
      options: ['Cochlea', 'Earwax canal', 'Uvula', 'Trachea'],
      explanation: 'Outer ear funnels sound -> eardrum & ossicles amplify mechanically -> inner ear cochlea transduces hair-cell signals.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_rp10',
      topic: 'Neurorehabilitation',
      question: 'Why does repetitive guided task practice help stroke patients regain movement weeks after injury?',
      options: [
        'Neuroplasticity allows surviving brain pathways to reorganize and form new functional connections',
        'Dead bones turn into nerves overnight',
        'Muscles grow inside the lungs',
        'Blood stops flowing to the brain'
      ],
      explanation: 'Task-specific repetition drives cortical rewiring (neuroplasticity).',
      difficulty: 'Introductory'
    }
  ],

  allied_critical_nutrition_informatics: [
    {
      id: 'ah_cn1',
      topic: 'OT & Sterilization',
      question: 'How does an autoclave achieve complete sterilization of metal surgical instruments (including bacterial spores)?',
      options: [
        'Pressurized saturated steam at 121°C (about 15 psi) for 15–20 minutes',
        'Rinsing quickly under cold tap water',
        'Wiping gently with dry cotton cloth',
        'Freezing instruments at 0°C'
      ],
      explanation: 'Moist heat under pressure penetrates wrappers and coagulates microbial proteins and resistant spores.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_cn2',
      topic: 'Emergency Triage',
      question: 'In emergency trauma care’s "ABCDE" primary assessment, what do A, B, and C stand for in strict priority order?',
      options: [
        'Airway (with spine protection), Breathing, Circulation (with bleeding control)',
        'Ankle, Blood group, Calories',
        'Address, Billing, Consent',
        'Allergy, Breakfast, Discharge'
      ],
      explanation: 'An obstructed airway kills fastest, followed by failed breathing, then circulatory shock.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_cn3',
      topic: 'Cardiac Care',
      question: 'In a normal ECG waveform, which tall central spike represents ventricular depolarization (pumping contraction)?',
      options: ['QRS complex', 'P wave', 'T wave', 'U wave'],
      explanation: 'P wave = atrial depolarization; QRS complex = ventricular depolarization; T wave = ventricular repolarization.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_cn4',
      topic: 'Cardiac Output Math',
      question: 'If a resting patient has Heart Rate = 70 bpm and Stroke Volume = 70 mL/beat, what is Cardiac Output?',
      options: ['4.9 Liters/min (4,900 mL/min)', '140 mL/min', '1.0 Liter/min', '49 Liters/min'],
      explanation: 'Cardiac Output = HR × SV = 70 × 70 = 4,900 mL/min = 4.9 L/min.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_cn5',
      topic: 'Respiratory Mechanics',
      question: 'According to Boyle’s Law, when the diaphragm contracts and moves downward during inhalation, lung volume ____ and air pressure inside ____:',
      options: [
        'Increases; drops slightly below atmospheric pressure so air flows inward',
        'Decreases; triples above atmospheric pressure',
        'Stays constant; becomes zero',
        'Freezes; blocks oxygen'
      ],
      explanation: 'Larger chest cavity volume lowers intra-thoracic pressure below outside air, drawing breath in passively.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_cn6',
      topic: 'Dialysis Principles',
      question: 'During hemodialysis, how do excess urea and waste molecules leave the patient’s blood across the artificial dialyzer membrane?',
      options: [
        'By diffusion down a concentration gradient from blood into clean dialysate fluid',
        'By boiling blood to 100°C',
        'By injecting plastic beads into arteries',
        'By white blood cells eating urea crystals'
      ],
      explanation: 'Small solutes diffuse across semipermeable hollow fibers from high concentration (blood) toward zero/low concentration (dialysate).',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_cn7',
      topic: 'Nutrition & Calories',
      question: 'A snack contains 20 g carbohydrate, 5 g protein, and 10 g fat. Roughly how many kilocalories (kcal) does it provide? (4-4-9 rule)',
      options: ['190 kcal', '140 kcal', '315 kcal', '95 kcal'],
      explanation: 'Carbs: 20×4=80; Protein: 5×4=20; Fat: 10×9=90. Total = 80 + 20 + 90 = 190 kcal.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_cn8',
      topic: 'Vitamins & Deficiencies',
      question: 'Which micronutrient deficiency causes Iron-deficiency anemia, while Vitamin C deficiency leads to scurvy/bleeding gums?',
      options: [
        'Iron (needed for hemoglobin oxygen transport)',
        'Sodium chloride',
        'Vitamin K alone',
        'Pure dietary fiber'
      ],
      explanation: 'Iron sits at the core of hemoglobin; Vitamin C supports collagen integrity and aids plant-iron absorption.',
      difficulty: 'Foundation'
    },
    {
      id: 'ah_cn9',
      topic: 'Health Informatics Privacy',
      question: 'Why must a hospital analyst remove patient names, Aadhaar/phone numbers, and addresses before sharing a research dataset?',
      options: [
        'De-identification protects patient privacy and confidentiality while preserving useful clinical patterns',
        'Computers cannot compute averages if names exist',
        'Removing names lowers blood pressure',
        'Privacy laws apply only to paper charts'
      ],
      explanation: 'De-identifying Electronic Health Records protects sensitive personal health data legally and ethically.',
      difficulty: 'Introductory'
    },
    {
      id: 'ah_cn10',
      topic: 'Anaesthesia Monitoring',
      question: 'In an operating theatre, what does continuous Capnography (ETCO₂) confirm immediately after placing an airway breathing tube?',
      options: [
        'That the tube is properly inside the trachea/lungs (exhaling CO₂) rather than the stomach',
        'The patient’s blood cholesterol level',
        'The room wall paint thickness',
        'Whether surgical tools were counted'
      ],
      explanation: 'Detecting exhaled carbon dioxide waveform confirms correct tracheal ventilation.',
      difficulty: 'Introductory'
    }
  ],

  // ---------------------------------------------------------------------------
  // H. DIPLOMA COURSES (ACCESSIBLE SCHOOL-LEVEL + PRACTICAL TECHNICAL)
  // ---------------------------------------------------------------------------
  diploma_computing_ai: [
    {
      id: 'dip_c1',
      topic: 'Computer Hardware',
      question: 'Which component acts as the computer’s temporary high-speed workspace for currently open apps and clears when shut down?',
      options: ['RAM (Random Access Memory)', 'SSD Hard Drive', 'Optical Mouse', 'Power Cable'],
      explanation: 'RAM holds active running software temporarily; SSD stores files long-term even when powered off.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c2',
      topic: 'Binary Basics',
      question: 'How many bits make 1 Byte?',
      options: ['8 bits', '4 bits', '10 bits', '16 bits'],
      explanation: '1 Byte = 8 bits, sufficient to encode one standard ASCII character or values 0–255.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c3',
      topic: 'Binary Conversion',
      question: 'What is the decimal value of binary `0111`?',
      options: ['7', '6', '11', '8'],
      explanation: '0×8 + 1×4 + 1×2 + 1×1 = 4 + 2 + 1 = 7.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c4',
      topic: 'Flowcharts',
      question: 'In a standard program flowchart, which shape is traditionally used to represent a Yes/No decision condition?',
      options: ['Diamond shape', 'Circle', 'Thin arrow line only', 'Cylinder'],
      explanation: 'Rectangles show process steps, ovals show Start/Stop, and diamonds show branching decisions.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_c5',
      topic: 'Logic Gates',
      question: 'A digital NOT gate receives `1` as input. What is its output?',
      options: ['0', '1', '2', '10'],
      explanation: 'A NOT gate (inverter) flips 1 to 0 and 0 to 1.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c6',
      topic: 'Control Flow Tracing',
      question: 'Look at this rule: `if marks >= 35: status = "Pass" else: status = "Retry"`. If marks = 35, what is `status`?',
      options: ['Pass', 'Retry', 'Error', '35'],
      explanation: 'Because `>=` means greater than OR equal to 35, marks = 35 evaluates to True -> "Pass".',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c7',
      topic: 'Web Page Structure',
      question: 'Which language creates headings, paragraphs, links, and forms on a basic web page?',
      options: ['HTML', 'USB', 'BIOS', 'JPEG'],
      explanation: 'HTML (HyperText Markup Language) defines page elements, while CSS styles colors and spacing.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c8',
      topic: 'Cyber Safety',
      question: 'Which password is strongest against automated guessing attacks?',
      options: [
        'GreenMango#River47',
        '12345678',
        'password',
        '2006'
      ],
      explanation: 'Long passphrases mixing upper/lowercase words, numbers, and symbols resist brute-force and dictionary guessing.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c9',
      topic: 'File Formats',
      question: 'You export a student attendance table so Excel, Google Sheets, and Python can all open rows easily. Which lightweight text format works best?',
      options: ['.csv (Comma-Separated Values)', '.mp3', '.png', '.exe'],
      explanation: 'CSV stores plain tabular rows separated by commas universally across spreadsheets and code.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_c10',
      topic: 'Networking Basics',
      question: 'What does a Wi-Fi router do in a small office or home network?',
      options: [
        'Connects local devices together and routes internet traffic between them and your ISP',
        'Prints paper PDFs inside RAM',
        'Cools the monitor screen',
        'Generates electricity from Wi-Fi'
      ],
      explanation: 'Routers assign local IP addresses and direct data packets to and from the internet.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c11',
      topic: 'AI Data Quality',
      question: 'You want an AI photo app to tell cats apart from dogs, yet 40% of your "Cat" training photos accidentally show dogs. What happens?',
      options: [
        'The AI learns wrong patterns and makes many misclassifications ("Garbage In, Garbage Out")',
        'The AI fixes all camera lenses physically',
        'Accuracy reaches 100% faster',
        'Photos delete themselves safely'
      ],
      explanation: 'Machine learning models depend directly on accurate, clean, unbiased labeled examples.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_c12',
      topic: 'AI Evaluation',
      question: 'An AI attendance scanner tested on 100 students identifies 92 correctly. What is its accuracy?',
      options: ['92%', '8%', '9.2%', '100%'],
      explanation: 'Accuracy = Correct predictions / Total predictions = 92 / 100 = 92%.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c13',
      topic: 'AI Responsibility',
      question: 'If an AI study assistant writes an answer with a confident tone, what should a responsible student still do before using it?',
      options: [
        'Verify facts and numbers against trusted textbooks or calculations because AI can occasionally make mistakes',
        'Copy blindly without reading',
        'Assume every confident sentence is verified law',
        'Delete all calculators'
      ],
      explanation: 'Human verification prevents relying on plausible-sounding factual errors ("hallucinations").',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c14',
      topic: 'Troubleshooting',
      question: 'A desktop computer refuses to turn ON at all (no fans, no LEDs). What is the sensible first hardware check?',
      options: [
        'Check wall power outlet, power cable seating, and PSU switch safely',
        'Reinstall the web browser immediately',
        'Replace the mouse pad',
        'Change desktop wallpaper color'
      ],
      explanation: 'Basic troubleshooting starts from power source and physical cables before assuming internal failure.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_c15',
      topic: 'Loops & Counting',
      question: 'A counter starts at `count = 10`. A loop subtracts `2` three times. What is the final value of `count`?',
      options: ['4', '6', '8', '2'],
      explanation: '10 - 2 = 8 -> 8 - 2 = 6 -> 6 - 2 = 4.',
      difficulty: 'Foundation'
    }
  ],

  diploma_ece_eee: [
    {
      id: 'dip_ee1',
      topic: 'Ohm’s Law',
      question: 'A 12 V scooter battery powers a headlamp filament of resistance 3 Ω. How much current flows?',
      options: ['4 A', '36 A', '0.25 A', '9 A'],
      explanation: 'By Ohm’s Law: I = V / R = 12 / 3 = 4 A.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ee2',
      topic: 'Electricity Units',
      question: 'A 1,000 W (1 kW) electric iron runs for 2 hours. How many electricity units (kWh) does the meter record?',
      options: ['2 units', '500 units', '0.5 units', '20 units'],
      explanation: 'Units (kWh) = Kilowatts × Hours = 1 × 2 = 2 kWh.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ee3',
      topic: 'Series vs Parallel',
      question: 'Three decorative bulbs are wired in SERIES on one string. If one bulb fuses and breaks the filament, what happens to the other two?',
      options: [
        'All bulbs go off because the single current path is broken',
        'The remaining two glow 10× brighter',
        'Only the fused bulb stays lit',
        'Battery voltage reverses'
      ],
      explanation: 'Series components share one loop; an open break anywhere stops current throughout the string.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ee4',
      topic: 'Electrical Safety',
      question: 'Before repairing a ceiling fan switchboard at home, what is the FIRST mandatory safety step?',
      options: [
        'Turn OFF the main MCB isolator and verify zero voltage with a line tester',
        'Stand in a wet puddle barefoot',
        'Touch both phase and neutral wires together',
        'Wrap bare wires in newspaper'
      ],
      explanation: 'De-energizing and testing for absence of voltage prevents fatal electric shock.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ee5',
      topic: 'Switch Placement',
      question: 'In proper house wiring, on which wire must the ON/OFF wall switch be connected?',
      options: [
        'The Live (Phase) wire so turning the switch OFF disconnects voltage from the appliance',
        'The Earth wire only',
        'The Neutral wire only',
        'Across Live and Neutral directly'
      ],
      explanation: 'Breaking the Live wire ensures the bulb holder or socket is not energized when switched OFF.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ee6',
      topic: 'Multimeter Use',
      question: 'To measure the DC voltage of a 9 V battery with a digital multimeter, how are the probes connected?',
      options: [
        'Across (in parallel with) the + and − terminals with the dial set to DC Volts',
        'In series by cutting the battery open',
        'Set to Resistance (Ω) on a live mains outlet',
        'Touching only the plastic battery wrapper'
      ],
      explanation: 'Voltmeters measure potential difference in parallel across two points.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ee7',
      topic: 'LED Polarity',
      question: 'Why does a Light Emitting Diode (LED) light up only when connected one way round in a DC circuit?',
      options: [
        'An LED is a diode that conducts current only in forward bias (longer anode + to positive, shorter cathode − to negative)',
        'LEDs work only on 230 V AC mains',
        'Reverse connection turns plastic into copper',
        'One leg is purely decorative plastic'
      ],
      explanation: 'Diodes permit unidirectional electron flow when forward-biased.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ee8',
      topic: 'Transformers',
      question: 'What does the charger adapter for your mobile phone (converting 230 V AC wall power into 5 V DC) use first inside?',
      options: [
        'A step-down transformer/converter stage and rectifier diodes',
        'A mechanical steam turbine',
        'A step-up 10,000 V coil',
        'Pure rubber insulation alone'
      ],
      explanation: 'Step-down conversion lowers voltage safely while diodes rectify AC into smooth DC.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ee9',
      topic: 'Fuses & Protection',
      question: 'What happens if someone replaces a 5 A safety fuse with a thick copper nail?',
      options: [
        'During a short circuit, huge current will not melt the nail, risking overheating and electrical fire',
        'The appliance uses 50% less electricity',
        'Voltage stabilizes automatically',
        'The copper nail works like a smart sensor'
      ],
      explanation: 'Fuses are calibrated weak links designed to melt safely before house wiring catches fire.',
      difficulty: 'Applied'
    },
    {
      id: 'dip_ee10',
      topic: 'Conductors & Insulators',
      question: 'Why are copper wires wrapped inside PVC plastic insulation?',
      options: [
        'Copper conducts electricity efficiently while PVC is an insulator preventing shocks and short circuits',
        'PVC conducts electricity faster than copper',
        'Copper is an insulator',
        'Plastic lowers wire melting temperature'
      ],
      explanation: 'Low-resistance metal carries current safely inside high-resistance polymer insulation.',
      difficulty: 'Foundation'
    }
  ],

  diploma_mech_auto_robotics: [
    {
      id: 'dip_ma1',
      topic: 'Simple Machines & Torque',
      question: 'Why is a long-handled spanner much easier to loosen a tight wheel nut than a short-handled spanner?',
      options: [
        'Larger distance from the nut multiplies turning torque (τ = Force × Distance) for the same hand push',
        'Long handles weigh less than air',
        'Short handles rotate backward',
        'Long handles melt rust instantaneously'
      ],
      explanation: 'Increasing lever arm length increases torque proportionally with the same applied effort.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma2',
      topic: 'Gear Ratios',
      question: 'A motor gear with 15 teeth meshes with a wheel gear having 45 teeth. When the motor makes 3 full turns, how many turns does the wheel make?',
      options: ['1 full turn', '3 full turns', '9 full turns', '15 turns'],
      explanation: 'Gear ratio = 45 / 15 = 3:1; the motor turns 3 times for every 1 turn of the larger gear.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma3',
      topic: 'Mensuration & Volume',
      question: 'What is the volume of a rectangular steel block measuring 10 cm × 5 cm × 4 cm?',
      options: ['200 cm³', '19 cm³', '100 cm³', '400 cm³'],
      explanation: 'Volume = length × width × height = 10 × 5 × 4 = 200 cm³.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma4',
      topic: 'Workshop Safety',
      question: 'Before operating a spinning workshop lathe or bench drill, why must loose sleeves, scarves, and rings be removed?',
      options: [
        'Rotating spindles can snag loose fabric or jewelry and pull hands into dangerous moving parts',
        'Scarf colors confuse drill sensors',
        'Loose sleeves reduce room oxygen',
        'Metal rings attract room dust'
      ],
      explanation: 'Entanglement hazards are among the most serious workshop risks around rotating machinery.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma5',
      topic: 'Friction & Lubrication',
      question: 'Why do ball bearings inside bicycle wheels and electric motors use smooth steel balls and grease?',
      options: [
        'Rolling friction is far smaller than dry sliding friction, saving energy and preventing shaft wear',
        'Grease glues axles permanently still',
        'Ball bearings increase heat output',
        'Dry friction makes wheels spin silently'
      ],
      explanation: 'Replacing sliding contact with lubricated rolling elements slashes frictional resistance.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma6',
      topic: 'Pneumatics Pressure',
      question: 'An air cylinder pushes with pressure 50 N/cm² against a piston of area 8 cm². What total pushing force is generated?',
      options: ['400 N', '58 N', '6.25 N', '800 N'],
      explanation: 'Force = Pressure × Area = 50 × 8 = 400 N.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma7',
      topic: 'Automobile Maintenance',
      question: 'Why does driving a car or scooter with severely under-inflated tires reduce mileage and safety?',
      options: [
        'Soft tires flex excessively, increasing rolling resistance, tire heat, and uneven sidewall wear',
        'Hard tires hold zero air',
        'Under-inflated tires double top speed',
        'Air inside tires fuels the engine'
      ],
      explanation: 'Proper tire pressure keeps contact patch stable, reduces rolling drag, and improves braking stability.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ma8',
      topic: 'Engine Cooling',
      question: 'What happens if a liquid-cooled car engine runs completely out of radiator coolant?',
      options: [
        'Combustion heat cannot be carried away, causing severe overheating and warped/seized engine parts',
        'The car runs twice as smoothly',
        'Headlights shine brighter',
        'Brake pads thicken automatically'
      ],
      explanation: 'Coolant circulates heat from engine block to radiator airflow to maintain safe operating temperatures.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ma9',
      topic: 'Robotics Sensors',
      question: 'A small delivery robot uses an infrared (IR) sensor pointing downward at a white floor with a black tape track. How does it follow the line?',
      options: [
        'White floor reflects strong IR light while black tape absorbs it, letting the controller steer back onto the line',
        'Black tape acts as a magnetic rail',
        'IR sensors hear engine loudness',
        'The tape heats the floor to 80°C'
      ],
      explanation: 'High reflection contrast between white surface and matte black line gives clear binary or analog steering cues.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ma10',
      topic: 'Relays & Automation',
      question: 'In a factory mechatronics panel, what does an electromagnetic Relay allow?',
      options: [
        'A tiny safe low-voltage signal (e.g., 5 V or 24 V) to switch ON/OFF a high-power motor circuit safely',
        'Converting plastic boxes into metal',
        'Running conveyors without electricity',
        'Measuring room humidity'
      ],
      explanation: 'Relays provide electrical isolation between control switches and heavy industrial loads.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ma11',
      topic: 'Thermal Expansion',
      question: 'Why are small expansion gaps left between steel railway track sections?',
      options: [
        'Steel expands in summer heat; without gaps, tracks would buckle dangerously sideways',
        'Trains need bumps to stay awake',
        'Steel shrinks when heated in summer',
        'Gaps reduce train weight'
      ],
      explanation: 'Thermal expansion ΔL = αLΔT requires expansion joints in bridges, pipes, and rails.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ma12',
      topic: 'Servo Motors',
      question: 'Why are Servo Motors popular for robotic grippers and steering wheels?',
      options: [
        'Internal position feedback lets you command a specific target angle (e.g., 0° to 180°) accurately',
        'Servos rotate only once per year',
        'Servos have zero gears inside',
        'Servos run solely on compressed air'
      ],
      explanation: 'A built-in potentiometer and control loop hold the output horn at the commanded angle.',
      difficulty: 'Introductory'
    }
  ],

  diploma_civil_chem: [
    {
      id: 'dip_cc1',
      topic: 'Unit Conversions',
      question: 'A room measures 5 meters long by 4 meters wide. What is its floor area in square meters (m²)?',
      options: ['20 m²', '9 m²', '18 m²', '40 m²'],
      explanation: 'Rectangle area = length × width = 5 × 4 = 20 m².',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc2',
      topic: 'Site Levelling',
      question: 'On a construction site, what do a Spirit Level and a Plumb Bob check respectively?',
      options: [
        'Spirit level checks horizontal flatness; Plumb bob checks true vertical alignment',
        'Both measure cement weight in kg',
        'Spirit level measures air pH',
        'Plumb bob measures room temperature'
      ],
      explanation: 'Bubble spirit levels align horizontal beams/floors; suspended plumb bobs use gravity to check vertical walls/columns.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_cc3',
      topic: 'Concrete Ratio',
      question: 'A standard 1 : 2 : 4 concrete mix contains 1 part cement, 2 parts sand, and 4 parts aggregate. How many total dry-volume parts make one batch?',
      options: ['7 parts', '6 parts', '8 parts', '3 parts'],
      explanation: 'Total ratio parts = 1 + 2 + 4 = 7 parts.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc4',
      topic: 'Construction Safety',
      question: 'Why are hard-hat helmets and safety harnesses mandatory when working on multi-story scaffolding?',
      options: [
        'Helmets protect against falling tools/debris while harnesses prevent fatal falls from height',
        'Helmets boost Wi-Fi reception',
        'Harnesses carry bags of cement faster',
        'Helmets stop concrete from drying'
      ],
      explanation: 'Head protection and fall arrest gear are primary life-saving PPE rules on civil sites.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc5',
      topic: 'Density & Mass',
      question: 'A liquid chemical has density 1.2 g/cm³. What is the mass of 1,000 cm³ (1 liter) of this liquid?',
      options: ['1,200 grams (1.2 kg)', '833 grams', '1,000 grams', '120 grams'],
      explanation: 'Mass = Density × Volume = 1.2 × 1,000 = 1,200 g = 1.2 kg.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc6',
      topic: 'Mixture Separation',
      question: 'How would a lab technician separate a mixture of insoluble fine sand and dissolved table salt in water?',
      options: [
        'Filter out the sand with filter paper first, then evaporate the water to recover salt crystals',
        'Use a magnet to pick up salt',
        'Freeze the mixture and throw away water',
        'Shake gently for 10 minutes'
      ],
      explanation: 'Filtration traps solid insoluble sand; evaporation drives off water leaving pure dissolved salt.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc7',
      topic: 'Chemical Safety (MSDS)',
      question: 'Before handling a new industrial solvent in a plant, where does an operator look up hazard icons, PPE, and spill first aid?',
      options: [
        'The Safety Data Sheet (SDS / MSDS) and container hazard label',
        'Restaurant recipe menu',
        'Electricity meter bill',
        'Truck tire gauge'
      ],
      explanation: 'Every hazardous chemical has an SDS detailing flammability, toxicity, required gloves/goggles, and emergency steps.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_cc8',
      topic: 'pH & Neutralization',
      question: 'Acidic factory wastewater has pH 3. Before safe environmental discharge near neutral pH 7, what type of chemical is added carefully?',
      options: [
        'A mild base/alkali (such as lime) to neutralize excess acid',
        'Concentrated hydrochloric acid',
        'Cooking oil',
        'Pure sand'
      ],
      explanation: 'Acids and bases neutralize each other toward neutral pH ~7.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc9',
      topic: 'Drawing Scales',
      question: 'On a house blueprint drawn at 1:100 scale, a wall measures 4 cm long on paper. How long is the real wall?',
      options: ['4 meters', '40 meters', '0.4 meters', '100 meters'],
      explanation: '4 cm × 100 = 400 cm = 4 meters.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_cc10',
      topic: 'Valves & Piping',
      question: 'In a chemical pipe carrying high-temperature steam, why are pressure gauges checked regularly?',
      options: [
        'To ensure operating pressure stays safely below pipe design limits and spot leaks or blockages early',
        'To measure steam color',
        'To convert steam into diesel',
        'To weigh the entire building'
      ],
      explanation: 'Preventing over-pressure protects joints, vessels, and operators against rupture hazards.',
      difficulty: 'Introductory'
    }
  ],

  diploma_health_pharma_mlt: [
    {
      id: 'dip_hp1',
      topic: 'Prescription Math',
      question: 'A prescription orders "1 tablet twice daily for 5 days." How many total tablets should the pharmacy dispense?',
      options: ['10 tablets', '5 tablets', '7 tablets', '20 tablets'],
      explanation: '2 tablets/day × 5 days = 10 tablets.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp2',
      topic: 'Sample Labeling',
      question: 'When collecting blood from two patients in neighboring beds, when should the technician write the patient’s name and ID on the tube?',
      options: [
        'Immediately at the bedside for each individual patient right at collection—never mixing unlabeled tubes',
        'In the lunchroom an hour later from memory',
        'Only after running the lab test',
        'Never label tubes to save ink'
      ],
      explanation: 'Mislabeling two blood samples can cause dangerous misdiagnosis or fatal blood transfusion mismatch.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hp3',
      topic: 'Human Blood Basics',
      question: 'Which blood cells defend the body against bacteria and viruses during infection?',
      options: ['White blood cells (Leukocytes)', 'Red blood cells', 'Platelets', 'Plasma water alone'],
      explanation: 'White blood cells detect and destroy invading pathogens and produce immune defenses.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp4',
      topic: 'Medicine Storage',
      question: 'Why are many syrups and tablets packed in dark amber glass or foil blister strips?',
      options: [
        'To protect light-sensitive and moisture-sensitive medicines from degrading before expiry',
        'To make bottles heavier to carry',
        'Because transparent glass melts at 30°C',
        'To double the sugar content'
      ],
      explanation: 'UV light and humidity break down active pharmaceutical ingredients over time.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hp5',
      topic: 'Sterilization vs Cleaning',
      question: 'Why is wiping a scalpel with plain soap and water NOT enough before surgery?',
      options: [
        'Soap removes visible dirt, whereas sterilization (autoclaving) is required to kill invisible bacteria, viruses, and spores',
        'Soap sharpens the blade too much',
        'Water turns steel into rubber',
        'Bacteria love steam heat at 121°C'
      ],
      explanation: 'Surgical instruments entering sterile body tissues must undergo validated sterilization.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp6',
      topic: 'Ultrasound & Gel',
      question: 'Why does a sonography technician apply clear warm gel on the patient’s skin before placing the ultrasound probe?',
      options: [
        'Gel removes tiny air gaps between probe and skin so sound waves enter the body clearly',
        'Gel cools the room air',
        'Gel contains X-ray radiation',
        'Gel stains skin permanently'
      ],
      explanation: 'Air reflects ultrasound strongly; water-based acoustic gel couples sound cleanly into soft tissue.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hp7',
      topic: 'Sharps & Needle Disposal',
      question: 'Where must used disposable syringes and lancet needles be discarded safely after drawing blood?',
      options: [
        'Into a puncture-proof white sharps container',
        'Into an ordinary open dustbin bag',
        'Inside the patient’s pocket',
        'Flushed down the sink'
      ],
      explanation: 'Puncture-proof sharps boxes protect sanitation workers and clinicians from accidental needle sticks.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp8',
      topic: 'Normal Body Temperature',
      question: 'What is normal average human body temperature around?',
      options: ['37.0°C (98.6°F)', '25.0°C (77°F)', '45.0°C (113°F)', '10.0°C (50°F)'],
      explanation: 'Normal oral temperature centers near 37°C (98.6°F); significant elevation indicates fever.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp9',
      topic: 'X-Ray Shielding',
      question: 'Why do radiology technicians wear heavy lead aprons or stand behind lead-lined glass barriers during X-ray exposure?',
      options: [
        'Dense lead absorbs stray X-ray radiation effectively, protecting staff from cumulative exposure',
        'Lead keeps the room chilly',
        'Glass amplifies X-rays onto patients',
        'Aprons stop sound echoes'
      ],
      explanation: 'High atomic-number lead attenuates ionizing photons cleanly.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hp10',
      topic: 'OTC vs Prescription Safety',
      question: 'A customer asks for an antibiotic without a doctor’s prescription to treat a minor viral sore throat. What is the responsible pharmacy practice?',
      options: [
        'Decline dispensing prescription-only antibiotics without a valid Rx and advise medical evaluation',
        'Sell double dose immediately',
        'Mix three random leftover pills',
        'Recommend taking antibiotics for every headache'
      ],
      explanation: 'Dispensing antibiotics only on valid prescriptions curbs dangerous antimicrobial resistance.',
      difficulty: 'Applied'
    }
  ],

  diploma_agri_biotech: [
    {
      id: 'dip_ag1',
      topic: 'Plant Nutrients (NPK)',
      question: 'In standard fertilizer bags labeled "NPK," what three primary plant macronutrients do N, P, and K represent?',
      options: [
        'Nitrogen, Phosphorus, and Potassium',
        'Nickel, Platinum, and Krypton',
        'Neon, Propane, and Keratin',
        'Nitrate, Salt, and Calcium'
      ],
      explanation: 'Nitrogen supports leafy growth, Phosphorus aids roots/flowering, and Potassium boosts plant vigor and water regulation.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag2',
      topic: 'Soil Health & Composting',
      question: 'How does adding well-rotted organic compost improve sandy or hard clay farm soil?',
      options: [
        'It enriches humus, improves water-holding and drainage balance, and feeds beneficial soil microbes',
        'It turns soil into concrete',
        'It kills earthworms immediately',
        'It removes all sunlight from leaves'
      ],
      explanation: 'Organic matter improves soil structure, aeration, moisture retention, and slow nutrient release.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag3',
      topic: 'Seed Germination',
      question: 'A farmer tests 100 paddy seeds on moist paper and 85 sprout cleanly. What is the seed germination rate?',
      options: ['85%', '15%', '8.5%', '100%'],
      explanation: 'Germination % = (85 / 100) × 100 = 85%. Testing helps farmers adjust sowing seed rate accurately.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag4',
      topic: 'Irrigation Efficiency',
      question: 'During hot summer afternoons, why does watering crops in early morning or late evening save water compared to noon?',
      options: [
        'Cooler temperatures and calmer sun cut evaporation losses so more water reaches roots',
        'Plants drink water only in darkness at midnight',
        'Noon sunlight turns water into ice',
        'Roots close permanently at 7 AM'
      ],
      explanation: 'Midday heat evaporates large fractions of irrigation water before it infiltrates into the root zone.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag5',
      topic: 'Integrated Pest Management',
      question: 'Why does Integrated Pest Management (IPM) encourage keeping helpful predators like ladybugs alongside crop rotation?',
      options: [
        'Natural predators eat crop-damaging aphids safely, reducing excessive chemical pesticide spraying and cost',
        'Ladybugs eat all rice grains',
        'Crop rotation stops rainfall',
        'Pesticides improve bee populations'
      ],
      explanation: 'IPM combines biological control, resistant varieties, and targeted action to protect soil, pollinators, and farmer income.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ag6',
      topic: 'Crop Rotation & Legumes',
      question: 'Why do farmers often rotate cereal crops (wheat/rice) with pulses/legumes (like chickpea or groundnut)?',
      options: [
        'Rhizobium bacteria in legume root nodules naturally fix atmospheric nitrogen back into the soil',
        'Legumes absorb all oxygen from rocks',
        'Cereals grow faster without roots',
        'Legumes increase soil salinity'
      ],
      explanation: 'Symbiotic nitrogen fixation replenishes soil fertility naturally and disrupts cereal pest cycles.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag7',
      topic: 'Soil pH',
      question: 'If farm soil tests strongly acidic (pH 4.8), what agricultural amendment is commonly applied to raise pH toward neutral?',
      options: ['Agricultural lime (calcium carbonate)', 'Sulfuric acid', 'Table salt', 'Crude diesel'],
      explanation: 'Lime neutralizes excess soil acidity so crops absorb nutrients effectively.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ag8',
      topic: 'Fermentation & Microbes',
      question: 'Which helpful microorganism turns warm milk into curd (yogurt) by producing lactic acid?',
      options: ['Lactobacillus bacteria', 'Malaria parasite', 'Bread mold only', 'Earthworms'],
      explanation: 'Lactobacillus ferments milk lactose into lactic acid, coagulating milk proteins smoothly.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag9',
      topic: 'Biotech Yeast',
      question: 'In baking bread, yeast (a unicellular fungus) makes dough rise fluffy by releasing gas bubbles of:',
      options: ['Carbon dioxide (CO₂)', 'Hydrogen peroxide', 'Liquid nitrogen', 'Chlorine'],
      explanation: 'Yeast ferments dough sugars into CO₂ bubbles trapped by elastic gluten networks.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag10',
      topic: 'Plant Tissue Culture',
      question: 'In plant tissue culture (e.g., disease-free banana saplings), why must growth jars and tools be strictly sterile?',
      options: [
        'Nutrient agar feeds fast-growing molds and bacteria that would quickly kill tiny delicate plantlets',
        'Germs make bananas grow square',
        'Sterility eliminates need for light',
        'Agar melts only when dirty'
      ],
      explanation: 'Micropropagation labs use laminar air flow and autoclaved media to prevent microbial contamination.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_ag11',
      topic: 'Volume & Dilution',
      question: 'A pesticide instruction says "Mix 2 mL per 1 liter of water." How much product is needed for a 15-liter backpack sprayer?',
      options: ['30 mL', '7.5 mL', '17 mL', '60 mL'],
      explanation: '2 mL/L × 15 L = 30 mL. Accurate dilution avoids crop burn and chemical waste.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag12',
      topic: 'Agricultural Safety',
      question: 'When spraying crop protection chemicals on a windy day, why should an applicator wear gloves/mask and never spray against the wind?',
      options: [
        'Spraying into wind blows toxic mist onto the worker’s face, skin, and eyes',
        'Wind turns liquid into ice crystals',
        'Gloves attract rain clouds',
        'Spraying with wind empties the tank twice as slow'
      ],
      explanation: 'Proper PPE and wind awareness safeguard farmer health against inhalation or dermal absorption.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag13',
      topic: 'Photosynthesis',
      question: 'Which pigment inside green plant leaves captures sunlight energy for photosynthesis?',
      options: ['Chlorophyll', 'Hemoglobin', 'Melanin', 'Keratin'],
      explanation: 'Chlorophyll absorbs red and blue wavelengths to power conversion of CO₂ and H₂O into sugars.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag14',
      topic: 'Micro-Volume Units',
      question: 'In a biotechnology lab, 1 milliliter (mL) equals how many microliters (µL)?',
      options: ['1,000 µL', '10 µL', '100 µL', '10,000 µL'],
      explanation: '1 mL = 10⁻³ L and 1 µL = 10⁻⁶ L, so 1 mL = 1,000 µL.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_ag15',
      topic: 'Water Conservation',
      question: 'Covering soil around vegetable stems with dry straw or leaves ("mulching") helps farmers primarily by:',
      options: [
        'Reducing soil moisture evaporation, moderating soil heat, and suppressing weeds',
        'Blocking rain from entering soil forever',
        'Increasing erosion during storms',
        'Replacing plant roots'
      ],
      explanation: 'Mulch shades soil surface, retains irrigation moisture longer, and blocks sunlight from weed seeds.',
      difficulty: 'Introductory'
    }
  ],

  diploma_hospitality_business_design: [
    {
      id: 'dip_hbd1',
      topic: 'Food Safety Hygiene',
      question: 'In hotel kitchen food safety, bacteria multiply fastest in the "Temperature Danger Zone." Roughly what range is this?',
      options: ['5°C to 60°C', '-20°C to -5°C', '100°C to 150°C', '0°C to 2°C'],
      explanation: 'Keeping cold food below 5°C and hot food above 60°C prevents rapid bacterial growth.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hbd2',
      topic: 'Cross-Contamination',
      question: 'Why do commercial kitchens use color-coded cutting boards (e.g., green for vegetables, red for raw meat)?',
      options: [
        'To prevent raw meat pathogens from transferring onto ready-to-eat salads and vegetables',
        'To make kitchen photos more colorful',
        'Because plastic colors sharpen knives',
        'To hide dirt stains'
      ],
      explanation: 'Separating raw animal proteins from ready-to-eat produce prevents dangerous foodborne illness.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd3',
      topic: 'Recipe Scaling Math',
      question: 'A soup recipe for 4 guests uses 300 g of tomatoes. How many grams of tomatoes are needed for 10 guests?',
      options: ['750 g', '600 g', '1,200 g', '900 g'],
      explanation: 'Per guest = 300 / 4 = 75 g. For 10 guests = 75 × 10 = 750 g.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd4',
      topic: 'Guest Service',
      question: 'A hotel guest complains politely that their room AC is noisy. What is the most professional response?',
      options: [
        'Listen empathetically, apologize sincerely, inspect/fix or offer an immediate quiet room shift, and follow up',
        'Argue that all guests should tolerate noise',
        'Ignore the desk phone until checkout',
        'Charge an extra complaint fee'
      ],
      explanation: 'Listen-Apologize-Solve-Thank (LAST) turns service hiccups into lasting guest loyalty.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd5',
      topic: 'Invoice & GST Math',
      question: 'A customer buys office stationery worth Rs. 500 with 10% discount, then 18% GST applies on the discounted price. What is the final bill?',
      options: ['Rs. 531', 'Rs. 540', 'Rs. 590', 'Rs. 450'],
      explanation: 'After 10% discount: Rs. 450. Add 18% GST (0.18 × 450 = Rs. 81): 450 + 81 = Rs. 531.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd6',
      topic: 'Cashbook Reconciliation',
      question: 'A shop till starts the morning with Rs. 2,000 change, receives Rs. 6,500 cash sales, and pays Rs. 1,200 for courier charges. What cash should be in the drawer?',
      options: ['Rs. 7,300', 'Rs. 9,700', 'Rs. 5,300', 'Rs. 8,500'],
      explanation: 'Closing cash = Opening (2,000) + Receipts (6,500) - Payments (1,200) = Rs. 7,300.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd7',
      topic: 'Office Spreadsheets',
      question: 'In a spreadsheet column `B2:B20` holding daily expenses, which formula calculates the highest single expense?',
      options: ['=MAX(B2:B20)', '=SUM(B2:B20)', '=COUNT(B2:B20)', '=AVG(B2:B20)'],
      explanation: 'MAX returns the largest numeric value across the specified range.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd8',
      topic: 'Textile & Fashion Fabrics',
      question: 'Why are cotton and linen garments strongly preferred over 100% polyester in hot, humid Indian summers?',
      options: [
        'Natural plant fibers absorb sweat moisture and allow air circulation, keeping skin cooler',
        'Polyester melts in afternoon sunlight',
        'Cotton conducts electricity like copper',
        'Linen weighs 10 kg per shirt'
      ],
      explanation: 'Breathability and moisture absorption make cellulosic fabrics comfortable in humid climates.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd9',
      topic: 'Pattern Measurement Math',
      question: 'A sleeve pattern piece measures 60 cm long, and a tailor adds 1.5 cm seam allowance at BOTH top and bottom edges. What is the cut fabric length?',
      options: ['63 cm', '61.5 cm', '57 cm', '66 cm'],
      explanation: '60 cm + 1.5 cm (top) + 1.5 cm (bottom) = 63 cm.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd10',
      topic: 'Color Theory',
      question: 'On the traditional artist’s color wheel, which pair are "complementary" colors (sitting directly opposite for high contrast)?',
      options: [
        'Blue and Orange',
        'Blue and Navy Blue',
        'White and Off-white',
        'Light Green and Dark Green'
      ],
      explanation: 'Opposite wheel colors (Blue-Orange, Red-Green, Yellow-Violet) create crisp visual contrast when paired thoughtfully.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd11',
      topic: 'Garment Quality',
      question: 'What does "preshrinking" cotton fabric before cutting and stitching prevent?',
      options: [
        'The finished shirt or kurta shrinking uncomfortably out of size after the customer’s first wash',
        'Colors changing from blue to yellow',
        'Buttons falling off dry hangers',
        'Scissors getting dull'
      ],
      explanation: 'Natural cotton yarns relax and contract on initial washing; pre-washing preserves final garment fit.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hbd12',
      topic: 'Sustainable Design',
      question: 'In fashion and hospitality, what does "upcycling" mean?',
      options: [
        'Crestively transforming leftover cloth scraps or discarded materials into higher-value useful items',
        'Throwing unused stock directly into landfills',
        'Burning polyester waste',
        'Doubling plastic packaging'
      ],
      explanation: 'Upcycling extends material life and cuts textile/solid waste creatively.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd13',
      topic: 'Workplace Communication',
      question: 'When sending an invoice reminder email to a client, which subject line is clearest and most professional?',
      options: [
        'Invoice #1042 Payment Reminder – Due 15 May (Apex Traders)',
        'HEY PAY NOW!!!',
        'hello???',
        'Random document attached'
      ],
      explanation: 'Specific reference numbers, dates, and polite tone speed up billing resolution professionally.',
      difficulty: 'Foundation'
    },
    {
      id: 'dip_hbd14',
      topic: 'Housekeeping Safety',
      question: 'Why must housekeeping staff NEVER mix bleach (sodium hypochlorite) with acidic toilet cleaners or ammonia?',
      options: [
        'Chemical reaction releases dangerous toxic chlorine or chloramine gases inside closed bathrooms',
        'The mixture freezes water pipes instantly',
        'It creates expensive perfume',
        'Tiles turn invisible'
      ],
      explanation: 'Incompatible cleaning chemicals produce hazardous respiratory fumes; always use chemicals separately with ventilation.',
      difficulty: 'Introductory'
    },
    {
      id: 'dip_hbd15',
      topic: 'Fabric Care Symbols',
      question: 'If a delicate silk garment label displays a hand-wash tub symbol and "Do Not Bleach," what happens if washed in hot machine bleach?',
      options: [
        'Strong alkali/bleach and high agitation weaken protein silk fibers, causing yellowing and tearing',
        'Silk becomes waterproof denim',
        'Garment size doubles cleanly',
        'Color gets permanently brighter white without damage'
      ],
      explanation: 'Protein fibers (silk, wool) degrade rapidly under chlorine bleach and harsh hot agitation.',
      difficulty: 'Introductory'
    }
  ]
};

// -----------------------------------------------------------------------------
// SECTION B — DEDICATED APTITUDE BANK (25 balanced questions across 7 areas)
// Every attempt draws 10 varied, non-duplicate MCQs across these areas.
// -----------------------------------------------------------------------------
export const SECTION_B_APTITUDE_BANK: RawMCQ[] = [
  {
    id: 'apt_num_1',
    topic: 'Numerical Ability',
    question: 'A jacket priced at Rs. 1,500 is discounted by 20%. What is the sale price?',
    options: ['Rs. 1,200', 'Rs. 1,300', 'Rs. 1,250', 'Rs. 1,480'],
    explanation: '20% of 1,500 = 300. Sale price = 1,500 - 300 = Rs. 1,200.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_num_2',
    topic: 'Numerical Ability',
    question: 'What is 15% of 240 plus 25% of 80?',
    options: ['56', '48', '64', '44'],
    explanation: '15% of 240 = 36; 25% of 80 = 20. Total = 36 + 20 = 56.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_num_3',
    topic: 'Numerical Ability',
    question: 'The average score of 4 students is 75. If a 5th student joins with a score of 95, what is the new average?',
    options: ['79', '85', '80', '77'],
    explanation: 'Sum of 4 = 4 × 75 = 300. New sum = 300 + 95 = 395. New average = 395 / 5 = 79.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_num_4',
    topic: 'Quantitative Aptitude',
    question: 'A train travels 180 km in 3 hours. At the same steady speed, how far will it travel in 5 hours?',
    options: ['300 km', '270 km', '360 km', '240 km'],
    explanation: 'Speed = 180 / 3 = 60 km/h. Distance in 5 hours = 60 × 5 = 300 km.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_quant_1',
    topic: 'Quantitative Aptitude',
    question: 'If 6 workers can assemble 12 desks in 1 day, how many desks can 9 workers assemble in 1 day at the same rate?',
    options: ['18 desks', '15 desks', '24 desks', '16 desks'],
    explanation: 'Rate = 2 desks per worker/day. 9 workers × 2 = 18 desks.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_quant_2',
    topic: 'Quantitative Aptitude',
    question: 'Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?',
    options: ['40', '24', '32', '48'],
    explanation: '8 parts = 64 -> 1 part = 8. Larger number = 5 × 8 = 40.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_quant_3',
    topic: 'Quantitative Aptitude',
    question: 'Pipe A fills a tank in 6 hours and Pipe B fills it in 3 hours. Working together, how long do they take to fill the tank?',
    options: ['2 hours', '4.5 hours', '1.5 hours', '3 hours'],
    explanation: 'Combined rate = 1/6 + 1/3 = 3/6 = 1/2 tank/hour -> 2 hours total.',
    difficulty: 'Applied'
  },
  {
    id: 'apt_quant_4',
    topic: 'Quantitative Aptitude',
    question: 'A rectangular garden is 24 m long and 10 m wide. What is the length of a straight diagonal path across it?',
    options: ['26 m', '34 m', '17 m', '28 m'],
    explanation: 'Pythagoras theorem: √(24² + 10²) = √(576 + 100) = √676 = 26 m.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_pat_1',
    topic: 'Number Patterns',
    question: 'Find the next number in the sequence: 4, 9, 16, 25, 36, ___',
    options: ['49', '45', '48', '64'],
    explanation: 'These are consecutive squares: 2², 3², 4², 5², 6², so next is 7² = 49.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_pat_2',
    topic: 'Number Patterns',
    question: 'Find the missing number: 3, 7, 15, 31, 63, ___',
    options: ['127', '126', '95', '125'],
    explanation: 'Each step doubles and adds 1 (×2 + 1): 63 × 2 + 1 = 127.',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_pat_3',
    topic: 'Number Patterns',
    question: 'Find the next term in the alternating pattern: 2, 10, 4, 20, 8, 40, ___',
    options: ['16', '80', '12', '24'],
    explanation: 'Odd positions double (2, 4, 8, 16); even positions double (10, 20, 40).',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_log_1',
    topic: 'Logical Reasoning',
    question: 'Statements: All laptops are devices. Some devices are expensive. Which conclusion MUST always be true?',
    options: [
      'Neither "all laptops are expensive" nor "all devices are laptops" is guaranteed from these statements alone',
      'Every laptop is definitely expensive',
      'Every device is a laptop',
      'No laptop can be a device'
    ],
    explanation: 'All laptops sit inside devices, and some unspecified devices are expensive—they might or might not overlap with laptops.',
    difficulty: 'Applied'
  },
  {
    id: 'apt_log_2',
    topic: 'Logical Reasoning',
    question: 'If in a simple code, `CAT` becomes `DBU` (each letter shifts +1 forward), how is `DOG` coded?',
    options: ['EPH', 'EPF', 'CPG', 'EOH'],
    explanation: 'D->E, O->P, G->H -> EPH.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_log_3',
    topic: 'Logical Reasoning',
    question: 'Ravi walks 5 km North, turns right and walks 3 km East, then turns right and walks 5 km South. How far and in what direction is he from his start?',
    options: ['3 km East', '3 km West', '13 km North', '5 km South'],
    explanation: '5 km North and 5 km South cancel vertically, leaving 3 km East of the starting point.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_log_4',
    topic: 'Logical Reasoning',
    question: 'Pointing to a photograph, Maya says, "He is the only son of my mother’s father." How is the man in the photo related to Maya?',
    options: ['Maternal Uncle', 'Brother', 'Grandfather', 'Cousin'],
    explanation: 'Maya’s mother’s father is her maternal grandfather; his only son is Maya’s mother’s brother (maternal uncle).',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_ana_1',
    topic: 'Analytical Thinking',
    question: 'Five books (P, Q, R, S, T) sit on a shelf. P is immediately left of Q. R is at the far right end. S is between Q and T. What is the exact left-to-right order?',
    options: ['P, Q, S, T, R', 'Q, P, S, T, R', 'P, Q, T, S, R', 'S, P, Q, T, R'],
    explanation: 'R is 5th; PQ sit together and S is between Q and T -> P, Q, S, T, R.',
    difficulty: 'Introductory'
  },
  {
    id: 'apt_ana_2',
    topic: 'Analytical Thinking',
    question: 'Four friends compare heights: Asha is taller than Bala; Chetan is shorter than Bala; Divya is taller than Asha. Who is second tallest?',
    options: ['Asha', 'Divya', 'Bala', 'Chetan'],
    explanation: 'Order tallest to shortest: Divya > Asha > Bala > Chetan -> Asha is second tallest.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_ana_3',
    topic: 'Analytical Thinking',
    question: 'Which item does NOT belong in this group: Square, Triangle, Cube, Circle?',
    options: [
      'Cube (3D solid, whereas the other three are flat 2D shapes)',
      'Circle (curved edge)',
      'Square (four equal sides)',
      'Triangle (three angles)'
    ],
    explanation: 'Square, Triangle, and Circle are two-dimensional plane figures; Cube is three-dimensional.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_di_1',
    topic: 'Basic Data Interpretation',
    question: 'A college library issued books Mon–Thu: Mon 40, Tue 55, Wed 45, Thu 60. What is the daily average issued across those 4 days?',
    options: ['50 books', '45 books', '55 books', '200 books'],
    explanation: 'Total = 40 + 55 + 45 + 60 = 200. Average = 200 / 4 = 50 books.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_di_2',
    topic: 'Basic Data Interpretation',
    question: 'In a pie chart of a student’s monthly budget of Rs. 8,000, Food takes 35%, Books take 15%, and Hostel/Other takes 50%. How much more is spent on Food than Books?',
    options: ['Rs. 1,600', 'Rs. 2,800', 'Rs. 1,200', 'Rs. 800'],
    explanation: 'Difference = 35% - 15% = 20% of Rs. 8,000 = 0.20 × 8,000 = Rs. 1,600.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_di_3',
    topic: 'Basic Data Interpretation',
    question: 'Quarterly sales of a bookshop rose from 200 units in Q1 to 250 units in Q2, then fell to 225 in Q3. What was the percentage drop from Q2 to Q3?',
    options: ['10%', '25%', '12.5%', '20%'],
    explanation: 'Drop = 250 - 225 = 25 units. Percentage drop from Q2 = (25 / 250) × 100 = 10%.',
    difficulty: 'Applied'
  },
  {
    id: 'apt_ps_1',
    topic: 'Problem Solving',
    question: 'You must cross a corridor in the dark with 10 black socks and 10 white socks mixed in a drawer. What is the MINIMUM number of socks to pull out to guarantee at least one matching pair?',
    options: ['3 socks', '2 socks', '11 socks', '4 socks'],
    explanation: 'By the Pigeonhole Principle, with 2 colors, pulling 3 socks guarantees at least two share the same color.',
    difficulty: 'Applied'
  },
  {
    id: 'apt_ps_2',
    topic: 'Problem Solving',
    question: 'A clinic appointment takes 15 minutes per patient with a 5-minute sanitization break between patients. Starting at 9:00 AM, what time does the 3rd patient finish?',
    options: ['9:55 AM', '10:00 AM', '9:45 AM', '9:50 AM'],
    explanation: 'P1: 9:00–9:15; Break 9:15–9:20; P2: 9:20–9:35; Break 9:35–9:40; P3: 9:40–9:55 AM.',
    difficulty: 'Applied'
  },
  {
    id: 'apt_ps_3',
    topic: 'Problem Solving',
    question: 'A student needs at least 60% overall across 2 equal-weight tests. They scored 48% on Test 1. What minimum score is needed on Test 2?',
    options: ['72%', '60%', '68%', '75%'],
    explanation: '(48 + x) / 2 >= 60 -> 48 + x >= 120 -> x >= 72%.',
    difficulty: 'Foundation'
  },
  {
    id: 'apt_ps_4',
    topic: 'Problem Solving',
    question: 'A campus shuttle bus leaves every 12 minutes while a metro train leaves every 18 minutes. If both depart together at 8:00 AM, when will they next depart together?',
    options: ['8:36 AM', '8:30 AM', '8:24 AM', '9:00 AM'],
    explanation: 'LCM(12, 18) = 36 minutes -> 8:00 AM + 36 mins = 8:36 AM.',
    difficulty: 'Foundation'
  }
];
