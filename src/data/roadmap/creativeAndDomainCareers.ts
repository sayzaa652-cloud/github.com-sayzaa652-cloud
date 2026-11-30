import { CareerPathwayDefinition } from '../../types/careerRoadmapTypes';
import { buildSkillNode, ytSearchResource } from './skillLibrary';

export const CREATIVE_AND_DOMAIN_CAREERS: CareerPathwayDefinition[] = [
  {
    id: 'fashion-designer',
    categoryId: 'fashion_creative',
    categoryLabel: 'Fashion & Creative Design',
    title: 'Fashion Designer',
    tagline: 'Research textiles, sketch silhouettes, draft patterns, construct garments, and curate cohesive apparel collections from moodboard to lookbook.',
    educationSystemNote: 'In India, structured study spans B.Des / B.Sc. Fashion Design (NIFT, NID, state/private design institutes) or Vocational Apparel Diplomas; a strong physical + digital lookbook portfolio is essential.',
    about: {
      whatIsIt: 'Fashion Design blends aesthetic storytelling, textile science, garment engineering (pattern-making and draping), and commercial merchandising to create wearable apparel and accessories.',
      whatProfessionalsDo: 'Fashion designers research seasonal trends and cultural craft, test fabric drape and shrinkage, draw technical flat sketches, develop paper patterns and muslin toiles, supervise sample stitching, and finalize tech packs.',
      dailyResponsibilities: [
        'Build research moodboards, color palettes, and fabric swatch boards',
        'Draw fashion illustrations and precise front/back technical flats for tailors',
        'Draft, drape, and grade garment patterns and inspect fit on dress forms or models',
        'Create clear Tech Packs (measurements, stitch specs, trims/BOM) for sampling units'
      ],
      whereTheyWork: ['Apparel & Ready-to-Wear Fashion Houses', 'Export Garment Manufacturing Units', 'Boutique & Bridal Couture Studios', 'Textile Mills & D2C Clothing Brands'],
      relevantIndustries: ['Apparel & Couture', 'Retail & D2C Fashion', 'Textiles & Craft', 'Film & Editorial Styling'],
      careerOpportunities: ['Assistant Fashion Designer', 'Apparel Pattern Maker / CAD Specialist', 'Textile & Surface Designer', 'Fashion Stylist / Merchandiser', 'Creative Director / Independent Label Founder'],
      educationalQualifications: [
        'B.Des in Fashion Design / Apparel Design or B.Sc. Fashion & Apparel Design',
        'Diploma in Fashion Design, Pattern Making, or Garment Manufacturing (for practical entry)'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Fashion design is roughly 20% sketching and 80% fabric behavior, fit problem-solving, costing, and production deadlines.',
        'Understanding sewing construction and fabric shrinkage prevents unwearable designs.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'No statutory license is required to work as a Fashion Designer; hiring prioritizes portfolio quality alongside design training.',
        'Most studio/export roles expect a B.Des / B.Sc. Fashion Design or recognized Fashion & Pattern-Making Diploma.'
      ],
      recommendedStudy: [
        '10+2 (any stream) -> B.Des / B.Sc. Fashion Design (NIFT / NID / State & Private Design Schools)',
        'Core study areas: Elements of Design, Textile Fiber Science, Pattern Making, Draping, Garment Construction, Apparel Merchandising'
      ],
      optionalCertificatesAndSpecializations: [
        'Short specialized training in Digital Fashion CAD (CLO 3D / Optitex / Adobe Illustrator flats)',
        'Handloom craft, natural dyeing, or sustainable apparel sourcing workshops'
      ],
      practicalExperienceAndTraining: [
        'Physical garment construction & muslin toile fitting portfolio (minimum 3–5 stitched pieces)',
        'Design house or export-house internship tracking sampling, tech packs, and buyer revisions'
      ],
      countryAndLevelNotes: {
        intermediate: 'Start sketching basic croquis proportions, collecting fabric swatches from tailors, and learning hand-stitching/machine basics.',
        undergraduate: 'Master pattern drafting, muslin fitting, textile identification, Illustrator flats, and complete 2–3 real garment prototypes.',
        graduate: 'Specialize in 3D virtual prototyping (CLO 3D), sustainable supply chains, or technical merchandising with production tech packs.'
      },
      regulatoryVerificationNote: 'Entrance exams (such as NIFT / NID DAT) and degree curricula vary by institute and country. Check official college admissions portals for current eligibility.'
    },
    specializations: [
      {
        id: 'apparel-rtw',
        title: 'Apparel & Ready-to-Wear (RTW)',
        summary: 'Focus on commercial seasonal collections, grading across size runs, tech packs, and wearable everyday silhouettes.',
        focusAreas: ['Commercial Silhouette & Fit', 'Size Grading & Tech Packs', 'Vendor Costing'],
        additionalResponsibilities: ['Prepare production-ready measurement spec sheets across S–XXL size ranges'],
        nodeOverrides: [
          {
            nodeId: 'fd-patterns',
            title: 'Commercial Pattern Drafting, Size Grading & Tech Packs',
            practicalActivity: {
              title: 'Draft a Commercial Shirt Pattern & Complete Tech Pack',
              steps: ['Draft a standard bodice/shirt block with seam allowances.', 'Create a 1-page Excel Tech Pack with measurement tolerance table and trim BOM.'],
              outcome: 'Production-ready RTW pattern and Tech Pack.'
            }
          }
        ]
      },
      {
        id: 'textile-surface',
        title: 'Textile & Surface Design',
        summary: 'Focus on weave structures, print repeats, embroidery development, dyeing, and tactile surface ornamentation.',
        focusAreas: ['Seamless Print Repeats', 'Weave & Knit Structures', 'Embroidery & Dye Craft'],
        additionalResponsibilities: ['Develop seamless textile repeat artworks and dye-lot strike-offs with mills'],
        nodeOverrides: [
          {
            nodeId: 'fd-textiles',
            title: 'Fiber Chemistry, Print Repeats & Surface Ornamentation',
            toolsWithPurpose: [
              { name: 'Adobe Illustrator / Inkscape', purpose: 'Construct seamless half-drop and block textile print repeats' },
              { name: 'Physical Swatch & Dye Notebook', purpose: 'Document fabric GSM, weave type (plain/twill/knit), and wash-fastness tests' }
            ]
          }
        ]
      },
      {
        id: 'sustainable-fashion',
        title: 'Sustainable & Craft Fashion',
        summary: 'Focus on zero-waste pattern cutting, circular fibers, upcycling, natural dyes, and ethical artisan collaboration.',
        focusAreas: ['Zero-Waste Pattern Cutting', 'Circular & Organic Fibers', 'Artisan Craft Documentation'],
        additionalResponsibilities: ['Audit garment material lifecycle, fabric waste %, and artisan fair-wage sourcing']
      },
      {
        id: 'fashion-styling',
        title: 'Fashion Styling & Merchandising',
        summary: 'Focus on editorial/commercial look curation, trend forecasting, assortment planning, and retail visual storytelling.',
        focusAreas: ['Editorial Lookbooks', 'Assortment & Margin Planning', 'Trend Forecasting'],
        additionalResponsibilities: ['Plan seasonal SKU assortments, price ladders, and shoot styling call sheets']
      }
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Design Foundations, Silhouette & Color',
        subtitle: 'Train visual proportion, color harmony, and concept storytelling',
        summary: 'Learn how silhouette, line, balance, and color palettes translate inspiration into cohesive collection ideas.',
        educationAdaptation: {
          intermediate: 'Practice 9-head fashion figure sketching and build organized theme moodboards.',
          undergraduate: 'Refine silhouette proportion studies and cohesive 6-look mini-collection boards.',
          graduate: 'Align collection concepts directly with target customer price tiers and market gaps.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Textiles, Fabrics & Fashion Drawing',
        subtitle: 'Understand fiber behavior and draw accurate technical flats',
        summary: 'Connect fabric weight/drape to garment form and draw precise technical flats that pattern makers can execute.',
        educationAdaptation: {
          intermediate: 'Build a physical 15-swatch fabric notebook comparing cotton, linen, silk, wool, and polyester.',
          undergraduate: 'Pair textile testing (drape, stretch, shrinkage) with clean Illustrator vector flats.',
          graduate: 'Evaluate fabric GSM, mill minimums, and sustainable fiber certifications.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Pattern-Making, Draping & Garment Construction',
        subtitle: 'Turn 2D sketches into well-fitting 3D garments',
        summary: 'Master basic slopers, seam allowances, dart manipulation, muslin toiles, and clean machine stitching.',
        educationAdaptation: {
          intermediate: 'Learn sewing machine safety, straight/curved seams, hems, and simple skirt/tote construction.',
          undergraduate: 'Draft bodice/sleeve blocks, test muslin fit corrections, and construct finished garments.',
          graduate: 'Audit production sample defects, grading consistency, and factory construction specs.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Digital Fashion Tools & Collection Portfolio',
        subtitle: 'Build industry tech packs, 3D prototypes, and a curated lookbook',
        summary: 'Package physical garments, technical flats, fabric boards, and costing specs into a studio-ready portfolio.',
        educationAdaptation: {
          intermediate: 'Photograph 1 finished garment or styled look clearly with design process notes.',
          undergraduate: 'Compile a 3-project portfolio showing Moodboard -> Swatches -> Flats -> Stitched Look.',
          graduate: 'Include complete production Tech Packs and CLO 3D / CAD renders for studio interviews.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'fd-foundations',
        stageNumber: 1,
        stageTitle: 'Stage 1: Design Foundations, Silhouette & Color',
        orderInStage: 1,
        title: 'Design Elements, Silhouette Proportion & Color Moodboards',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Applying silhouette balance, proportion, focal points, and cohesive seasonal color palettes to unify a fashion collection.',
        whyItMatters: 'Random outfits do not make a collection—cohesive silhouette and color discipline make a brand instantly recognizable.',
        whereUsedInRealWork: 'Seasonal collection kickoffs, buyer moodboards, and brand design briefs.',
        whatYouShouldKnowFirst: ['No prior fashion degree needed—begin with curiosity, keen observation of everyday clothing fit, and a sketchbook.'],
        whatToLearn: ['Silhouette categories (A-line, empire, tailored, oversized)', 'Color harmony, contrast, and seasonal palette limits', 'Translating non-fashion inspiration into wearable details'],
        toolsWithPurpose: [
          { name: 'Physical Sketchbook & Pencil/Markers', purpose: 'Rapidly explore silhouettes, seam lines, and garment proportions by hand' },
          { name: 'Canva / Figma Moodboard', purpose: 'Curate cohesive reference imagery, textures, and hex/Pantone color stories' }
        ],
        learningGuidance: [
          {
            heading: '1. Edit Your Inspiration Ruthlessly',
            explanation: 'Pick 1 clear visual theme, 3–5 controlled colors, and 2–3 recurring design details (e.g., pleat type or collar cut) so all looks belong together.',
            keyConcepts: ['Silhouette unity', '3–5 Color Rule', 'Detail repetition']
          }
        ],
        freeResources: [
          { title: 'V&A Museum Fashion & Textile Archive', provider: 'Victoria & Albert Museum', url: 'https://www.vam.ac.uk/collections/fashion', resourceType: 'Guide' },
          ytSearchResource('Fashion Design Elements Silhouette & Moodboard Tutorial', 'fashion design principles silhouette proportion moodboard color palette')
        ],
        practicalActivity: {
          title: 'Create a 5-Color Moodboard & 4-Silhouette Mini Lineup',
          steps: ['Choose 1 cultural, architectural, or botanical theme.', 'Assemble a clean moodboard and sketch 4 cohesive front-view outfits using repeating details.'],
          outcome: 'Cohesive mini-collection concept board.'
        },
        expectedResultProof: '1 curated moodboard + 4 matching silhouette sketches demonstrating unified color and detail language.',
        checkUnderstandingPrompts: [
          'Can an observer tell your 4 outfits belong to the same collection without reading the title?',
          'Did you keep your color palette disciplined (3–5 tones) rather than using every color?'
        ],
        handsOnProjectId: 'fd-proj-1',
        jobDescriptionRelevance: 'Design studios review moodboard cohesion and silhouette variety in the first 30 seconds of portfolio screening.',
        prerequisiteIds: [],
        nextRecommendedIds: ['fd-textiles', 'fd-flats']
      }),
      buildSkillNode({
        id: 'fd-textiles',
        stageNumber: 2,
        stageTitle: 'Stage 2: Textiles, Fabrics & Fashion Drawing',
        orderInStage: 1,
        title: 'Textiles, Fiber Science & Fabric Behavior',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Identifying natural, regenerated, and synthetic fibers (cotton, linen, silk, wool, viscose, polyester), weave vs knit structures, GSM weight, and drape behavior.',
        whyItMatters: 'Choosing a stiff poplin for a bias-cut flowing gown—or flimsy jersey for a structured blazer—ruins the garment regardless of sketching skill.',
        whereUsedInRealWork: 'Fabric sourcing markets, mill briefings, and sustainable material selection.',
        whatToLearn: ['Natural vs synthetic fiber properties (breathability, wrinkle, shrinkage)', 'Woven (plain, twill, satin) vs Knitted (jersey, rib) mechanics', 'Matching fabric GSM and drape to garment silhouette'],
        toolsWithPurpose: [
          { name: 'Physical Swatch Library & Magnifier', purpose: 'Compare real fabric hand-feel, weave density, stretch recovery, and opacity side by side' },
          { name: 'Textile Spec Tracker (Excel / Sheets)', purpose: 'Log fabric GSM, fiber blend %, width, shrinkage %, and supplier cost per meter' }
        ],
        learningGuidance: [
          {
            heading: '1. Match Drape to Construction',
            explanation: 'Test how a swatch hangs vertically and diagonally (bias) before finalizing your sketch—fabric physics dictates seam placement.',
            keyConcepts: ['GSM Weight', 'Grainline vs Bias', 'Woven vs Knit']
          }
        ],
        freeResources: [
          { title: 'Textile School Fiber & Weave Guides', provider: 'Textile School', url: 'https://www.textileschool.com/', resourceType: 'Guide' },
          ytSearchResource('Textile Science Fabric Types Woven Knit Drape Explained', 'fashion textiles fabric types woven knit GSM drape beginners')
        ],
        practicalActivity: {
          title: 'Build a 10-Swatch Fabric Evaluation Book',
          steps: ['Collect 10 scrap swatches (cotton, denim twill, linen, jersey knit, satin, organza, etc.).', 'Label fiber type, weave/knit structure, drape level, and 1 ideal garment use for each.'],
          outcome: 'Practical fabric reference swatch book.'
        },
        expectedResultProof: 'Documented 10-swatch physical/digital textile library with fiber, weave, and garment suitability notes.',
        checkUnderstandingPrompts: [
          'Can you explain why woven twill behaves differently from single-jersey knit when stretched?',
          'Which 2 fabrics from your swatch book would fail for a structured tailored jacket and why?'
        ],
        handsOnProjectId: 'fd-proj-1',
        jobDescriptionRelevance: 'Fabric literacy separates trained apparel designers from hobbyists.',
        prerequisiteIds: ['fd-foundations'],
        nextRecommendedIds: ['fd-patterns']
      }),
      buildSkillNode({
        id: 'fd-flats',
        stageNumber: 2,
        stageTitle: 'Stage 2: Textiles, Fabrics & Fashion Drawing',
        orderInStage: 2,
        title: 'Fashion Illustration & Technical Flat Sketches',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Distinguishing stylized editorial fashion illustration from accurate, symmetrical front-and-back technical flats showing every dart, seam, zipper, and topstitch.',
        whyItMatters: 'Tailors and factories cannot sew an artistic watercolor sketch—they build garments from precise technical flats.',
        whereUsedInRealWork: 'Design room handoffs, Tech Packs, and line sheets.',
        whatToLearn: ['Symmetrical technical flat proportions (no pose distortion)', 'Drawing collars, plackets, darts, pleats, pockets, and stitch lines cleanly', 'Front & back view consistency'],
        toolsWithPurpose: [
          { name: 'Adobe Illustrator / Inkscape', purpose: 'Draw clean symmetrical vector technical flats with consistent stroke weights and dashed stitch lines' },
          { name: 'Fine-liner Pen & Croquis Template', purpose: 'Draft clear hand-drawn technical flats quickly during studio critiques' }
        ],
        learningGuidance: [
          {
            heading: '1. Separate Art Sketch from Spec Flat',
            explanation: 'Use expressive illustration to sell mood, then draw flat, un-posed technical drawings showing exact seam counts, closures, and hardware.',
            keyConcepts: ['Symmetry', 'Topstitching callouts', 'Front & Back Flats']
          }
        ],
        freeResources: [
          { title: 'Inkscape Free Vector Drawing Tutorials', provider: 'Inkscape', url: 'https://inkscape.org/learn/', resourceType: 'Official Docs' },
          ytSearchResource('How to Draw Fashion Technical Flats in Illustrator or By Hand', 'fashion technical flat drawing tutorial collar seams illustrator')
        ],
        practicalActivity: {
          title: 'Draw Front & Back Technical Flats for 3 Garments',
          steps: ['Inspect 3 garments in your wardrobe (a collared shirt, trousers, and a dress/jacket).', 'Draw symmetrical front & back flats labeling every seam, pocket, dart, and closure.'],
          outcome: '3 accurate technical garment flats.'
        },
        expectedResultProof: 'Clean front-and-back technical flat sheet with annotated stitch and closure details.',
        checkUnderstandingPrompts: [
          'Could a master tailor sew your garment from your front/back flat without guessing where closures or darts sit?',
          'Are your left and right garment halves symmetrical?'
        ],
        handsOnProjectId: 'fd-proj-2',
        jobDescriptionRelevance: 'Technical flats in Illustrator/Inkscape are tested directly in Assistant Designer skills tests.',
        prerequisiteIds: ['fd-foundations'],
        nextRecommendedIds: ['fd-patterns']
      }),
      buildSkillNode({
        id: 'fd-patterns',
        stageNumber: 3,
        stageTitle: 'Stage 3: Pattern-Making, Draping & Garment Construction',
        orderInStage: 1,
        title: 'Pattern-Making, Draping & Muslin Garment Construction',
        level: 'Intermediate',
        estimatedDuration: '4–5 weeks',
        aboutSkill: 'Translating body measurements into 2D sloper blocks, manipulating darts/fullness, adding accurate seam allowances, testing fit in unbleached muslin, and sewing finished seams.',
        whyItMatters: 'Understanding pattern geometry and sewing construction ensures your designs are physically buildable, comfortable to move in, and flattering.',
        whereUsedInRealWork: 'Pattern rooms, couture draping ateliers, and fit-approval sessions.',
        whatToLearn: ['Taking accurate body measurements & ease allowances', 'Drafting basic skirt/bodice blocks & grainline markings', 'Cutting a muslin toile, pinning fit fixes, and transferring edits back to paper'],
        toolsWithPurpose: [
          { name: 'Pattern Paper, French Curve & L-Square', purpose: 'Draft smooth armholes, necklines, and perpendicular grainlines accurately' },
          { name: 'Dress Form / Sewing Machine & Muslin', purpose: 'Pin 3D drape prototypes, check balance lines, and stitch clean seam finishes' }
        ],
        learningGuidance: [
          {
            heading: '1. Never Skip the Muslin Toile',
            explanation: 'Test new silhouettes first in inexpensive cotton muslin before cutting expensive fashion fabric—pinning drag lines teaches fit faster than any book.',
            keyConcepts: ['Ease vs Tightness', 'Grainline & Notches', 'Muslin Fit Check']
          }
        ],
        freeResources: [
          { title: 'Open Educational Sewing & Pattern Basics', provider: 'Mood Sewciety / Guides', url: 'https://www.moodfabrics.com/blog/', resourceType: 'Guide' },
          ytSearchResource('Basic Bodice Pattern Drafting & Muslin Fitting Tutorial', 'pattern making bodice block drafting muslin fitting garment construction')
        ],
        practicalActivity: {
          title: 'Draft & Construct a Half-Scale or Full Muslin Prototype',
          steps: ['Draft a simple A-line skirt or boxy top pattern with 1.5 cm seam allowances and grainlines.', 'Cut and stitch a muslin test sample, mark 2 fit adjustments, and record corrected pattern notes.'],
          outcome: 'Tested paper pattern + stitched muslin sample.'
        },
        expectedResultProof: 'Annotated paper pattern + photographed muslin prototype showing fit corrections.',
        checkUnderstandingPrompts: [
          'Why are grainline arrows and balance notches mandatory on every pattern piece?',
          'What causes diagonal pull lines across a shoulder or hip, and how do you relieve them?'
        ],
        handsOnProjectId: 'fd-proj-2',
        jobDescriptionRelevance: 'Essential hands-on foundation for both Fashion Designers and Pattern Technologists.',
        prerequisiteIds: ['fd-textiles', 'fd-flats'],
        nextRecommendedIds: ['fd-portfolio']
      }),
      buildSkillNode({
        id: 'fd-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Digital Fashion Tools & Collection Portfolio',
        orderInStage: 1,
        title: 'Tech Packs, Digital CAD/3D & Curated Lookbook Portfolio',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Combining technical flats, Bill of Materials (BOM), graded measurement tables, optional 3D garment previews (CLO 3D), and styled photography into a professional design portfolio.',
        whyItMatters: 'Employers and clients hire designers who prove end-to-end execution—concept, fabric logic, construction fit, and clear production communication.',
        whereUsedInRealWork: 'Design studio interviews, factory sampling handoffs, and brand launches.',
        whatToLearn: ['Writing complete Tech Packs (Callout sheet, POM measurement table, BOM)', 'Intro workflow of digital 3D draping (CLO 3D / Blender cloth)', 'Curating 3–4 deeply resolved projects rather than cluttered pages'],
        toolsWithPurpose: [
          { name: 'Tech Pack Template (Excel + Illustrator)', purpose: 'Communicate exact Points of Measure (POM), trims, labels, and tolerances to factories' },
          { name: 'CLO 3D / Canva Lookbook Layout', purpose: 'Visualize 3D fabric drape digitally and lay out clean editorial portfolio spreads' }
        ],
        learningGuidance: [
          {
            heading: '1. Show Process, Not Just Final Photos',
            explanation: 'Each portfolio project should walk clearly through: Inspiration -> Swatch Choice -> Technical Flat -> Toile/Construction -> Final Styled Look + Tech Pack.',
            keyConcepts: ['POM Measurement Table', 'Bill of Materials', 'Process Storytelling']
          }
        ],
        freeResources: [
          { title: 'CLO 3D Official Beginner Tutorials', provider: 'CLO Virtual Fashion', url: 'https://support.clo3d.com/hc/en-us', resourceType: 'Official Docs' },
          ytSearchResource('How to Make a Fashion Tech Pack & Design Portfolio', 'fashion tech pack tutorial BOM measurement spec sheet fashion portfolio')
        ],
        practicalActivity: {
          title: 'Assemble a Complete 1-Garment Tech Pack & Lookbook Page',
          steps: ['Pair your front/back flat with a 6-row Points of Measure (POM) table and fabric/trim BOM.', 'Add styled photos or process shots into a crisp 3-page PDF lookbook.'],
          outcome: 'Studio-ready fashion portfolio piece.'
        },
        expectedResultProof: 'Complete PDF case study containing moodboard, swatches, technical flat, Tech Pack POM/BOM, and final garment photos.',
        checkUnderstandingPrompts: [
          'Does your Tech Pack list exact fabric weight, stitch type, and trim dimensions without vague descriptions?',
          'Is every portfolio page clean, scannable, and clearly showing your specific design role?'
        ],
        handsOnProjectId: 'fd-proj-2',
        jobDescriptionRelevance: 'Tech Packs + process-backed portfolios win Assistant Designer and Brand internships.',
        prerequisiteIds: ['fd-patterns'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Moodboard & trend research', 'Textile & trim sourcing', 'Technical flats (Illustrator/CAD)', 'Pattern & fit problem-solving', 'Tech Pack documentation'],
      technicalSkills: ['Fashion sketching & technical flats', 'Fabric identification (woven/knit/GSM)', 'Pattern drafting & garment construction', 'Excel Tech Packs & BOM costing'],
      softSkills: ['Accepting fit & buyer feedback', 'Deadline discipline under sampling calendars', 'Clear collaboration with tailors & merchandisers'],
      softwareAndTools: ['Adobe Illustrator / Inkscape', 'Photoshop / Canva', 'Microsoft Excel (Tech Packs & BOM)', 'CLO 3D (optional advantage)'],
      commonResponsibilities: ['Developing seasonal capsule boards', 'Attending fit sessions and logging pattern edits', 'Coordinating swatches and trims with vendors'],
      typicalWorkTasks: ['Measuring a stitched pre-production sample against Tech Pack specs', 'Updating collar width and pocket placement on a vector flat'],
      qualificationsNeeded: ['B.Des / B.Sc. Fashion Design or recognized Fashion Diploma + strong process portfolio'],
      waysToDemonstrateCompetency: ['3–5 garment process case studies (Moodboard -> Swatches -> Flats -> Toile -> Final Look)', '1 complete production Tech Pack'],
      honestyNote: 'Never pass off factory-made garments or uncredited stock illustrations as your own construction; document your exact hands-on steps honestly.'
    },
    practicalProjects: [
      {
        id: 'fd-proj-1',
        title: 'Cohesive 4-Look Capsule Moodboard & Textile Swatch Dossier',
        level: 'Beginner',
        purpose: 'Prove conceptual discipline and realistic fabric-to-silhouette matching.',
        skillsRequired: ['Color & silhouette unity', 'Fiber/weave identification', 'Moodboard curation'],
        instructions: 'Design a 4-look seasonal capsule grounded in 10 real physical or documented fabric swatches with clear drape and care notes.',
        stepsToComplete: ['Define target wearer and climate.', 'Select 4 cohesive silhouettes and a 5-color palette.', 'Attach 10 evaluated swatches explaining why each suits its specific garment.'],
        toolsRequired: ['Sketchbook', 'Canva / Figma', 'Fabric Swatches'],
        whatYouWillLearn: ['Connecting aesthetic concept to physical textile constraints'],
        whatYouCanDemonstrate: 'Strong Design & Textile Foundations.'
      },
      {
        id: 'fd-proj-2',
        title: 'From Flat to Muslin to Tech Pack: 1 Complete Garment Build',
        level: 'Intermediate',
        purpose: 'Demonstrate real garment engineering from technical flat through toile fit check to factory-ready Tech Pack.',
        skillsRequired: ['Technical flats', 'Pattern drafting / draping', 'Tech Pack POM & BOM'],
        instructions: 'Take one wearable garment (shirt, skirt, or jacket) through technical flat drawing, paper pattern + muslin fit test, and a full production Tech Pack.',
        stepsToComplete: ['Draw symmetrical front/back flats.', 'Draft pattern, stitch muslin test, and log fit revisions.', 'Compile final BOM + measurement table + photos.'],
        toolsRequired: ['Inkscape / Illustrator', 'Pattern paper & sewing tools', 'Excel'],
        whatYouWillLearn: ['End-to-end apparel development workflow'],
        whatYouCanDemonstrate: 'Studio-ready Assistant Fashion Designer competency.'
      }
    ]
  },

  {
    id: 'content-writer',
    categoryId: 'marketing_media',
    categoryLabel: 'Marketing, Writing & Media',
    title: 'Content Writer',
    tagline: 'Research unfamiliar subjects deeply, structure clear audience-first articles, write crisp brand and UX copy, and edit ruthlessly for accuracy and tone.',
    about: {
      whatIsIt: 'Content Writing turns complex products, services, and ideas into clear, trustworthy articles, website landing pages, newsletters, scripts, and product documentation that help readers act or understand.',
      whatProfessionalsDo: 'Content Writers interview subject-matter experts, research search intent, outline scannable articles, draft clear brand copy, verify every factual claim, and refine drafts based on editor and performance feedback.',
      dailyResponsibilities: [
        'Research reader questions, primary sources, and competitor gaps before outlining',
        'Write scannable long-form guides, website copy, email sequences, and case studies',
        'Edit sentences for active voice, clarity, accurate citations, and brand tone',
        'Collaborate with SEO, design, and product teams on briefs and conversion goals'
      ],
      whereTheyWork: ['SaaS, EdTech & FinTech Content Teams', 'Digital & Content Marketing Agencies', 'Media Publications & Corporate Communications', 'Independent Freelance Writing Practices'],
      relevantIndustries: ['SaaS & Technology', 'EdTech & Finance', 'Digital Media', 'Healthcare & E-Commerce'],
      careerOpportunities: ['Junior Content Writer', 'SEO & Editorial Writer', 'Copywriter / UX Writer', 'Technical Content Specialist', 'Content Lead / Managing Editor'],
      educationalQualifications: ['Any Bachelor’s degree (English, Journalism, Mass Comm, Commerce, or Technical backgrounds) + 4–6 strong published writing samples'],
      thingsToUnderstandBeforeChoosing: [
        'Professional writing is rewriting—clear outlining, factual verification, and cutting fluff matter far more than fancy vocabulary.',
        'Publishing unverified AI-generated text destroys credibility immediately; editors hire writers who bring real research, examples, and clarity.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'No statutory license is required; employers evaluate writing clarity, research accuracy, and published portfolio samples.',
        'Any Bachelor’s degree (BA English/Journalism, B.Com, B.Sc., or B.Tech for technical writing) supports entry.'
      ],
      recommendedStudy: [
        'Editorial grammar, plain-language structure, search intent analysis, and brand/UX copywriting fundamentals',
        'Reading strong industry publications and style guides (AP / PlainLanguage.gov)'
      ],
      optionalCertificatesAndSpecializations: [
        'HubSpot Content Marketing or Technical Writing (Google Developers free Technical Writing courses)',
        'Domain focus: B2B SaaS Writing, Finance/Health Explainer Writing, or Conversion Copywriting'
      ],
      practicalExperienceAndTraining: [
        'Live portfolio of 4–6 original pieces across formats (long-form guide, landing page rewrite, case study, newsletter)',
        'Working with editorial briefs, peer critique, and Google Search Console / GA4 reading metrics'
      ],
      countryAndLevelNotes: {
        intermediate: 'Start a free blog/Medium/Notion portfolio rewriting confusing school or tech concepts into crystal-clear 800-word guides.',
        undergraduate: 'Write consistently for campus magazines, student clubs, or internships while learning SEO briefs and factual citation habits.',
        graduate: 'Specialize in high-trust niches (B2B SaaS, FinTech, Health Literacy, or Technical Docs) with measurable reader impact.'
      },
      regulatoryVerificationNote: 'Ensure ethical disclosure and copyright compliance when citing studies or writing sponsored/regulated health/finance articles.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Clarity, Audience Research & Outlining',
        subtitle: 'Write for busy readers using sharp structure and verified research',
        summary: 'Learn how to turn vague topics into reader-centered outlines backed by primary sources.',
        educationAdaptation: {
          intermediate: 'Practice summarizing dense textbook chapters into clean 300-word explainers.',
          undergraduate: 'Build structured H2/H3 outlines before writing a single paragraph.',
          graduate: 'Conduct brief SME interviews and weave original examples into drafts.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Long-Form SEO Articles & Brand Copywriting',
        subtitle: 'Master both helpful educational articles and persuasive product copy',
        summary: 'Balance search intent structure in guides with benefit-driven clarity on landing pages and emails.',
        educationAdaptation: {
          intermediate: 'Practice rewriting vague product taglines into specific user benefits.',
          undergraduate: 'Write both a 1,200-word how-to guide and a landing page wireframe.',
          graduate: 'A/B test headlines, email subject lines, and conversion CTAs.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Ruthless Editing, Fact-Checking & AI Hygiene',
        subtitle: 'Verify claims, cut fluff, and protect editorial voice',
        summary: 'Develop strong self-editing habits and responsible research workflows that keep facts accurate.',
        educationAdaptation: {
          intermediate: 'Use readability checks to shorten 35-word sentences cleanly.',
          undergraduate: 'Apply a formal 5-point fact-check & citation checklist to every draft.',
          graduate: 'Build editorial style guides for multi-writer teams.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Curated Writing Portfolio & Client Collaboration',
        subtitle: 'Package work samples and collaborate smoothly with editors',
        summary: 'Present 4–6 polished samples with context briefs showing the audience, goal, and edits.',
        educationAdaptation: {
          intermediate: 'Publish 3 clean pieces on a public Notion/Medium portfolio.',
          undergraduate: 'Include 1 before-and-after copy rewrite explaining your editorial rationale.',
          graduate: 'Pitch targeted publications or SaaS teams with tailored sample audits.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'cw-clarity',
        stageNumber: 1,
        stageTitle: 'Stage 1: Clarity, Audience Research & Outlining',
        orderInStage: 1,
        title: 'Audience Empathy, Research & Scannable Outlining',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        aboutSkill: 'Deconstructing who the reader is, what question brought them to the page, and organizing answers into scannable H2/H3 hierarchies before drafting.',
        whyItMatters: 'Strong outlines cut writing time in half and prevent meandering introductions that lose readers in 10 seconds.',
        whereUsedInRealWork: 'Content briefs, blog outlines, and product documentation.',
        whatYouShouldKnowFirst: ['Basic English sentence comfort and curiosity to research unfamiliar topics carefully.'],
        whatToLearn: ['Mapping reader skill level & pain points', 'BLUF (Bottom Line Up Front) intros', 'Using primary sources instead of circular blog citations'],
        toolsWithPurpose: [
          { name: 'Google Docs / Notion', purpose: 'Draft structured H2/H3 content briefs, track citations, and collaborate on comments' },
          { name: 'Google Scholar / Official Docs', purpose: 'Verify statistics, regulations, and technical definitions from primary sources' }
        ],
        learningGuidance: [
          {
            heading: '1. Cut Throat-Clearing Introductions',
            explanation: 'Skip "Since the dawn of time..." openers. Confirm the reader’s problem in 2 sentences and promise exactly what they will learn.',
            keyConcepts: ['BLUF Structure', 'Reader Intent', 'Primary Citations']
          }
        ],
        freeResources: [
          { title: 'Google Technical Writing Courses (Free)', provider: 'Google Developers', url: 'https://developers.google.com/tech-writing', resourceType: 'Free Course' },
          ytSearchResource('Content Writing Structure & Outlining Tutorial', 'content writing outline structure scannable articles beginners')
        ],
        practicalActivity: {
          title: 'Build a Cited Content Brief & Outline',
          steps: ['Pick a practical topic (e.g., "How First-Time Earners Read a Payslip").', 'List target reader, 3 primary official sources, and an H2/H3 outline with key takeaways per section.'],
          outcome: 'Editor-ready article brief.'
        },
        expectedResultProof: 'Structured H2/H3 content brief with 3 verified primary source links.',
        checkUnderstandingPrompts: [
          'If someone reads only your headings, do they grasp the entire logical flow of your article?',
          'Can you name the primary source behind every fact in your outline?'
        ],
        handsOnProjectId: 'cw-proj-1',
        jobDescriptionRelevance: 'Tested via sample content briefs in Content Strategist and Writer interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['cw-seo-longform', 'cw-copywriting']
      }),
      buildSkillNode({
        id: 'cw-seo-longform',
        stageNumber: 2,
        stageTitle: 'Stage 2: Long-Form SEO Articles & Brand Copywriting',
        orderInStage: 1,
        title: 'Search-Intent Long-Form Writing & Helpful Formatting',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Writing thorough, genuinely helpful guides that match what searchers want while structuring clean titles, meta descriptions, comparison tables, and examples.',
        whyItMatters: 'Organic search brings sustainable readers when your article answers the query clearer and deeper than surface-level listicles.',
        whereUsedInRealWork: 'Company blogs, knowledge bases, and comparison guides.',
        whatToLearn: ['Informational vs Comparison search intent', 'Writing accurate title tags, meta descriptions & internal anchors', 'Using concrete examples, mini tables, and checklists'],
        toolsWithPurpose: [
          { name: 'Google Search Console / Autocomplete', purpose: 'Discover real phrasing readers type when searching for answers' },
          { name: 'Docs Formatting & Tables', purpose: 'Break dense prose into scannable bullets, callouts, and comparison tables' }
        ],
        learningGuidance: [
          {
            heading: '1. Write for Humans First, Search Engines Second',
            explanation: 'Never repeat awkward keywords unnaturally; cover every sub-question a thoughtful reader naturally asks next.',
            keyConcepts: ['Search Intent', 'On-page structure', 'Concrete Examples']
          }
        ],
        freeResources: [
          { title: 'Google Search Helpful Content Guide', provider: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content', resourceType: 'Official Docs' },
          ytSearchResource('SEO Content Writing Guide Search Intent & Structure', 'SEO content writing search intent formatting tutorial')
        ],
        practicalActivity: {
          title: 'Write a 1,000-Word Helpful Explainer Guide',
          steps: ['Turn your brief into a 1,000-word article with 1 comparison table, real examples, and a clean meta title + description.'],
          outcome: 'Publish-ready educational article.'
        },
        expectedResultProof: '1,000-word scannable guide with clear metadata, examples, and zero filler.',
        checkUnderstandingPrompts: [
          'Does every section answer a genuine reader question rather than padding word count?',
          'Do your title and meta description accurately reflect what the article delivers?'
        ],
        handsOnProjectId: 'cw-proj-1',
        jobDescriptionRelevance: 'Core deliverable for Content Writer & SEO Editorial roles.',
        prerequisiteIds: ['cw-clarity'],
        nextRecommendedIds: ['cw-editing']
      }),
      buildSkillNode({
        id: 'cw-copywriting',
        stageNumber: 2,
        stageTitle: 'Stage 2: Long-Form SEO Articles & Brand Copywriting',
        orderInStage: 2,
        title: 'Conversion Copywriting, Brand Voice & Microcopy',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Crafting concise landing page headlines, benefit bullets, onboarding emails, and clear UI button/error copy that reduces friction.',
        whyItMatters: 'Short copy is harder than long copy—every word on a homepage or button directly affects user trust and conversion.',
        whereUsedInRealWork: 'Product landing pages, onboarding emails, and app microcopy.',
        whatToLearn: ['Feature -> Benefit translation', 'Clear CTAs and objection handling', 'Consistent brand tone (calm, practical, zero hype)'],
        toolsWithPurpose: [
          { name: 'Figma / Wireframe Copy Doc', purpose: 'Write copy directly inside realistic headline/button character limits' },
          { name: 'PlainLanguage.gov Checklist', purpose: 'Replace jargon and passive phrasing with direct action words' }
        ],
        learningGuidance: [
          {
            heading: '1. Specificity Beats Adjectives',
            explanation: 'Replace "World-class revolutionary solution!" with "Export GST-ready invoices in 30 seconds." Concrete specifics build immediate credibility.',
            keyConcepts: ['Specificity over Hype', 'Benefit clarity', 'CTA friction']
          }
        ],
        freeResources: [
          { title: 'Plain Language Guidelines', provider: 'PlainLanguage.gov', url: 'https://www.plainlanguage.gov/guidelines/', resourceType: 'Official Docs' },
          ytSearchResource('Clear Website Copywriting & Microcopy Principles', 'website copywriting UX writing clear headlines features vs benefits')
        ],
        practicalActivity: {
          title: 'Rewrite a Cluttered Homepage Hero & 3 Onboarding Emails',
          steps: ['Pick a real local service or app with confusing text.', 'Rewrite Hero headline, subtext, 3 value bullets, and a 3-email welcome sequence.'],
          outcome: 'Before-and-after copywriting case study.'
        },
        expectedResultProof: 'Side-by-side before/after landing page copy + 3-email lifecycle sequence with rationale.',
        checkUnderstandingPrompts: [
          'Can a brand-new visitor understand what the product does and who it helps in 5 seconds?',
          'Did you eliminate empty buzzwords in favor of concrete benefits?'
        ],
        handsOnProjectId: 'cw-proj-2',
        jobDescriptionRelevance: 'Separates versatile writers from blog-only writers.',
        prerequisiteIds: ['cw-clarity'],
        nextRecommendedIds: ['cw-editing']
      }),
      buildSkillNode({
        id: 'cw-editing',
        stageNumber: 3,
        stageTitle: 'Stage 3: Ruthless Editing, Fact-Checking & AI Hygiene',
        orderInStage: 1,
        title: 'Self-Editing, Fact Verification & Responsible AI Drafting',
        level: 'Intermediate',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Editing drafts in three passes (structure, sentence clarity, line-level proofing), verifying every quote/statistic, and checking AI-assisted ideas strictly against primary sources.',
        whyItMatters: 'Submitting sloppy, unverified drafts wastes editor time; disciplined self-editing makes you an editor’s favorite writer.',
        whereUsedInRealWork: 'Editorial review cycles, legal/compliance checks, and publication sign-off.',
        whatToLearn: ['3-pass editing (Structure -> Clarity -> Proof)', 'Cutting passive voice & redundant qualifiers', 'Catching AI hallucinations, fabricated stats, and tone sameness'],
        toolsWithPurpose: [
          { name: 'Hemingway / Readability Checker', purpose: 'Spot overly dense 30+ word sentences and passive voice patterns quickly' },
          { name: 'Editorial Fact-Check Log', purpose: 'Verify every stat, date, and regulatory claim back to an authoritative source' }
        ],
        learningGuidance: [
          {
            heading: '1. Read Your Draft Aloud',
            explanation: 'Whenever you stumble out loud over a sentence, a reader’s brain will stumble silently too—split or tighten it immediately.',
            keyConcepts: ['3-Pass Editing', 'Active Voice', 'Fact Verification']
          }
        ],
        freeResources: [
          { title: 'Google Technical Writing Two (Editing)', provider: 'Google Developers', url: 'https://developers.google.com/tech-writing/two', resourceType: 'Free Course' },
          ytSearchResource('How to Edit Your Own Writing Like a Senior Editor', 'self editing writing tips cut fluff active voice editorial checklist')
        ],
        practicalActivity: {
          title: 'Trim a 600-Word Bloated Draft by 25% Without Losing Meaning',
          steps: ['Take an old essay or verbose AI draft.', 'Cut 25% of words while making examples sharper and verifying every factual claim.'],
          outcome: 'Crisp edited comparison sheet.'
        },
        expectedResultProof: 'Original vs edited draft showing 25% word reduction and documented fact-checks.',
        checkUnderstandingPrompts: [
          'Did cutting 25% make the message clearer rather than losing nuance?',
          'Is every number or quote linked to a reliable primary source?'
        ],
        handsOnProjectId: 'cw-proj-1',
        jobDescriptionRelevance: 'Tested directly in live editing tests during hiring.',
        prerequisiteIds: ['cw-seo-longform', 'cw-copywriting'],
        nextRecommendedIds: ['cw-portfolio']
      }),
      buildSkillNode({
        id: 'cw-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Curated Writing Portfolio & Client Collaboration',
        orderInStage: 1,
        title: 'Editorial Portfolio Curation & Client/Editor Pitching',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Building a clean 4-piece writing portfolio with short context notes (Goal, Audience, Key Editorial Decisions) and responding professionally to editor feedback.',
        whyItMatters: 'Hiring managers look at 2–3 samples for 60 seconds; clean curation and clear thinking win interviews over 50 disorganized links.',
        whereUsedInRealWork: 'Job applications, freelance pitching, and agency onboarding.',
        whatToLearn: ['Selecting 4 distinct sample formats', 'Writing 3-line project context cards', 'Handling structural feedback calmly without ego'],
        toolsWithPurpose: [
          { name: 'Notion / Contently / Personal Portfolio Page', purpose: 'Host clean, zero-clutter reading samples grouped by niche and format' },
          { name: 'Google Docs Track Changes', purpose: 'Collaborate cleanly with editors and resolve revision notes systematically' }
        ],
        learningGuidance: [
          {
            heading: '1. Curate by Target Role',
            explanation: 'If applying to a SaaS team, lead with a product guide and landing page rewrite rather than personal poetry.',
            keyConcepts: ['Targeted Curation', 'Context Briefs', 'Revision Readiness']
          }
        ],
        freeResources: [
          { title: 'Contently Writing Portfolio Tips', provider: 'Editorial Guides', url: 'https://www.plainlanguage.gov/', resourceType: 'Guide' },
          ytSearchResource('How to Build a Content Writing Portfolio From Scratch', 'content writer portfolio from scratch samples Notion Medium')
        ],
        practicalActivity: {
          title: 'Publish Your 4-Sample Writing Portfolio With Context Cards',
          steps: ['Compile 1 long-form guide, 1 before/after copy rewrite, 1 product case study/explainer, and 1 newsletter.', 'Add a 3-sentence context note above each sample.'],
          outcome: 'Application-ready writer portfolio.'
        },
        expectedResultProof: 'Public portfolio URL containing 4 polished, categorized writing samples with context briefs.',
        checkUnderstandingPrompts: [
          'Can a hiring manager open your portfolio link and reach your strongest sample in 1 click without login walls?',
          'Does each piece demonstrate clear research, voice control, and zero typos?'
        ],
        handsOnProjectId: 'cw-proj-2',
        jobDescriptionRelevance: 'Decisive factor in securing Content Writer interviews and freelance retainers.',
        prerequisiteIds: ['cw-editing'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Audience-first outlining & research', 'Long-form SEO articles', 'Brand & landing page copywriting', 'Rigorous editing & fact-checking'],
      technicalSkills: ['Search intent mapping', 'Plain-language editing', 'CMS publishing & metadata', 'Citation hygiene'],
      softSkills: ['Receptivity to editorial feedback', 'Deadline reliability', 'Curiosity across unfamiliar domains'],
      softwareAndTools: ['Google Docs / Notion', 'Google Search Console', 'Grammar/Readability checkers', 'WordPress / CMS basics'],
      commonResponsibilities: ['Drafting weekly blog/knowledge-base content', 'Writing product/campaign copy', 'Updating outdated articles'],
      typicalWorkTasks: ['Interviewing a product specialist for 20 minutes and drafting an 1,100-word case study', 'Rewriting onboarding emails to boost clarity'],
      qualificationsNeeded: ['Any degree + 4–6 clean, original, well-edited published writing samples'],
      waysToDemonstrateCompetency: ['Public portfolio with multi-format samples', 'Before-and-after copy & editing case studies'],
      honestyNote: 'Never submit unverified AI-generated essays as original writing samples—experienced editors spot generic AI cadence immediately.'
    },
    practicalProjects: [
      {
        id: 'cw-proj-1',
        title: 'Researched Long-Form Explainer & Self-Editing Audit',
        level: 'Beginner',
        purpose: 'Prove ability to research accurately, structure clearly, and self-edit tightly.',
        skillsRequired: ['Outlining', 'Primary citation', '3-pass editing'],
        instructions: 'Write a 1,000-word practical guide on a real topic, cite 3 primary sources, and document a 25% tightening edit.',
        stepsToComplete: ['Create H2/H3 outline with cited facts.', 'Draft cleanly with examples and 1 table.', 'Run 3-pass edit and attach revision notes.'],
        toolsRequired: ['Google Docs / Notion'],
        whatYouWillLearn: ['Structured research and editing discipline'],
        whatYouCanDemonstrate: 'Editorial Writer reliability.'
      },
      {
        id: 'cw-proj-2',
        title: '4-Piece Multi-Format Content & Copywriting Portfolio',
        level: 'Intermediate',
        purpose: 'Show versatility across educational content, conversion copy, and lifecycle emails.',
        skillsRequired: ['Copywriting', 'Long-form writing', 'Portfolio framing'],
        instructions: 'Assemble 4 cohesive samples for one industry (EdTech, FinTech, or Sustainable Retail) in a public portfolio.',
        stepsToComplete: ['Write 1 guide, 1 homepage copy rewrite, 1 3-email onboarding sequence, and 1 product FAQ.', 'Add audience & goal context cards to each.'],
        toolsRequired: ['Notion / Google Docs'],
        whatYouWillLearn: ['Tailoring tone across user funnel stages'],
        whatYouCanDemonstrate: 'Job-ready Content Writer & Copywriter portfolio.'
      }
    ]
  },

  {
    id: 'lawyer',
    categoryId: 'engineering_law_science',
    categoryLabel: 'Engineering, Science & Law',
    title: 'Lawyer / Legal Advocate',
    tagline: 'Interpret statutes and judicial precedent, draft clear contracts and pleadings, conduct legal research, and advise or advocate ethically.',
    educationSystemNote: 'In India, legal practice requires a Bar Council of India (BCI)-recognized 5-year Integrated LLB (BA/BBA/BCom/BSc LLB) or 3-year LLB, enrolment with a State Bar Council, and passing the All India Bar Examination (AIBE).',
    about: {
      whatIsIt: 'Law & Legal Advocacy involves analyzing constitutional, statutory, criminal, or commercial rules, researching case precedent, drafting airtight legal instruments, and representing clients in negotiations, tribunals, or courts.',
      whatProfessionalsDo: 'Advocates and corporate legal counsel review contracts, draft notices and plaints/petitions, research High Court/Supreme Court rulings, conduct due diligence, and advise clients on compliance and dispute resolution.',
      dailyResponsibilities: [
        'Read bare acts, regulatory notifications, and recent case judgments carefully',
        'Draft legal notices, contracts, plaints, written statements, and legal opinions',
        'Attend court hearings, client briefings, mediation sessions, or compliance reviews',
        'Maintain strict client confidentiality, case chronologies, and limitation deadlines'
      ],
      whereTheyWork: ['Litigation Chambers (District, High Court & Supreme Court)', 'Corporate Law Firms & In-House Legal Teams', 'Regulatory, Compliance & Arbitration Practices', 'Public Policy, Legal Aid & Judicial Services'],
      relevantIndustries: ['Litigation & Judiciary', 'Corporate & M&A Law', 'Banking, FinTech & Compliance', 'IP & Technology Law'],
      careerOpportunities: ['Litigating Advocate', 'Corporate Legal Associate / In-House Counsel', 'IP / Cyber & Privacy Counsel', 'Arbitration & ADR Specialist', 'Judicial Services / Legal Researcher'],
      educationalQualifications: [
        '5-Year Integrated LLB (BA LLB / BBA LLB / BCom LLB / BSc LLB after 10+2) OR 3-Year LLB (after graduation)',
        'State Bar Council Enrolment + All India Bar Examination (AIBE) Certificate of Practice (for court advocacy in India)'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Legal careers reward patient, careful reading and crisp writing far more than dramatic courtroom speeches.',
        'Early litigation years involve modest pay and heavy chamber reading while building courtroom craft; corporate law demands long due-diligence hours.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'BCI-approved LLB (3-year post-graduation or 5-year integrated post-12th) from a recognized Law University/College.',
        'For practicing advocacy in Indian courts: State Bar Council Enrolment + clearing AIBE.'
      ],
      recommendedStudy: [
        'Core statutes: Constitutional Law, Contract Act, Torts, Criminal Law (BNS/BNSS/BSA), CPC, Evidence, Company Law',
        'Legal Research methodology, Statutory Interpretation, and Moot Court / Legal Drafting'
      ],
      optionalCertificatesAndSpecializations: [
        'LL.M. (Master of Laws) in Corporate Law, Constitutional Law, IPR, or Arbitration',
        'Specialized diplomas in Contract Drafting, Cyber/Data Privacy Law (DPDP/GDPR), or Insolvency (IBC)'
      ],
      practicalExperienceAndTraining: [
        'Mandatory law-school internships across trial courts, High Court chambers, NGOs, and law firms',
        'Moot Court memorials, legal aid clinic work, and supervised pleading/contract drafting'
      ],
      countryAndLevelNotes: {
        intermediate: 'Develop disciplined reading comprehension, constitutional awareness, and structured persuasive writing; prepare for law entrances like CLAT/AILET/State CETs.',
        undergraduate: 'Read original Bare Acts and full judgments (not just summaries), draft moot memorials, and intern every semester across varied chambers.',
        graduate: 'Complete Bar enrolment/AIBE cleanly, sharpen niche contract or trial drafting, or pursue LL.M. / Judicial Services preparation.'
      },
      regulatoryVerificationNote: 'Bar qualification and court admission rules are strictly regulated by the Bar Council of India (BCI) and respective national/state bar authorities.',
      nonQualificationWarning: 'Educational legal-literacy exercises on PathFinder AI do not authorize legal representation or constitute legal advice. Practicing law requires formal LLB completion and valid Bar admission.'
    },
    specializations: [
      {
        id: 'litigation-constitutional',
        title: 'Civil & Constitutional Litigation',
        summary: 'Focus on court procedure (CPC/BNSS), writ petitions, evidentiary cross-examination, and trial advocacy.',
        focusAreas: ['Pleadings & Plaints', 'Evidence & Procedure', 'Writ & Appellate Briefs']
      },
      {
        id: 'corporate-commercial',
        title: 'Corporate & Commercial Law',
        summary: 'Focus on commercial contract negotiation, shareholder agreements, M&A due diligence, and regulatory compliance.',
        focusAreas: ['Contract Drafting & Redlining', 'Company & SEBI Compliance', 'M&A Due Diligence']
      },
      {
        id: 'ip-cyber-law',
        title: 'IP, Technology & Cyber Law',
        summary: 'Focus on trademarks/patents/copyright, SaaS licensing, data privacy compliance, and digital evidence.',
        focusAreas: ['Trademark & Copyright Filings', 'Data Privacy & SaaS Agreements', 'Cyber Evidence']
      }
    ],
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Statutory Literacy & Legal Reading',
        subtitle: 'Read Bare Acts and judicial reasoning accurately',
        summary: 'Learn how to parse statutes section by section and extract ratio decidendi from court judgments.',
        educationAdaptation: {
          intermediate: 'Study Indian Constitution basics and practice summarizing landmark civic cases cleanly.',
          undergraduate: 'Read Bare Act definitions alongside full court judgments rather than relying only on guidebooks.',
          graduate: 'Synthesize conflicting High Court rulings on narrow statutory points.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Legal Research & Case Analysis (IRAC)',
        subtitle: 'Structure legal arguments with verified precedent',
        summary: 'Apply Issue-Rule-Application-Conclusion (IRAC) analysis using authentic legal databases.',
        educationAdaptation: {
          intermediate: 'Practice identifying the core legal question and facts in newspaper court reports.',
          undergraduate: 'Write crisp IRAC case briefs and verify citations directly on Indian Kanoon / SCC.',
          graduate: 'Prepare research memos answering multi-statute compliance questions.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Legal Drafting — Contracts & Pleadings',
        subtitle: 'Write unambiguous clauses, notices, and court drafts',
        summary: 'Eliminate vague wording by mastering defined terms, operative clauses, jurisdiction, and relief prayers.',
        educationAdaptation: {
          intermediate: 'Analyze everyday consumer terms of service to spot obligations and cancellation rights.',
          undergraduate: 'Draft an NDA, service agreement, and sample legal notice cleanly.',
          graduate: 'Redline commercial indemnities, limitation of liability, and arbitration clauses.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Oral Advocacy, Mooting & Legal Ethics',
        subtitle: 'Present structured arguments calmly and uphold Bar ethics',
        summary: 'Master moot memorials, courtroom etiquette, client counseling, and Bar Council ethical duties.',
        educationAdaptation: {
          intermediate: 'Practice balanced 3-minute structured arguments presenting both sides fairly.',
          undergraduate: 'Compete in Moot Court / Client Counseling competitions and complete chamber internships.',
          graduate: 'Prepare Bar enrolment / AIBE readiness and specialized chamber practice.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'law-statutes',
        stageNumber: 1,
        stageTitle: 'Stage 1: Statutory Literacy & Legal Reading',
        orderInStage: 1,
        title: 'Statutory Reading, Bare Acts & Judicial Precedent',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Reading exact statutory text (definitions, provisos, explanations, exceptions) and distinguishing binding ratio decidendi from obiter dicta in judgments.',
        whyItMatters: 'One overlooked proviso or "shall vs may" completely flips a legal outcome.',
        whereUsedInRealWork: 'Every client opinion, court submission, and compliance review.',
        whatYouShouldKnowFirst: ['Strong reading attention and willingness to verify exact section wording rather than assuming memory.'],
        whatToLearn: ['Anatomy of a Bare Act (Short title, Definitions, Provisos, Schedules)', 'Court hierarchy & binding precedent', 'Separating material facts from legal issues'],
        toolsWithPurpose: [
          { name: 'India Code / Bare Acts', purpose: 'Verify exact up-to-date statutory wording and recent legislative amendments' },
          { name: 'Case Brief Template (Docs)', purpose: 'Summarize Facts, Issue, Holding, and Reasoning consistently across judgments' }
        ],
        learningGuidance: [
          {
            heading: '1. Read the Definitions Section First',
            explanation: 'Statutes often define common words ("person", "document", "consumer") narrowly—always verify Section 2 definitions before interpreting a clause.',
            keyConcepts: ['Bare Act Provisos', 'Ratio Decidendi', 'Court Hierarchy']
          }
        ],
        freeResources: [
          { title: 'India Code Official Central Acts Repository', provider: 'Govt of India', url: 'https://www.indiacode.nic.in/', resourceType: 'Official Docs' },
          ytSearchResource('How to Read Bare Acts & Case Judgments Law Students', 'how to read bare act judgment ratio decidendi Indian law students')
        ],
        practicalActivity: {
          title: 'Write a 1-Page Case Brief From an Official Judgment',
          steps: ['Select a landmark Constitutional or Contract judgment.', 'Summarize Material Facts, Legal Issue, Statutory Section Applied, and Ratio Decidendi.'],
          outcome: 'Crisp IRAC-ready case brief.'
        },
        expectedResultProof: 'Structured 1-page case brief citing exact statute sections and judicial reasoning.',
        checkUnderstandingPrompts: [
          'What is the difference between a binding ratio decidendi and an obiter observation?',
          'Why must you check subsequent amendments on India Code rather than an old textbook?'
        ],
        handsOnProjectId: 'law-proj-1',
        jobDescriptionRelevance: 'Senior advocates and law firms test statutory reading precision immediately.',
        prerequisiteIds: [],
        nextRecommendedIds: ['law-research', 'law-drafting']
      }),
      buildSkillNode({
        id: 'law-research',
        stageNumber: 2,
        stageTitle: 'Stage 2: Legal Research & Case Analysis (IRAC)',
        orderInStage: 1,
        title: 'Legal Research Databases & IRAC Analytical Memos',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Using boolean search queries in legal databases, checking whether a ruling is still good law (not overruled), and writing structured IRAC research memos.',
        whyItMatters: 'Citing an overruled precedent or hallucinated citation destroys professional credibility instantly.',
        whereUsedInRealWork: 'Senior counsel briefings, due diligence reports, and moot memorials.',
        whatToLearn: ['Boolean keyword queries in legal databases', 'Verifying case status (followed vs overruled)', 'Writing neutral Issue-Rule-Application-Conclusion memos'],
        toolsWithPurpose: [
          { name: 'Indian Kanoon / SCC / Manupatra', purpose: 'Search judicial precedents by statute section, bench, and keyword combinations' },
          { name: 'Zotero / Citation Sheet', purpose: 'Track verified case citations, paragraph numbers, and subsequent rulings' }
        ],
        learningGuidance: [
          {
            heading: '1. Apply the Rule—Do Not Just Dump Quotes',
            explanation: 'In IRAC, the "Application" step is where value lives: compare the client’s specific facts directly against the precedent’s facts.',
            keyConcepts: ['IRAC Structure', 'Overruled Check', 'Fact Comparison']
          }
        ],
        freeResources: [
          { title: 'Indian Kanoon Legal Search', provider: 'Indian Kanoon', url: 'https://indiankanoon.org/', resourceType: 'Guide' },
          ytSearchResource('Legal Research & IRAC Memo Writing Tutorial', 'legal research IRAC method writing legal memo law students')
        ],
        practicalActivity: {
          title: 'Draft a 2-Page IRAC Legal Research Memo',
          steps: ['Take a hypothetical contract breach or consumer dispute.', 'Research 2 relevant statutory provisions + 2 verified judgments and write an objective IRAC memo.'],
          outcome: 'Clean legal research memo.'
        },
        expectedResultProof: '2-page IRAC research memo with verified section numbers and live case links.',
        checkUnderstandingPrompts: [
          'Did you check whether your cited judgment was later modified or overruled by a larger bench?',
          'Did your Application section address counter-arguments fairly?'
        ],
        handsOnProjectId: 'law-proj-1',
        jobDescriptionRelevance: 'Core daily expectation of legal interns and junior associates.',
        prerequisiteIds: ['law-statutes'],
        nextRecommendedIds: ['law-advocacy']
      }),
      buildSkillNode({
        id: 'law-drafting',
        stageNumber: 3,
        stageTitle: 'Stage 3: Legal Drafting — Contracts & Pleadings',
        orderInStage: 1,
        title: 'Plain-English Legal & Contract Drafting',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Drafting clear, enforceable agreements (NDA, Service Agreement) and formal notices using defined terms, clear obligations, termination rules, and dispute clauses—without archaic clutter.',
        whyItMatters: 'Ambiguous contracts trigger years of avoidable litigation.',
        whereUsedInRealWork: 'Law firm transaction desks, in-house legal teams, and civil practice.',
        whatToLearn: ['Boilerplate vs Operative clauses (Scope, Payment, Confidentiality, Indemnity, Termination)', 'Avoiding conflicting definitions and ambiguous pronouns', 'Chronology & verification clauses in pleadings/notices'],
        toolsWithPurpose: [
          { name: 'Microsoft Word / Docs (Track Changes & Styles)', purpose: 'Redline opposing drafts cleanly, maintain numbered clause cross-references, and compare versions' },
          { name: 'Contract Clause Checklist', purpose: 'Ensure essential protections (scope, IP ownership, governing law, notice period) are never omitted' }
        ],
        learningGuidance: [
          {
            heading: '1. Modern Drafting Uses Precision, Not Archaic Latin',
            explanation: 'Use consistent defined terms ("Confidential Information"), active obligations ("Vendor shall deliver within 10 business days"), and clear cross-references.',
            keyConcepts: ['Defined Terms', 'Redlining', 'Dispute & Governing Law']
          }
        ],
        freeResources: [
          { title: 'NALSA Legal Aid & Drafting Resources', provider: 'NALSA India', url: 'https://nalsa.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Contract Drafting Basics for Law Students & Associates', 'contract drafting basics NDA service agreement clauses India')
        ],
        practicalActivity: {
          title: 'Draft & Redline a 2-Page Mutual NDA or Freelance Agreement',
          steps: ['Draft clear definitions, scope, confidentiality exclusions, IP ownership, and termination clauses.', 'Annotate 3 risks a client should watch for.'],
          outcome: 'Clean, annotated contract draft.'
        },
        expectedResultProof: '2-page structured agreement + risk annotation notes.',
        checkUnderstandingPrompts: [
          'Are all capitalized defined terms used consistently throughout every clause?',
          'Is it unambiguous what happens if either party wants to terminate early?'
        ],
        handsOnProjectId: 'law-proj-2',
        jobDescriptionRelevance: 'Contract drafting tests are the #1 hiring filter for corporate legal roles.',
        prerequisiteIds: ['law-statutes'],
        nextRecommendedIds: ['law-advocacy']
      }),
      buildSkillNode({
        id: 'law-advocacy',
        stageNumber: 4,
        stageTitle: 'Stage 4: Oral Advocacy, Mooting & Legal Ethics',
        orderInStage: 1,
        title: 'Oral Advocacy, Client Counseling & Bar Ethics',
        level: 'Advanced',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Structuring concise oral submissions (roadmap -> strongest point first -> answering bench questions directly), empathetic client intake, and ethical Bar Council standards.',
        whyItMatters: 'Judges and senior partners value clarity, candor about weak points, and strict ethical integrity over theatrical volume.',
        whereUsedInRealWork: 'Courtrooms, arbitrations, moot courts, and client consultations.',
        whatToLearn: ['60-second oral roadmap for judges/arbitrators', 'Responding calmly to hostile/skeptical questions', 'Duty to the court, conflict-of-interest checks & confidentiality'],
        toolsWithPurpose: [
          { name: 'Oral Submission Outline & Fact Chronology', purpose: 'Keep dates, page numbers, and precedent citations organized at your fingertips during hearings' },
          { name: 'Bar Council of India Rules Reference', purpose: 'Verify professional conduct, client confidentiality, and advertising restrictions' }
        ],
        learningGuidance: [
          {
            heading: '1. Answer Bench Questions Immediately',
            explanation: 'Never say "I will come to that later." Answer Yes/No/It depends directly, cite the page/section, and smoothly bridge back to your point.',
            keyConcepts: ['Oral Roadmap', 'Candor to Court', 'Confidentiality']
          }
        ],
        freeResources: [
          { title: 'Bar Council of India Official Portal', provider: 'BCI', url: 'https://www.barcouncilofindia.org/', resourceType: 'Official Docs' },
          ytSearchResource('Moot Court Oral Advocacy & Client Counseling Tips', 'moot court oral advocacy tips answering judge questions law students')
        ],
        practicalActivity: {
          title: 'Deliver a 4-Minute Oral Argument From Your IRAC Memo',
          steps: ['Create a 1-page fact chronology + 3-issue oral roadmap.', 'Present the strongest argument in 4 minutes without reading full paragraphs.'],
          outcome: 'Structured advocacy outline & rehearsed delivery.'
        },
        expectedResultProof: '1-page chronological fact sheet + recorded/rehearsed 4-minute oral submission outline.',
        checkUnderstandingPrompts: [
          'Did you lead with your strongest legal ground and specific relief sought?',
          'Could you state the exact date and statutory section for every fact without flipping pages?'
        ],
        handsOnProjectId: 'law-proj-2',
        jobDescriptionRelevance: 'Demonstrates readiness for chamber litigation, ADR, and client counseling.',
        prerequisiteIds: ['law-research', 'law-drafting'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Statutory interpretation & Bare Act fluency', 'Legal research & IRAC memos', 'Contract & pleading drafting', 'Oral advocacy & client intake'],
      technicalSkills: ['Boolean database searching', 'Contract redlining & clause logic', 'Fact chronology & citation verification'],
      softSkills: ['Uncompromising ethical integrity', 'Calm composure under questioning', 'Patience for dense reading'],
      softwareAndTools: ['India Code / Indian Kanoon / SCC / Manupatra', 'Microsoft Word (Track Changes)', 'Case timeline trackers'],
      commonResponsibilities: ['Drafting notices, contracts & legal opinions', 'Summarizing case files for seniors', 'Tracking court dates and compliance filings'],
      typicalWorkTasks: ['Redlining a vendor SaaS agreement for liability caps', 'Preparing a chronological case brief with 4 verified precedents'],
      qualificationsNeeded: ['BCI-recognized 5-yr or 3-yr LLB + State Bar Enrolment + AIBE (for court practice)'],
      waysToDemonstrateCompetency: ['Moot court memorials & research memos', 'Annotated sample contract drafts', 'Verified chamber/firm internship feedback'],
      honestyNote: 'Never cite unverified AI-invented cases; verify every citation directly in official reporters or databases.'
    },
    practicalProjects: [
      {
        id: 'law-proj-1',
        title: 'IRAC Legal Research Memo & Verified Case Compendium',
        level: 'Beginner',
        purpose: 'Prove disciplined statutory reading and authentic precedent verification.',
        skillsRequired: ['Bare Act reading', 'Database search', 'IRAC structure'],
        instructions: 'Analyze a realistic dispute (e.g., online purchase refund or employment non-compete) using verified statutes and 3 live judgments.',
        stepsToComplete: ['Extract exact statutory sections on India Code.', 'Verify 3 judgments on Indian Kanoon.', 'Write a balanced 2-page IRAC memo addressing counter-arguments.'],
        toolsRequired: ['India Code', 'Indian Kanoon', 'Docs/Word'],
        whatYouWillLearn: ['Objective legal analysis without citation shortcuts'],
        whatYouCanDemonstrate: 'Legal Research readiness for chambers & firms.'
      },
      {
        id: 'law-proj-2',
        title: 'Annotated Commercial Agreement & Risk Memo',
        level: 'Intermediate',
        purpose: 'Demonstrate practical plain-English contract drafting and client risk spotting.',
        skillsRequired: ['Clause structuring', 'Redlining', 'Risk commentary'],
        instructions: 'Draft a 2-page Freelance/Vendor Services Agreement and write margin comments explaining why 5 key clauses protect the client.',
        stepsToComplete: ['Define scope, IP transfer, payment milestones, and termination cleanly.', 'Add governing law & ADR clause.', 'Write clear client-facing risk explanations.'],
        toolsRequired: ['Microsoft Word / Google Docs'],
        whatYouWillLearn: ['Preventing ambiguity in commercial agreements'],
        whatYouCanDemonstrate: 'Practical transactional drafting ability.'
      }
    ]
  },

  {
    id: 'journalist',
    categoryId: 'marketing_media',
    categoryLabel: 'Marketing, Writing & Media',
    title: 'Journalist & Mass Communicator',
    tagline: 'Investigate public-interest stories ethically, interview primary sources, fact-check claims rigorously, and report clearly across print, audio, and video.',
    about: {
      whatIsIt: 'Journalism & Mass Communication gathers, verifies, and reports accurate, public-interest information across digital newsrooms, print, broadcast, podcasts, and documentary media.',
      whatProfessionalsDo: 'Journalists pitch original story angles, conduct on-record interviews, verify public records and data, shoot/edit multimedia packages, and uphold editorial fairness and defamation safety.',
      dailyResponsibilities: [
        'Monitor beats (civic governance, education, tech, business, health) for under-reported stories',
        'Verify primary documents, RTI/public datasets, and multi-source quotes before publishing',
        'Write tight news ledes, feature narratives, and broadcast/video scripts under deadline',
        'Collaborate with editors on headlines, visual captions, and legal/ethical review'
      ],
      whereTheyWork: ['Digital & Print Newsrooms', 'Broadcast TV, Radio & Documentary Units', 'Investigative / Data Journalism Outlets', 'Corporate & Public Affairs Media Teams'],
      relevantIndustries: ['News & Digital Media', 'Broadcasting & Documentary', 'Public Policy & Research', 'PR & Corporate Communications'],
      careerOpportunities: ['Reporter / Beat Correspondent', 'Sub-Editor / Copy Desk Editor', 'Data / Investigative Journalist', 'Multimedia Producer / News Anchor', 'Senior Editor / Bureau Chief'],
      educationalQualifications: ['BA / MA in Journalism & Mass Communication (BJMC/MJMC) or any degree + strong published reporting clips'],
      thingsToUnderstandBeforeChoosing: [
        'Credibility is a journalist’s only durable asset—one fabricated quote or unchecked viral rumor can end a career.',
        'Deadlines are relentless and starting salaries in local/regional reporting can be modest before specialization.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        'No statutory license is required; newsrooms evaluate published clips, verification accuracy, and news judgment.',
        'BA / MA in Journalism & Mass Communication or PG Diploma in Journalism is widely pursued alongside any Bachelor’s degree.'
      ],
      recommendedStudy: [
        'News writing (Inverted Pyramid), Interviewing ethics, Media Law (Defamation, Contempt, Copyright), and Data Literacy',
        'Mobile journalism (MoJo) video/audio editing and public-records/RTI literacy'
      ],
      optionalCertificatesAndSpecializations: [
        'Data Journalism (Excel/SQL/Charting) or Fact-Checking / OSINT verification fellowships',
        'Specialized beat depth: Business/Economy, Climate/Science, Health, or Tech Policy'
      ],
      practicalExperienceAndTraining: [
        'Published student/local reporting clips (campus paper, hyperlocal blog, or community radio)',
        'Newsroom reporting, desk-editing, or documentary production internships'
      ],
      countryAndLevelNotes: {
        intermediate: 'Read 2 contrasting newspapers daily, write short campus/neighborhood news reports, and practice factual interviewing.',
        undergraduate: 'Build a beat portfolio of 5+ original reported pieces with on-record sources and public documents.',
        graduate: 'Master data-driven reporting, OSINT verification, or broadcast scripting for national desks.'
      },
      regulatoryVerificationNote: 'Verify media law, right-to-reply, privacy, and press ethics norms (such as Press Council of India norms) in your jurisdiction.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: News Sense, Verification & Media Ethics',
        subtitle: 'Separate verified reporting from rumor, PR spin, and opinion',
        summary: 'Learn news values, multi-source verification, right-of-reply fairness, and defamation safeguards.',
        educationAdaptation: {
          intermediate: 'Compare how 2 outlets cover the same event and list what primary facts each verified.',
          undergraduate: 'Apply a 3-source verification rule and document interview consent cleanly.',
          graduate: 'Audit viral visuals using reverse-image and metadata checks.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Interviewing, Beat Reporting & Public Records',
        subtitle: 'Ask sharp follow-up questions and uncover primary evidence',
        summary: 'Prepare structured interviews, listen actively for specifics, and verify claims against public reports.',
        educationAdaptation: {
          intermediate: 'Interview a local teacher, shopkeeper, or volunteer about a specific community change.',
          undergraduate: 'Pair 2–3 human interviews with 1 public policy/budget document in a single story.',
          graduate: 'Use spreadsheets to spot patterns in civic budgets, exam stats, or municipal data.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Crisp News Writing & Multimedia Storytelling',
        subtitle: 'Master Inverted Pyramid ledes, feature pacing, and MoJo edits',
        summary: 'Write clear, neutral, high-impact copy and shoot clean smartphone video/audio packages.',
        educationAdaptation: {
          intermediate: 'Practice writing 35-word Inverted Pyramid news ledes.',
          undergraduate: 'Produce both a 700-word reported print feature and a 90-second captioned video clip.',
          graduate: 'Script tight broadcast explainers combining data graphics and field clips.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Editorial Pitching & Reporting Clips Portfolio',
        subtitle: 'Pitch editors crisply and curate a verified clips dossier',
        summary: 'Write 1-paragraph story pitches with access proof and assemble 4–6 original reporting samples.',
        educationAdaptation: {
          intermediate: 'Compile 3 campus/local articles into a clean PDF or Notion portfolio.',
          undergraduate: 'Write 2 tailored story pitches for real digital publications.',
          graduate: 'Showcase investigative or beat-focused multimedia reporting packages.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'jour-ethics',
        stageNumber: 1,
        stageTitle: 'Stage 1: News Sense, Verification & Media Ethics',
        orderInStage: 1,
        title: 'Fact-Checking, Attribution & Journalism Ethics',
        level: 'Foundation',
        estimatedDuration: '2–3 weeks',
        aboutSkill: 'Verifying primary evidence, attributing every claim transparently, giving subjects fair right-of-reply, and spotting manipulated images/quotes before publishing.',
        whyItMatters: 'One unverified rumor damages public trust and invites defamation liability.',
        whereUsedInRealWork: 'Every news desk check, fact-checking unit, and investigative draft.',
        whatYouShouldKnowFirst: ['Curiosity about current affairs and willingness to question viral claims calmly before sharing.'],
        whatToLearn: ['On-the-record vs Off-the-record attribution', 'Two-source verification & right of reply', 'Reverse-image & primary-document checks'],
        toolsWithPurpose: [
          { name: 'Verification Checklist & Primary Docs', purpose: 'Trace viral claims back to original official reports, court orders, or timestamps' },
          { name: 'Interview Consent & Notes Log', purpose: 'Keep accurate, timestamped records of what sources said on the record' }
        ],
        learningGuidance: [
          {
            heading: '1. Never Publish Without Hearing the Other Side',
            explanation: 'If a story criticizes an institution or person, contact them early with specific questions and include their response—or document honestly that they declined.',
            keyConcepts: ['Right of Reply', 'On-Record Attribution', 'Primary Source Verification']
          }
        ],
        freeResources: [
          { title: 'Reuters Training: Introduction to Digital Journalism', provider: 'Reuters', url: 'https://www.reuterstraining.com/', resourceType: 'Free Course' },
          ytSearchResource('Fact Checking & Journalism Verification Fundamentals', 'journalism fact checking verification ethics sources beginners')
        ],
        practicalActivity: {
          title: 'Verify a Trending Public Claim & Write a Fact-Check Brief',
          steps: ['Pick a viral civic/education claim.', 'Trace it to primary official notifications/stats and write a neutral 300-word verification note.'],
          outcome: 'Documented fact-check brief.'
        },
        expectedResultProof: '300-word verification brief linking directly to 2+ primary official documents.',
        checkUnderstandingPrompts: [
          'Did you rely on screenshots/reposts or verify the original primary document?',
          'Is your tone factual and non-inflammatory?'
        ],
        handsOnProjectId: 'jour-proj-1',
        jobDescriptionRelevance: 'Tested heavily in newsroom sub-editor and trainee reporter exams.',
        prerequisiteIds: [],
        nextRecommendedIds: ['jour-interview', 'jour-writing']
      }),
      buildSkillNode({
        id: 'jour-interview',
        stageNumber: 2,
        stageTitle: 'Stage 2: Interviewing, Beat Reporting & Public Records',
        orderInStage: 1,
        title: 'Primary Interviewing & Data/Document Reporting',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Preparing focused non-leading interview questions, asking polite follow-ups when answers dodge specifics, and reading civic budgets or datasets in spreadsheets.',
        whyItMatters: 'Press releases tell you what organizations want heard; primary interviews and data reveal what actually happens on the ground.',
        whereUsedInRealWork: 'Field reporting, beat coverage, and data desks.',
        whatToLearn: ['Open-ended vs closed verification questions', 'Active listening & follow-up probing', 'Reading PDFs/CSV civic data in Excel'],
        toolsWithPurpose: [
          { name: 'Voice Recorder / Phone Notes', purpose: 'Capture exact verbatim quotes accurately (with explicit interviewee permission)' },
          { name: 'Microsoft Excel / Google Sheets', purpose: 'Sort public budget, enrollment, or survey tables to uncover verifiable trends' }
        ],
        learningGuidance: [
          {
            heading: '1. Ask "Can You Give Me One Concrete Example?"',
            explanation: 'When officials give vague slogans, politely ask for a specific date, figure, or case example—that turns fluff into reportable journalism.',
            keyConcepts: ['Follow-up Probing', 'Quote Accuracy', 'Public Data Checks']
          }
        ],
        freeResources: [
          { title: 'Poynter / Data Journalism Handbook', provider: 'DataJournalism.com', url: 'https://datajournalism.com/read/handbook/two', resourceType: 'Free Course' },
          ytSearchResource('Journalism Interviewing Techniques & Asking Tough Questions', 'journalism interview skills asking follow up questions reporting')
        ],
        practicalActivity: {
          title: 'Conduct 2 Local Interviews & Check 1 Public Stat',
          steps: ['Interview 2 people affected by a local civic/campus issue (with permission).', 'Cross-check 1 claim against an official college, municipal, or government figure.'],
          outcome: 'Verified interview notes + data check.'
        },
        expectedResultProof: 'Cleaned interview transcript excerpts paired with 1 verified public statistic.',
        checkUnderstandingPrompts: [
          'Did you verify exact spellings, designations, and numbers with your interviewees?',
          'Did your questions avoid leading the source toward your own opinion?'
        ],
        handsOnProjectId: 'jour-proj-1',
        jobDescriptionRelevance: 'Proves real reporting initiative beyond rewriting press releases.',
        prerequisiteIds: ['jour-ethics'],
        nextRecommendedIds: ['jour-writing']
      }),
      buildSkillNode({
        id: 'jour-writing',
        stageNumber: 3,
        stageTitle: 'Stage 3: Crisp News Writing & Multimedia Storytelling',
        orderInStage: 1,
        title: 'News Writing (Inverted Pyramid) & MoJo Multimedia',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Writing tight news ledes (Who, What, When, Where, Why/Impact), clean attribution verbs, and producing accessible 90-second mobile journalism (MoJo) video/audio packages.',
        whyItMatters: 'Modern reporters file both crisp written stories and clean smartphone video/audio clips from the field.',
        whereUsedInRealWork: 'Digital desks, broadcast packages, and social news explainers.',
        whatToLearn: ['30–35 word Inverted Pyramid ledes', 'Neutral attribution ("said" vs loaded verbs)', 'Framing, clear outdoor audio & accurate captions in MoJo'],
        toolsWithPurpose: [
          { name: 'Docs & AP/News Style Checklist', purpose: 'Draft clear news copy with consistent dates, numbers, and neutral attribution' },
          { name: 'Smartphone + CapCut / DaVinci Resolve', purpose: 'Shoot steady horizontal/vertical clips, clean ambient noise, and add captions' }
        ],
        learningGuidance: [
          {
            heading: '1. Put the Most Important News in Sentence One',
            explanation: 'Do not bury the core development in paragraph six—state the human impact and verified news clearly in the first two sentences.',
            keyConcepts: ['Inverted Pyramid', 'Neutral Attribution', 'MoJo Audio Clarity']
          }
        ],
        freeResources: [
          { title: 'BBC Academy Journalism Guides', provider: 'BBC Academy', url: 'https://www.bbc.co.uk/academy', resourceType: 'Guide' },
          ytSearchResource('News Writing Inverted Pyramid & Mobile Journalism Basics', 'news writing inverted pyramid lede mobile journalism MoJo tutorial')
        ],
        practicalActivity: {
          title: 'Write a 650-Word Reported Story + 60-Second Field Clip',
          steps: ['Turn your interviews and public stat into a tight 650-word news/feature report.', 'Record a 60-second factual summary clip with clear captions.'],
          outcome: 'Publish-ready multimedia news package.'
        },
        expectedResultProof: '650-word edited story + 60-second captioned video/audio summary.',
        checkUnderstandingPrompts: [
          'Does your first paragraph clearly answer what happened and why readers should care?',
          'Did you eliminate personal opinion adjectives in news reporting?'
        ],
        handsOnProjectId: 'jour-proj-2',
        jobDescriptionRelevance: 'Multi-format reporting is required by modern digital newsrooms.',
        prerequisiteIds: ['jour-interview'],
        nextRecommendedIds: ['jour-pitching']
      }),
      buildSkillNode({
        id: 'jour-pitching',
        stageNumber: 4,
        stageTitle: 'Stage 4: Editorial Pitching & Reporting Clips Portfolio',
        orderInStage: 1,
        title: 'Story Pitching & Curated Clips Portfolio',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Writing sharp 1-paragraph editor pitches (Why this story, Why now, Which sources/data you already have) and presenting 4–6 original reporting clips.',
        whyItMatters: 'Editors reject vague "I want to write about education" emails—they commission concrete stories with confirmed access.',
        whereUsedInRealWork: 'Newsroom internships, freelance commissioning, and beat applications.',
        whatToLearn: ['3-part story pitch formula (Angle, Evidence/Access, Format)', 'Curating a clean reporting clips site', 'Accepting desk edits constructively'],
        toolsWithPurpose: [
          { name: 'Notion / Contently / Blog Portfolio', purpose: 'Present verified reporting clips cleanly by beat and format' },
          { name: 'Pitch Email Template', purpose: 'Communicate story angle, confirmed sources, and proposed deadline in 150 words' }
        ],
        learningGuidance: [
          {
            heading: '1. Pitch a Story, Not a Broad Topic',
            explanation: 'Instead of pitching "Climate change in India", pitch "How 3 municipal wards in Pune cut summer water tanker reliance—with resident and water-board records."',
            keyConcepts: ['Specific Angle', 'Confirmed Access', 'Clips Curation']
          }
        ],
        freeResources: [
          { title: 'The Open Notebook Pitch Database', provider: 'The Open Notebook', url: 'https://www.theopennotebook.com/pitches/', resourceType: 'Guide' },
          ytSearchResource('How to Pitch Editors & Build a Journalism Portfolio', 'how to pitch journalism story editors build reporter clips portfolio')
        ],
        practicalActivity: {
          title: 'Write 2 Tailored Story Pitches + Launch Clips Page',
          steps: ['Draft two 150-word pitches for specific beats.', 'Publish 3–4 original reported pieces in a clean portfolio page.'],
          outcome: 'Newsroom-ready reporting portfolio.'
        },
        expectedResultProof: 'Public clips page + 2 concrete story pitches listing confirmed source access.',
        checkUnderstandingPrompts: [
          'Does each pitch state why this specific story matters right now and how you will verify it?',
          'Are your clips free of unattributed claims and typos?'
        ],
        handsOnProjectId: 'jour-proj-2',
        jobDescriptionRelevance: 'Reporting clips decide trainee reporter and desk internships.',
        prerequisiteIds: ['jour-writing'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Source verification & fact-checking', 'Interviewing & beat reporting', 'News & feature writing', 'Mobile audio/video reporting'],
      technicalSkills: ['Inverted Pyramid & AP style', 'Spreadsheet public-data checks', 'MoJo video/audio editing & captions'],
      softSkills: ['Ethical courage & fairness', 'Composure under breaking deadlines', 'Empathetic active listening'],
      softwareAndTools: ['Google Docs / WordPress CMS', 'Excel / Datawrapper', 'CapCut / DaVinci Resolve / Audacity'],
      commonResponsibilities: ['Filing daily or weekly beat stories', 'Checking facts and graphics before publication', 'Shooting short field clips'],
      typicalWorkTasks: ['Verifying a municipal press release against actual budget figures', 'Editing a 90-second captioned explainer from field interviews'],
      qualificationsNeeded: ['BA/MA Journalism or any degree backed by original published reporting clips'],
      waysToDemonstrateCompetency: ['4+ original reported clips combining human sources and public data', 'Documented fact-check brief'],
      honestyNote: 'Never fabricate quotes, composite characters without disclosure, or lift reporting from another outlet without attribution.'
    },
    practicalProjects: [
      {
        id: 'jour-proj-1',
        title: 'Primary-Source Fact-Check & Community Beat Report',
        level: 'Beginner',
        purpose: 'Build genuine reporting muscles—interviews + official document verification.',
        skillsRequired: ['Fact verification', 'Interviewing', 'Inverted Pyramid writing'],
        instructions: 'Report a 650-word local/campus civic story interviewing 2 on-record people and verifying at least 1 official record.',
        stepsToComplete: ['Gather 1 official document or dataset.', 'Conduct 2 recorded/consented interviews.', 'Write clean neutral news report with right-of-reply check.'],
        toolsRequired: ['Phone recorder', 'Google Docs / Excel'],
        whatYouWillLearn: ['Turning primary evidence into trustworthy news'],
        whatYouCanDemonstrate: 'Authentic Junior Reporter readiness.'
      },
      {
        id: 'jour-proj-2',
        title: 'Multimedia Beat Package & Editor Pitch Dossier',
        level: 'Intermediate',
        purpose: 'Combine written reporting, clean data chart, and mobile video explainer.',
        skillsRequired: ['Data literacy', 'MoJo editing', 'Story pitching'],
        instructions: 'Pair a data-backed feature article with a 60-second captioned summary video and 2 formal story pitches.',
        stepsToComplete: ['Analyze a small public dataset in Excel.', 'Produce a 60s captioned explainer clip.', 'Curate alongside 2 pitches in a clips portfolio.'],
        toolsRequired: ['Excel / Datawrapper', 'CapCut / Resolve', 'Notion'],
        whatYouWillLearn: ['Modern multi-format newsroom workflows'],
        whatYouCanDemonstrate: 'Digital & Multimedia Journalist readiness.'
      }
    ]
  },

  {
    id: 'mechanical-engineer',
    categoryId: 'engineering_law_science',
    categoryLabel: 'Engineering, Science & Law',
    title: 'Mechanical Engineer',
    tagline: 'Design, simulate, manufacture, and test physical machines, thermal systems, and durable mechanical products safely.',
    educationSystemNote: 'Requires a Diploma in Mechanical Engineering or B.E./B.Tech in Mechanical / Production / Mechatronics Engineering (AICTE/University approved).',
    about: {
      whatIsIt: 'Mechanical Engineering applies physics, materials science, thermodynamics, and CAD/manufacturing tolerances to turn mechanical concepts into reliable real-world hardware.',
      whatProfessionalsDo: 'Mechanical Engineers build 3D CAD assemblies, verify stress and thermal limits, specify GD&T manufacturing tolerances, oversee CNC/sheet-metal prototyping, and run root-cause failure tests.',
      dailyResponsibilities: [
        'Model 3D parts and multi-part assemblies in CAD (SolidWorks, Fusion 360, Creo)',
        'Create 2D production drawings with GD&T tolerances, material grades, and surface finish callouts',
        'Calculate loads, safety factors, thermal heat transfer, or fluid pressure drops',
        'Collaborate with machinists, vendors, and quality teams to inspect prototype parts'
      ],
      whereTheyWork: ['Automotive, EV & Aerospace Manufacturers', 'Industrial Machinery & Robotics Firms', 'HVAC, Energy & Plant Operations', 'Product Hardware Startups & R&D Labs'],
      relevantIndustries: ['Automotive & EVs', 'Manufacturing & Robotics', 'Energy & HVAC', 'Aerospace & Defense'],
      careerOpportunities: ['Design & CAD Engineer', 'Manufacturing / Production Engineer', 'FEA / Thermal Analyst', 'Quality & Reliability Engineer', 'R&D / Mechatronics Lead'],
      educationalQualifications: [
        'B.E. / B.Tech in Mechanical / Mechatronics / Production Engineering (or 3-Year Polytechnic Diploma for Technician/Junior roles)',
        'M.Tech / GATE for specialized R&D, PSU, or advanced simulation tracks'
      ],
      thingsToUnderstandBeforeChoosing: [
        'A pretty 3D CAD render fails on the shop floor if parts cannot be machined, assembled, or cooled affordably.',
        'Physical shop-floor awareness (lathes, sheet-metal bends, injection molding drafts) separates top engineers from software-only drafters.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        '3-Year Polytechnic Diploma (for Junior/Shop-floor roles) or 4-Year B.E./B.Tech in Mechanical Engineering.',
        'Safety & statutory plant certifications where operating boilers, pressure vessels, or heavy industrial plants.'
      ],
      recommendedStudy: [
        'Engineering Mechanics, Strength of Materials, Thermodynamics, Fluid Mechanics, Theory of Machines, Manufacturing Processes',
        'CAD modeling (SolidWorks / Fusion 360 / AutoCAD) and Engineering Drawing / GD&T'
      ],
      optionalCertificatesAndSpecializations: [
        'CSWA / CSWP SolidWorks certification or FEA/CFD simulation basics (ANSYS)',
        'EV Powertrain, Robotics/Mechatronics, or Lean Six Sigma Quality electives'
      ],
      practicalExperienceAndTraining: [
        'College SAE Baja / Formula / Robotics hardware build or industrial workshop internship',
        'Physical measurement practice with vernier calipers, micrometers, and assembly tolerance checks'
      ],
      countryAndLevelNotes: {
        intermediate: 'Focus on Physics (mechanics, heat, vectors) and Mathematics after 10+2 (MPC) for Polytechnic or B.Tech entry.',
        undergraduate: 'Pair core Mechanics/Thermo coursework with Fusion 360/SolidWorks assemblies, GD&T drawings, and hands-on workshop builds.',
        graduate: 'Master FEA/CFD validation, Design for Manufacturability (DFM), and real tolerance stack-up case studies.'
      },
      regulatoryVerificationNote: 'Check AICTE/university engineering accreditation and local professional engineer licensing rules if signing off public safety structures.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Engineering Mechanics, Materials & Drawing Literacy',
        subtitle: 'Connect forces, materials, and orthographic engineering projections',
        summary: 'Understand free-body diagrams, stress/strain, material trade-offs, and reading 2D orthographic blueprints.',
        educationAdaptation: {
          intermediate: 'Master free-body force diagrams, units, and basic material properties.',
          undergraduate: 'Tie Strength of Materials formulas directly to real bracket/shaft failure modes.',
          graduate: 'Apply fatigue, creep, and factor-of-safety checks systematically.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Parametric 3D CAD & Assembly Modeling',
        subtitle: 'Model clean, editable parts and interference-free assemblies',
        summary: 'Build fully constrained sketches, parametric assemblies, and motion mates in Fusion 360 / SolidWorks.',
        educationAdaptation: {
          intermediate: 'Practice 2D isometric sketching and free CAD tutorials.',
          undergraduate: 'Model multi-part assemblies with realistic fasteners and interference checks.',
          graduate: 'Use top-down master skeletons and configurable part families.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: GD&T, Manufacturing (DFM) & Basic Simulation',
        subtitle: 'Design parts machinists and factories can actually build',
        summary: 'Apply clearance/interference fits, GD&T symbols, DFM rules, and introductory hand/FEA stress checks.',
        educationAdaptation: {
          intermediate: 'Observe how simple household parts are molded, stamped, or bolted together.',
          undergraduate: 'Draft 2D manufacturing drawings with datums, hole tolerances, and BOM tables.',
          graduate: 'Cross-check FEA results against hand calculations to catch boundary-condition errors.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Hardware Testing, Failure Analysis & Portfolio',
        subtitle: 'Document real design trade-offs and physical/simulated validation',
        summary: 'Present 2–3 original mechanical design case studies showing calculations, CAD, DFM choices, and test results.',
        educationAdaptation: {
          intermediate: 'Document a simple physical mechanism repair or improvement.',
          undergraduate: 'Compile a clean 2-project mechanical portfolio with 2D drawings and stress calcs.',
          graduate: 'Highlight cost/weight reduction, DFM iterations, and test verification.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'mech-mechanics',
        stageNumber: 1,
        stageTitle: 'Stage 1: Engineering Mechanics, Materials & Drawing Literacy',
        orderInStage: 1,
        title: 'Statics, Strength of Materials & Blueprint Reading',
        level: 'Foundation',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Drawing Free-Body Diagrams (FBDs), calculating bending/shear/torsion stresses, selecting steel vs aluminum vs polymers, and reading orthographic 1st/3rd angle views.',
        whyItMatters: 'Every CAD bracket or shaft fails if load paths, stress concentrations, and material yield strengths are miscalculated.',
        whereUsedInRealWork: 'Structural bracket sizing, shaft design, and vendor drawing reviews.',
        whatYouShouldKnowFirst: ['Class 11–12 Physics vectors/torque and basic trigonometry.'],
        whatToLearn: ['Free-Body Diagrams & equilibrium equations', 'Stress, strain, Yield Strength & Safety Factor', '1st vs 3rd angle orthographic projections & section views'],
        toolsWithPurpose: [
          { name: 'Engineering Calculation Sheet (Excel / Paper)', purpose: 'Check bending stress, shear, and safety factor cleanly with consistent SI units' },
          { name: 'Vernier Caliper & Material Spec Sheet', purpose: 'Measure real physical parts accurately and compare yield strengths across alloys' }
        ],
        learningGuidance: [
          {
            heading: '1. Watch Sharp Inner Corners',
            explanation: 'Stress concentrates sharply at 90-degree internal corners—adding thoughtful fillets protects parts from fatigue cracks.',
            keyConcepts: ['Free-Body Diagrams', 'Factor of Safety', 'Stress Concentration']
          }
        ],
        freeResources: [
          { title: 'MIT OpenCourseWare Mechanics & Materials', provider: 'MIT OCW', url: 'https://ocw.mit.edu/', resourceType: 'Free Course' },
          ytSearchResource('Engineering Mechanics Free Body Diagram & Strength of Materials', 'strength of materials bending stress free body diagram mechanical basics')
        ],
        practicalActivity: {
          title: 'Size a Cantilever Wall Bracket by Hand Before CAD',
          steps: ['Assume a 20 kg load at 200 mm overhang.', 'Calculate reaction forces, bending moment, and minimum mild-steel thickness with a 2.5x safety factor.'],
          outcome: 'Hand-verified bracket sizing calculation.'
        },
        expectedResultProof: 'Clean 1-page FBD + stress calculation showing units and chosen safety factor.',
        checkUnderstandingPrompts: [
          'Why do we design against Yield Strength rather than Ultimate Tensile Strength for ductile metals?',
          'How does changing thickness vs width affect bending stiffness differently?'
        ],
        handsOnProjectId: 'mech-proj-1',
        jobDescriptionRelevance: 'Tested via FBD and beam-bending questions in core mechanical interviews.',
        prerequisiteIds: [],
        nextRecommendedIds: ['mech-cad']
      }),
      buildSkillNode({
        id: 'mech-cad',
        stageNumber: 2,
        stageTitle: 'Stage 2: Parametric 3D CAD & Assembly Modeling',
        orderInStage: 1,
        title: 'Parametric 3D CAD Assemblies (Fusion 360 / SolidWorks / FreeCAD)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Building fully constrained sketches, clean feature trees, standard hardware mates, and interference-free multi-part mechanical assemblies.',
        whyItMatters: 'Unconstrained "blue" sketches break catastrophically when a single dimension changes late in a project.',
        whereUsedInRealWork: 'Product design teams, tooling fixtures, and machinery layouts.',
        whatToLearn: ['Fully constrained sketches & design intent', 'Top-down vs bottom-up assemblies & standard bolts/bearings', 'Section analysis & collision/interference checks'],
        toolsWithPurpose: [
          { name: 'Fusion 360 / SolidWorks / FreeCAD', purpose: 'Model parametric 3D components, assemble moving joints, and detect part collisions' },
          { name: 'McMaster-Carr / Standard Hardware Specs', purpose: 'Verify realistic bolt clearances, thread pitches, and off-the-shelf bearing dimensions' }
        ],
        learningGuidance: [
          {
            heading: '1. Model With Design Intent',
            explanation: 'Center symmetric brackets on origin planes and tie hole distances to edge offsets so resizing length never breaks hole symmetry.',
            keyConcepts: ['Fully Constrained Sketch', 'Design Intent', 'Interference Check']
          }
        ],
        freeResources: [
          { title: 'Autodesk Fusion 360 Free Learning', provider: 'Autodesk', url: 'https://www.autodesk.com/learn', resourceType: 'Official Docs' },
          ytSearchResource('Parametric CAD Assembly Design Intent SolidWorks Fusion 360', 'parametric CAD modeling design intent assembly SolidWorks Fusion 360')
        ],
        practicalActivity: {
          title: 'Model a 4-Part Adjustable Clamp or Gear Hinge Assembly',
          steps: ['Create 4 separate constrained parts + standard bolts.', 'Assemble with working revolute/slider joints and run an interference check.'],
          outcome: 'Clean parametric 3D assembly.'
        },
        expectedResultProof: 'Constrained CAD assembly screenshots (isometric + section view) showing zero part interference.',
        checkUnderstandingPrompts: [
          'If you change the main plate thickness from 5 mm to 8 mm, do your bolts and holes update cleanly without red errors?',
          'Did you check tool clearance so a wrench or screwdriver can actually reach every bolt?'
        ],
        handsOnProjectId: 'mech-proj-1',
        jobDescriptionRelevance: 'Live CAD modeling tests are standard for Mechanical Design Engineer roles.',
        prerequisiteIds: ['mech-mechanics'],
        nextRecommendedIds: ['mech-dfm-gdt']
      }),
      buildSkillNode({
        id: 'mech-dfm-gdt',
        stageNumber: 3,
        stageTitle: 'Stage 3: GD&T, Manufacturing (DFM) & Basic Simulation',
        orderInStage: 1,
        title: 'GD&T Tolerances, DFM & Hand-Checked FEA',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Applying ASME/ISO GD&T datums, clearance vs press fits, machining/3D-printing/sheet-metal DFM rules, and validating FEA boundary conditions against hand math.',
        whyItMatters: 'Nothing fits together at exact nominal dimensions—smart tolerances cut manufacturing cost and scrap.',
        whereUsedInRealWork: 'Vendor RFQ drawings, shop-floor inspection, and structural validation.',
        whatToLearn: ['Datums A/B/C & tolerance zones (flatness, perpendicularity, true position)', 'Machining vs Sheet Metal vs 3D Print DFM rules', 'Sanity-checking FEA mesh & constraints against hand calculations'],
        toolsWithPurpose: [
          { name: '2D CAD Drawing Sheet (GD&T + BOM)', purpose: 'Communicate datums, tolerances, material grade, and part quantities clearly to machinists' },
          { name: 'FEA Tool (Fusion Simulation / ANSYS Student)', purpose: 'Visualize stress hotspots while verifying fixed/load boundary realism against hand math' }
        ],
        learningGuidance: [
          {
            heading: '1. Never Over-Tolerance Non-Critical Faces',
            explanation: 'Putting ±0.01 mm on every open surface triples machining quotes; tighten tolerances strictly on mating pins, bearings, and datums.',
            keyConcepts: ['Datums & Fits', 'DFM Cost Awareness', 'FEA Sanity Checks']
          }
        ],
        freeResources: [
          { title: 'MIT / Protolabs Design for Manufacturability Guides', provider: 'Protolabs', url: 'https://www.protolabs.com/resources/design-tips/', resourceType: 'Guide' },
          ytSearchResource('GD&T Basics & Design for Manufacturability Mechanical Engineering', 'GD&T basics datums tolerances DFM machining sheet metal tutorial')
        ],
        practicalActivity: {
          title: 'Produce a Manufacturing-Ready 2D Drawing + FEA Check',
          steps: ['Generate a 2D drawing of your bracket/clamp with 3 datums and appropriate clearance-hole tolerances.', 'Run a static stress check and compare max stress to your hand calculation.'],
          outcome: 'Production 2D drawing + verified FEA comparison.'
        },
        expectedResultProof: '2D PDF manufacturing drawing with GD&T callouts + 1-page FEA vs hand-math comparison.',
        checkUnderstandingPrompts: [
          'Why did your FEA stress differ (or match) your hand beam calculation?',
          'Can a 3-axis CNC mill reach every pocket/corner you modeled without impossible sharp internal edges?'
        ],
        handsOnProjectId: 'mech-proj-2',
        jobDescriptionRelevance: 'GD&T and DFM literacy distinguish job-ready engineers from hobby modelers.',
        prerequisiteIds: ['mech-cad'],
        nextRecommendedIds: ['mech-portfolio']
      }),
      buildSkillNode({
        id: 'mech-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Hardware Testing, Failure Analysis & Portfolio',
        orderInStage: 1,
        title: 'Engineering Design Portfolio & Root-Cause Trade-Offs',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Documenting engineering decisions clearly—problem requirements, material/process trade-offs, calculations, DFM revisions, and physical or simulated test outcomes.',
        whyItMatters: 'Hiring managers look for how you reasoned through constraints and failures, not just glossy CAD renders.',
        whereUsedInRealWork: 'Design reviews, hardware interviews, and R&D documentation.',
        whatToLearn: ['Writing concise 4-slide hardware case studies', 'Explaining weight/cost/strength trade-offs clearly', 'Documenting physical prototype tests or failure modes'],
        toolsWithPurpose: [
          { name: 'PDF / Notion Engineering Portfolio', purpose: 'Present requirements -> hand calcs -> CAD/GD&T -> DFM improvements concisely' }
        ],
        learningGuidance: [
          {
            heading: '1. Highlight What Broke or Changed',
            explanation: 'Showing how a v1 bracket deflected too much or cost 2x to machine—and how v2 solved it with gussets or sheet-metal bends—proves real engineering judgment.',
            keyConcepts: ['Trade-off Matrix', 'Iterative Revision', 'Verification Evidence']
          }
        ],
        freeResources: [
          { title: 'ASME Student Engineering Resources', provider: 'ASME', url: 'https://www.asme.org/', resourceType: 'Official Docs' },
          ytSearchResource('How to Build a Mechanical Engineering Portfolio', 'mechanical engineering portfolio projects CAD GD&T interview')
        ],
        practicalActivity: {
          title: 'Package a Complete 2-Project Mechanical Engineering Portfolio',
          steps: ['Document requirements, hand math, CAD section views, 2D GD&T drawing, and v1->v2 DFM improvements in a clean PDF.'],
          outcome: 'Interview-ready engineering portfolio.'
        },
        expectedResultProof: 'Clean 6–8 page PDF portfolio detailing 2 mechanical hardware projects.',
        checkUnderstandingPrompts: [
          'Can an interviewer inspect your portfolio and see clear numbers (load, safety factor, material, tolerance) rather than vague buzzwords?'
        ],
        handsOnProjectId: 'mech-proj-2',
        jobDescriptionRelevance: 'Strongly boosts shortlisting for Core Mechanical Design & R&D roles.',
        prerequisiteIds: ['mech-dfm-gdt'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['3D CAD & parametric assemblies', '2D engineering drawings & GD&T', 'Strength of materials & thermal logic', 'Design for Manufacturability (DFM)'],
      technicalSkills: ['SolidWorks / Fusion 360 / AutoCAD', 'GD&T & tolerance stack-up', 'Basic FEA validation & hand calcs', 'Machining/sheet-metal/molding awareness'],
      softSkills: ['Hands-on shop-floor respect', 'Structured root-cause thinking', 'Clear cross-team documentation'],
      softwareAndTools: ['SolidWorks / Fusion 360 / Creo', 'AutoCAD', 'Excel', 'ANSYS (basic static/thermal)'],
      commonResponsibilities: ['Creating 3D assemblies & BOMs', 'Issuing manufacturing drawings', 'Inspecting prototypes & fixing fit issues'],
      typicalWorkTasks: ['Updating a sheet-metal enclosure drawing for bend radius & PEM nut clearance', 'Comparing vendor quotes and material certs'],
      qualificationsNeeded: ['B.E./B.Tech Mechanical (or Polytechnic Diploma for technician/CAD roles)'],
      waysToDemonstrateCompetency: ['2 original CAD + 2D GD&T + hand calculation case studies', 'SAE/Robotics/Shop-floor build log'],
      honestyNote: 'Never show downloaded GrabCAD models as your own design; document your own constrained assemblies and hand calculations.'
    },
    practicalProjects: [
      {
        id: 'mech-proj-1',
        title: 'Load-Rated Wall Bracket & Parametric Clamp Assembly',
        level: 'Beginner',
        purpose: 'Connect hand stress calculations directly to constrained 3D CAD assemblies.',
        skillsRequired: ['FBD & bending math', 'Parametric CAD', 'Interference check'],
        instructions: 'Design a wall-mounted mechanical support bracket/clamp from hand FBD sizing through constrained 3D assembly.',
        stepsToComplete: ['Calculate reaction forces and steel thickness.', 'Model constrained assembly with standard bolts.', 'Verify assembly clearances in section view.'],
        toolsRequired: ['Fusion 360 / FreeCAD', 'Excel'],
        whatYouWillLearn: ['Linking physics math to CAD geometry'],
        whatYouCanDemonstrate: 'Solid Mechanical Design basics.'
      },
      {
        id: 'mech-proj-2',
        title: 'DFM Redesign + 2D GD&T Drawing + FEA Verification Pack',
        level: 'Intermediate',
        purpose: 'Prove production readiness by turning a bulky machined part into a cost-effective, toleranced design.',
        skillsRequired: ['GD&T datums', 'DFM trade-offs', 'FEA validation'],
        instructions: 'Take an existing bracket or housing, optimize weight/machinability, issue a full 2D GD&T drawing, and validate stress via FEA vs hand math.',
        stepsToComplete: ['Eliminate impossible sharp internal pockets.', 'Apply datums and hole tolerances.', 'Compare FEA hotspot to hand stress check.'],
        toolsRequired: ['Fusion 360 / SolidWorks', '2D Drawing Module'],
        whatYouWillLearn: ['Cost-aware manufacturable engineering'],
        whatYouCanDemonstrate: 'Industry-ready Mechanical Design Engineer judgment.'
      }
    ]
  },

  {
    id: 'civil-engineer',
    categoryId: 'engineering_law_science',
    categoryLabel: 'Engineering, Science & Law',
    title: 'Civil Engineer',
    tagline: 'Plan, analyze, estimate, and supervise safe, durable buildings, roads, bridges, and water infrastructure under national design codes.',
    educationSystemNote: 'Requires a Polytechnic Diploma in Civil Engineering or B.E./B.Tech in Civil Engineering; structural sign-off requires registered engineer credentials under municipal/building bylaws.',
    about: {
      whatIsIt: 'Civil Engineering covers structural design, geotechnical foundations, transportation, hydraulics/water resources, and construction project management to build safe public and private infrastructure.',
      whatProfessionalsDo: 'Civil Engineers read architectural and structural drawings, compute structural loads and Bill of Quantities (BOQ), inspect steel reinforcement and concrete quality on site, and coordinate contractors safely.',
      dailyResponsibilities: [
        'Prepare and review AutoCAD/BIM floor plans, foundation layouts, and reinforcement bar-bending schedules',
        'Calculate Bill of Quantities (BOQ), cement/steel/aggregate estimates, and project schedules',
        'Inspect site excavation, rebar placement, formwork, and concrete slump/cube tests',
        'Ensure site compliance with national building codes (e.g., IS 456, IS 800, NBC) and worker safety'
      ],
      whereTheyWork: ['Construction & Infrastructure Contractors', 'Structural & Geotechnical Consultancies', 'Government Public Works (PWD, Railways, Highways)', 'Real Estate & Project Management Consultancies (PMC)'],
      relevantIndustries: ['Infrastructure & Highways', 'Real Estate & Buildings', 'Water & Environmental Systems', 'Structural Engineering Consultancies'],
      careerOpportunities: ['Site Execution Engineer', 'Quantity Surveyor / Estimation Engineer', 'Structural Design Engineer', 'Project Planning / BIM Engineer', 'Project Manager / Municipal Engineer'],
      educationalQualifications: [
        'B.E. / B.Tech in Civil Engineering (or 3-Year Civil Diploma for Site Supervisor / Junior Engineer roles)',
        'M.Tech in Structural / Geotechnical / Transportation Engineering for specialized design offices'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Site execution roles involve outdoor field hours, contractor coordination, and uncompromising safety checks.',
        'Structural design demands careful checking of load combinations and code detailing—software outputs are dangerous if you cannot sanity-check them manually.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        '3-Year Polytechnic Civil Diploma or 4-Year B.E./B.Tech Civil Engineering.',
        'Municipal/PWD structural licensure or GATE/State PSC exams for government engineering posts.'
      ],
      recommendedStudy: [
        'Strength of Materials, Structural Analysis, RCC & Steel Design (IS 456 / IS 800), Soil Mechanics, Surveying, Quantity Estimation & Costing',
        'AutoCAD 2D drafting, Excel BOQ/BBS sheets, and Revit/STAAD.Pro basics'
      ],
      optionalCertificatesAndSpecializations: [
        'BIM (Revit Architecture/Structure), Primavera / MS Project scheduling, or Quantity Surveying',
        'Green Building / Sustainable Urban Drainage certifications'
      ],
      practicalExperienceAndTraining: [
        'Active construction site internships tracking bar-bending schedules (BBS), curing, and concrete testing',
        'Total Station / leveling survey labs and structural drawing reading'
      ],
      countryAndLevelNotes: {
        intermediate: 'Focus on Physics, Geometry, and Mathematics after 10+2 (MPC) for Civil Diploma or B.Tech entry.',
        undergraduate: 'Pair RCC/Soil courses with AutoCAD drawing reading, Excel BOQ/BBS calculation, and at least one real site internship.',
        graduate: 'Deepen STAAD.Pro/ETABS sanity checking, BIM coordination, or Construction Management planning.'
      },
      regulatoryVerificationNote: 'Structural engineering codes (IS codes in India, Eurocodes/ACI elsewhere) and municipal sign-off licenses are jurisdiction-specific; always verify with local authorities.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Structural Mechanics, Materials & Drawing Reading',
        subtitle: 'Understand load paths, concrete/steel behavior, and site plans',
        summary: 'Learn how slabs, beams, columns, and footings transfer loads safely into soil.',
        educationAdaptation: {
          intermediate: 'Learn basic load transfer (slab -> beam -> column -> footing) and unit conversions.',
          undergraduate: 'Master Shear Force / Bending Moment diagrams and reading architectural vs structural plans.',
          graduate: 'Audit lateral wind/seismic load paths cleanly.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: AutoCAD Drafting, Surveying & Quantity Estimation',
        subtitle: 'Draft clean 2D plans and compute accurate material quantities',
        summary: 'Produce dimensioned CAD layouts, Bar Bending Schedules (BBS), and Excel Bill of Quantities (BOQ).',
        educationAdaptation: {
          intermediate: 'Practice measuring room dimensions and computing simple brick/paint area estimates.',
          undergraduate: 'Build automated Excel BOQ & BBS sheets directly from a 2BHK residential CAD plan.',
          graduate: 'Integrate unit-rate analysis and contingency tracking.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Site Execution, Quality Control & Code Compliance',
        subtitle: 'Verify reinforcement detailing, concrete curing, and site safety',
        summary: 'Translate IS/local codes into actionable site checklists for rebar cover, lap lengths, concrete testing, and scaffolding safety.',
        educationAdaptation: {
          intermediate: 'Observe local construction sites safely from outside to identify column ties, curing, and formwork.',
          undergraduate: 'Compile a practical pre-pour RCC inspection checklist and concrete cube test log.',
          graduate: 'Manage multi-trade site schedules and quality NCR resolution.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Structural Analysis / BIM & Project Portfolio',
        subtitle: 'Verify software models manually and present complete site/design dossiers',
        summary: 'Combine CAD plans, Excel BOQ/BBS, and hand-checked structural calculations into a job-ready portfolio.',
        educationAdaptation: {
          intermediate: 'Document a neat home-room measurement & material estimate report.',
          undergraduate: 'Present a full 2BHK AutoCAD + BOQ + BBS + Pre-Pour Checklist package.',
          graduate: 'Include STAAD/ETABS model verification against manual tributary load checks.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'civ-loads-plans',
        stageNumber: 1,
        stageTitle: 'Stage 1: Structural Mechanics, Materials & Drawing Reading',
        orderInStage: 1,
        title: 'Load Paths, Concrete/Steel Basics & Reading Site Plans',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Tracing gravity load transfer (Slab -> Beam -> Column -> Footing -> Soil), concrete mix ratios & curing, and reading centerline/column-grid drawings.',
        whyItMatters: 'Misreading a single column orientation or footing depth on site creates costly structural rework.',
        whereUsedInRealWork: 'Site layout marking, structural reviews, and estimation desks.',
        whatYouShouldKnowFirst: ['Basic geometry, area/volume math, and Class 11–12 mechanics.'],
        whatToLearn: ['Gravity load path & tributary area concept', 'Reading architectural vs structural centerline drawings', 'Concrete grades (M20/M25), water-cement ratio & curing discipline'],
        toolsWithPurpose: [
          { name: 'AutoCAD / DWG Viewer', purpose: 'Inspect column grids, beam sizes, floor levels, and dimension layers accurately' },
          { name: 'IS 456 / Code Reference Summary', purpose: 'Check minimum cover, curing duration, and concrete grade rules' }
        ],
        learningGuidance: [
          {
            heading: '1. Always Cross-Check Architectural vs Structural Plans',
            explanation: 'Confirm column grids, staircase openings, and sunk slab depths match across both sets before ordering steel or laying brickwork.',
            keyConcepts: ['Load Path', 'Water-Cement Ratio', 'Centerline Grid']
          }
        ],
        freeResources: [
          { title: 'NPTEL Civil Engineering Courses (Free)', provider: 'NPTEL / IIT', url: 'https://nptel.ac.in/', resourceType: 'Free Course' },
          ytSearchResource('How to Read Structural & Column Centerline Drawings Civil', 'how to read structural drawing column layout beam schedule civil engineering')
        ],
        practicalActivity: {
          title: 'Trace Tributary Loads on a 2-Bay Floor Plan',
          steps: ['Sketch a 4-column, 1-slab floor plan.', 'Calculate rough slab dead + live load transferred to each beam and column.'],
          outcome: 'Hand-calculated tributary load check.'
        },
        expectedResultProof: 'Annotated 2-bay floor sketch showing tributary load distribution per column.',
        checkUnderstandingPrompts: [
          'Why does adding too much water on site to make concrete "easier to pour" severely weaken cured strength?',
          'How do you verify a rectangular building layout is truly 90 degrees square on site?'
        ],
        handsOnProjectId: 'civ-proj-1',
        jobDescriptionRelevance: 'Drawing reading and concrete basics are asked in every Site & Junior Civil Engineer interview.',
        prerequisiteIds: [],
        nextRecommendedIds: ['civ-cad-boq']
      }),
      buildSkillNode({
        id: 'civ-cad-boq',
        stageNumber: 2,
        stageTitle: 'Stage 2: AutoCAD Drafting, Surveying & Quantity Estimation',
        orderInStage: 1,
        title: 'AutoCAD 2D Plans, Quantity Estimation (BOQ) & BBS',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Drafting layered 2D plans in AutoCAD and computing earthwork, concrete volume, brickwork, plaster, and steel Bar Bending Schedules (BBS) in Excel.',
        whyItMatters: 'Contractors win or lose money—and avoid mid-project material shortages—through accurate BOQ and BBS calculations.',
        whereUsedInRealWork: 'Quantity surveying, billing, tendering, and site material indents.',
        whatToLearn: ['AutoCAD layers, blocks, scale & dimensioning', 'BOQ takeoffs (earthwork, PCC, RCC, masonry, finishing)', 'BBS steel weight (D²/162 kg/m) & lap/hook deductions'],
        toolsWithPurpose: [
          { name: 'AutoCAD (2D Drafting)', purpose: 'Draft clean layered floor plans, foundation layouts, and section details' },
          { name: 'Microsoft Excel (BOQ & BBS Workbook)', purpose: 'Calculate concrete volumes, cement bags, brick counts, and steel tonnage dynamically' }
        ],
        learningGuidance: [
          {
            heading: '1. Deduct Openings & Check Units Twice',
            explanation: 'Always convert inches/mm cleanly to meters before summing volumes, and subtract door/window openings consistently in masonry takeoffs.',
            keyConcepts: ['BOQ Takeoffs', 'D²/162 Steel Formula', 'Unit Consistency']
          }
        ],
        freeResources: [
          { title: 'Autodesk AutoCAD Learning Resources', provider: 'Autodesk', url: 'https://www.autodesk.com/learn', resourceType: 'Official Docs' },
          ytSearchResource('Civil Quantity Estimation BOQ & Bar Bending Schedule Excel', 'civil engineering BOQ estimation BBS bar bending schedule excel tutorial')
        ],
        practicalActivity: {
          title: 'Build an Excel BOQ + Beam BBS From a Room Plan',
          steps: ['Calculate excavation, PCC, masonry (minus 1 door + 1 window), and plaster for a 4m x 5m room.', 'Compute total steel kg for one reinforced beam using D²/162.'],
          outcome: 'Clean Excel quantity takeoff & BBS sheet.'
        },
        expectedResultProof: 'Structured Excel BOQ + BBS sheet linked cleanly to dimensions.',
        checkUnderstandingPrompts: [
          'How many 50 kg cement bags are roughly needed per cubic meter of M20 nominal concrete?',
          'Why do we check lap lengths and stirrup hooks in a Bar Bending Schedule?'
        ],
        handsOnProjectId: 'civ-proj-1',
        jobDescriptionRelevance: 'Quantity Surveying & Billing Engineers are in high steady demand across contractors.',
        prerequisiteIds: ['civ-loads-plans'],
        nextRecommendedIds: ['civ-site-qc']
      }),
      buildSkillNode({
        id: 'civ-site-qc',
        stageNumber: 3,
        stageTitle: 'Stage 3: Site Execution, Quality Control & Code Compliance',
        orderInStage: 1,
        title: 'Site Quality Control, Testing & Construction Safety',
        level: 'Intermediate',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Executing pre-pour reinforcement checks (cover blocks, spacing, chairs, cleanliness), slump/cube compressive tests, curing logs, and PPE/scaffolding safety.',
        whyItMatters: 'Preventing honeycombing, missing stirrups, or trench collapses saves lives and avoids catastrophic structural defects.',
        whereUsedInRealWork: 'Daily site supervision, PMC quality audits, and billing sign-offs.',
        whatToLearn: ['Pre-pour RCC checklist (cover blocks, lap staggering, formwork props)', 'Concrete Slump Test & 7/28-day Cube Crushing checks', 'Site EHS safety (PPE, trench shoring, electrical/fall arrest)'],
        toolsWithPurpose: [
          { name: 'Pre-Pour Inspection & Cube Test Log (Excel/PDF)', purpose: 'Document rebar verification, slump values, and 7/28-day cube strengths systematically' },
          { name: 'IS Code Quality Reference', purpose: 'Verify clear cover minimums (footing 50mm, column 40mm, beam 25mm, slab 20mm)' }
        ],
        learningGuidance: [
          {
            heading: '1. Never Authorize a Concrete Pour Before Checking Props & Cover',
            explanation: 'Once concrete sets, missing cover blocks cause steel corrosion within years, and weak formwork props can fail mid-pour.',
            keyConcepts: ['Nominal Cover', 'Slump & Cube Tests', 'Formwork Safety']
          }
        ],
        freeResources: [
          { title: 'CPWD / IRC Public Technical Manuals', provider: 'CPWD India', url: 'https://cpwd.gov.in/', resourceType: 'Official Docs' },
          ytSearchResource('Pre Pour Concrete & Reinforcement Site Checklist Civil Engineer', 'civil site engineer pre pour checklist rebar cover slump cube test')
        ],
        practicalActivity: {
          title: 'Create a Complete Pre-Pour Slab & Beam Inspection Checklist',
          steps: ['List 15 critical checks covering formwork leveling, cover blocks, top/bottom steel, crank bars, and safety.', 'Add pass/fail sign-off fields.'],
          outcome: 'Field-ready QA/QC checklist.'
        },
        expectedResultProof: '1-page structured Pre-Pour QA/QC & Site Safety inspection form.',
        checkUnderstandingPrompts: [
          'What clear cover is required for footings vs slabs under moderate exposure?',
          'What does an unusually high slump test indicate about a concrete batch arriving on site?'
        ],
        handsOnProjectId: 'civ-proj-2',
        jobDescriptionRelevance: 'Directly tested for Site Engineer and PMC Quality roles.',
        prerequisiteIds: ['civ-cad-boq'],
        nextRecommendedIds: ['civ-bim-portfolio']
      }),
      buildSkillNode({
        id: 'civ-bim-portfolio',
        stageNumber: 4,
        stageTitle: 'Stage 4: Structural Analysis / BIM & Project Portfolio',
        orderInStage: 1,
        title: 'Structural/BIM Verification & Civil Engineering Portfolio',
        level: 'Advanced',
        estimatedDuration: '2–3 weeks',
        aboutSkill: 'Introduction to BIM/STAAD workflows with mandatory manual tributary sanity checks, plus curating CAD/BOQ/site QA deliverables into a clean portfolio.',
        whyItMatters: 'Blindly trusting structural software without manual equilibrium checks is dangerous; documented accuracy wins design & PMC trust.',
        whereUsedInRealWork: 'Structural consultancies, BIM teams, and project management offices.',
        whatToLearn: ['Manual reaction sanity check vs software total load', 'Basic Gantt scheduling (excavation -> footing -> plinth -> superstructure)', 'Organizing clean project dossiers'],
        toolsWithPurpose: [
          { name: 'Excel Gantt / MS Project', purpose: 'Sequence construction activities cleanly with realistic curing & lead times' },
          { name: 'STAAD.Pro / Revit Viewer / PDF Portfolio', purpose: 'Cross-check reactions and present clean technical documentation' }
        ],
        learningGuidance: [
          {
            heading: '1. Sum of Vertical Reactions Must Equal Total Load',
            explanation: 'Before trusting any moment diagram in STAAD/ETABS, sum all support reactions and compare against your hand-estimated dead + live load.',
            keyConcepts: ['Reaction Sanity Check', 'Construction Sequencing', 'Clean Documentation']
          }
        ],
        freeResources: [
          { title: 'NPTEL Structural & Construction Management', provider: 'NPTEL', url: 'https://nptel.ac.in/', resourceType: 'Free Course' },
          ytSearchResource('Construction Project Scheduling Gantt & Civil Portfolio', 'civil engineering portfolio BOQ AutoCAD scheduling tutorial')
        ],
        practicalActivity: {
          title: 'Assemble a 2BHK Planning, BOQ & QA Project Dossier',
          steps: ['Bundle your AutoCAD plan, Excel BOQ/BBS, Pre-Pour QA sheet, and a 12-week construction bar chart.'],
          outcome: 'Complete civil engineering project dossier.'
        },
        expectedResultProof: 'Integrated Civil Project Pack (Plan + BOQ/BBS + QA Checklist + Schedule).',
        checkUnderstandingPrompts: [
          'Does your construction schedule account for mandatory concrete curing days before stripping beam soffits?'
        ],
        handsOnProjectId: 'civ-proj-2',
        jobDescriptionRelevance: 'Demonstrates end-to-end project awareness across design, cost, and site execution.',
        prerequisiteIds: ['civ-site-qc'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Structural & architectural drawing reading', 'BOQ & Bar Bending Schedule estimation', 'Site QA/QC & safety inspection', 'IS/building code literacy'],
      technicalSkills: ['AutoCAD 2D drafting', 'Excel estimation & BBS formulas', 'Concrete testing & surveying basics', 'Project scheduling'],
      softSkills: ['Firm safety leadership on site', 'Clear contractor communication', 'Meticulous measurement discipline'],
      softwareAndTools: ['AutoCAD', 'Microsoft Excel', 'Revit / STAAD.Pro (design/BIM tracks)', 'MS Project / Primavera'],
      commonResponsibilities: ['Supervising daily site execution', 'Preparing contractor bills & BOQs', 'Enforcing concrete & rebar quality'],
      typicalWorkTasks: ['Verifying 2nd-floor slab reinforcement against structural drawings before concreting', 'Reconciling monthly cement and steel consumption'],
      qualificationsNeeded: ['B.E./B.Tech Civil Engineering (or Civil Polytechnic Diploma for site supervision)'],
      waysToDemonstrateCompetency: ['AutoCAD 2BHK plan + accurate Excel BOQ & BBS workbook', 'Documented site internship or QA checklist pack'],
      honestyNote: 'Never sign off structural safety or alter steel reinforcement without qualified structural engineer approval.'
    },
    practicalProjects: [
      {
        id: 'civ-proj-1',
        title: '2BHK Residential AutoCAD Plan & Automated BOQ/BBS Workbook',
        level: 'Beginner',
        purpose: 'Connect 2D drafting directly to real-world material estimation and steel scheduling.',
        skillsRequired: ['AutoCAD layers', 'BOQ takeoffs', 'BBS formulas'],
        instructions: 'Draft or mark up a simple residential floor plan and build a transparent Excel BOQ + beam/column BBS.',
        stepsToComplete: ['Dimension rooms & walls cleanly.', 'Calculate excavation, concrete, masonry & plaster volumes.', 'Compute steel weight by bar diameter.'],
        toolsRequired: ['AutoCAD / FreeCAD', 'Microsoft Excel'],
        whatYouWillLearn: ['Preventing estimation errors and unit mismatches'],
        whatYouCanDemonstrate: 'Quantity Surveying & Junior Civil Engineer readiness.'
      },
      {
        id: 'civ-proj-2',
        title: 'Site Execution QA/QC Playbook & 12-Week Construction Schedule',
        level: 'Intermediate',
        purpose: 'Show practical command of site quality inspections, curing discipline, and activity sequencing.',
        skillsRequired: ['Pre-pour inspection', 'Concrete testing logic', 'Gantt scheduling'],
        instructions: 'Build a pre-pour rebar/formwork checklist, concrete cube log template, and realistic 12-week schedule for a small G+1 frame.',
        stepsToComplete: ['List 15 inspection checkpoints.', 'Include 7-day & 28-day test acceptance thresholds.', 'Sequence excavation to slab curing cleanly in Excel.'],
        toolsRequired: ['Excel / Google Docs'],
        whatYouWillLearn: ['Integrating quality control into project timelines'],
        whatYouCanDemonstrate: 'Site Execution & PMC Engineer readiness.'
      }
    ]
  },

  {
    id: 'electronics-engineer',
    categoryId: 'engineering_law_science',
    categoryLabel: 'Engineering, Science & Law',
    title: 'Electronics & Embedded Engineer',
    tagline: 'Design electronic circuits, program microcontrollers, debug signals with test instruments, and build reliable hardware-software systems.',
    educationSystemNote: 'Supported by Diploma or B.E./B.Tech in Electronics & Communication (ECE), Electrical & Electronics (EEE), Instrumentation, or Embedded Systems.',
    about: {
      whatIsIt: 'Electronics & Embedded Engineering bridges physical circuits (sensors, power regulation, PCB layouts) and low-level firmware (C/C++ on microcontrollers) to power IoT devices, EVs, consumer electronics, and industrial automation.',
      whatProfessionalsDo: 'Engineers read component datasheets, simulate analog/digital circuits, design multi-layer PCBs, write interrupt-safe C firmware (SPI, I2C, UART, PWM), and debug hardware faults with multimeters and oscilloscopes.',
      dailyResponsibilities: [
        'Analyze circuit schematics, component datasheets, and power-budget requirements',
        'Write bare-metal or RTOS C/C++ firmware interfacing sensors, motors, and displays',
        'Design clean schematic & PCB layouts minimizing noise and thermal issues',
        'Debug voltage rails, serial buses, and timing glitches using multimeters and logic analyzers'
      ],
      whereTheyWork: ['Automotive & EV Electronics Teams', 'Consumer Hardware, IoT & Robotics Startups', 'Semiconductor, VLSI & Telecom Companies', 'Industrial Automation & Aerospace Labs'],
      relevantIndustries: ['Semiconductors & Hardware', 'Automotive & EVs', 'IoT & Industrial Automation', 'Telecom & Defense'],
      careerOpportunities: ['Embedded Firmware Engineer', 'Hardware / PCB Design Engineer', 'IoT Systems Engineer', 'VLSI Verification / RTL Engineer', 'Validation & Test Engineer'],
      educationalQualifications: [
        'B.E. / B.Tech in ECE / EEE / Instrumentation (or Polytechnic Electronics Diploma for hardware testing/assembly roles)',
        'M.Tech in Embedded Systems or VLSI for specialized silicon/firmware R&D'
      ],
      thingsToUnderstandBeforeChoosing: [
        'Hardware mistakes cannot be fixed with a quick browser refresh—verifying voltage levels, current limits, and datasheets before powering on saves boards.',
        'Low-level C pointers, bit manipulation, and reading 100-page datasheets are core daily habits.'
      ]
    },
    whatToStudy: {
      requiredQualifications: [
        '3-Year Electronics Diploma or 4-Year B.E./B.Tech in ECE / EEE / EIE / Mechatronics.',
        'Electrical safety compliance training for high-voltage / industrial power roles.'
      ],
      recommendedStudy: [
        'Analog & Digital Electronics, Signals & Systems, Microcontrollers, Embedded C, Communication Protocols (UART/I2C/SPI)',
        'Circuit Simulation (LTspice), PCB Design (KiCad), and Lab Instrument Testing'
      ],
      optionalCertificatesAndSpecializations: [
        'Embedded RTOS (FreeRTOS), Embedded Linux, or VLSI Verilog/SystemVerilog tracks',
        'Automotive CAN bus / IoT Wireless (BLE/LoRa) specialization'
      ],
      practicalExperienceAndTraining: [
        'Physical breadboard/microcontroller builds (STM32, ESP32, or Arduino) with clean GitHub C code',
        'Soldering, multimeter fault-finding, and KiCad custom 2-layer PCB fabrication'
      ],
      countryAndLevelNotes: {
        intermediate: 'Master Ohm’s Law, Kirchhoff’s Laws, logic gates, and introductory C programming.',
        undergraduate: 'Move beyond copy-paste Arduino libraries—read datasheets, write clean C drivers (I2C/SPI/ADC), and design a 2-layer PCB in KiCad.',
        graduate: 'Deepen RTOS scheduling, signal integrity, EMC basics, or RTL/VLSI verification.'
      },
      regulatoryVerificationNote: 'Check AICTE/university engineering accreditation and industrial electrical safety/EMC standards (CE/FCC/BIS) for commercial hardware.'
    },
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Circuit Theory, Datasheets & Bench Measurement',
        subtitle: 'Read schematics, calculate current/power, and test safely',
        summary: 'Master Ohm’s/Kirchhoff’s laws, resistors/capacitors/transistors, pull-ups, and multimeter measurement.',
        educationAdaptation: {
          intermediate: 'Build and simulate basic LED/resistor/transistor circuits safely on breadboards or Tinkercad.',
          undergraduate: 'Read full IC datasheets (Absolute Max Ratings, pinouts, timing diagrams) before wiring.',
          graduate: 'Audit power dissipation, thermal derating, and ESD protection.'
        }
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Embedded C Programming & Microcontroller Buses',
        subtitle: 'Control hardware cleanly with registers, timers, and serial protocols',
        summary: 'Write reliable C firmware using bitwise operations, interrupts, ADC, PWM, UART, I2C, and SPI.',
        educationAdaptation: {
          intermediate: 'Write clean C loops and button-debounce logic without blocking delays.',
          undergraduate: 'Interface a sensor over I2C/SPI using datasheet registers and non-blocking timers.',
          graduate: 'Architect modular HAL drivers and FreeRTOS multi-task firmware.'
        }
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Circuit Simulation (LTspice) & PCB Design (KiCad)',
        subtitle: 'Turn breadboard prototypes into clean, reliable printed circuit boards',
        summary: 'Simulate analog stages, draw clean schematics, place decoupling capacitors, and pass KiCad DRC checks.',
        educationAdaptation: {
          intermediate: 'Learn schematic symbols and simulate RC filters in LTspice/Falstad.',
          undergraduate: 'Design a clean 2-layer PCB in KiCad with ground pours and proper trace widths.',
          graduate: 'Apply impedance control, differential pair routing, and EMI mitigation.'
        }
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Hardware Bring-Up, Debugging & Portfolio',
        subtitle: 'Diagnose hardware/firmware bugs systematically and document builds',
        summary: 'Use systematic bring-up checklists and publish schematic, firmware, and test-wave documentation.',
        educationAdaptation: {
          intermediate: 'Document 1 breadboard build with schematic, C code, and multimeter readings.',
          undergraduate: 'Showcase a complete sensor-node or motor-controller project with KiCad schematic + C repo.',
          graduate: 'Include oscilloscope/logic-analyzer captures and power-consumption profiles.'
        }
      }
    ],
    nodes: [
      buildSkillNode({
        id: 'ece-circuits',
        stageNumber: 1,
        stageTitle: 'Stage 1: Circuit Theory, Datasheets & Bench Measurement',
        orderInStage: 1,
        title: 'Circuit Fundamentals, Datasheets & Multimeter Diagnostics',
        level: 'Foundation',
        estimatedDuration: '3 weeks',
        aboutSkill: 'Applying Ohm’s Law, KVL/KCL, voltage dividers, decoupling capacitors, MOSFET/BJT switching, and reading IC datasheets safely.',
        whyItMatters: 'Guessing resistor values or ignoring 3.3V vs 5V logic levels permanently fries microcontrollers and sensors.',
        whereUsedInRealWork: 'Hardware bring-up benches, sensor interfacing, and lab troubleshooting.',
        whatYouShouldKnowFirst: ['High-school electricity basics (voltage, current, resistance) and comfort with algebraic units.'],
        whatToLearn: ['Voltage dividers, pull-up/pull-down resistors & decoupling caps', '3.3V vs 5V logic compatibility & current limits', 'Continuity, DC voltage & current measurements on a multimeter'],
        toolsWithPurpose: [
          { name: 'LTspice / Falstad Circuit Simulator', purpose: 'Test voltages, currents, and RC transients virtually before risking real parts' },
          { name: 'Digital Multimeter & Datasheet PDF', purpose: 'Verify rail voltages, short circuits, and pin maximum ratings' }
        ],
        learningGuidance: [
          {
            heading: '1. Check Continuity Before Powering Any Board',
            explanation: 'Always probe between VCC and GND with a multimeter in continuity mode before plugging USB/battery power—catching shorts early saves chips.',
            keyConcepts: ['Decoupling Capacitors', 'Logic Levels', 'Short-Circuit Check']
          }
        ],
        freeResources: [
          { title: 'All About Circuits Free Textbooks', provider: 'All About Circuits', url: 'https://www.allaboutcircuits.com/textbook/', resourceType: 'Free Course' },
          ytSearchResource('Practical Electronics Multimeter & Datasheet Reading Basics', 'electronics circuit basics how to read IC datasheet multimeter tutorial')
        ],
        practicalActivity: {
          title: 'Simulate & Verify a Transistor Switch + Voltage Divider',
          steps: ['Simulate a 5V->3.3V divider and an NPN/MOSFET load driver in LTspice/Falstad.', 'Verify current draw and base/gate resistor calculations.'],
          outcome: 'Simulated & calculated driver circuit.'
        },
        expectedResultProof: 'Circuit schematic + LTspice voltage/current calculation summary.',
        checkUnderstandingPrompts: [
          'Why do nearly all digital ICs require a 0.1 µF ceramic capacitor right next to their power pins?',
          'Why should you never power a motor directly from a microcontroller GPIO pin?'
        ],
        handsOnProjectId: 'ece-proj-1',
        jobDescriptionRelevance: 'Fundamental circuit & MOSFET/op-amp checks appear in every hardware interview.',
        prerequisiteIds: [],
        nextRecommendedIds: ['ece-embedded-c']
      }),
      buildSkillNode({
        id: 'ece-embedded-c',
        stageNumber: 2,
        stageTitle: 'Stage 2: Embedded C Programming & Microcontroller Buses',
        orderInStage: 1,
        title: 'Embedded C, Interrupts & Serial Protocols (UART, I2C, SPI)',
        level: 'Intermediate',
        estimatedDuration: '4 weeks',
        aboutSkill: 'Writing clean non-blocking Embedded C (bitwise masks, volatile variables, timers, interrupts) and communicating cleanly with peripherals over UART, I2C, and SPI.',
        whyItMatters: 'Firmware engineers must manage tight memory, precise timing, and asynchronous hardware events without freezing the system.',
        whereUsedInRealWork: 'IoT sensor nodes, automotive ECUs, robotics controllers, and wearables.',
        whatToLearn: ['Bitwise operations, pointers & volatile keyword', 'Timers, PWM & Interrupt Service Routines (keep ISRs tiny!)', 'UART vs I2C (pull-ups/addresses) vs SPI (chip select/speed)'],
        toolsWithPurpose: [
          { name: 'VS Code / STM32CubeIDE / ESP-IDF / Arduino', purpose: 'Write, compile, and flash modular C/C++ firmware onto microcontrollers' },
          { name: 'Serial Monitor / Logic Analyzer', purpose: 'Inspect live UART logs and verify exact I2C/SPI clock and data frames' }
        ],
        learningGuidance: [
          {
            heading: '1. Never Put Blocking Delays Inside Interrupts',
            explanation: 'Use an Interrupt Service Routine simply to set a flag or timestamp, then process heavy logic inside the main loop or RTOS task.',
            keyConcepts: ['Volatile & Bitmasks', 'Non-blocking Timers', 'UART/I2C/SPI']
          }
        ],
        freeResources: [
          { title: 'Embedded Systems Shape The World (UT Austin)', provider: 'UT Austin / EdX Archive', url: 'https://users.ece.utexas.edu/~valvano/', resourceType: 'Free Course' },
          ytSearchResource('Embedded C Programming Interrupts I2C SPI UART Tutorial', 'embedded C programming microcontroller interrupts UART I2C SPI tutorial')
        ],
        practicalActivity: {
          title: 'Build a Non-Blocking Sensor Reader Over UART/I2C',
          steps: ['Write C/C++ firmware sampling a button + sensor using millis/timer interrupts (zero delay() calls).', 'Stream formatted status packets cleanly over UART.'],
          outcome: 'Responsive non-blocking embedded firmware.'
        },
        expectedResultProof: 'Clean commented C firmware repository showing timer-driven polling and serial output.',
        checkUnderstandingPrompts: [
          'Why is the `volatile` keyword necessary when a global variable is updated inside an interrupt?',
          'How do I2C pull-up resistors differ from SPI push-pull lines?'
        ],
        handsOnProjectId: 'ece-proj-1',
        jobDescriptionRelevance: 'Embedded C bitwise/volatile/I2C questions are universal in firmware interviews.',
        prerequisiteIds: ['ece-circuits'],
        nextRecommendedIds: ['ece-pcb-kicad']
      }),
      buildSkillNode({
        id: 'ece-pcb-kicad',
        stageNumber: 3,
        stageTitle: 'Stage 3: Circuit Simulation (LTspice) & PCB Design (KiCad)',
        orderInStage: 1,
        title: 'Schematic Capture & 2-Layer PCB Layout in KiCad',
        level: 'Intermediate',
        estimatedDuration: '3–4 weeks',
        aboutSkill: 'Drawing clean readable schematics with proper net labels, assigning verified footprints, routing power/signal traces cleanly, pouring ground planes, and passing ERC/DRC checks.',
        whyItMatters: 'Clean PCB layout prevents noisy analog readings, voltage drops, and costly board re-spins.',
        whereUsedInRealWork: 'Hardware product development, IoT boards, and custom test jigs.',
        whatToLearn: ['Electrical Rules Check (ERC) & Footprint verification', 'Trace width vs current capacity & ground plane continuity', 'Passing Design Rules Check (DRC) & generating Gerber files'],
        toolsWithPurpose: [
          { name: 'KiCad (Free Open-Source EDA)', purpose: 'Draw multi-sheet schematics, lay out 2-layer PCBs, verify DRC, and export Gerbers' },
          { name: 'Trace Width Calculator', purpose: 'Size copper trace widths safely for expected current and temperature rise' }
        ],
        learningGuidance: [
          {
            heading: '1. Verify Footprints 1:1 on Paper Before Ordering',
            explanation: 'Print your PCB layout at 100% scale and place physical connectors/ICs onto the paper—catching mirrored pinouts takes 2 minutes and saves weeks.',
            keyConcepts: ['ERC & DRC', 'Ground Plane Return Path', 'Footprint Verification']
          }
        ],
        freeResources: [
          { title: 'KiCad Official Documentation & Getting Started', provider: 'KiCad', url: 'https://docs.kicad.org/', resourceType: 'Official Docs' },
          ytSearchResource('KiCad Complete 2-Layer PCB Design Tutorial', 'KiCad PCB design tutorial schematic layout DRC Gerber beginners')
        ],
        practicalActivity: {
          title: 'Design a Custom Microcontroller Carrier or Sensor Shield PCB',
          steps: ['Capture schematic with power regulation, LEDs, and I2C header.', 'Route a 2-layer board with continuous ground pour and zero ERC/DRC errors.'],
          outcome: 'Manufacturing-ready Gerber package.'
        },
        expectedResultProof: 'KiCad schematic PDF + 2-layer PCB 3D/layout screenshot passing zero DRC errors.',
        checkUnderstandingPrompts: [
          'Why should high-current power traces avoid snaking through thin signal paths?',
          'What is the purpose of stitching ground planes with vias?'
        ],
        handsOnProjectId: 'ece-proj-2',
        jobDescriptionRelevance: 'Hands-on KiCad PCB samples stand out sharply for Hardware & IoT Engineer applicants.',
        prerequisiteIds: ['ece-embedded-c'],
        nextRecommendedIds: ['ece-bringup']
      }),
      buildSkillNode({
        id: 'ece-bringup',
        stageNumber: 4,
        stageTitle: 'Stage 4: Hardware Bring-Up, Debugging & Portfolio',
        orderInStage: 1,
        title: 'Systematic Hardware Bring-Up & Engineering Portfolio',
        level: 'Advanced',
        estimatedDuration: '2 weeks',
        aboutSkill: 'Testing newly assembled hardware stage by stage (power rails -> clock -> serial -> peripherals), capturing test measurements, and documenting builds clearly on GitHub.',
        whyItMatters: 'Randomly flashing full code onto an untested board makes it impossible to tell hardware shorts from firmware bugs.',
        whereUsedInRealWork: 'Lab bring-up, QA validation, and hardware design reviews.',
        whatToLearn: ['Staged power-on bring-up checklist', 'Isolating hardware vs firmware faults', 'Writing clean hardware READMEs (BOM, schematic, firmware, test proof)'],
        toolsWithPurpose: [
          { name: 'GitHub Hardware + Firmware Repo', purpose: 'Host KiCad files, BOM CSV, C firmware, and oscilloscope/multimeter verification photos' }
        ],
        learningGuidance: [
          {
            heading: '1. Test Power Rails First, Always',
            explanation: 'Verify 5V and 3.3V regulators independently before populating expensive microcontrollers or sensors.',
            keyConcepts: ['Staged Bring-Up', 'Fault Isolation', 'Hardware Documentation']
          }
        ],
        freeResources: [
          { title: 'Hackaday / KiCad Hardware Documentation Guides', provider: 'Community Hardware', url: 'https://docs.kicad.org/', resourceType: 'Guide' },
          ytSearchResource('PCB Bring Up Testing Checklist & Embedded Portfolio', 'PCB bring up troubleshooting checklist embedded systems portfolio')
        ],
        practicalActivity: {
          title: 'Publish a Full Hardware + Firmware Project README',
          steps: ['Document block diagram, power budget, schematic, C firmware architecture, and test verification checklist.'],
          outcome: 'Portfolio-ready hardware engineering repo.'
        },
        expectedResultProof: 'Complete GitHub repository combining schematic, firmware, BOM, and verification log.',
        checkUnderstandingPrompts: [
          'If an I2C sensor returns all 0xFF or NACK, list 3 physical/firmware checks you run in order.'
        ],
        handsOnProjectId: 'ece-proj-2',
        jobDescriptionRelevance: 'Proves complete system ownership across circuits, PCB, and firmware.',
        prerequisiteIds: ['ece-pcb-kicad'],
        nextRecommendedIds: []
      })
    ],
    jobRequirements: {
      jobDescriptionSkills: ['Circuit analysis & datasheet fluency', 'Embedded C/C++ firmware', 'Schematic & PCB layout (KiCad/Altium)', 'Bench debugging & bring-up'],
      technicalSkills: ['Analog/digital circuits & LTspice', 'Embedded C (interrupts, UART/I2C/SPI)', '2-layer PCB DRC & Gerber export', 'Multimeter / oscilloscope debugging'],
      softSkills: ['Patient root-cause troubleshooting', 'Safety discipline around power hardware', 'Clear schematic & code documentation'],
      softwareAndTools: ['KiCad / Altium', 'LTspice', 'VS Code / STM32CubeIDE', 'Git & GitHub'],
      commonResponsibilities: ['Writing low-level sensor/actuator drivers', 'Designing & reviewing schematics', 'Debugging lab prototype failures'],
      typicalWorkTasks: ['Writing an interrupt-driven I2C sensor driver in C', 'Checking power-rail ripple and trace widths on a new PCB'],
      qualificationsNeeded: ['B.E./B.Tech ECE/EEE/Instrumentation (or Electronics Diploma for testing/assembly)'],
      waysToDemonstrateCompetency: ['Non-blocking Embedded C project on GitHub', 'DRC-clean KiCad 2-layer board with BOM & test notes'],
      honestyNote: 'Never power untested mains or high-voltage battery packs without qualified supervision and proper isolation.'
    },
    practicalProjects: [
      {
        id: 'ece-proj-1',
        title: 'Interrupt-Driven Environment & Power Monitor Firmware',
        level: 'Beginner',
        purpose: 'Master non-blocking Embedded C, ADC/I2C reading, and structured UART diagnostics.',
        skillsRequired: ['Embedded C', 'Timer interrupts', 'I2C/UART', 'Circuit simulation'],
        instructions: 'Simulate the analog input stage in LTspice and write non-blocking C/C++ firmware logging temperature/voltage over UART.',
        stepsToComplete: ['Verify voltage divider safety in LTspice.', 'Implement timer-based non-blocking sampling.', 'Document wiring & serial output cleanly.'],
        toolsRequired: ['LTspice', 'VS Code / Microcontroller or Simulator'],
        whatYouWillLearn: ['Responsive firmware without blocking delays'],
        whatYouCanDemonstrate: 'Embedded Firmware Foundations.'
      },
      {
        id: 'ece-proj-2',
        title: 'Custom 2-Layer KiCad Sensor Board & Bring-Up Guide',
        level: 'Intermediate',
        purpose: 'Prove end-to-end hardware engineering from schematic and DRC-clean PCB to staged testing.',
        skillsRequired: ['KiCad schematic & layout', 'Decoupling & ground planes', 'Bring-up checklist'],
        instructions: 'Design a compact 2-layer PCB integrating a 3.3V regulator, MCU/header, decoupling caps, and I2C sensor breakout.',
        stepsToComplete: ['Verify every footprint against datasheet.', 'Route board passing zero ERC/DRC errors.', 'Write a 6-step power-on bring-up test sheet.'],
        toolsRequired: ['KiCad', 'GitHub'],
        whatYouWillLearn: ['Production PCB hygiene and bring-up discipline'],
        whatYouCanDemonstrate: 'Hardware & Embedded Systems Engineer readiness.'
      }
    ]
  }
];
