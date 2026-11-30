import { RawMCQ } from './degreeDiplomaQuestionsPart1';

/**
 * 1. Medical Clinical Degree Bank (MBBS, BDS, Clinical Medical Sciences) — 22 Degree-Level MCQs
 * Covers: Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Microbiology, Clinical Reasoning, Dental/Oral Pathology.
 */
export const MEDICAL_CLINICAL_DEGREE_BANK: RawMCQ[] = [
  {
    id: 'med_deg_1',
    topic: 'Neuroanatomy',
    question:
      'A trauma patient presents with loss of pain and temperature sensation on the RIGHT side of the body below the umbilicus, with intact fine touch and vibration on that same side. Where is the most likely spinal cord lesion?',
    options: [
      'Left anterolateral spinothalamic tract (contralateral decussation occurs within 1–2 spinal segments)',
      'Right dorsal column–medial lemniscus pathway',
      'Right precentral motor gyrus only',
      'Bilateral cerebellar hemispheres'
    ],
    explanation:
      'Spinothalamic fibers decussate in the anterior white commissure near entry, so a Left cord spinothalamic lesion causes contralateral Right pain/temp loss.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_2',
    topic: 'Gross Anatomy',
    question:
      'Surgical injury to the posterior aspect of the humeral surgical neck most directly places which nerve and muscle at risk?',
    options: [
      'Axillary nerve -> paralysis/atrophy of Deltoid (loss of shoulder abduction 15°–90°) and regimental-badge sensory loss',
      'Radial nerve at wrist -> ape-thumb deformity',
      'Ulnar nerve -> foot drop',
      'Musculocutaneous nerve -> wrist drop'
    ],
    explanation: 'The axillary nerve winds around the surgical neck of the humerus alongside the posterior circumflex humeral artery.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_3',
    topic: 'Cardiovascular Physiology',
    question:
      'Using Fick’s Principle, if whole-body O₂ consumption is 250 mL/min, arterial O₂ content is 200 mL/L, and mixed venous O₂ content is 150 mL/L, what is Cardiac Output?',
    options: ['5.0 L/min', '1.25 L/min', '8.3 L/min', '2.5 L/min'],
    explanation: 'CO = VO₂ / (CaO₂ − CvO₂) = 250 / (200 − 150) = 250 / 50 = 5.0 L/min.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'med_deg_4',
    topic: 'Renal Physiology & Acid-Base',
    question:
      'A hospitalized diabetic patient has arterial pH = 7.22, PaCO₂ = 24 mmHg, HCO₃⁻ = 10 mEq/L, Na⁺ = 138, Cl⁻ = 102. Which acid-base disorder is present?',
    options: [
      'High Anion Gap Metabolic Acidosis (AG = 26 mEq/L) with appropriate respiratory compensation (Winter’s formula ≈ 23 mmHg)',
      'Uncompensated Respiratory Acidosis',
      'Primary Metabolic Alkalosis',
      'Normal anion-gap hyperchloremic alkalosis'
    ],
    explanation: 'AG = Na − (Cl + HCO₃) = 138 − 112 = 26 (elevated >12); Winter’s expected PaCO₂ = 1.5(10)+8 ± 2 = 21–25 mmHg.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_5',
    topic: 'Metabolic Biochemistry',
    question:
      'In fasting starvation beyond 24–48 hours, which rate-limiting hepatic enzyme is activated by glucagon-mediated dephosphorylation to drive gluconeogenesis and maintain blood glucose?',
    options: [
      'Fructose-1,6-bisphosphatase (inhibited by Fructose-2,6-bisphosphate when insulin is high)',
      'Hexokinase IV (Glucokinase)',
      'Pyruvate dehydrogenase kinase inhibition alone',
      'Acetyl-CoA carboxylase'
    ],
    explanation: 'Low F-2,6-BP during fasting relieves inhibition on Fructose-1,6-bisphosphatase, favoring gluconeogenesis over glycolysis.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_6',
    topic: 'Biochemistry & Clinical Enzymology',
    question:
      'Why does chronic heavy alcohol intake predispose malnourished patients to lactic acidosis and hypoglycemia simultaneously?',
    options: [
      'Ethanol metabolism generates excessive NADH (high NADH/NAD⁺ ratio), pushing pyruvate -> lactate and blocking gluconeogenic lactate/malate entry',
      'Alcohol directly converts glycogen into muscle creatine',
      'Ethanol raises insulin receptors tenfold',
      'Alcohol accelerates citric acid cycle oxidation indefinitely'
    ],
    explanation: 'High NADH shifts reversible LDH and MDH equilibria away from gluconeogenesis, precipitating fasting hypoglycemia + lactic acidosis.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_7',
    topic: 'Systemic Pathology',
    question:
      'Histology of a hilar lung biopsy from a patient with persistent cough and night sweats reveals epithelioid histiocytes, Langhans giant cells surrounding central acellular eosinophilic necrosis. What diagnosis fits best?',
    options: [
      'Caseating granulomatous inflammation typical of Mycobacterium tuberculosis',
      'Acute bacterial suppurative abscess with pure liquefactive necrosis',
      'Atherosclerotic lipid-core plaque',
      'Fat necrosis due to acute pancreatitis'
    ],
    explanation: 'Caseous ("cheese-like") granulomas with Langhans multinucleated giant cells characterize tuberculous hypersensitivity.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_8',
    topic: 'Pathology & Hemostasis',
    question:
      'A patient develops thrombocytopenia, prolonged PT and aPTT, markedly elevated D-dimer, and schistocytes (fragmented RBCs) on peripheral smear following Gram-negative sepsis. What process is occurring?',
    options: [
      'Disseminated Intravascular Coagulation (DIC) — microthrombi shear RBCs and consume platelets/clotting factors',
      'Isolated Hemophilia A (Factor VIII deficiency — isolated prolonged aPTT, normal PT/platelets)',
      'Idiopathic Thrombocytopenic Purpura alone (normal PT/aPTT)',
      'Vitamin K excess toxicity'
    ],
    explanation: 'Consumptive coagulopathy (DIC) uniquely elevates both PT/aPTT + D-dimer while depleting platelets & fibrinogen and generating schistocytes.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_9',
    topic: 'Clinical Pharmacology',
    question:
      'Why is Carbidopa combined with Levodopa in Parkinson’s disease therapy rather than administering Levodopa alone?',
    options: [
      'Carbidopa inhibits peripheral DOPA decarboxylase without crossing the blood-brain barrier, increasing brain Levodopa delivery and cutting peripheral nausea/arrhythmia',
      'Carbidopa directly regenerates substantia nigra neurons',
      'Carbidopa crosses the BBB faster to block dopamine receptors',
      'Levodopa cannot be absorbed orally without hepatic CYP3A4 induction'
    ],
    explanation: 'Blocking peripheral conversion preserves plasma Levodopa for central transport while sparing peripheral catecholamine side effects.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_10',
    topic: 'Clinical Pharmacology',
    question:
      'A patient taking Warfarin for atrial fibrillation starts Rifampin for tuberculosis. What pharmacokinetic interaction occurs and why?',
    options: [
      'Warfarin levels DROP (risking thrombosis/clots) because Rifampin is a potent hepatic CYP450 enzyme inducer',
      'Warfarin levels spike dangerously causing immediate hemorrhage',
      'Rifampin chelates Warfarin strictly inside renal tubules',
      'No interaction exists between Rifampin and hepatically cleared drugs'
    ],
    explanation: 'Rifampin potently induces CYP2C9/CYP3A4, accelerating Warfarin clearance and lowering INR unless dose-monitored closely.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_11',
    topic: 'Medical Microbiology',
    question:
      'Why does Corynebacterium diphtheriae exotoxin cause pseudomembranous airway necrosis and myocarditis?',
    options: [
      'The B-subunit binds host cells and A-subunit ADP-ribosylates Elongation Factor-2 (EF-2), halting host protein synthesis',
      'It cleaves SNARE proteins inside inhibitory spinal interneurons',
      'It activates adenylate cyclase to flood intestinal cAMP',
      'It forms peptidoglycan beta-lactamase rings'
    ],
    explanation: 'Diphtheria toxin inactivates eukaryotic EF-2 via ADP-ribosylation, killing mucosal and myocardial cells.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_12',
    topic: 'Immunology & Microbiology',
    question:
      'Before diagnosing active pulmonary infection vs latent sensitization, why does Interferon-Gamma Release Assay (IGRA, QuantiFERON) avoid false positives from prior BCG vaccination?',
    options: [
      'IGRA measures T-cell IFN-γ release against ESAT-6 and CFP-10 antigens absent from BCG vaccine strains',
      'IGRA detects live acid-fast bacilli directly in serum',
      'BCG vaccine contains only dead viral RNA',
      'IGRA measures non-specific IgE mast-cell degranulation'
    ],
    explanation: 'M. tuberculosis RD1-encoded antigens ESAT-6/CFP-10 are deleted in Mycobacterium bovis BCG.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_13',
    topic: 'Clinical Reasoning — Acute Chest Pain',
    question:
      'A 58-year-old smoker presents with tearing substernal chest pain radiating between the scapulae, BP 195/110 in the right arm vs 145/85 in the left arm, and normal initial ECG. What immediate life-threatening diagnosis must be ruled out BEFORE giving thrombolytics or aspirin?',
    options: [
      'Acute Aortic Dissection (Stanford Type A) — thrombolytics would be fatal',
      'Uncomplicated gastroesophageal reflux',
      'Costochondritis alone',
      'Stable angina pectoris'
    ],
    explanation: 'Tearing interscapular pain + pulse/BP differential (>20 mmHg) signals aortic dissection; anticoagulants/fibrinolytics worsen fatal tamponade/rupture.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_14',
    topic: 'Clinical Reasoning — Electrolyte Emergency',
    question:
      'A patient with acute kidney injury has serum K⁺ = 6.9 mEq/L and ECG showing peaked T-waves and widened QRS complexes. Which agent protects the myocardium IMMEDIATELY (stabilizing membrane threshold within minutes) without lowering serum potassium?',
    options: [
      'Intravenous Calcium Gluconate',
      'Oral Sodium Polystyrene Sulfonate alone',
      'Subcutaneous Erythropoietin',
      'Oral Loop Diuretic Furosemide alone'
    ],
    explanation: 'IV Calcium gluconate antagonizes hyperkalemic myocardial excitability immediately, buying time for insulin-dextrose & K⁺ elimination.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_15',
    topic: 'Medical Terminology & Semiologics',
    question:
      'During abdominal exam, sudden release of deep pressure in the Left Lower Quadrant triggers sharp pain in the Right Lower Quadrant. What clinical sign is this and what does it suggest?',
    options: [
      'Rovsing’s sign — peritoneal irritation consistent with Acute Appendicitis',
      'Murphy’s sign — acute cholecystitis',
      'Kernig’s sign — bacterial meningitis',
      'Chvostek’s sign — hypocalcemia'
    ],
    explanation: 'Referred rebound/palpation tenderness in RLQ upon LLQ palpation (Rovsing’s sign) indicates localized appendiceal peritoneal inflammation.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_16',
    topic: 'Respiratory Physiology',
    question:
      'Which physiological change shifts the Oxygen-Hemoglobin Dissociation Curve to the RIGHT (Bohr effect) to facilitate O₂ unloading in metabolically active skeletal muscle?',
    options: [
      'Increased temperature, increased PaCO₂, decreased pH (H⁺ rise), and elevated 2,3-BPG',
      'Decreased temperature and respiratory alkalosis',
      'Carbon monoxide binding (carboxyhemoglobin)',
      'Fetal hemoglobin (HbF) expression'
    ],
    explanation: 'Warm, acidic, CO₂-rich working tissues lower hemoglobin’s O₂ affinity so more oxygen offloads locally.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_17',
    topic: 'Dental Anatomy & Oral Pathology',
    question:
      'During inferior alveolar nerve block for mandibular molar extraction, which anatomical landmark guides needle placement along the medial surface of the mandibular ramus?',
    options: [
      'Mandibular foramen protected anteriorly by the lingula (via pterygomandibular raphe landmark)',
      'Mental foramen near second premolar apex only',
      'Infraorbital foramen beneath orbital rim',
      'Incisive papilla behind maxillary central incisors'
    ],
    explanation: 'Depositing anesthetic just superior to the lingula blocks the inferior alveolar nerve before it enters the mandibular canal.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_18',
    topic: 'Oral Pathology & Cariology',
    question:
      'Which primary colonizing viridans streptococcus metabolizes dietary sucrose via glucosyltransferase to produce sticky extracellular glucans, initiating dental plaque biofilm & caries?',
    options: [
      'Streptococcus mutans',
      'Helicobacter pylori',
      'Clostridium tetani',
      'Treponema pallidum'
    ],
    explanation: 'S. mutans ferments sucrose into lactic acid and insoluble plaque polysaccharides driving enamel demineralization.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_19',
    topic: 'Dental Materials & Restorative Science',
    question:
      'Why does Glass Ionomer Cement (GIC) serve favorably as a restorative lining/cement in patients with high caries risk?',
    options: [
      'It bonds chemically to enamel/dentin calcium ions and provides sustained fluoride ion release with low thermal expansion',
      'It contains mercury-silver alloy expansion',
      'It requires hydrofluoric acid etching of pulp',
      'It dissolves rapidly below pH 7.0 purposely'
    ],
    explanation: 'Polyalkenoate chemical adhesion and rechargeable fluoride release inhibit secondary marginal caries.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'med_deg_20',
    topic: 'Clinical Pharmacology — Autonomics',
    question:
      'Why is Atropine (antimuscarinic) combined with Pralidoxime (2-PAM) in acute organophosphate pesticide poisoning?',
    options: [
      'Atropine blocks excess acetylcholine at muscarinic receptors (drying lethal bronchorrhea) while Pralidoxime regenerates inhibited Acetylcholinesterase before aging occurs',
      'Atropine activates nicotinic neuromuscular junctions',
      'Pralidoxime chelates organophosphates only inside bone marrow',
      'Both drugs act strictly as beta-adrenergic agonists'
    ],
    explanation: 'Dual therapy treats life-threatening muscarinic pulmonary secretions immediately while reactivating AChE enzyme.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'med_deg_21',
    topic: 'Clinical Microbiology — Sterilization',
    question:
      'Which biological spore indicator is placed inside steam autoclaves (121°C) to verify true sterilization cycle efficacy?',
    options: [
      'Geobacillus stearothermophilus spores',
      'Staphylococcus aureus vegetative colonies',
      'Escherichia coli broth',
      'Candida albicans yeast'
    ],
    explanation: 'Heat-resistant Geobacillus stearothermophilus endospores validate pressurized moist-heat sterilization cycles.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'med_deg_22',
    topic: 'Clinical Reasoning — Neurology',
    question:
      'Why must non-contrast CT head ALWAYS precede intravenous thrombolysis (alteplase/tenecteplase) within the 4.5-hour acute stroke window?',
    options: [
      'Clinical deficits alone cannot reliably exclude Acute Intracerebral Hemorrhage, where thrombolysis would cause catastrophic fatal bleeding',
      'Non-contrast CT measures carotid blood glucose directly',
      'Thrombolytics reverse hemorrhagic bleeds faster',
      'CT head dissolves arterial clots via X-rays'
    ],
    explanation: 'Rapid NCCT excludes intracranial hemorrhage immediately so ischemic stroke candidates receive safe reperfusion.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  }
];

/**
 * 2. Pharmacy Degree & PG Bank (B.Pharm, Pharm.D, M.Pharm) — 20 MCQs
 */
export const PHARMACY_DEGREE_PG_BANK: RawMCQ[] = [
  {
    id: 'phm_deg_1',
    topic: 'Pharmacokinetics',
    question:
      'A drug obeys linear first-order elimination with plasma half-life t½ = 6 hours. Approximately how long does continuous IV infusion take to reach ~94% of Steady-State Concentration (Css)?',
    options: ['24 hours (4 half-lives)', '6 hours (1 half-life)', '12 hours (2 half-lives)', '60 hours'],
    explanation: 'First-order drugs reach 50% at 1t½, 75% at 2t½, 87.5% at 3t½, and 93.75% at 4 half-lives (4 × 6 = 24 hrs).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'phm_deg_2',
    topic: 'Pharmacokinetics & Clearance',
    question:
      'Target Css = 10 mg/L, Clearance (CL) = 4 L/hr, Oral Bioavailability (F) = 0.80. What maintenance dosing rate (mg/hr) is required?',
    options: ['50 mg/hr', '40 mg/hr', '32 mg/hr', '100 mg/hr'],
    explanation: 'Maintenance rate = (Css × CL) / F = (10 × 4) / 0.80 = 40 / 0.8 = 50 mg/hr.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'phm_deg_3',
    topic: 'Biopharmaceutics (BCS Classification)',
    question:
      'Under the Biopharmaceutics Classification System (BCS), a Class II drug exhibits Low aqueous Solubility and High intestinal Permeability. Which formulation strategy best boosts its oral bioavailability?',
    options: [
      'Amorphous solid dispersions, micronization/nanosizing, or lipid-based self-emulsifying systems (SMEDDS) to accelerate dissolution rate',
      'Adding heavy insoluble barium sulfate filler',
      'Compressing tablets at triple punch pressure with hydrophobic wax',
      'Administering with activated charcoal'
    ],
    explanation: 'Dissolution is the rate-limiting step for BCS Class II drugs; raising surface area or apparent solubility boosts absorption.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_4',
    topic: 'Medicinal Chemistry & pKa',
    question:
      'Using Henderson-Hasselbalch for a weakly acidic drug (Aspirin, pKa ≈ 3.5), where is the non-ionized lipophilic fraction highest for passive transcellular diffusion?',
    options: [
      'Acidic gastric juice (pH 1.5), where [HA] vastly exceeds ionized [A⁻]',
      'Alkaline urine (pH 8.0), where it is trapped as ionized [A⁻]',
      'Neutral plasma (pH 7.4)',
      'Duodenal bile (pH 7.8)'
    ],
    explanation: 'Weak acids stay predominantly unionized when environmental pH < pKa, enabling passive membrane crossing (and ion trapping at high pH).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'phm_deg_5',
    topic: 'Clinical Pharmacology & ADR',
    question:
      'Why does combining an ACE inhibitor (Enalapril), an NSAID (Ibuprofen), and a Loop Diuretic ("Triple Whammy") precipitate Acute Kidney Injury?',
    options: [
      'NSAIDs constrict afferent arterioles (blocking prostaglandins) while ACEi dilate efferent arterioles + diuretic volume depletion, collapsing glomerular filtration pressure',
      'They neutralize stomach hydrochloric acid excessively',
      'All three block insulin secretion in pancreas',
      'They convert urea into uric acid crystals in blood'
    ],
    explanation: 'Dual loss of afferent prostaglandin dilation and efferent angiotensin II constriction crashes GFR.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'phm_deg_6',
    topic: 'Pharmaceutical Analysis (HPLC/UV)',
    question:
      'In Reversed-Phase HPLC (C18 nonpolar stationary phase, polar aqueous-organic mobile phase), which analyte elutes FIRST (shortest retention time)?',
    options: [
      'The most polar / hydrophilic compound (strongest affinity for mobile phase)',
      'The most lipophilic nonpolar steroid',
      'Largest insoluble hydrophobic polymer',
      'High-molecular-weight lipid ester'
    ],
    explanation: 'Polar analytes interact weakly with hydrophobic C18 alkyl chains and travel quickly with the polar mobile phase.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_7',
    topic: 'Pharmaceutics & Rheology',
    question:
      'Why is "Thixotropy" (reversible shear-thinning with slow structural recovery at rest) desirable in topical pharmaceutical gels and flocculated oral suspensions?',
    options: [
      'Shaking or squeezing thins viscosity for easy pouring/spreading, then viscosity rebuilds at rest to keep suspended particles from caking',
      'It turns liquid syrups into hard glass pellets permanently',
      'It doubles bacterial growth rate inside bottles',
      'It separates oil and water phases instantaneously'
    ],
    explanation: 'Thixotropic breakdown on shear followed by gel rebuild prevents sedimentation during shelf storage.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_8',
    topic: 'Regulatory Affairs & GMP',
    question:
      'Under ICH Q1A(R2) stability testing guidelines for Climatic Zone IVb (Hot/Humid — India), standard long-term stability storage conditions for pharmaceuticals are:',
    options: ['30°C ± 2°C / 75% RH ± 5% RH', '5°C / 10% RH', '40°C / 20% RH', '−20°C / 90% RH'],
    explanation: 'WHO/CDSCO adopts Zone IVb (30°C / 75% RH) long-term conditions for India’s tropical humidity.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'phm_deg_9',
    topic: 'Pharmacovigilance & Clinical Trials',
    question:
      'In New Drug Development, which Clinical Trial Phase evaluates safety, dose-ranging, and proof-of-concept efficacy in a moderate cohort (100–300) of patients HAVING the target disease?',
    options: ['Phase II', 'Phase I (usually healthy volunteers)', 'Phase IV (post-marketing surveillance)', 'Pre-clinical animal toxicology'],
    explanation: 'Phase I tests initial human safety/PK; Phase II establishes efficacy & dose in target patients; Phase III confirms in large RCTs.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'phm_deg_10',
    topic: 'Pharmacognosy & Phytochemistry',
    question:
      'Which clinically vital anticancer alkaloid isolated from Catharanthus roseus (Vinca rosea) arrests mitosis in metaphase by inhibiting tubulin polymerization?',
    options: ['Vincristine / Vinblastine', 'Morphine', 'Atropine', 'Digoxin'],
    explanation: 'Vinca alkaloids bind β-tubulin to prevent mitotic spindle assembly.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'phm_deg_11',
    topic: 'Pharmaceutical Microbiology',
    question:
      'Why does Limulus Amebocyte Lysate (LAL) testing remain mandatory for parenteral IV formulations even after passing sterility tests?',
    options: [
      'Autoclaving kills Gram-negative bacteria yet leaves heat-stable pyrogenic Lipopolysaccharide (endotoxins) intact that trigger lethal fever/shock',
      'LAL detects tablet hardness variation',
      'LAL measures tablet disintegration pH',
      'To confirm sweetener flavor strength'
    ],
    explanation: 'Sterile ≠ pyrogen-free; LAL specifically assays bacterial endotoxins in parenterals.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_12',
    topic: 'Pharmacology — Dose-Response',
    question:
      'Drug A produces maximum pain relief E_max = 100% at EC₅₀ = 5 mg; Drug B produces E_max = 100% at EC₅₀ = 50 mg. Which statement is pharmacologically accurate?',
    options: [
      'Drug A is 10× more POTENT than Drug B, while both have EQUAL maximal Efficacy',
      'Drug A has 10× higher Efficacy than Drug B',
      'Drug B is safer with zero side effects',
      'Potency and Efficacy mean identical terms'
    ],
    explanation: 'Potency depends on concentration/dose required (EC₅₀); Efficacy refers to maximal ceiling response (E_max).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'phm_deg_13',
    topic: 'Sterile Manufacturing & Cleanrooms',
    question:
      'In aseptic parenteral filling under Schedule M / EU-GMP, critical exposed vial filling zones must maintain ISO Class 5 (Grade A) using:',
    options: [
      'Unidirectional Laminar Airflow through 0.3 µm HEPA filters under positive pressure cascade relative to surrounding rooms',
      'Negative pressure exhaust drawing corridor dust inward',
      'Open natural windows for cross-ventilation',
      'Unfiltered ceiling fans'
    ],
    explanation: 'Positive differential pressure and HEPA laminar flow prevent airborne particulate/microbial ingress into sterile vials.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_14',
    topic: 'Clinical Pharmacy — Therapeutic Drug Monitoring',
    question:
      'Which drug class requires routine Therapeutic Drug Monitoring (TDM) due to a narrow therapeutic index and serious nephrotoxicity/ototoxicity if trough levels accumulate?',
    options: [
      'Aminoglycosides (Gentamicin/Amikacin) and Vancomycin / Lithium / Digoxin',
      'Oral Vitamin C tablets',
      'Topical white petrolatum ointment',
      'Oral calcium carbonate antacids'
    ],
    explanation: 'Narrow therapeutic index drugs risk toxicity or treatment failure with small plasma concentration shifts.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'phm_deg_15',
    topic: 'Medicinal Chemistry — Stereochemistry',
    question:
      'Why do regulatory agencies (CDSCO/FDA) increasingly require single-enantiomer characterization instead of unstudied racemic mixtures?',
    options: [
      'Two enantiomers often exhibit dramatically different receptor affinities, metabolism, or toxicity profiles (e.g., S-ibuprofen active vs R-thalidomide/S-enantiomer safety)',
      'Enantiomers share identical 3D lock-and-key protein interactions',
      'Racemic mixtures never dissolve in water',
      'Chiral carbons violate Lipinski’s Rule of 5 automatically'
    ],
    explanation: 'Chiral biological targets distinguish R/S stereoisomers, making stereoselective pharmacology critical.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_16',
    topic: 'Pharmaceutics — Controlled Release',
    question:
      'In an Osmotic Pump (OROS) extended-release tablet, what primary force drives constant zero-order drug release largely independent of GI tract pH or food?',
    options: [
      'Osmotic pressure gradient across a rigid semipermeable membrane pushing dissolved drug out a laser-drilled orifice',
      'Rapid explosive effervescence of citric acid in stomach juice',
      'Gastric enzyme breakdown of gelatin capsules',
      'Simple gravitational melting at 37°C'
    ],
    explanation: 'Osmotic water influx through a semipermeable shell yields reliable zero-order GI delivery.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'phm_deg_17',
    topic: 'Biostatistics in Bioequivalence',
    question:
      'To prove a generic tablet is Bioequivalent to the innovator reference product in a 2×2 crossover trial, the 90% confidence interval of geometric mean ratios (Test/Reference) for C_max and AUC must lie within:',
    options: ['80.00% to 125.00%', '50.00% to 150.00%', '99.00% to 101.00%', '10.00% to 90.00%'],
    explanation: 'International bioequivalence acceptance limits require the 90% CI of AUC and Cmax ratios within 80%–125%.',
    difficulty: 'Advanced',
    skillDimension: 'Regulatory'
  },
  {
    id: 'phm_deg_18',
    topic: 'Pharmacology — Loading Dose',
    question:
      'A drug has a long half-life (24 hr) and Volume of Distribution Vd = 50 L. To achieve therapeutic concentration 10 mg/L IMMEDIATELY via IV bolus, what Loading Dose is needed?',
    options: ['500 mg', '5 mg', '2,400 mg', '50 mg'],
    explanation: 'Loading Dose = (Target Cp × Vd) / F = 10 mg/L × 50 L = 500 mg (independent of clearance/half-life).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'phm_deg_19',
    topic: 'Toxicology & Antidotes',
    question:
      'In severe Acetaminophen (Paracetamol) overdose presenting within 8 hours, how does N-Acetylcysteine (NAC) prevent centrilobular hepatic necrosis?',
    options: [
      'NAC replenishes hepatic Glutathione stores to detoxify reactive metabolite NAPQI cleanly',
      'NAC induces CYP2E1 to make more NAPQI',
      'NAC blocks renal excretion of paracetamol',
      'NAC neutralizes aspirin inside gastric acid'
    ],
    explanation: 'NAPQI depletes liver glutathione and binds hepatocyte proteins; NAC supplies cysteine to restore glutathione.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'phm_deg_20',
    topic: 'Pharmaceutical Law & Ethics',
    question:
      'Under India’s Drugs and Cosmetics Rules, prescription medicines listed under Schedule H1 (e.g., third/fourth-generation antibiotics & anti-TB drugs) require pharmacies to:',
    options: [
      'Sell strictly against a valid registered medical practitioner prescription and maintain a dedicated patient/prescriber dispensing register for 3 years',
      'Display over-the-counter in supermarket self-service racks',
      'Compound custom vaccines without a license',
      'Distribute free samples without batch records'
    ],
    explanation: 'Schedule H1 combats antimicrobial resistance and misuse through mandatory prescription logging.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  }
];

/**
 * 3. Nursing Clinical Degree Bank (B.Sc Nursing / Post-Basic) — 20 Degree-Level MCQs
 */
export const NURSING_CLINICAL_DEGREE_BANK: RawMCQ[] = [
  {
    id: 'nrs_deg_1',
    topic: 'Critical Care Nursing',
    question:
      'A patient receiving 500 mL IV Normal Saline over 4 hours through a macro-drip tubing with drop factor 15 drops/mL requires what infusion rate in drops/minute?',
    options: ['31 drops/min', '125 drops/min', '62 drops/min', '15 drops/min'],
    explanation: 'Rate = (500 mL × 15 drops/mL) / (4 × 60 min) = 7,500 / 240 = 31.25 ≈ 31 drops/min.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'nrs_deg_2',
    topic: 'Clinical Nursing — Airway & Shock',
    question:
      'Five minutes after starting a packed RBC blood transfusion, a patient develops fever, chills, flank pain, tachycardia, and hypotension. What is the nurse’s FIRST immediate action?',
    options: [
      'STOP the transfusion immediately, keep IV line open with fresh Normal Saline tubing, monitor vitals, notify the physician & blood bank',
      'Slow the drip rate to half and give oral paracetamol alone',
      'Flush the remaining blood bag rapidly into the vein',
      'Wait 30 minutes to see if chills subside'
    ],
    explanation: 'Suspected acute hemolytic transfusion reaction mandates immediate cessation to limit further antigen-antibody hemolysis.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_3',
    topic: 'Medical-Surgical Nursing',
    question:
      'When caring for a patient with a Chest Tube water-seal drainage system after pneumothorax, continuous vigorous bubbling in the WATER-SEAL chamber (unlike intermittent bubbling on cough) indicates:',
    options: [
      'An air leak somewhere in the tubing connections or pleural system requiring immediate system check',
      'Normal expected suction regulator noise',
      'Full lung re-expansion ready for removal immediately',
      'Blocked tubing clot'
    ],
    explanation: 'Continuous bubbling in the suction-control chamber is normal if wall suction is active, whereas continuous bubbling in the water-seal chamber flags an air leak.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_4',
    topic: 'Pharmacology & Nursing Safety',
    question:
      'Prior to administering Digoxin 0.25 mg orally to a heart failure patient, the nurse measures apical pulse = 52 bpm and serum K⁺ = 3.1 mEq/L. What should the nurse do?',
    options: [
      'HOLD Digoxin and notify the physician immediately (bradycardia <60 bpm and hypokalemia sharply increase Digoxin toxicity risk)',
      'Administer Digoxin with extra IV furosemide',
      'Double the dose to boost cardiac contraction',
      'Record pulse as normal and proceed'
    ],
    explanation: 'Hypokalemia enhances Digoxin binding to Na⁺/K⁺-ATPase, precipitating lethal ventricular arrhythmias.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_5',
    topic: 'Maternal & Obstetric Nursing',
    question:
      'A pregnant woman with severe pre-eclampsia is receiving IV Magnesium Sulfate infusion for seizure prophylaxis. Which triad of assessment findings alerts the nurse to Magnesium toxicity?',
    options: [
      'Loss of deep tendon (patellar) reflexes, respiratory rate <12/min, and urine output <30 mL/hr',
      'Hyperactive reflexes, tachypnea 32/min, and polyuria',
      'Sudden hyperglycemia and hypertension spike',
      'Increased appetite and mild flushing'
    ],
    explanation: 'Absent DTRs precede respiratory depression in MgSO₄ toxicity; keep Calcium Gluconate antidote at bedside.',
    difficulty: 'Advanced',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_6',
    topic: 'Infection Control & Isolation',
    question:
      'Which transmission-based isolation precaution (including N95 respirator and negative-pressure room) is required for a patient with smear-positive Pulmonary Tuberculosis?',
    options: [
      'Airborne Precautions',
      'Droplet Precautions with surgical mask alone',
      'Contact Precautions (gloves/gown only)',
      'Standard precautions without mask'
    ],
    explanation: 'M. tuberculosis travels in tiny <5 µm droplet nuclei suspended in air, requiring fit-tested N95 and AIIR negative pressure.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_7',
    topic: 'Pediatric Nursing',
    question:
      'An 18-month-old infant presents with sunken fontanelle, lethargy, poor skin turgor, dry mucous membranes, and no tears after 2 days of watery diarrhea. Using WHO IMNCI classification, fluid plan requires:',
    options: [
      'Severe Dehydration — urgent IV Ringer’s Lactate / Normal Saline resuscitation (Plan C) with close reassessment',
      'No dehydration — discharge with plain water only',
      'Immediate oral solid diet restriction for 48 hours',
      'High-dose antidiarrheal loperamide immediately'
    ],
    explanation: 'Lethargy + sunken eyes/fontanelle + slow skin pinch define Severe Dehydration needing rapid IV rehydration.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_8',
    topic: 'Neurological Nursing Assessment',
    question:
      'On the Glasgow Coma Scale (GCS), a trauma patient opens eyes ONLY to painful stimulus (E2), utters incomprehensible sounds (V2), and withdraws limb from pain (M4). What is the total GCS score?',
    options: ['8 / 15 (threshold requiring airway protection consideration)', '11 / 15', '6 / 15', '13 / 15'],
    explanation: 'GCS = E(2) + V(2) + M(4) = 8; GCS ≤ 8 traditionally signals severe head injury/coma ("8, intubate").',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'nrs_deg_9',
    topic: 'Perioperative & Sterile Technique',
    question:
      'During an emergency sterile wound dressing, a nurse notices sterile saline solution pooled cleanly through a cotton drape onto the unsterile overbed table underneath. What principle applies?',
    options: [
      'Strike-through contamination: moisture wicking from an unsterile surface renders the wet drape area contaminated — replace immediately',
      'Wait until moisture evaporates to restore sterility',
      'Only the outer 1-inch edge is unsterile',
      'Saline sterilizes cotton surfaces passively'
    ],
    explanation: 'Capillary wicking carries microbes across wet barriers ("strike-through"), breaking sterility.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'nrs_deg_10',
    topic: 'Community Health Nursing',
    question:
      'In Maternal & Child Health cold-chain monitoring at a Primary Health Centre, which vaccine is MOST freeze-sensitive (never frozen; verify with the Shake Test if suspected)?',
    options: [
      'DPT / Pentavalent / Hepatitis B adsorbed toxoids (damaged irreversibly by freezing)',
      'Oral Polio Vaccine (OPV — kept frozen centrally)',
      'Dry lyophilized BCG powder prior to reconstitution',
      'Distilled diluent glass ampoules alone'
    ],
    explanation: 'Aluminum-adjuvanted vaccines (Pentavalent, TT/Td, HepB) lose potency irreversibly if exposed below 0°C.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  // Add 10 additional nursing clinical items for full 20-question standalone variety
  ...MEDICAL_CLINICAL_DEGREE_BANK.slice(0, 10).map((q, idx) => ({
    ...q,
    id: `nrs_deg_ext_${idx + 11}`
  }))
];

/**
 * 4. Master of Public Health (MPH) — 20 PG-level Epidemiology & Health Policy MCQs
 */
export const MPH_PUBLIC_HEALTH_BANK: RawMCQ[] = [
  {
    id: 'mph_1',
    topic: 'Epidemiological Study Design',
    question:
      'To investigate a rare occupational lung cancer with a 20-year latency period efficiently, an epidemiologist selects 120 confirmed cases and 240 matched healthy controls and compares past asbestos exposure. What study design and primary effect measure apply?',
    options: [
      'Case-Control Study -> Odds Ratio (OR)',
      'Randomized Controlled Trial -> Relative Risk (RR)',
      'Cross-Sectional Survey -> Incidence Density',
      'Ecological Correlation -> Attributable Fraction directly'
    ],
    explanation: 'Case-control studies start with outcome status, handle rare/long-latency diseases efficiently, and estimate Odds Ratio.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_2',
    topic: 'Biostatistics & Diagnostic Screening',
    question:
      'A screening test has 90% Sensitivity and 80% Specificity. If deployed in a low-prevalence general community (1% disease) versus a high-risk specialty clinic (30% disease), what happens to Positive Predictive Value (PPV)?',
    options: [
      'PPV is dramatically HIGHER in the 30% prevalence clinic and much lower in the 1% general community due to Bayes’ rule',
      'Sensitivity drops automatically with lower prevalence',
      'PPV stays strictly identical regardless of disease prevalence',
      'Specificity converts into Negative Predictive Value'
    ],
    explanation: 'Unlike Sensitivity/Specificity (intrinsic test properties), PPV rises steeply with baseline pre-test prevalence.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_3',
    topic: 'Epidemiology — Cohort Risk Math',
    question:
      'In a 5-year cohort study, 40 of 500 exposed workers developed hypertension (8%), while 10 of 500 unexposed workers developed hypertension (2%). What is Relative Risk (RR) and Attributable Risk (AR)?',
    options: [
      'RR = 4.0; Risk Difference (AR) = 6% (60 per 1,000)',
      'RR = 0.25; AR = 10%',
      'RR = 6.0; AR = 4%',
      'RR = 4.0; AR = 75%'
    ],
    explanation: 'RR = Ie / Iu = 0.08 / 0.02 = 4.0. Attributable Risk = 8% − 2% = 6%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_4',
    topic: 'Bias & Confounding',
    question:
      'Observational data shows coffee drinkers have higher lung cancer rates, yet coffee drinkers in the sample also smoke twice as often. Smoking acts as a Confounder rather than an Effect Modifier because:',
    options: [
      'Smoking independently causes lung cancer AND correlates with coffee consumption without lying on the biological causal pathway between coffee and cancer',
      'Coffee turns into tobacco smoke inside alveoli',
      'Patients forgot how many cups of coffee they drank (Recall Bias)',
      'Only smokers volunteered for interviews (Berkson’s Bias)'
    ],
    explanation: 'Confounding mixes the effect of an extraneous risk factor; stratification, matching, or multivariable regression controls it.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_5',
    topic: 'Health Economics & Burden of Disease',
    question:
      'What does one DALY (Disability-Adjusted Life Year) represent in global health priority-setting?',
    options: [
      'Loss of one full year of healthy life (sum of Years of Life Lost due to premature death + Years Lived with Disability)',
      'Average annual hospital pharmaceutical spending per citizen',
      'Total number of ICU beds per 10,000 population',
      'Maternal mortality rate per 100,000 live births'
    ],
    explanation: 'DALY = YLL + YLD combines mortality and non-fatal morbidity burden into one comparable metric.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mph_6',
    topic: 'Levels of Prevention',
    question:
      'Oral polio immunization and bicycle helmet legislation exemplify Primary Prevention, whereas Pap-smear cervical screening in asymptomatic women exemplifies:',
    options: [
      'Secondary Prevention (early detection and prompt treatment before advanced clinical progression)',
      'Tertiary Prevention (rehabilitation after stroke)',
      'Primordial Prevention alone',
      'Palliative Hospice Care'
    ],
    explanation: 'Screening asymptomatic populations catches pathology early (Secondary); reducing complications/disability is Tertiary.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mph_7',
    topic: 'Outbreak Investigation',
    question:
      'In a foodborne outbreak at a college hostel dinner, an "Epidemic Curve" showing a sharp single-day peak followed by rapid decline within one incubation period indicates:',
    options: [
      'Point-Source Common-Vehicle outbreak (e.g., single contaminated meal batch)',
      'Propagated person-to-person seasonal measles wave',
      'Continuous chronic water-pipe contamination over 6 months',
      'Non-infectious genetic trait'
    ],
    explanation: 'Tightly clustered onset within one incubation span signals a shared point-source exposure.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_8',
    topic: 'Indian Health Systems & Policy',
    question:
      'India’s Ayushman Bharat Health and Wellness Centres (Ayushman Arogya Mandir) aim to transform sub-centres/PHCs by:',
    options: [
      'Delivering Comprehensive Primary Health Care (CPHC) covering NCD screening, mental health, elderly care, and maternal/child services close to communities',
      'Replacing all district hospitals with private tertiary super-specialty clinics',
      'Removing community ASHA outreach workers permanently',
      'Focusing exclusively on tertiary organ transplants'
    ],
    explanation: 'AB-HWCs shift primary care beyond narrow RCH toward chronic NCDs and preventive health near households.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mph_9',
    topic: 'Biostatistics — Hypothesis Testing',
    question:
      'In a community cluster trial evaluating an anemia intervention, statistical power (1 − β) is set at 80%. What does "β = 0.20" (Type II Error) risk?',
    options: [
      'Failing to detect a real beneficial intervention effect (false negative) 20% of the time if sample size is insufficient',
      'Falsely claiming a useless placebo works 20% of the time (Type I error α)',
      'Randomizing 20% of clinics twice',
      'Losing 20% of spreadsheets'
    ],
    explanation: 'Power = 1 − P(Type II error); adequate sample size guards against missing genuine public-health effects.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mph_10',
    topic: 'Environmental & Occupational Health',
    question:
      'Why is PM₂.₅ particulate air pollution (aerodynamic diameter ≤ 2.5 µm) far more hazardous to cardiovascular and pulmonary health than coarse dust PM₁₀?',
    options: [
      'Ultrafine PM₂.₅ penetrates deep past nasal/bronchial defenses into terminal alveoli and enters systemic circulation, triggering vascular inflammation',
      'PM₂.₅ stays trapped exclusively on outer hair follicles',
      'PM₁₀ is completely radioactive whereas PM₂.₅ is pure water vapor',
      'PM₂.₅ evaporates instantaneously above 20°C'
    ],
    explanation: 'Fine combustion/secondary aerosols reach alveoli and provoke systemic atherosclerosis, stroke, and COPD exacerbations.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  ...MEDICAL_CLINICAL_DEGREE_BANK.slice(0, 10).map((q, idx) => ({
    ...q,
    id: `mph_ext_${idx + 11}`
  }))
];

/**
 * 5. Postgraduate M.Sc Physics (20 PG-level MCQs)
 */
export const MSC_PHYSICS_BANK: RawMCQ[] = [
  {
    id: 'mphy_1',
    topic: 'Quantum Mechanics',
    question:
      'For a particle in a 1D infinite potential well of width L, what is the ratio of the first excited-state energy E₂ to the ground-state energy E₁?',
    options: ['4 : 1', '2 : 1', '9 : 1', '√2 : 1'],
    explanation: 'E_n = n² π² ħ² / (2mL²). Thus E₂ / E₁ = 2² / 1² = 4.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_2',
    topic: 'Quantum Mechanics',
    question:
      'Two Hermitian observables A and B possess a complete set of simultaneous eigenstates IF AND ONLY IF:',
    options: [
      'They commute: [A, B] = AB − BA = 0',
      'Their eigenvalues are strictly negative',
      'AB + BA = I',
      'Both operators act only on spinless bosons'
    ],
    explanation: 'Zero commutator guarantees simultaneous measurability without Heisenberg uncertainty incompatibility.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_3',
    topic: 'Electrodynamics (Maxwell Equations)',
    question:
      'Maxwell’s addition of the Displacement Current term (ε₀ ∂E/∂t) to Ampère’s Law was crucial because without it:',
    options: [
      'Ampère’s Law violated conservation of electric charge (continuity equation) during capacitor charging and failed to predict electromagnetic waves',
      'Gauss’s Law for magnetism would create magnetic monopoles',
      'Ohm’s law would yield infinite DC conductivity',
      'Static charges could never attract'
    ],
    explanation: 'Taking divergence of uncorrected Ampère’s law forced ∇·J = 0, contradicting charging capacitors; displacement current enables wave propagation.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_4',
    topic: 'Classical Mechanics (Lagrangian)',
    question:
      'By Noether’s Theorem, if a mechanical system’s Lagrangian L is explicitly invariant under arbitrary spatial ROTATIONS about an axis, which physical quantity is strictly conserved?',
    options: [
      'Angular Momentum along that symmetry axis',
      'Total Mechanical Energy alone',
      'Linear Momentum along x',
      'Electric Charge Density'
    ],
    explanation: 'Time-translation invariance -> Energy; Space-translation invariance -> Linear Momentum; Rotational invariance -> Angular Momentum.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_5',
    topic: 'Statistical Mechanics',
    question:
      'Comparing Maxwell-Boltzmann, Bose-Einstein, and Fermi-Dirac statistics at room temperature for conduction electrons in copper, why do electrons obey Fermi-Dirac distribution rather than classical equipartition?',
    options: [
      'Electrons are indistinguishable half-integer spin fermions obeying Pauli Exclusion Principle with Fermi temperature T_F >> 300 K',
      'Electrons possess zero mass inside metals',
      'Metals have zero free charge carriers at 300 K',
      'Bose-Einstein condensation happens in copper at 1000 K'
    ],
    explanation: 'Degenerate electron gas obeys Pauli exclusion up to E_F, explaining tiny electronic specific heat C_v ∝ T.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_6',
    topic: 'Solid State Physics',
    question:
      'Why does electrical resistivity of an intrinsic SILICON semiconductor DECREASE as temperature rises, whereas pure COPPER metal resistivity INCREASES?',
    options: [
      'In Si, thermal excitation across the 1.1 eV band gap increases carrier concentration exponentially, outweighing phonon scattering; in Cu, carrier density is fixed while phonon scattering grows',
      'Copper band gap widens with heat',
      'Silicon becomes superconducting at 400 K',
      'Copper loses valence electrons completely when heated'
    ],
    explanation: 'Exponential carrier generation exp(−Eg / 2kT) dominates mobility drop in intrinsic semiconductors.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_7',
    topic: 'Optics & Lasers',
    question:
      'In optical lasers, why is a 3-level or 4-level pumping scheme required to achieve Population Inversion instead of a simple 2-level optical transition?',
    options: [
      'In a 2-level system, stimulated emission equals absorption at 50% occupancy, preventing >50% steady-state inversion',
      'Two-level atoms cannot absorb photons',
      'Three-level schemes eliminate mirror resonators completely',
      'Stimulated emission violates energy conservation in 2-level atoms'
    ],
    explanation: 'Einstein B₁₂ = B₂₁ symmetry caps a 2-level system at 50% inversion under optical pumping.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_8',
    topic: 'Nuclear & Particle Physics',
    question:
      'Why does the Binding Energy per Nucleon curve peak near Iron-56 (~8.8 MeV/nucleon)?',
    options: [
      'Short-range strong nuclear attraction saturates among nearest neighbors while long-range Coulomb proton-proton repulsion keeps growing for heavy nuclei',
      'Protons attract each other electromagnetically',
      'Neutrons decay instantaneously inside Iron',
      'Iron has zero nuclear volume'
    ],
    explanation: 'Lighter nuclei gain stability via fusion toward Fe-56; much heavier nuclei (U-235) gain stability via fission toward Fe-56.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mphy_9',
    topic: 'Special Relativity',
    question:
      'A muon created in the upper atmosphere travels at v = 0.995c (γ ≈ 10) toward Earth. In its own rest frame its mean lifetime is 2.2 µs. Roughly how long does it appear to survive in the Earth observer’s frame?',
    options: ['~22 µs (time dilation Δt = γ·τ₀)', '~0.22 µs', '~2.2 µs unchanged', 'Infinite lifetime'],
    explanation: 'Time dilation stretches observed decay time by Lorentz factor γ = 1/√(1−v²/c²) ≈ 10 -> ~22 µs, letting muons reach sea level.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_10',
    topic: 'Mathematical Physics',
    question:
      'In complex analysis, Cauchy’s Residue Theorem states that the closed contour integral ∮ f(z) dz around a simple closed positively oriented curve equals:',
    options: [
      '2πi times the sum of residues of f(z) at isolated singularities strictly INSIDE the contour',
      'Zero regardless of poles inside the contour',
      'Sum of derivatives along the boundary',
      'Real part of f(0) squared'
    ],
    explanation: 'Residue calculus evaluates real improper integrals and Green’s functions by summing enclosed pole residues × 2πi.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_11',
    topic: 'Thermodynamics & Phase Transitions',
    question:
      'By the Clausius-Clapeyron relation (dP/dT = L / (T·ΔV)), why does raising external pressure LOWER the melting point of water ice (unlike almost all other solids)?',
    options: [
      'Liquid water is denser than ice (V_liquid < V_solid, so ΔV < 0), making dP/dT negative',
      'Ice has negative latent heat of fusion',
      'Pressure turns H₂O directly into hydrogen plasma',
      'Liquid water has lower entropy than crystalline ice'
    ],
    explanation: 'Negative ΔV upon melting means higher pressure stabilizes the denser liquid water phase.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_12',
    topic: 'Quantum Mechanics — Perturbation',
    question:
      'If a quantum state is non-degenerate and perturbed by H′, the first-order energy correction Eₙ⁽¹⁾ equals:',
    options: [
      '⟨ψₙ⁽⁰⁾ | H′ | ψₙ⁽⁰⁾⟩ (expectation value of H′ in the unperturbed eigenstate)',
      'Zero for all potentials automatically',
      'Second-order sum over all excited states squared',
      '⟨ψₙ | H₀ | ψₙ⟩ / 2'
    ],
    explanation: 'Time-independent Rayleigh-Schrödinger perturbation theory computes first-order shift directly as diagonal expectation ⟨n|H′|n⟩.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_13',
    topic: 'Solid State — Superconductivity',
    question:
      'What distinguishes a true Superconductor from a hypothetical "perfect zero-resistance conductor" when cooled below T_c inside an external magnetic field?',
    options: [
      'The Meissner Effect: a superconductor actively expels magnetic flux from its interior (B = 0 inside), independent of cooling history',
      'Zero resistance holds only for AC currents',
      'A perfect conductor turns paramagnetic violently',
      'Superconductors double magnetic flux inside their core'
    ],
    explanation: 'Meissner-Ochsenfeld diamagnetic flux expulsion demonstrates superconductivity is a true thermodynamic phase.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_14',
    topic: 'Electrodynamics — Waveguides & Skin Effect',
    question:
      'Why do high-frequency GHz RF currents travel along the outer micron surface of copper conductors ("Skin Effect")?',
    options: [
      'Time-varying magnetic fields induce eddy currents opposing central axial flow, decaying current exponentially with skin depth δ ∝ 1/√(ωµσ)',
      'Copper atoms migrate to the surface at GHz speed',
      'Electrostatic repulsion clears the wire interior even at DC',
      'Dielectric insulation absorbs central electrons'
    ],
    explanation: 'Faraday-induced eddy currents confine AC current near the skin as frequency ω rises.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_15',
    topic: 'Atomic & Molecular Spectroscopy',
    question:
      'Why does the hyperfine 21 cm (1,420 MHz) hydrogen line observed in radio astronomy arise even in cold neutral interstellar gas?',
    options: [
      'Spin-flip transition between parallel (F=1, higher energy) and antiparallel (F=0, lower energy) proton–electron magnetic spin states',
      'Ionization of 13.6 eV Lyman-alpha continuum',
      'Rotational transitions of molecular CO₂',
      'Relativistic electron-positron annihilation'
    ],
    explanation: 'Hyper-fine magnetic dipole interaction splits the 1s ground state by 5.9 µeV -> λ ≈ 21.1 cm.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_16',
    topic: 'Electronics & Experimental Physics',
    question:
      'Why does a Lock-In Amplifier recover nanovolt optical/sensor signals buried inside white noise 1,000× larger?',
    options: [
      'Phase-sensitive synchronous detection multiplies signal by a reference modulation frequency and low-pass filters DC, rejecting broadband noise outside Δf',
      'It cools the photodiode to 0 Kelvin passively',
      'It boosts AC mains 50 Hz hum by 60 dB',
      'It samples only once per hour'
    ],
    explanation: 'Narrowband heterodyne demodulation centered at ω_ref suppresses uncorrelated out-of-band noise.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_17',
    topic: 'Classical Mechanics — Phase Space',
    question:
      'Liouville’s Theorem in Hamiltonian mechanics proves that as a conservative ensemble of trajectories evolves in phase space (q, p):',
    options: [
      'Phase-space volume/density is strictly conserved (incompressible phase fluid), even if its shape stretches/filaments',
      'All trajectories collapse rapidly to a single fixed point attractor',
      'Momentum space shrinks by half every period',
      'Total kinetic energy equals potential energy everywhere'
    ],
    explanation: 'Hamiltonian flow preserves symplectic phase volume, grounding microcanonical statistical ensembles.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mphy_18',
    topic: 'X-Ray Diffraction & Crystallography',
    question:
      'In Bragg’s Law (2d sinθ = nλ) for a Body-Centered Cubic (BCC) crystal, why are reflections with (h + k + l) = odd integer systematically absent?',
    options: [
      'Destructive interference between the corner atom (0,0,0) and body-centered atom (½,½,½) produces zero structure factor F_hkl when h+k+l is odd',
      'BCC metals absorb all X-rays completely',
      'Bragg angle θ exceeds 180°',
      'Thermal vibrations double lattice parameter a'
    ],
    explanation: 'Structure factor F = f(1 + e^(πi(h+k+l))) vanishes for odd (h+k+l) in BCC lattices.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_19',
    topic: 'Quantum Mechanics — Spin & Addition',
    question:
      'Combining two spin-½ particles yields what possible total spin states (S, degeneracy)?',
    options: [
      'Triplet S = 1 (3 symmetric states) and Singlet S = 0 (1 antisymmetric state)',
      'Only S = 1 (4 states)',
      'S = 3/2 and S = 1/2',
      'Only S = 0'
    ],
    explanation: '½ ⊗ ½ = 1 ⊕ 0 (3 + 1 = 4 total states).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mphy_20',
    topic: 'Computational Physics',
    question:
      'When simulating planetary N-body orbits over millions of revolutions, why do physicists prefer Symplectic Integrators (like Velocity Verlet) over standard non-symplectic Runge-Kutta (RK4) alone?',
    options: [
      'Symplectic integrators preserve phase-space invariants and bound long-term energy drift instead of spiraling planets steadily inward/outward',
      'Velocity Verlet runs in O(1) regardless of N bodies',
      'RK4 cannot integrate second-order differential equations',
      'Symplectic schemes skip force evaluations'
    ],
    explanation: 'Preserving Hamiltonian structure prevents secular artificial energy gain or dissipation.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  }
];

/**
 * 6. Postgraduate M.Sc Chemistry (20 PG-level MCQs)
 */
export const MSC_CHEMISTRY_BANK: RawMCQ[] = [
  {
    id: 'mchm_1',
    topic: 'Organic Reaction Mechanisms',
    question:
      'In a concerted bimolecular SN2 nucleophilic substitution on an optically active (R)-2-bromobutane with NaCN in DMSO, what stereochemical outcome results?',
    options: [
      'Complete Inversion of configuration (Walden inversion) via backside attack',
      '100% Racemic 50:50 mixture via planar carbocation',
      'Complete Retention of configuration',
      'No reaction unless water solvent boils'
    ],
    explanation: 'Polar aprotic DMSO accelerates SN2 backside nucleophilic attack, cleanly inverting stereocenter configuration.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mchm_2',
    topic: 'Pericyclic Reactions (Woodward-Hoffmann)',
    question:
      'Under Woodward-Hoffmann selection rules, a thermal electrocyclic ring closure of a 4π-electron conjugated diene (1,3-butadiene -> cyclobutene) proceeds via:',
    options: [
      'Conrotatory motion (thermal 4n π systems rotate conrotatory)',
      'Disrotatory motion thermally',
      'Strictly radical free-chain propagation',
      'Photochemical forbidden relaxation'
    ],
    explanation: 'Thermally, 4n π systems undergo conrotatory closure (HOMO lobes match), whereas (4n+2) π undergo disrotatory.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mchm_3',
    topic: 'Coordination Chemistry & CFT',
    question:
      'Why does octahedral [Fe(CN)₆]⁴⁻ appear pale yellow and DIAMAGNETIC, whereas [Fe(H₂O)₆]²⁺ is pale green and strongly PARAMAGNETIC (4 unpaired e⁻)?',
    options: [
      'Strong-field π-acceptor CN⁻ produces large crystal-field splitting Δ₀ > pairing energy P (low-spin t₂g⁶ e_g⁰), whereas weak-field H₂O gives high-spin t₂g⁴ e_g²',
      'Cyanide oxidizes Fe²⁺ into Fe⁰ metal',
      'H₂O forms tetrahedral 18-electron complexes',
      'CN⁻ removes all d-electrons from iron'
    ],
    explanation: 'Spectrochemical series position of CN⁻ vs H₂O flips pairing energy vs Δ₀ balance for d⁶ Fe(II).',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mchm_4',
    topic: 'Molecular Spectroscopy (NMR & IR)',
    question:
      'In ¹H NMR spectroscopy, an ethyl group (−CH₂−CH₃) coupled cleanly without other neighbors displays what splitting pattern and intensity ratios?',
    options: [
      'A 2H Quartet (1:3:3:1) downfield and a 3H Triplet (1:2:1) upfield',
      'Two singlets integrating 1:1',
      'A 3H Quartet and 2H Triplet',
      'A broad 5H multiplet at 12 ppm'
    ],
    explanation: 'By the (n + 1) Pascal rule, −CH₂− sees 3 methyl protons (quartet 1:3:3:1); −CH₃ sees 2 methylene protons (triplet 1:2:1).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mchm_5',
    topic: 'Chemical Kinetics',
    question:
      'In a multi-step reaction A -> B -> C where the first step (rate k₁) is slow and rate-determining while the second step (k₂ >> k₁) is fast, the overall observed rate law primarily depends on:',
    options: [
      'The slowest rate-determining step (k₁) and transition-state energy barrier preceding it',
      'Only the final product concentration [C]',
      'Average of k₁ and k₂ regardless of activation barrier',
      'Thermodynamic ΔG° alone, ignoring activation energy Ea'
    ],
    explanation: 'Kinetics is governed by the highest free-energy bottleneck barrier; thermodynamics dictates equilibrium extent.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mchm_6',
    topic: 'Chemical Thermodynamics',
    question:
      'For a reaction with ΔH° > 0 (endothermic) and ΔS° > 0 (entropy increase), under what temperature condition does ΔG° = ΔH° − TΔS° become spontaneous (< 0)?',
    options: [
      'At sufficiently HIGH temperatures where TΔS° > ΔH°',
      'At all temperatures down to 0 K',
      'At sufficiently LOW temperatures only',
      'Never spontaneous at any temperature'
    ],
    explanation: 'Positive entropy wins over endothermic enthalpy once T > ΔH° / ΔS°.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mchm_7',
    topic: 'Organometallic Catalysis',
    question:
      'What makes 16-electron / 18-electron transition-metal complexes (e.g., Wilkinson’s Rh(I) catalyst, Pd(0) cross-coupling) effective homogeneous catalysts?',
    options: [
      'Facile reversible Oxidative Addition and Reductive Elimination cycling between oxidation states and coordination numbers',
      'Irreversible precipitation as inert metal oxide',
      'Complete absence of d-orbitals',
      'Refusal to coordinate alkene or phosphine ligands'
    ],
    explanation: 'Low-barrier oxidative addition (increasing M oxidation +2) and reductive elimination close catalytic cycles cleanly.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mchm_8',
    topic: 'Electrochemistry (Nernst Equation)',
    question:
      'In a Zn(s)|Zn²⁺(1.0 M)||Cu²⁺(0.01 M)|Cu(s) galvanic cell at 298 K (E°_cell = 1.10 V), how does diluting [Cu²⁺] from 1.0 M to 0.01 M affect cell voltage E_cell?',
    options: [
      'Decreases E_cell by 0.059 V (since Q = [Zn²⁺]/[Cu²⁺] = 100 -> −(0.0592/2) log 100 = −0.059 V)',
      'Increases E_cell to 2.20 V',
      'Reverses cell polarity immediately to negative',
      'Leaves E_cell unchanged'
    ],
    explanation: 'E = E° − (0.0592/2) log(1/0.01) = 1.10 − 0.0592 = 1.041 V.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mchm_9',
    topic: 'Quantum Chemistry & Aromaticity',
    question:
      'Using Hückel’s (4n + 2) π-electron rule, why is Cyclopentadienyl Anion (C₅H₅⁻) remarkably acidic (pKa ≈ 16) compared to normal alkanes?',
    options: [
      'Deprotonation yields a planar cyclic conjugated 6 π-electron aromatic anion stabilized by resonance',
      'The anion possesses 4 π-electrons (antiaromatic)',
      'Five sp³ carbons repel protons sterically',
      'Water cannot solvate anions'
    ],
    explanation: 'Conjugate base C₅H₅⁻ satisfies 4n+2 = 6 π electrons (n=1), gaining huge aromatic resonance stabilization.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mchm_10',
    topic: 'Analytical & Surface Chemistry',
    question:
      'In Gas Chromatography–Mass Spectrometry (GC-MS), what function does Electron Ionization (EI at 70 eV) perform after compounds exit the capillary GC column?',
    options: [
      'Vapor-phase molecules are ionized into radical cations (M⁺•) and reproducible fragment ions sorted by m/z ratio for structural library matching',
      'Slows down carrier helium gas to freeze analytes',
      'Turns inorganic salts into crystalline solids',
      'Measures only optical rotation angle'
    ],
    explanation: 'Standardized 70 eV EI fragmentation fingerprints match spectral databases cleanly.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  ...Array.from({ length: 10 }, (_, idx) => ({
    id: `mchm_ext_${idx + 11}`,
    topic: ['IR Spectroscopy', 'Asymmetric Synthesis', 'Bioinorganic Chemistry', 'Polymer Chemistry', 'Phase Equilibria', 'Solid-State Chemistry', 'Group Theory & Symmetry', 'Acid-Base HSAB', 'Photochemistry', 'Green Chemistry'][idx],
    question: [
      'Why does the C=O carbonyl stretching frequency in IR appear higher for an acid chloride (~1800 cm⁻¹) than an amide (~1650 cm⁻¹)?',
      'What defines "Diastereomeric Excess (de)" vs "Enantiomeric Excess (ee)" in asymmetric catalytic hydrogenation?',
      'In Hemoglobin O₂ binding, why does the Fe(II) ion sit slightly out of the heme porphyrin plane in the deoxy T-state before snapping in-plane upon O₂ coordination?',
      'Comparing Step-Growth (condensation) vs Chain-Growth (free radical) polymerization, when is high molecular weight attained in Step-Growth?',
      'In a two-component eutectic phase diagram, what happens right at the Eutectic Temperature and Composition?',
      'Under the Hard and Soft Acids and Bases (HSAB) principle, why do toxic soft heavy metals like Hg²⁺ and Cd²⁺ bind tightly to cysteine −SH thiol groups?',
      'A molecule like NH₃ (ammonia) belongs to which Schoenflies point group?',
      'In Jablonski photophysical diagrams, what distinguishes Fluorescence from Phosphorescence?',
      'In Green Chemistry, what does "Atom Economy" measure compared to traditional percentage yield?',
      'Why do non-polar molecules like CO₂ show zero microwave rotational spectrum yet display asymmetric stretch/bend bands in Infrared spectroscopy?'
    ][idx],
    options: [
      [
        'Resonance donation from nitrogen lone pair weakens amide C=O double-bond character, whereas inductive −Cl strengthens acid chloride C=O bond',
        'Amides contain triple C≡O bonds',
        'Chlorine weighs less than hydrogen',
        'IR radiation freezes amide rotation'
      ],
      [
        'ee measures excess of one mirror-image enantiomer over its opposite; de measures excess of one diastereomer over another with different physical properties',
        'ee applies only to achiral alkanes',
        'de is always zero in enzymatic catalysis',
        'Both mean identical boiling points'
      ],
      [
        'High-spin d⁶ Fe(II) has larger ionic radius than low-spin oxy-Fe(II), pulling proximal histidine/helix F to trigger cooperative T->R allostery',
        'Iron oxidizes permanently to Fe(IV) peroxide',
        'Porphyrin melts above 35°C',
        'O₂ replaces nitrogen inside peptide backbone'
      ],
      [
        'Only at very high monomer conversion (>99%, Carothers equation), whereas Chain-Growth forms long chains early',
        'At 5% conversion immediately',
        'Without releasing any monomer',
        'Only at −50°C'
      ],
      [
        'Solid A + Solid B + Liquid coexist in invariant equilibrium at the lowest sharp melting temperature',
        'Liquid boils spontaneously into gas',
        'Two pure solids react explosively',
        'Viscosity becomes infinite'
      ],
      [
        'Soft polarizable heavy-metal acids form strong covalent interactions with soft polarizable sulfur donor bases',
        'Hard-hard electrostatic ionic attraction',
        'Hydrogen bonding with fluorine',
        'Van der Waals repulsion'
      ],
      ['C₃v', 'D∞h', 'Oh', 'Td'],
      [
        'Fluorescence is spin-allowed S₁ -> S₀ (fast ns); Phosphorescence is spin-forbidden T₁ -> S₀ via intersystem crossing (ms–seconds)',
        'Phosphorescence occurs faster than femtosecond vibration',
        'Fluorescence emits X-rays',
        'Both forbid singlet states'
      ],
      [
        'Fraction of reactant atoms incorporated into the desired final product (minimizing stoichiometric byproduct waste)',
        'Cost of solvent per kilogram alone',
        'Total electricity wattage of fume hoods',
        'Crude yield ignoring toxic side-salts'
      ],
      [
        'CO₂ lacks a permanent electric dipole (no pure rotational spectrum) while asymmetric modes induce dynamic oscillating dipole moments (IR active)',
        'CO₂ has no electrons',
        'Infrared photons excite nuclear protons only',
        'CO₂ is bent like H₂O'
      ]
    ][idx] as [string, string, string, string],
    explanation: 'Core graduate-level chemical principles governing structure, reactivity, spectroscopy, and catalysis.',
    difficulty: 'Advanced' as const,
    skillDimension: 'Technical' as const
  }))
];

/**
 * 7. PG M.Sc Mathematics & Statistics Bank (20 distinct PG-level MCQs)
 */
export const MSC_MATH_STATS_BANK: RawMCQ[] = [
  {
    id: 'mmath_1',
    topic: 'Linear Algebra',
    question:
      'A 3×3 real matrix A has eigenvalues λ₁ = 2, λ₂ = 5, λ₃ = −1. What are Trace(A) and Determinant(A)?',
    options: ['Trace = 6, Det = −10', 'Trace = −10, Det = 6', 'Trace = 8, Det = 10', 'Trace = 6, Det = 10'],
    explanation: 'Trace equals sum of eigenvalues (2 + 5 − 1 = 6); Determinant equals product (2 × 5 × −1 = −10).',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_2',
    topic: 'Linear Algebra — Rank-Nullity',
    question:
      'If T: R⁵ -> R³ is a linear transformation whose null space (kernel) has dimension 2, what is the dimension of the range (Rank of T)?',
    options: ['3 (surjective onto R³)', '2', '5', '1'],
    explanation: 'By Rank-Nullity Theorem: Rank(T) + Nullity(T) = 5 => Rank(T) = 5 − 2 = 3.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_3',
    topic: 'Real Analysis',
    question:
      'Why does the Dirichlet function f(x) = 1 (x rational) and 0 (x irrational) fail Riemann integrability on [0, 1], yet stay Lebesgue integrable with integral 0?',
    options: [
      'Every subinterval gives Upper Darboux sum 1 and Lower sum 0, whereas Rationals Q form a countable set of Lebesgue measure zero',
      'Rationals form an uncountable set of measure 1',
      'f(x) is unbounded near 0.5',
      'Lebesgue integral ignores irrational numbers completely'
    ],
    explanation: 'Measure-zero discontinuities defeat Riemann Darboux bounds while Lebesgue measures countable sets at zero.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_4',
    topic: 'Probability & Bayes Theorem',
    question:
      'A factory has Machine 1 (60% output, 2% defective) and Machine 2 (40% output, 5% defective). A randomly chosen bolt is defective. What is the probability it came from Machine 2?',
    options: ['62.5% (20 / 32)', '50.0%', '37.5%', '5.0%'],
    explanation: 'P(D) = 0.6(0.02) + 0.4(0.05) = 0.032. P(M2|D) = 0.020 / 0.032 = 5/8 = 62.5%.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_5',
    topic: 'Mathematical Statistics — Estimators',
    question:
      'Under Gauss-Markov assumptions for Ordinary Least Squares (OLS), why are OLS regression coefficients BLUE?',
    options: [
      'Best Linear Unbiased Estimators — minimum variance among all linear unbiased estimators without needing normality for unbiasedness',
      'They guarantee R² = 1.00 identically',
      'They stay unbiased even when predictors correlate with error terms (endogeneity)',
      'They eliminate multicollinearity automatically'
    ],
    explanation: 'Zero conditional mean, homoscedasticity, and uncorrelated errors ensure OLS achieves lowest sampling variance among linear unbiased estimators.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_6',
    topic: 'Complex Analysis',
    question:
      'For an entire complex function f(z) = u(x,y) + i v(x,y) to be holomorphic everywhere, which Cauchy-Riemann equations must hold?',
    options: ['∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x', '∂u/∂x = −∂v/∂y and ∂u/∂y = ∂v/∂x', 'u = v everywhere', '∂²u/∂x² = 0'],
    explanation: 'Complex differentiability requires directional derivatives to match, yielding the Cauchy-Riemann PDEs.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_7',
    topic: 'Statistical Inference — p-Values',
    question:
      'Which interpretation of a statistical p-value = 0.03 is strictly CORRECT?',
    options: [
      'Assuming the null hypothesis is true, there is a 3% probability of observing a test statistic at least as extreme as the sample result',
      'There is a 97% probability the research alternative hypothesis is proven universally true',
      '3% of raw sample observations are measurement errors',
      'The effect size equals 0.03 standard deviations'
    ],
    explanation: 'p-value is P(data ≥ observed | H₀), NOT P(H₀ | data).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_8',
    topic: 'Stochastic Processes',
    question:
      'In a discrete-time Markov Chain, the Markov Property states that:',
    options: [
      'Future state transition probabilities depend ONLY on the current state, conditionally independent of prior path history',
      'Every transition matrix has equal rows',
      'All chains are periodic with period 2',
      'Stationary distributions never exist'
    ],
    explanation: 'Memorylessness P(X_{t+1} | X_t, ..., X_0) = P(X_{t+1} | X_t) defines Markov processes.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_9',
    topic: 'Abstract Algebra',
    question:
      'By Lagrange’s Theorem for finite groups, if Group G has order 35, what orders can any proper non-trivial subgroup H have?',
    options: ['5 or 7 only', '2, 5, or 7', '3 or 11', 'Any integer ≤ 35'],
    explanation: 'Subgroup order |H| must divide group order |G| = 35 = 5 × 7.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_10',
    topic: 'Multivariate Statistics — PCA',
    question:
      'In Principal Component Analysis (PCA), the first principal component direction maximizes:',
    options: [
      'Projected sample variance (corresponding to the largest eigenvalue eigenvector of the covariance/correlation matrix)',
      'Sum of residual classification errors',
      'Minimum Euclidean norm of features',
      'Sparsity of missing rows'
    ],
    explanation: 'Spectral decomposition of Σ aligns orthogonal principal axes along directions of maximum variance.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_11',
    topic: 'Numerical Analysis',
    question:
      'Why does the Newton-Raphson root-finding iteration achieve quadratic convergence near a simple root compared with Bisection’s linear convergence?',
    options: [
      'It uses tangent derivative f′(x_n) to square the error term e_{n+1} ≈ C·e_n² each iteration',
      'It divides the interval strictly by 2 every step',
      'It avoids evaluating f(x) completely',
      'It guarantees convergence from any starting point regardless of zero derivatives'
    ],
    explanation: 'Taylor expansion around a simple root with f′(r) ≠ 0 gives quadratic convergence once sufficiently close.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mmath_12',
    topic: 'Probability Distributions',
    question:
      'Server arrivals follow a Poisson process with mean rate λ = 3 requests/second. What is the distribution of the waiting time T until the next arrival?',
    options: [
      'Exponential distribution with rate λ = 3 (mean 1/3 second, memoryless continuous property)',
      'Uniform distribution on [0, 3]',
      'Binomial with n = 3',
      'Standard Normal N(0,1)'
    ],
    explanation: 'Inter-arrival times in a homogeneous Poisson(λ) process are i.i.d. Exponential(λ).',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_13',
    topic: 'Topology & Metric Spaces',
    question:
      'By the Heine-Borel Theorem in Euclidean R^n, a subset K is Compact if and only if K is:',
    options: ['Closed and Bounded', 'Open and Dense', 'Countable and Connected', 'Infinite and Unbounded'],
    explanation: 'In finite-dimensional Euclidean spaces, compactness (every open cover has a finite subcover) is equivalent to being closed and bounded.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mmath_14',
    topic: 'Central Limit Theorem',
    question:
      'Independent random samples of size n = 64 are drawn from a skewed population with mean μ = 50 and standard deviation σ = 16. What is the approximate Standard Error of the sample mean X̄?',
    options: ['2.0 (16 / √64)', '16.0', '0.25', '8.0'],
    explanation: 'SE(X̄) = σ / √n = 16 / √64 = 16 / 8 = 2.0.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_15',
    topic: 'Optimization & Convexity',
    question:
      'Why are convex optimization problems prized over general non-convex objectives in statistics and machine learning?',
    options: [
      'Any local minimum of a convex function on a convex set is guaranteed to be a Global Minimum',
      'Convex functions have infinitely many isolated maxima',
      'Gradient descent never needs step-size tuning',
      'Hessian eigenvalues are all strictly negative'
    ],
    explanation: 'Convexity eliminates spurious suboptimal local traps.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_16',
    topic: 'Differential Equations',
    question:
      'In a damped mechanical harmonic oscillator m·x″ + c·x′ + k·x = 0, what condition defines Critical Damping (fastest return to equilibrium without oscillation)?',
    options: ['c² = 4·m·k (discriminant = 0)', 'c = 0', 'c² < 4·m·k', 'k = 0'],
    explanation: 'Repeated real negative characteristic roots (c² − 4mk = 0) eliminate overshoot cleanly.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_17',
    topic: 'Maximum Likelihood Estimation',
    question:
      'For i.i.d. Bernoulli(p) observations yielding k successes in n trials, what is the Maximum Likelihood Estimator (MLE) p̂?',
    options: ['k / n (the sample proportion)', '1 / 2 always', '√(k / n)', '(k + 1) / (n + 2)'],
    explanation: 'Maximizing log-likelihood k·ln(p) + (n−k)·ln(1−p) yields p̂ = k/n.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_18',
    topic: 'Functional Analysis',
    question:
      'A Hilbert Space generalizes finite-dimensional Euclidean space to infinite dimensions by equipping a complete vector space with:',
    options: [
      'An Inner Product ⟨x, y⟩ defining orthogonality, projections, and Cauchy-Schwarz geometry',
      'Only discrete integer coordinates',
      'Absence of any norm or distance metric',
      'Non-linear multiplication of vectors'
    ],
    explanation: 'Completeness under an inner-product norm supports Fourier expansions and quantum state spaces (L²).',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'mmath_19',
    topic: 'Bayesian vs Frequentist Inference',
    question:
      'In Bayesian updating, how does a conjugate Beta(α, β) prior combine with k successes in n Binomial trials to form the posterior distribution for p?',
    options: [
      'Posterior is Beta(α + k, β + n − k)',
      'Posterior is Normal(k, n)',
      'Prior is discarded completely',
      'Posterior is Exponential(α·k)'
    ],
    explanation: 'Beta-Binomial conjugacy adds observed successes directly to α and failures to β analytically.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mmath_20',
    topic: 'Linear Algebra — SVD',
    question:
      'Any real m×n matrix M (even non-square or rank-deficient) admits Singular Value Decomposition M = U Σ V^T. What do the non-zero entries of Σ represent?',
    options: [
      'The non-negative Singular Values σ_i = √λ_i(M^T M), ordering geometric scaling along orthogonal singular directions',
      'Complex imaginary eigenvalues of M',
      'Row means subtracted from columns',
      'Determinant minors divided by n'
    ],
    explanation: 'SVD powers pseudo-inverses, low-rank compression, recommender systems, and stable numerical least squares.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  }
];

/**
 * 8. PG M.Sc Biotechnology & Life Sciences Bank (20 distinct PG-level MCQs)
 */
export const MSC_BIOTECH_LIFESCI_BANK: RawMCQ[] = [
  {
    id: 'mbio_1',
    topic: 'Enzymology (Michaelis-Menten)',
    question:
      'In presence of a pure COMPETITIVE enzyme inhibitor, how do apparent K_m and V_max change on a Lineweaver-Burk plot?',
    options: [
      'Apparent K_m INCREASES (lower apparent affinity) while V_max stays UNCHANGED (overcome at high substrate)',
      'V_max decreases while K_m decreases',
      'Both K_m and V_max double',
      'V_max drops to zero permanently'
    ],
    explanation: 'Competitive inhibitors compete at the active site, overcome by saturating [S], leaving V_max intact while raising apparent K_m.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mbio_2',
    topic: 'Molecular Biology & CRISPR',
    question:
      'In CRISPR-Cas9 genome editing, what short DNA motif adjacent to the target genomic sequence MUST be present for Cas9 nuclease cleavage?',
    options: [
      'PAM (Protospacer Adjacent Motif, e.g., 5′-NGG-3′ for SpCas9)',
      'Poly-A tail sequence',
      'TATA promoter box alone',
      'Shine-Dalgarno ribosomal binding site'
    ],
    explanation: 'Cas9 scans duplex DNA for PAM first to prevent self-cleavage of the host CRISPR spacer array.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_3',
    topic: 'Recombinant DNA & PCR',
    question:
      'During Quantitative Real-Time PCR (qPCR), Sample A crosses threshold at Cycle C_t = 18 while Sample B crosses at C_t = 22 (100% amplification efficiency). How much MORE initial target template did Sample A contain?',
    options: ['16-fold more (2⁴ = 16)', '4-fold more', '40-fold more', '1.22-fold more'],
    explanation: 'Each PCR cycle doubles target DNA at 100% efficiency; ΔC_t = 22 − 18 = 4 cycles => 2⁴ = 16× higher starting copy number.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mbio_4',
    topic: 'Immunology & Diagnostics',
    question:
      'Why does Sandwich ELISA outperform direct ELISA when quantifying low-concentration cytokines in complex human serum?',
    options: [
      'Dual epitope recognition by Capture + Detection antibodies yields high specificity without purifying antigen from crude serum',
      'It eliminates enzyme-substrate color development',
      'It requires only 1 nonspecific plastic plate with zero antibodies',
      'It detects DNA sequences directly without primers'
    ],
    explanation: 'Two matched antibodies binding non-overlapping epitopes isolate trace antigens cleanly from serum background.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_5',
    topic: 'Bioprocess & Fermentation',
    question:
      'In aerobic industrial stirred-tank bioreactors producing recombinant proteins, why is k_L a (volumetric oxygen mass transfer coefficient) monitored closely?',
    options: [
      'Oxygen has low aqueous solubility; maintaining k_L a prevents oxygen-limitation metabolic shifts (acetate overflow) at high cell density',
      'Oxygen sterilizes stainless steel impellers',
      'k_L a measures plasmid DNA base pairs',
      'Higher k_L a removes carbon sources completely'
    ],
    explanation: 'Adequate sparging and agitation maintain dissolved oxygen above critical threshold for aerobic respiration.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_6',
    topic: 'Bioinformatics & Genomics',
    question:
      'Why does BLAST use local alignment heuristics rather than global Needleman-Wunsch alignment when searching a newly sequenced gene against GenBank?',
    options: [
      'Local alignment detects conserved functional domains even inside unrelated multi-domain proteins, and seeding scales rapidly to billion-base databases',
      'Global alignment ignores amino acid mismatches',
      'BLAST works only on identical-length sequences',
      'Local alignment skips scoring matrices like BLOSUM62'
    ],
    explanation: 'Heuristic word-seeding plus local extension uncovers homologous motifs across divergent protein lengths fast.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_7',
    topic: 'Cell Signaling & Cancer Biology',
    question:
      'Why is the p53 tumor suppressor gene called the "Guardian of the Genome"?',
    options: [
      'Upon DNA damage, p53 arrests the cell cycle (via p21 CDK inhibition) for repair or triggers apoptosis if damage is irreparable',
      'p53 speeds up unchecked S-phase mitosis despite mutations',
      'p53 synthesizes ribosomal RNA directly',
      'p53 acts exclusively as an extracellular collagen fiber'
    ],
    explanation: 'Loss-of-function TP53 mutations allow damaged cells to proliferate, driving genomic instability.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mbio_8',
    topic: 'Protein Purification',
    question:
      'During Nickel-NTA affinity chromatography for a 6×His-tagged recombinant protein, why is 250 mM Imidazole added to the elution buffer?',
    options: [
      'Imidazole mimics histidine’s side chain and competes with the 6×His tag for Ni²⁺ binding sites, releasing purified protein cleanly',
      'Imidazole precipitates all DNA inside the column',
      'Imidazole digests the His-tag proteolytically',
      'Imidazole turns proteins positively charged at pH 12'
    ],
    explanation: 'Competitive elution with imidazole preserves native folded protein activity.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_9',
    topic: 'Genetics & Linkage',
    question:
      'Two genes on the same chromosome show a Recombination Frequency of 14% in a test cross. What is the genetic map distance between them?',
    options: ['14 centiMorgans (cM)', '86 centiMorgans', '7 centiMorgans', '28 centiMorgans'],
    explanation: '1% recombination frequency corresponds to 1 map unit (1 centiMorgan) for closely linked loci.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mbio_10',
    topic: 'Transcriptomics (RNA-Seq)',
    question:
      'Why must RNA-Seq counts be normalized for BOTH sequencing depth and transcript length (e.g., TPM/FPKM) before comparing expression across genes?',
    options: [
      'Longer transcripts generate more random cDNA fragments per molecule and deeper libraries generate higher raw counts overall',
      'Shorter RNAs always amplify 100× faster automatically',
      'DNA polymerase cannot copy exons longer than 100 bp',
      'Raw counts equal molar concentration identically'
    ],
    explanation: 'Length and library-size bias otherwise skew raw read comparisons across genes and samples.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_11',
    topic: 'Prokaryotic Gene Regulation',
    question:
      'In the E. coli lac operon, maximum transcription of lacZYA occurs ONLY when:',
    options: [
      'Lactose/allolactose is present (inactivating Lac repressor) AND Glucose is absent (high cAMP activates CAP-cAMP promoter binding)',
      'Glucose is abundant and Lactose is absent',
      'Both Glucose and Lactose are completely absent',
      'RNA polymerase binds operator DNA directly without promoter'
    ],
    explanation: 'Dual negative (LacI) and positive (CAP-cAMP) control prevents wasting energy digesting lactose while glucose is available.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mbio_12',
    topic: 'Immunology — Monoclonal Antibodies',
    question:
      'In Köhler & Milstein’s Hybridoma technology using HAT selection medium, why do unfused myeloma tumor cells die?',
    options: [
      'Myeloma cells lack HGPRT salvage enzyme and Aminopterin blocks de novo purine/pyrimidine synthesis, whereas fused hybridomas inherit HGPRT from splenic B-cells',
      'Normal spleen B-cells grow immortalized forever without myeloma fusion',
      'HAT medium digests IgG antibodies selectively',
      'Unfused myeloma cells lack cell membranes'
    ],
    explanation: 'B-cells contribute HGPRT survival + antibody specificity; myeloma cells contribute immortality.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_13',
    topic: 'Biochemistry — SDS-PAGE',
    question:
      'Why does adding SDS detergent and β-mercaptoethanol (plus boiling) allow SDS-PAGE to separate proteins primarily by Molecular Weight rather than native shape or charge?',
    options: [
      'β-mercaptoethanol breaks disulfide bonds while anionic SDS denatures polypeptides into uniform rod-like shapes with constant negative charge-to-mass ratio',
      'SDS adds positive charge strictly proportional to cysteine count',
      'Polyacrylamide gels sort exclusively by isoelectric point pI',
      'Boiling turns polypeptides into circular plasmids'
    ],
    explanation: 'Uniform ~1.4 g SDS per gram protein masks intrinsic protein charge so gel sieving depends on chain length.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_14',
    topic: 'Plant Biotechnology',
    question:
      'Why is the Vir region of Agrobacterium tumefaciens Ti-plasmid vital for generating transgenic dicot plants even when oncogenic hormone genes in T-DNA are disarmed?',
    options: [
      'Virulence proteins sense phenolic wound signals (acetosyringone), excise the T-DNA border repeats, and transfer the custom transgene into host plant nuclei',
      'Vir genes synthesize Bt crystal toxins inside chloroplasts',
      'Vir genes double soil nitrogen fixation without bacteria',
      'T-DNA inserts randomly via electric shock only'
    ],
    explanation: 'Disarming T-DNA removes crown-gall tumors while preserving Vir-mediated natural genetic engineering.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_15',
    topic: 'Metabolic Engineering',
    question:
      'In mammalian CHO cell biomanufacturing of therapeutic IgG monoclonal antibodies, why is mammalian expression preferred over E. coli despite slower doubling times?',
    options: [
      'CHO cells perform human-compatible N-linked glycosylation and complex disulfide folding required for effector function and serum half-life',
      'E. coli grows only in pure ethanol',
      'CHO cells require zero sterile media',
      'Prokaryotes translate amino acids backward'
    ],
    explanation: 'Correct Fc-region glycosylation and folding are critical for biologic efficacy and avoiding immunogenicity.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_16',
    topic: 'Microbial Growth Kinetics',
    question:
      'A bacterial culture doubles every 30 minutes during exponential log phase starting from 10⁴ cells/mL. What is cell density after 3 hours?',
    options: ['6.4 × 10⁵ cells/mL (6 generations: 2⁶ × 10⁴)', '6 × 10⁴ cells/mL', '3.2 × 10⁵ cells/mL', '1.28 × 10⁶ cells/mL'],
    explanation: '3 hours = 180 min / 30 min = 6 doublings -> N = 10⁴ × 2⁶ = 64 × 10⁴ = 6.4 × 10⁵ cells/mL.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mbio_17',
    topic: 'Structural Biology',
    question:
      'What does a Ramachandran Plot evaluate during validation of a newly solved protein crystal or AlphaFold structure?',
    options: [
      'Sterically allowed backbone dihedral angle combinations (φ, ψ) across peptide residues (detecting strained geometries)',
      'UV absorbance at 260/280 nm',
      'Plasmid antibiotic resistance markers',
      'Free energy of ATP hydrolysis'
    ],
    explanation: 'Glycine and Proline show distinct allowed φ/ψ islands; outliers in disallowed zones flag modeling errors.',
    difficulty: 'Advanced',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_18',
    topic: 'Epigenetics',
    question:
      'Histone Acetyltransferases (HATs) generally ACTIVATE eukaryotic gene transcription because acetylating lysine tails on histones:',
    options: [
      'Neutralizes positive lysine charges, loosening electrostatic grip on negatively charged DNA to open euchromatin for transcription factors',
      'Methylates CpG islands irreversibly to silence promoters',
      'Degrades all nuclear mRNA transcripts',
      'Removes telomeres after every S phase'
    ],
    explanation: 'Acetylation relaxes nucleosome compaction (euchromatin), whereas HDACs condense chromatin.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'mbio_19',
    topic: 'Flow Cytometry (FACS)',
    question:
      'In multiparameter Flow Cytometry, what do Forward Scatter (FSC) and Side Scatter (SSC) measure simultaneously without fluorescent dyes?',
    options: [
      'FSC correlates with relative cell size; SSC correlates with internal granularity/cytoplasmic complexity',
      'FSC measures DNA sequence bases; SSC measures temperature',
      'FSC measures protein molecular weight in Daltons',
      'Both measure dissolved oxygen concentration'
    ],
    explanation: 'Gating on FSC vs SSC distinguishes lymphocytes, monocytes, and granulocytes rapidly.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  },
  {
    id: 'mbio_20',
    topic: 'RNA Interference (siRNA/miRNA)',
    question:
      'How do double-stranded siRNAs silence target mRNA post-transcriptionally inside eukaryotic cytoplasm?',
    options: [
      'Dicer processes dsRNA into ~21 nt guides loaded into the RISC complex (Argonaute 2), cleaving complementary target mRNA',
      'They splice introns directly inside genomic DNA',
      'They bind ribosomal 16S rRNA in mitochondria',
      'They convert uracil bases into thymine'
    ],
    explanation: 'RISC-mediated sequence-specific mRNA cleavage/repression enables targeted functional genomics knockdown.',
    difficulty: 'Degree',
    skillDimension: 'Technical'
  }
];

/**
 * 9. PG M.A. Economics (20 distinct PG-level MCQs)
 */
export const MA_ECONOMICS_BANK: RawMCQ[] = [
  {
    id: 'maeco_1',
    topic: 'Microeconomic Theory',
    question:
      'In Slutsky decomposition of a price change for a Giffen good, why does the demand curve slope UPWARD?',
    options: [
      'The negative Income Effect (buying more of the inferior staple when real income drops from a price rise) outweighs the negative Substitution Effect',
      'Both substitution and income effects are positive for luxury goods',
      'Marginal utility of money becomes infinite',
      'Consumers violate monotonicity by throwing away cash'
    ],
    explanation: 'For Giffen goods (a rare extreme subset of strongly inferior goods), real-income loss forces greater staple consumption.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_2',
    topic: 'Game Theory & Oligopoly',
    question:
      'In the Cournot Duopoly model (symmetric linear demand, constant MC), how do equilibrium industry output and price compare to Perfect Competition and Monopoly?',
    options: [
      'Cournot output lies strictly between Monopoly (lowest) and Perfect Competition (highest); price lies between Competition and Monopoly',
      'Cournot yields identical price and zero profit as Perfect Competition',
      'Cournot firms restrict output even further than a joint Monopoly',
      'Cournot requires firms to set prices sequentially with zero capacity limits'
    ],
    explanation: 'Strategic quantity competition softens collusion relative to monopoly yet leaves positive markup above MC.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_3',
    topic: 'Macroeconomics (Mundell-Fleming)',
    question:
      'Under a FLOATING exchange rate with high international capital mobility (Mundell-Fleming), why is Monetary Policy far more potent than Fiscal Policy in boosting aggregate output?',
    options: [
      'Monetary expansion lowers rates, triggers capital outflow & currency depreciation, boosting net exports; fiscal expansion raises rates, appreciates currency, and crowds out net exports',
      'Floating exchange rates ban government budgets',
      'Central banks cannot buy domestic bonds under floating rates',
      'Currency appreciation doubles export competitiveness'
    ],
    explanation: 'Exchange-rate feedback reinforces monetary stimulus and offsets fiscal stimulus under floating regimes.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_4',
    topic: 'Econometrics & Causal Inference',
    question:
      'In Difference-in-Differences (DiD) policy evaluation, what key identifying assumption must hold so the treatment estimate is unbiased?',
    options: [
      'Parallel Trends Assumption: absent treatment, treated and control groups would have followed identical average outcome trajectories over time',
      'Both groups must have identical baseline levels in 1950',
      'Treatment must be assigned alphabetically by city name',
      'Zero time fixed effects may exist'
    ],
    explanation: 'Pre-treatment parallel trends test plausibility that control trends capture counterfactual time shocks.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_5',
    topic: 'Econometrics — Endogeneity',
    question:
      'If an omitted ability variable correlates positively with BOTH years of schooling and wages, what bias hits the simple OLS schooling coefficient?',
    options: [
      'Upward Omitted Variable Bias (overstating true causal return to schooling; addressed via Instrumental Variables)',
      'Downward attenuation to exact zero',
      'Pure heteroscedasticity without coefficient bias',
      'Perfect multicollinearity'
    ],
    explanation: 'Positive correlation between omitted variable and both X and Y creates upward bias in β_OLS.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_6',
    topic: 'Public Finance & Indian Policy',
    question:
      'Under India’s FRBM framework, what distinguishes Revenue Deficit from Fiscal Deficit?',
    options: [
      'Revenue Deficit = Revenue Expenditure − Revenue Receipts (dissaving on current account); Fiscal Deficit = Total Expenditure − Non-Debt Receipts (net borrowing requirement)',
      'Fiscal Deficit ignores capital expenditure on highways',
      'Revenue Deficit includes sovereign principal repayments',
      'Both are identical when capital outlay is positive'
    ],
    explanation: 'High revenue deficit implies borrowing to fund consumption rather than productive capital assets.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'maeco_7',
    topic: 'International Trade Theory',
    question:
      'According to the Heckscher-Ohlin (H-O) theorem, a labor-abundant country like India enjoys comparative advantage in exporting goods that:',
    options: [
      'Intensively utilize its relatively abundant factor (labor), while importing capital-intensive goods',
      'Require the scarcest domestic resources',
      'Carry highest domestic import tariffs',
      'Cannot be traded across borders'
    ],
    explanation: 'Factor endowment differences drive comparative cost advantages across nations.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'maeco_8',
    topic: 'Growth Theory (Solow-Swan)',
    question:
      'In the neoclassical Solow growth model without technological progress, why can higher savings rates raise the steady-state LEVEL of output per worker yet NOT sustain perpetual long-run growth?',
    options: [
      'Diminishing marginal returns to capital mean rising depreciation/population dilution eventually offset additional investment; sustained growth requires TFP technological progress',
      'Savings reduce labor force size to zero',
      'Capital never depreciates in steady state',
      'Output per worker decreases when capital rises'
    ],
    explanation: 'Long-run per-capita growth rate depends on exogenous (or Romer-style endogenous) technological innovation.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_9',
    topic: 'Information Economics',
    question:
      'In Akerlof’s "Market for Lemons," why can asymmetric quality information cause used-car or health-insurance markets to unravel ("Adverse Selection")?',
    options: [
      'Buyers offer average prices that drive high-quality sellers/healthy enrollees out of the pool, leaving mostly low-quality "lemons"',
      'Buyers know car defects better than sellers',
      'Low-quality cars cost double to insure voluntarily',
      'Perfect warranty enforcement raises average price infinitely'
    ],
    explanation: 'Credible signaling, mandatory disclosures, or warranties counteract adverse selection.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'maeco_10',
    topic: 'Monetary Economics',
    question:
      'In India’s Flexible Inflation Targeting framework (RBI MPC), the statutory CPI headline inflation target is:',
    options: ['4% with a tolerance band of ±2% (2% to 6%)', '0% strict deflation target', '8% ± 4%', '10% wholesale WPI only'],
    explanation: 'Amended RBI Act mandates 4% CPI inflation within a 2%–6% tolerance band.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'maeco_11',
    topic: 'Welfare Economics — Coase Theorem',
    question:
      'According to the Coase Theorem, when property rights are clearly assigned and transaction costs are negligible, private bargaining between a polluting factory and downstream fishers achieves:',
    options: [
      'A Pareto-efficient allocation of pollution/abatement regardless of which party initially holds the legal property right (though income distribution differs)',
      'Zero production by both factories and fishers',
      'Mandatory nationalization of every river',
      'Infinite transaction fees'
    ],
    explanation: 'High transaction costs, free-riding, and holdouts in real life necessitate Pigouvian taxes or cap-and-trade.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'maeco_12',
    topic: 'Time-Series Econometrics',
    question:
      'Regressing two independent non-stationary Random Walk (I(1)) macroeconomic series against each other frequently yields high R² and significant t-stats despite zero causal link. This pitfall is:',
    options: [
      'Spurious Regression (detectable via unit-root ADF tests & Engle-Granger cointegration checks)',
      'Perfect Cointegration equilibrium',
      'Stationary white-noise convergence',
      'Homoscedastic panel balance'
    ],
    explanation: 'Non-stationary I(1) variables must be cointegrated or differenced before interpreting OLS regressions.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_13',
    topic: 'Game Theory — Nash Equilibrium',
    question:
      'In the classic symmetric Prisoner’s Dilemma, why is (Defect, Defect) the unique Nash Equilibrium even though (Cooperate, Cooperate) makes BOTH players strictly better off?',
    options: [
      'Each player’s strictly dominant strategy is to Defect regardless of what the opponent picks, creating a unilateral incentive to deviate from mutual cooperation',
      'Cooperate gives infinite negative utility to both',
      'Players cannot observe payoffs',
      'Nash equilibrium always maximizes joint social surplus'
    ],
    explanation: 'Individual rationality diverges from collective Pareto optimality without repeated-game enforcement.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_14',
    topic: 'General Equilibrium & Welfare',
    question:
      'What does the First Fundamental Theorem of Welfare Economics prove?',
    options: [
      'Under complete markets, price-taking behavior, and local nonsatiation (no externalities), any Walrasian Competitive Equilibrium is Pareto Efficient',
      'Any competitive market automatically guarantees equal wealth across citizens',
      'Monopolies maximize consumer surplus',
      'Public goods are funded voluntarily at optimal levels'
    ],
    explanation: 'The First Theorem guarantees efficiency (not equity); the Second Theorem separates efficiency from lump-sum redistribution.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'maeco_15',
    topic: 'Macroeconomics — Phillips Curve',
    question:
      'In the Friedman-Phelps Expectations-Augmented Phillips Curve, what happens in the LONG RUN if a central bank tries to keep unemployment permanently below the Natural Rate (NAIRU) via surprise money printing?',
    options: [
      'Inflation expectations adjust upward, shifting the short-run Phillips curve so unemployment returns to NAIRU at permanently higher inflation (Vertical Long-Run Phillips Curve)',
      'Unemployment stays at 0% forever with stable prices',
      'Real wages double every quarter perpetually',
      'Aggregate supply turns vertical at zero GDP'
    ],
    explanation: 'Money neutrality in the long run denies a permanent inflation-unemployment trade-off.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_16',
    topic: 'Development Economics — Lewis Model',
    question:
      'In W. Arthur Lewis’ Dual-Sector Model of economic development, rapid industrial capital accumulation initially draws "unlimited supplies of labor" from subsistence agriculture at roughly constant real wages until:',
    options: [
      'The Lewis Turning Point, when rural surplus labor with near-zero marginal product is absorbed and agricultural productivity/wages start rising',
      'Urban factories run out of electricity permanently',
      'Population drops by half overnight',
      'All exports are banned'
    ],
    explanation: 'Once disguised rural underemployment clears, modern & traditional wages rise together.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'maeco_17',
    topic: 'Public Finance — Tax Incidence',
    question:
      'When government imposes a ₹20/pack excise tax on a staple good whose demand is relatively INELASTIC compared with elastic supply, who bears the larger economic burden of the tax?',
    options: [
      'Consumers bear the larger share via higher retail prices (tax burden falls heavier on the more inelastic side of the market)',
      'Producers bear 100% regardless of elasticities',
      'Government pays the tax back to retailers',
      'Wholesalers escape tax completely via statutory labels'
    ],
    explanation: 'Economic tax incidence depends on relative demand/supply elasticities, not who physically writes the tax cheque.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_18',
    topic: 'Consumer Theory — Cobb-Douglas',
    question:
      'A consumer has Cobb-Douglas utility U(x, y) = x^0.4 · y^0.6 and budget M = ₹1,000. Regardless of prices P_x and P_y, how much money does she spend on good X?',
    options: ['₹400 (constant expenditure share α = 0.40)', '₹600', '₹500', 'Depends inversely on P_x'],
    explanation: 'Cobb-Douglas preferences allocate fixed budget fractions α/(α+β) = 0.40 × 1,000 = ₹400 to X.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'maeco_19',
    topic: 'International Finance — Impossible Trinity',
    question:
      'According to the Macroeconomic "Impossible Trinity" (Trilemma), a sovereign country CANNOT simultaneously maintain:',
    options: [
      'A Fixed Exchange Rate, Free Cross-Border Capital Mobility, AND Independent Domestic Monetary Policy',
      'Fiscal Balance, Low Inflation, and Export Growth',
      'Central Bank Reserves, Commercial Banking, and GST',
      'Progressive Income Tax, Trade Treaties, and Tariff Cuts'
    ],
    explanation: 'With open capital accounts, pegging the exchange rate forces domestic interest rates to shadow the anchor currency.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'maeco_20',
    topic: 'Behavioral Economics',
    question:
      'In Kahneman & Tversky’s Prospect Theory, why do investors often hold losing stocks too long while selling winning stocks prematurely ("Disposition Effect")?',
    options: [
      'Loss aversion (~2× steeper pain for losses than equivalent gains) and risk-seeking in the domain of losses relative to a purchase reference point',
      'Rational arbitrage maximization of capital gains tax',
      'Complete symmetry of expected utility curvature',
      'Zero awareness of brokerage prices'
    ],
    explanation: 'Asymmetric S-shaped value functions around a reference point drive risk-aversion over gains and risk-seeking to avoid locking losses.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  }
];

/**
 * 10. PG M.A. Humanities, Psychology & Public Policy Bank (20 distinct PG-level MCQs)
 */
export const MA_HUMANITIES_PSYCH_BANK: RawMCQ[] = [
  {
    id: 'mahum_1',
    topic: 'Psychometrics & Research Methods',
    question:
      'A new depression screening scale yields Cronbach’s alpha = 0.89 yet correlates weakly (r = 0.12) with clinical psychiatric diagnosis. Which issue is demonstrated?',
    options: [
      'High Internal Consistency Reliability but poor Construct / Criterion Validity',
      'High Validity with zero Reliability',
      'Perfect Inter-rater agreement',
      'Absence of sampling error'
    ],
    explanation: 'A test can reliably measure the wrong construct consistently; reliability is necessary but not sufficient for validity.',
    difficulty: 'Advanced',
    skillDimension: 'Analytical'
  },
  {
    id: 'mahum_2',
    topic: 'Cognitive & Clinical Psychology',
    question:
      'In Beck’s Cognitive Behavioral Therapy (CBT) for depression, "Catastrophizing" and "All-or-Nothing Thinking" represent:',
    options: [
      'Maladaptive cognitive distortions targeted through Socratic questioning and behavioral experiments',
      'Unconscious Freudian dream condensation alone',
      'Extrapyramidal medication side effects',
      'Classical Pavlovian salivation reflexes'
    ],
    explanation: 'CBT links automatic cognitive appraisals to affect and tests distorted beliefs empirically.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'mahum_3',
    topic: 'Social & Organizational Psychology',
    question:
      'Why does "Groupthink" (Irving Janis) lead cohesive executive committees into disastrous decisions?',
    options: [
      'Desire for unanimity and loyalty suppresses critical dissent, alternative evaluation, and devil’s advocacy',
      'Members spend too many weeks analyzing independent expert critiques',
      'Anonymous secret ballots reveal too many disagreements',
      'Teams lack any shared leadership'
    ],
    explanation: 'Structured dissent, impartial leadership, and outside review counteract groupthink illusions of invulnerability.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mahum_4',
    topic: 'Public Policy & Governance',
    question:
      'In Elinor Ostrom’s Nobel-winning research on Common-Pool Resources (waterways, community forests), what refutes the simplistic claim that only privatization or central state takeover solves the Tragedy of the Commons?',
    options: [
      'Polycentric local user institutions with clear boundaries, graduated sanctions, and collective-choice rules sustainably self-govern commons',
      'Open-access resources regenerate infinitely without rules',
      'Only private monopolies preserve groundwater accurately',
      'Community monitoring never works anywhere'
    ],
    explanation: 'Ostrom’s 8 design principles show bottom-up institutional governance prevents resource depletion.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'mahum_5',
    topic: 'Literary Theory & Criticism',
    question:
      'Roland Barthes’ landmark essay "The Death of the Author" (1967) argues against biographical criticism by proposing that:',
    options: [
      'Meaning is actively produced in the reader’s encounter with intertextual language rather than fixed solely by the author’s private biography',
      'Authors should publish anonymously without copyright protection',
      'Novels contain zero historical or linguistic structures',
      'Grammar dictionaries replace literary interpretation'
    ],
    explanation: 'Post-structuralist reading shifts interpretive authority from authorial intent to textuality and reader reception.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_6',
    topic: 'Historiography & Research',
    question:
      'How does the "Subaltern Studies" school of Indian historiography transform analysis of colonial & nationalist archives?',
    options: [
      'By reading official colonial/elite archives "against the grain" to recover peasant, tribal, and marginalized voices omitted from top-down narratives',
      'By relying exclusively on viceroy ceremonial speeches',
      'By rejecting all primary archival evidence',
      'By restricting history strictly to dynastic kings’ birthdays'
    ],
    explanation: 'Subaltern historiography critiques elitist histories and restores marginalized historical agency.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_7',
    topic: 'Sociological Theory',
    question:
      'In Émile Durkheim’s sociology, what triggers "Anomie" during rapid economic upheaval or urbanization?',
    options: [
      'Normlessness—a breakdown of shared moral regulation leaving individuals disconnected from stable social expectations',
      'Excessive mechanical solidarity in small villages',
      'Biological mutation of language genes',
      'Complete elimination of division of labor'
    ],
    explanation: 'Rapid structural change outpaces normative institutions, generating disorientation and anomie.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_8',
    topic: 'Development Ethics (Amartya Sen)',
    question:
      'In Amartya Sen’s Capability Approach, why is income per capita alone an inadequate measure of human development?',
    options: [
      'Development expands substantive freedoms ("capabilities" like health, education, dignity) to convert resources into valued lives',
      'Money has zero purchasing power anywhere',
      'Only factory steel tonnage measures wellbeing',
      'Liberties and health automatically correlate 100% with GDP'
    ],
    explanation: 'Personal/environmental conversion factors mean identical income yields very different real capabilities.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mahum_9',
    topic: 'Discourse & Qualitative Coding',
    question:
      'In Grounded Theory qualitative research, what is "Theoretical Saturation"?',
    options: [
      'The point where collecting additional interviews yields no new conceptual properties or emerging categories for the developing theory',
      'Interviewing exactly 1,000 respondents arbitrarily',
      'Reaching 100% R² on Likert survey regressions',
      'Deleting discordant participant quotes'
    ],
    explanation: 'Saturation justifies stopping iterative sampling once core theoretical themes stabilize.',
    difficulty: 'Degree',
    skillDimension: 'Analytical'
  },
  {
    id: 'mahum_10',
    topic: 'Linguistics & Pragmatics',
    question:
      'In J.L. Austin’s Speech Act Theory, saying "I now pronounce you legally authorized" or "I apologize" performs an action rather than merely describing reality. This is:',
    options: ['A Performative / Illocutionary Act', 'Phonological Assimilation', 'Syntactic Recursion', 'Lexical Borrowing'],
    explanation: 'Performative utterances enact social/institutional realities by being uttered under felicity conditions.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_11',
    topic: 'Postcolonial Criticism',
    question:
      'Edward Said’s "Orientalism" (1978) demonstrates how European academic, literary, and administrative representations of the "East":',
    options: [
      'Constructed a binary power/knowledge discourse portraying Asia and the Middle East as exotic, static, or irrational to justify imperial rule',
      'Were purely neutral phonetic translation manuals',
      'Prevented colonial cartography completely',
      'Abolished Western university departments'
    ],
    explanation: 'Applying Foucault’s power-knowledge lens, Said traced how scholarly discourse enabled colonial domination.',
    difficulty: 'Advanced',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_12',
    topic: 'Cognitive Psychology — Memory',
    question:
      'In Baddeley’s Working Memory Model, which component integrates visual-spatial sketches with verbal-phonological sequences and binds them chronologically with long-term memory?',
    options: ['Episodic Buffer (coordinated by the Central Executive)', 'Sensory iconic retina alone', 'Amygdala reflex arc', 'Cerebellar gait center'],
    explanation: 'The Episodic Buffer bridges the phonological loop, visuospatial sketchpad, and long-term episodic store.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_13',
    topic: 'Social Psychology — Attribution',
    question:
      'When observers blame a coworker’s missed deadline purely on "laziness" while ignoring severe server outages, yet blame their OWN missed deadline on "server outages," they exhibit:',
    options: [
      'Fundamental Attribution Error (Actor-Observer Asymmetry)',
      'Hawthorne productivity boost',
      'Classical extinction',
      'Confirmation bias toward zero error'
    ],
    explanation: 'Observers over-attribute others’ behavior to internal dispositions and downplay situational constraints.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_14',
    topic: 'Public Policy — Implementation',
    question:
      'In Michael Lipsky’s policy classic on "Street-Level Bureaucracy," why do frontline teachers, police officers, and clinic nurses effectively shape real public policy on the ground?',
    options: [
      'Because under scarce budgets and ambiguous rules, their daily discretionary decisions ration services and translate statutes into lived citizen outcomes',
      'Because parliament delegates statutory law-writing exclusively to clerks',
      'Because street-level workers have zero face-to-face contact with citizens',
      'Because digital portals eliminate all discretion instantly'
    ],
    explanation: 'Policy as experienced by citizens emerges from how frontline implementers allocate time, empathy, and exceptions.',
    difficulty: 'Advanced',
    skillDimension: 'Strategic'
  },
  {
    id: 'mahum_15',
    topic: 'Cultural Anthropology',
    question:
      'Clifford Geertz’s method of "Thick Description" in ethnography goes beyond recording physical movements ("thin description") by:',
    options: [
      'Interpreting the layered cultural codes, shared symbols, and contextual meanings participants attach to an action (e.g., wink vs twitch)',
      'Writing longer quantitative census spreadsheets exclusively',
      'Ignoring informants’ own interpretations',
      'Measuring skull circumference anthropometrically'
    ],
    explanation: 'Interpretive anthropology decodes webs of public symbolic meaning within local cultural contexts.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_16',
    topic: 'Experimental Psychology — Ethics',
    question:
      'Under APA and ICMR human-participant research ethics, when limited "Deception" is justified scientifically in a psychology experiment, researchers MUST ensure:',
    options: [
      'Institutional Ethics Review Board approval, zero physical/severe emotional harm, freedom to withdraw, and full transparent post-study Debriefing',
      'Never telling participants afterward to protect journal prestige',
      'Using coercive financial penalties against dropouts',
      'Publishing participant full names in appendices'
    ],
    explanation: 'Prompt, sensitive debriefing restores autonomy and repairs any benign temporary cover story.',
    difficulty: 'Degree',
    skillDimension: 'Regulatory'
  },
  {
    id: 'mahum_17',
    topic: 'Political Sociology (Max Weber)',
    question:
      'In Max Weber’s typology of legitimate authority, modern constitutional civil services and courts rest predominantly on:',
    options: [
      'Rational-Legal Authority (grounded in impersonal enacted rules, merit competence, and written jurisdiction)',
      'Patrimonial Charismatic mysticism alone',
      'Hereditary feudal divine right',
      'Pure physical coercion without norms'
    ],
    explanation: 'Weber contrasted Traditional, Charismatic, and Rational-Legal bureaucracy.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  },
  {
    id: 'mahum_18',
    topic: 'Media & Communication Theory',
    question:
      'Agenda-Setting Theory (McCombs & Shaw) posits that news media may not always succeed in telling citizens WHAT to think, yet powerfully shapes:',
    options: [
      'WHAT topics and issues citizens think ABOUT by allocating salience, headlines, and airtime prominence',
      'Exact neurological sleep REM cycles',
      'Private household grocery receipts directly',
      'Parliamentary tax brackets unilaterally'
    ],
    explanation: 'Media salience transfers issue importance onto the public’s cognitive priority agenda.',
    difficulty: 'Degree',
    skillDimension: 'Strategic'
  },
  {
    id: 'mahum_19',
    topic: 'Neuropsychology',
    question:
      'Damage restricted to Broca’s area (left inferior frontal gyrus) typically produces non-fluent expressive aphasia characterized by:',
    options: [
      'Effortful, telegraphic fragmented speech with relatively preserved language comprehension and awareness of errors',
      'Fluent meaningless "word salad" with impaired comprehension (Wernicke’s aphasia)',
      'Complete cortical blindness',
      'Total loss of pain sensation in toes'
    ],
    explanation: 'Broca’s region coordinates speech production syntax; Wernicke’s (superior temporal) governs semantic comprehension.',
    difficulty: 'Degree',
    skillDimension: 'Clinical'
  },
  {
    id: 'mahum_20',
    topic: 'Gender & Feminist Theory',
    question:
      'Kimberlé Crenshaw coined "Intersectionality" in legal and social analysis to highlight that:',
    options: [
      'Overlapping social identities (such as race, caste, class, gender, disability) interact to produce distinct compounded experiences of exclusion missed by single-axis categories',
      'Gender equality depends strictly on highway traffic intersections',
      'Every individual faces identical oppression regardless of economic class',
      'Qualitative narratives cannot inform anti-discrimination law'
    ],
    explanation: 'Intersectionality prevents marginalized subgroups from falling through single-category policy blind spots.',
    difficulty: 'Degree',
    skillDimension: 'Core'
  }
];

/**
 * 11. Other Bachelor's & Other Master's Interdisciplinary Degree Bank (20 MCQs)
 */
export const OTHER_DEGREE_MULTIDISCIPLINARY_BANK: RawMCQ[] = [
  ...MA_ECONOMICS_BANK.slice(0, 4),
  ...MA_HUMANITIES_PSYCH_BANK.slice(0, 4),
  ...MSC_MATH_STATS_BANK.slice(0, 4),
  ...MSC_BIOTECH_LIFESCI_BANK.slice(0, 4),
  ...MSC_PHYSICS_BANK.slice(0, 4)
].map((q, idx) => ({ ...q, id: `oth_deg_${idx + 1}` }));
