import { IndustryProject } from '../../types';
import { createProject, VERIFIED_TOOLS } from './projectTypesAndMeta';

export const ADDITIONAL_ACADEMIC_PROJECTS: IndustryProject[] = [
  // ===========================================================================
  // STREAM 5 (ADDITIVE SPECIALIZATION): Agriculture, Environmental & Earth Sciences (4 projects)
  // ===========================================================================
  createProject({
    id: 'sci_agr_1',
    title: 'Crop Yield, Seasonal Rainfall & Input Cost-Benefit Study (Open Agri Data)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Agriculture, Environmental & Earth Sciences',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Agricultural Economics & Agronomy Data Study',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Designed for B.Sc. Agriculture, Horticulture, Environmental Science, and Agricultural Economics students. You combine multi-year open district crop production and seasonal rainfall data with realistic crop-input cost tables to evaluate yield stability and net farm margin trade-offs.',
    problemStatement:
      'Farmers and district planners often compare crops by gross yield or headline selling price per quintal without accounting for seasonal rainfall variability and rising fertilizer, irrigation, and labor costs. Analyze 5+ years of public district crop production and rainfall figures alongside a structured input-cost budget for two regional crops.',
    fieldRelevance:
      'Builds foundational agronomy-economics literacy—connecting meteorological risk, input efficiency, and farm-level net returns using verified public agricultural data.',
    targetUsers: [
      'B.Sc. Agriculture, Horticulture, and Rural Science students building field-ready analytical portfolios',
      'Agronomy educators and extension learners evaluating crop diversification trade-offs'
    ],
    objectives: [
      'Extract 5+ years of clean district-level crop area, production, yield (kg/ha), and monsoon rainfall figures from public portals',
      'Compute year-over-year yield variance and simple correlation against seasonal rainfall departures',
      'Construct an input cost-per-hectare vs. net margin comparison across two competing seasonal crops',
      'Formulate evidence-grounded crop resilience notes citing public agricultural extension guidelines'
    ],
    requirements: [
      'Open Government Data (`data.gov.in` / State Directorate of Economics & Statistics) crop and rainfall tables',
      'Spreadsheet workbook in LibreOffice Calc or Google Sheets',
      'Structured academic report with Zotero/Google Scholar extension references'
    ],
    scopeBoundary: {
      inScope: [
        '5–10 year public district crop yield & seasonal rainfall comparison for 2 Kharif or Rabi crops',
        'Per-hectare input cost, gross return, and net margin sensitivity under -15% yield shock'
      ],
      outOfScope: [
        'Prescribing synthetic chemical dosages or site-specific farm pesticide recommendations',
        'Claiming causal agronomic proof from observational district averages alone'
      ]
    },
    learningOutcomes: [
      'Normalize agricultural output into yield per hectare (`Production / Area`) cleanly.',
      'Measure coefficient of variation (yield stability) across years alongside rainfall fluctuations.',
      'Separate gross revenue from net margin after seed, nutrient, irrigation, and harvest labor costs.'
    ],
    prerequisites: ['Basic agronomy or environmental science awareness', 'Spreadsheet averages and charts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Download publicly published district-wise crop production and rainfall summaries from `data.gov.in` or state agriculture portals, and pair them with published state agricultural university cost-of-cultivation benchmarks (or clearly marked illustrative input prices).',
    safetyAndEthicsNote:
      'Educational agricultural analysis only—never recommend unverified agrochemicals or collect private farmer debt/landholding records without consent.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Extract 5+ Years of Public Crop & Rainfall Tables',
        toolUsed: 'Open Government Data (data.gov.in)',
        instruction: 'Select 1 district and 2 seasonal crops (e.g., Paddy vs. Maize or Soybean vs. Pulses) and compile Area, Production, Yield, and Seasonal Rainfall across 5–8 years.',
        whyItMatters: 'Consistent time-series alignment prevents misleading single-year weather anomalies.',
        howToComplete: 'Verify consistent units (hectares, tonnes, kg/ha, mm) across every row and document source URLs.',
        expectedOutput: 'Cleaned multi-year district crop & rainfall input table.',
        howToVerify: 'Confirm `Production (kg) / Area (ha)` reconciles against reported `Yield (kg/ha)`.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Analyze Yield Stability & Rainfall Sensitivity',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Calculate multi-year mean yield, standard deviation, Coefficient of Variation (`SD/Mean`), and plot dual-line charts of Rainfall vs. Yield.',
        whyItMatters: 'High average yield is risky for smallholders if yields collapse during mild dry spells.',
        howToComplete: 'Use `AVERAGE`, `STDEV.S`, and scatter/trend charts comparing Crop A and Crop B.',
        expectedOutput: 'Yield stability metrics table and Rainfall-vs.-Yield visualization.',
        howToVerify: 'Verify formulas exclude blank/missing years cleanly rather than treating blanks as zero.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Model Per-Hectare Input Cost & Net Margin',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Build an explicit cost-of-cultivation comparison (seed, soil preparation, nutrients, irrigation, harvest labor) and test a -15% yield shock.',
        whyItMatters: 'Shows which crop protects net household income when input costs or weather fluctuate.',
        howToComplete: 'Reference public university package-of-practices cost tables or label illustrative input prices explicitly.',
        expectedOutput: 'Cost-Benefit & Downside Sensitivity Sheet.',
        howToVerify: 'Confirm net margin updates dynamically if seed or labor cost increases by 10%.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Synthesize Agronomy & Extension Report',
        toolUsed: 'Google Scholar + Google Docs',
        instruction: 'Read 3–4 extension/research briefs via Google Scholar and write a structured report interpreting yield risk, water efficiency, and crop diversification.',
        whyItMatters: 'Grounds spreadsheet trends in real crop physiology and soil-water principles.',
        howToComplete: 'Cite ICAR/agricultural extension bulletins and list study limitations clearly.',
        expectedOutput: 'Complete Agricultural Economics & Yield Study Report.',
        howToVerify: 'Check every statistic in prose matches the verified Calc tables.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Public Agri Data Acquisition & Unit Cleaning',
        tasksSummary: 'Collect 5–8 years of district crop and rainfall data with verified units.',
        expectedOutput: 'Standardized crop-rainfall CSV/sheet.',
        verificationCheck: 'Yield matches `Production / Area` across all years.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Stability Analysis & Input Cost Budget',
        tasksSummary: 'Compute yield variability and per-hectare net margin sensitivity.',
        expectedOutput: 'Comparative Calc workbook + charts.',
        verificationCheck: 'Sensitivity scenario recalculates net return dynamically.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Literature Grounding & Final Report',
        tasksSummary: 'Integrate Google Scholar references and write recommendations + limitations.',
        expectedOutput: 'Cited Agronomy & Cost-Benefit Report.',
        verificationCheck: 'All sources and simulated/illustrative assumptions clearly labeled.'
      }
    ],
    deliverables: [
      'Multi-year District Crop Yield & Rainfall Workbook',
      'Per-Hectare Input Cost-Benefit & Shock Sensitivity Model',
      'Agricultural Resilience & Diversification Study Report'
    ],
    evaluationChecklist: [
      { id: 'sci_agr_1_c1', criterion: 'Unit & Yield Verification', weightLabel: '25%', checkDetail: 'Reconciles hectares, tonnes, and kg/ha accurately across years.' },
      { id: 'sci_agr_1_c2', criterion: 'Stability & Cost-Benefit Math', weightLabel: '30%', checkDetail: 'Evaluates both yield variance and net profit after input expenses.' },
      { id: 'sci_agr_1_c3', criterion: 'Literature & Public Data Citations', weightLabel: '25%', checkDetail: 'Cites public agricultural datasets and extension literature cleanly.' },
      { id: 'sci_agr_1_c4', criterion: 'Scope & Non-Advisory Restraint', weightLabel: '20%', checkDetail: 'States limitations and avoids unauthorized chemical prescriptions.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show a side-by-side chart contrasting Average Yield vs. Worst-Rainfall-Year Net Margin across both crops.',
      'Highlight data cleaning and unit reconciliation skills relevant to Agri-Analytics and NABARD/agribusiness roles.'
    ],
    advancedExtension:
      'Add a 3-crop seasonal rotation margin calculation factoring nitrogen-fixing pulse benefits from extension literature.',
    reportApplicable: true,
    skillsPracticed: ['Agricultural Data Analysis', 'Cost-Benefit Modeling', 'Yield Stability Metrics', 'Extension Research'],
    techStack: ['Open Gov Agri Data', 'LibreOffice Calc / Google Sheets', 'Google Scholar', 'Google Docs'],
    expectedOutput: 'Multi-year crop yield stability workbook, per-hectare input cost model, and cited agronomy report.',
    aiIntegrationNote: 'Use AI to clarify agronomy terms—verify all district yield numbers and cost assumptions directly from public agricultural portals.'
  }),

  createProject({
    id: 'sci_agr_2',
    title: 'Safe Soil Texture, Moisture-Retention & Compost Amendment Lab (Garden Experiment)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Agriculture, Environmental & Earth Sciences',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Safe Soil Science Experiment & Observation Report',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Hands-on Soil Science & Agronomy lab that can be conducted safely using household/garden soil, clean sand, kitchen compost, water, coffee filters/funnels, and simple red-cabbage or pH paper strips. Students quantify physical texture fractions, infiltration speed, and water-holding capacity.',
    problemStatement:
      'Soil compaction and low organic matter reduce water retention in dry spells, causing irrigation water to drain straight past root zones. Design and run a controlled comparison measuring how adding organic compost (0% vs. 15% vs. 30% by volume) alters soil drainage rate, moisture retention, and simple germination vigor of benign kitchen seeds (e.g., fenugreek or green gram).',
    fieldRelevance:
      'Directly teaches physical soil properties (sand-silt-clay settling, porosity, field capacity, organic matter retention) core to B.Sc. Agriculture, Horticulture, and Soil Conservation.',
    learningOutcomes: [
      'Estimate sand, silt, and clay ratios via the classic jar sedimentation test and soil texture triangle.',
      'Measure water percolation time and retained moisture % (`(Wet Mass - Drained/Dry Mass)`) across compost levels.',
      'Record uniform 10-day benign seed germination and shoot-height observations across replicates.'
    ],
    prerequisites: ['Basic plant/soil science concepts', 'Kitchen scale or measuring cups'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.pubmed,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Collect uniform triplicate measurements (e.g., 3 cups each for Control Soil, +15% Compost, +30% Compost) recording dry weight, water added (mL), leachate drained (mL), percolation seconds, and 10-day germination counts.',
    safetyAndEthicsNote:
      'SAFE GARDEN LAB RULE: Use only clean garden/potting soil, horticultural compost, and culinary seeds (methi/moong). Wear gardening gloves, wash hands thoroughly afterward, never handle unknown waste/sewage sludge, and never use strong laboratory acids.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Perform Jar Sedimentation Soil-Texture Test',
        toolUsed: 'Safe Garden Lab + LibreOffice Calc',
        instruction: 'Shake soil + water + 1 drop mild dish soap in a clear jar, let settle (1 min sand, 2 hr silt, 24 hr clay), measure layer heights in mm, and classify texture.',
        whyItMatters: 'Baseline mineral texture dictates how much organic amendment is needed to hold water.',
        howToComplete: 'Photograph jar layers beside a ruler at 1 min, 2 hr, and 24 hr and compute % sand/silt/clay.',
        expectedOutput: 'Labeled sedimentation photo + calculated texture % table.',
        howToVerify: 'Confirm Sand % + Silt % + Clay % sums to 100%.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run Controlled Percolation & Water-Retention Trials',
        toolUsed: 'Safe Garden Lab + LibreOffice Calc',
        instruction: 'Pack equal volumes of 0%, 15%, and 30% compost-soil blends into perforated cups over catch containers, pour 100 mL water, and log drain time and retained mL.',
        whyItMatters: 'Quantifies physically how organic matter acts as a sponge for root-zone water.',
        howToComplete: 'Run at least 2 replicates per blend and compute mean retained water %.',
        expectedOutput: 'Water retention & percolation rate dataset.',
        howToVerify: 'Ensure pot volume, hole count, and poured water volume remain strictly identical across treatments.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Observe 10-Day Germination & Shoot Height',
        toolUsed: 'Safe Garden Lab + LibreOffice Calc',
        instruction: 'Sow 10 uniform culinary seeds (e.g., moong/fenugreek) per pot under identical light and watering intervals; log germination % and average stem height on Days 3, 6, 10.',
        whyItMatters: 'Tests whether improved moisture retention translates into uniform early seedling emergence.',
        howToComplete: 'Keep pots side by side to avoid sunlight bias and log measurements consistently.',
        expectedOutput: '10-day seedling emergence & height growth chart.',
        howToVerify: 'Document environmental notes (room temperature, watering mL, sunlight hours).'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Soil Science Lab Report with Citations',
        toolUsed: 'PubMed + Google Docs + Zotero',
        instruction: 'Look up 2–3 peer-reviewed abstracts on soil organic carbon and water-holding capacity on PubMed/Google Scholar and compile a full scientific lab report.',
        whyItMatters: 'Connects small home-pot metrics to published agronomy findings and experimental error sources.',
        howToComplete: 'Discuss measurement uncertainties (e.g., organic floaters in jar test, evaporation loss).',
        expectedOutput: 'Illustrated Soil Amendment Lab Report with APA/CSE references.',
        howToVerify: 'Confirm photos, chart means, and discussion claims align accurately.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1 (Days 1–4)',
        milestoneTitle: 'Soil Texture & Water-Retention Trials',
        tasksSummary: 'Run 24h jar texture test and triplicate drainage measurements.',
        expectedOutput: 'Texture classification + water-retention table.',
        verificationCheck: 'Equal volumes and water inputs used across all pots.'
      },
      {
        timeframe: 'Week 1–2 (Days 5–14)',
        milestoneTitle: '10-Day Seedling Observation',
        tasksSummary: 'Track Days 3, 6, 10 germination and shoot height across blends.',
        expectedOutput: 'Time-series growth chart in Calc.',
        verificationCheck: 'All pots received identical light placement and water schedule.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Literature Grounding & Lab Report',
        tasksSummary: 'Synthesize results with PubMed/Scholar soil citations and error discussion.',
        expectedOutput: 'Complete Illustrated Soil Science Lab Report.',
        verificationCheck: 'Includes safety compliance and honest pot-trial limitations.'
      }
    ],
    deliverables: [
      'Soil Texture & Moisture-Retention Spreadsheet (`soil_amendment_lab.ods`)',
      'Labeled Jar Sedimentation & 10-Day Seedling Comparison Photos',
      'Scientific Soil Amendment Report with Cited Literature'
    ],
    evaluationChecklist: [
      { id: 'sci_agr_2_c1', criterion: 'Controlled Experimental Setup', weightLabel: '30%', checkDetail: 'Holds pot size, seed count, light exposure, and water input constant.' },
      { id: 'sci_agr_2_c2', criterion: 'Quantitative Moisture Math', weightLabel: '25%', checkDetail: 'Accurately computes sand/silt/clay % and mL water retained per blend.' },
      { id: 'sci_agr_2_c3', criterion: 'Safety & Hygiene Compliance', weightLabel: '20%', checkDetail: 'Uses safe culinary seeds and garden compost with clean handling notes.' },
      { id: 'sci_agr_2_c4', criterion: 'Error & Literature Discussion', weightLabel: '25%', checkDetail: 'Discusses evaporation/settling errors alongside soil-organic-matter citations.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your labeled 24-hour jar texture photo beside a clean bar chart of Water Retained (mL) for 0% vs. 15% vs. 30% compost.',
      'Strong practical lab artifact for B.Sc. Agriculture, Horticulture, and Environmental Science.'
    ],
    advancedExtension:
      'Add an extra treatment comparing sand-heavy soil vs. clay-heavy soil to test whether compost affects drainage speed differently by soil type.',
    reportApplicable: true,
    skillsPracticed: ['Soil Texture Classification', 'Water-Retention Testing', 'Controlled Pot Trials', 'Scientific Lab Reporting'],
    techStack: ['Safe Garden Soil Lab', 'LibreOffice Calc', 'PubMed', 'Google Docs', 'Zotero'],
    expectedOutput: 'Controlled soil texture and compost moisture-retention dataset, labeled photos, and scientific lab report.',
    aiIntegrationNote: 'Use AI to review soil triangle classification boundaries—record all jar heights, water volumes, and seedling counts honestly yourself.'
  }),

  createProject({
    id: 'sci_agr_3',
    title: 'Watershed, Green-Cover & Crop-Suitability Spatial Mapping Study (QGIS / Google Earth)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Agriculture, Environmental & Earth Sciences',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Geospatial & Environmental Mapping Study',
    estimatedDuration: '3–4 Weeks',
    projectOverview:
      'Bridges B.Sc. Geography, Environmental Science, Geology, and B.Sc. Agriculture. Students inspect real terrain, waterbodies, and green cover in QGIS or Google Earth, digitize land-use zones around a chosen watershed/block, and integrate public rainfall/soil tables to propose conservation zones.',
    problemStatement:
      'Agricultural water planning and environmental conservation often rely on flat district averages that ignore slope, natural drainage lines, and fragmented green cover. Use free satellite imagery in Google Earth / QGIS combined with open public rainfall and land-use records to map land-cover zones and surface-water stress hotspots for one chosen study block.',
    fieldRelevance:
      'Teaches real GIS polygon digitization, elevation/slope interpretation, spatial area calculation, and thematic cartography used in Remote Sensing, Agronomy, and Environmental Consulting.',
    learningOutcomes: [
      'Digitize distinct land-cover polygons (cropland, tree canopy, built-up, waterbody) cleanly in Google Earth / QGIS.',
      'Measure spatial area shares (`km²` and `%`) and elevation gradients along drainage paths.',
      'Synthesize spatial findings with public watershed/rainfall data into an actionable conservation map.'
    ],
    prerequisites: ['Basic map reading (coordinates, scale, legend)', 'Spreadsheet percentages'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.qgis_google_earth,
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.canva
    ],
    dataAndSourcesGuidance:
      'Use free satellite basemaps in Google Earth Web or QGIS + OpenStreetMap/public DEM layers paired with public district land-use/rainfall tables (`data.gov.in`). Study a clearly bounded 10–25 km² public rural watershed or peri-urban catchment.',
    safetyAndEthicsNote:
      'Public satellite imagery and open government statistics only—never map restricted defense/sensitive infrastructure or trespass on private farmland.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Study Boundary & Terrain Profile',
        toolUsed: 'QGIS / Google Earth',
        instruction: 'Draw a clean 10–25 km² study polygon around a public watershed or agricultural cluster and capture elevation profiles across two cross-sections.',
        whyItMatters: 'Slope and drainage direction determine runoff erosion risk and water harvesting placement.',
        howToComplete: 'Save KML/GeoJSON boundary coordinates and note min/max elevation in meters.',
        expectedOutput: 'Bounded study area KML/GeoJSON + terrain elevation profile captures.',
        howToVerify: 'Verify area boundary is closed and coordinates/scale bar are clearly recorded.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Digitize Land-Cover & Waterbody Polygons',
        toolUsed: 'QGIS / Google Earth',
        instruction: 'Trace representative polygons or sample grid cells across Cropland, Tree/Shrub Cover, Built-Up Areas, and Tanks/Streams, recording areas in hectares/km².',
        whyItMatters: 'Quantifies fragmentation between green cover, agricultural plots, and impervious built surfaces.',
        howToComplete: 'Export area measurements into Google Sheets and verify land-cover classes sum cleanly.',
        expectedOutput: 'Land-Cover Area Breakdown Sheet & Classified Map Layer.',
        howToVerify: 'Check polygons do not overlap improperly and legend colors stay accessible.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Integrate Public Rainfall & Suitability Criteria',
        toolUsed: 'Open Government Data (`data.gov.in`) + Google Sheets',
        instruction: 'Combine spatial slope/green-cover shares with public seasonal rainfall tables to score micro-zones for check-dam/percolation tank or agroforestry priority.',
        whyItMatters: 'Turns descriptive maps into decision-support tools for water conservation.',
        howToComplete: 'Build a transparent 3-factor suitability table (Slope, Proximity to Stream, Low Canopy Cover).',
        expectedOutput: 'Watershed Suitability Scoring Workbook.',
        howToVerify: 'Verify scoring weights sum to 100% and explain every assumption.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Export Cartographic Map Plate & Brief',
        toolUsed: 'QGIS / Canva + Google Docs',
        instruction: 'Compile a clean map plate (North arrow, Scale bar, Legend, Coordinate grid, Source credit) and a concise spatial conservation report.',
        whyItMatters: 'Maps without scales, legends, and north arrows fail professional GIS/geography standards.',
        howToComplete: 'Use high-contrast colorblind-safe palettes and annotate 3 priority conservation zones.',
        expectedOutput: 'Publication-Grade Map Plate + Spatial Analysis Report.',
        howToVerify: 'Confirm North arrow, scale bar, legend, and imagery year/source are visible on the map.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Study Boundary & Elevation Profile',
        tasksSummary: 'Lock catchment polygon and capture terrain cross-sections.',
        expectedOutput: 'Boundary KML/GeoJSON + elevation screenshot.',
        verificationCheck: 'Coordinates and scale bar documented.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Land-Cover Digitization & Public Data Merge',
        tasksSummary: 'Measure class areas and integrate public rainfall/land-use figures.',
        expectedOutput: 'Classified GIS layer + Google Sheets summary.',
        verificationCheck: 'Area totals reconcile consistently.'
      },
      {
        timeframe: 'Week 3–4',
        milestoneTitle: 'Cartographic Map Plate & Spatial Report',
        tasksSummary: 'Produce final annotated map plate and conservation suitability brief.',
        expectedOutput: 'Cartographic map + GIS study report.',
        verificationCheck: 'Includes North arrow, legend, scale, and imagery date.'
      }
    ],
    deliverables: [
      'Digitized Land-Cover Layer (`.kml` / `.geojson`) & Area Summary Workbook',
      'Cartographic Map Plate with Legend, Scale Bar & North Arrow',
      'Watershed & Crop-Suitability Spatial Analysis Report'
    ],
    evaluationChecklist: [
      { id: 'sci_agr_3_c1', criterion: 'Cartographic Standards', weightLabel: '25%', checkDetail: 'Map includes title, legend, scale bar, north arrow, and imagery source/date.' },
      { id: 'sci_agr_3_c2', criterion: 'Spatial Area Accuracy', weightLabel: '25%', checkDetail: 'Consistent units (hectares/km²) and reconciled polygon area sums.' },
      { id: 'sci_agr_3_c3', criterion: 'Multi-Criteria Integration', weightLabel: '30%', checkDetail: 'Combines terrain/drainage features meaningfully with public rainfall data.' },
      { id: 'sci_agr_3_c4', criterion: 'Geographic Limitations', weightLabel: '20%', checkDetail: 'Notes satellite resolution limits and need for ground-truthing surveys.' }
    ],
    presentationAndPortfolioGuidance: [
      'Lead with your full-bleed annotated Map Plate showing land-cover percentages alongside elevation slope lines.',
      'Strong portfolio centerpiece for B.Sc. Geography, Environmental Science, GIS Analyst, and Agronomy.'
    ],
    advancedExtension:
      'Compare historical imagery across 2 distinct years (e.g., 2015 vs. latest imagery in Google Earth Historical Slider) to measure green-cover or waterbody shrinkage.',
    reportApplicable: true,
    skillsPracticed: ['GIS Digitization', 'Thematic Cartography', 'Watershed Terrain Analysis', 'Open Spatial Data'],
    techStack: ['QGIS / Google Earth', 'data.gov.in', 'Google Sheets', 'Canva'],
    expectedOutput: 'Digitized watershed land-cover layer, cartographic map plate, and suitability analysis report.',
    aiIntegrationNote: 'Use AI only to explain GIS terminology (e.g., GeoJSON vs. KML)—perform all spatial tracing and area checks directly in QGIS/Google Earth.'
  }),

  createProject({
    id: 'sci_agr_4',
    title: 'Agricultural Value-Chain, Mandi Price Spread & Cold-Storage Margin Case (M.Sc. Agri / Agribusiness)',
    streamId: 'science_healthcare',
    streamLabel: 'Science, Life Sciences & Healthcare',
    specialization: 'Agriculture, Environmental & Earth Sciences',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Agribusiness & Agricultural Economics Capstone',
    estimatedDuration: '4–5 Weeks',
    projectOverview:
      'A postgraduate M.Sc. Agriculture / Horticulture / Agribusiness Management capstone examining why farmers receive a fraction of retail produce prices while seasonal gluts depress harvest-week mandi rates. Models farm-to-retail price spread, post-harvest spoilage loss, and cold-storage ROI.',
    problemStatement:
      'Perishable horticultural crops (e.g., tomato, onion, or potato) exhibit sharp seasonal price troughs during peak harvest months followed by steep price spikes three months later—yet smallholders lack data-backed analysis on whether cooperative cold-storage holding beats immediate mandi sale after storage fees, shrinkage, and working-capital interest.',
    fieldRelevance:
      'Directly prepares M.Sc. Agriculture, Horticulture, and MBA Agribusiness graduates for agri-supply chain, FPO advisory, commodity research, and rural banking.',
    learningOutcomes: [
      'Compute Producer’s Share in Consumer Rupee and Marketing Efficiency across wholesale/retail tiers.',
      'Analyze monthly seasonal price index patterns from open public agricultural market series.',
      'Model break-even holding period for cold-storage vs. immediate sale including weight-loss shrinkage and financing cost.'
    ],
    prerequisites: ['Agricultural marketing or microeconomics concepts', 'Spreadsheet NPV/margin modeling'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use public monthly commodity modal price series from `data.gov.in` (Agmarknet public agricultural market datasets) paired with published cold-storage rental/shrinkage benchmarks from NABARD/NHB public reports.',
    safetyAndEthicsNote:
      'Academic market-research case only—do not offer speculative commodity-trading tips or misrepresent simulated storage quotes as guaranteed farmer profits.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Extract Multi-Month Public Mandi Price Series',
        toolUsed: 'Open Government Data (`data.gov.in`)',
        instruction: 'Gather 12–24 months of public wholesale modal prices for 1 storable/perishable crop across 2 markets and compute a 12-month seasonal price index.',
        whyItMatters: 'Quantifies actual seasonal harvest-vs.-lean-month price spread rather than relying on anecdotes.',
        howToComplete: 'Handle missing market-holiday days cleanly and aggregate by monthly median/modal price.',
        expectedOutput: 'Cleaned monthly commodity price dataset & seasonal index chart.',
        howToVerify: 'Verify monthly seasonal indices average cleanly to 100 across the 12-month cycle.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Decompose Farm-to-Retail Price Spread',
        toolUsed: 'Google Sheets',
        instruction: 'Model every cost layer per quintal (farm harvest/grading, gunny/crate packing, transport, mandi commission, weight shrinkage, retail margin) to measure Producer Share %.',
        whyItMatters: 'Pinpoints where post-harvest losses and intermediary costs erode farmer realization.',
        howToComplete: 'Cite public NHB/NITI/academic post-harvest loss benchmarks for shrinkage assumptions.',
        expectedOutput: 'Price-Spread Waterfall Table & Chart.',
        howToVerify: 'Ensure `Farmer Realization + All Marketing Costs & Margins == Retail Price`.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Build Cold-Storage Holding vs. Spot Sale Model',
        toolUsed: 'Google Sheets',
        instruction: 'Compare Month-0 harvest sale against 3-month and 5-month cold-storage holding net of monthly storage rent, 8–12% moisture/spoilage shrinkage, and 10% working-capital interest.',
        whyItMatters: 'Holding produce only pays off if post-harvest price appreciation exceeds storage rent + shrinkage + interest.',
        howToComplete: 'Build a 2-way sensitivity matrix (`Lean-Month Price Recovery % × Shrinkage Loss %`).',
        expectedOutput: 'Cold-Storage Holding Feasibility & Sensitivity Workbook.',
        howToVerify: 'Test a flat-price year (`0%` recovery) and confirm model accurately flags net holding loss.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Postgraduate Value-Chain Research Paper',
        toolUsed: 'Google Scholar + Google Docs + Zotero',
        instruction: 'Review 5+ peer-reviewed studies on FPO collective aggregation and cold-chain finance, synthesizing findings, farmer risk constraints, and policy notes.',
        whyItMatters: 'Connects quantitative spread analysis to real institutional bottlenecks (credit access, warehouse receipts).',
        howToComplete: 'Cite Agmarknet/NABARD/peer-reviewed agricultural economics papers cleanly.',
        expectedOutput: 'Postgraduate Agricultural Value-Chain Capstone Report.',
        howToVerify: 'Ensure every policy claim links directly back to price-spread and sensitivity tables.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Mandi Time-Series & Seasonal Index',
        tasksSummary: 'Clean 12–24 months of public commodity prices and plot seasonal pattern.',
        expectedOutput: 'Seasonal price index workbook.',
        verificationCheck: 'Indices normalized accurately; source dates cited.'
      },
      {
        timeframe: 'Week 2–3',
        milestoneTitle: 'Price Spread & Cold-Storage Sensitivity',
        tasksSummary: 'Decompose farm-to-retail spread and model storage break-even.',
        expectedOutput: 'Waterfall chart + 2-way storage sensitivity model.',
        verificationCheck: 'Includes shrinkage, transport, and working-capital interest.'
      },
      {
        timeframe: 'Week 4–5',
        milestoneTitle: 'Literature Synthesis & Capstone Report',
        tasksSummary: 'Integrate Google Scholar / NABARD references and finalize paper.',
        expectedOutput: 'Complete Agribusiness Capstone Report.',
        verificationCheck: 'Clear separation of public price series vs. simulated storage fees.'
      }
    ],
    deliverables: [
      'Seasonal Mandi Price Index & Price-Spread Waterfall Workbook',
      'Cold-Storage Holding Break-Even & Shrinkage Sensitivity Sheet',
      'Postgraduate Agribusiness Value-Chain Research Paper'
    ],
    evaluationChecklist: [
      { id: 'sci_agr_4_c1', criterion: 'Price-Spread Accounting', weightLabel: '25%', checkDetail: 'Reconciles farm-gate realization, logistics, shrinkage, and retail price cleanly.' },
      { id: 'sci_agr_4_c2', criterion: 'Storage Economics Realism', weightLabel: '30%', checkDetail: 'Accounts for storage rent, weight loss, and working-capital interest together.' },
      { id: 'sci_agr_4_c3', criterion: 'Public Market Data Hygiene', weightLabel: '25%', checkDetail: 'Uses authentic public price portals and documents gaps/outliers.' },
      { id: 'sci_agr_4_c4', criterion: 'Academic Literature & Policy Rigor', weightLabel: '20%', checkDetail: 'Cites agricultural marketing research and smallholder risk constraints.' }
    ],
    presentationAndPortfolioGuidance: [
      'Open with a Farm-to-Retail Rupee Waterfall chart and a Red/Green sensitivity heatmap showing when cold storage actually loses money.',
      'Standout capstone for M.Sc. Agriculture, Agribusiness Management, and Agri-Tech product/analyst interviews.'
    ],
    advancedExtension:
      'Compare direct FPO-to-institutional-buyer contract aggregation against traditional 3-tier mandi channels.',
    reportApplicable: true,
    skillsPracticed: ['Agricultural Price Spreads', 'Seasonal Indexing', 'Post-Harvest Loss Modeling', 'Agribusiness Value Chains'],
    techStack: ['Open Gov Agri Data', 'Google Sheets', 'Google Scholar', 'Zotero'],
    expectedOutput: 'Seasonal commodity spread model, cold-storage sensitivity workbook, and postgraduate agribusiness paper.',
    aiIntegrationNote: 'Use AI to review price-spread definitions—verify every mandi price figure and shrinkage benchmark against official agricultural sources.'
  }),

  // ===========================================================================
  // STREAM 6 (NEW SPECIALIZATION): Literature, Languages & Humanities Research (4 projects)
  // ===========================================================================
  createProject({
    id: 'art_lit_1',
    title: 'Comparative Theme, Narrative Voice & Character Study of Public-Domain Literary Texts',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Literature, Languages & Humanities Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Beginner',
    projectFormat: 'Comparative Literary Analysis Essay',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Built specifically for BA English, Languages, and Humanities undergraduates. You perform close textual reading of two public-domain short stories or poems from different eras or cultural traditions, tracing narrative perspective, imagery, and thematic tension with proper MLA/APA textual citations.',
    problemStatement:
      'Beginning literature students often summarize plot events sequentially instead of building an analytical thesis supported by quoted literary devices, narrative structure, and historical context. Conduct a structured comparative close-reading of two public-domain works (e.g., Tagore’s translated short fiction paired with Kate Chopin or Anton Chekhov) around a shared motif such as duty vs. autonomy.',
    fieldRelevance:
      'Develops core humanities close-reading, textual evidence synthesis, comparative argumentation, and citation discipline without forcing unrelated quantitative or business tools.',
    targetUsers: [
      'BA English, Literature, and Regional Language undergraduates building writing portfolios',
      'Humanities seminar peers and faculty evaluating thesis clarity and textual citation'
    ],
    objectives: [
      'Construct a clear, arguable comparative thesis rather than a plot summary',
      'Catalog 8–10 exact textual passages comparing diction, symbolism, and narrative point of view across both texts',
      'Contextualize both works briefly within their social and literary movements using credible scholarship',
      'Format a polished 1,500-word analytical essay with an accurate Works Cited / Bibliography'
    ],
    requirements: [
      'Two verified public-domain texts (Project Gutenberg / Wikisource / standard university anthology editions)',
      'Word processor (Google Docs / Microsoft Word / LibreOffice Writer) + Zotero for MLA/Chicago citations',
      'Google Scholar for 2–3 supporting peer-reviewed literary criticism articles'
    ],
    scopeBoundary: {
      inScope: [
        'Comparative close-reading of 2 complete short stories or 4 paired poems',
        'Structured Textual Evidence Matrix + 1,500-word analytical essay + Works Cited'
      ],
      outOfScope: [
        'Fabricated quotes, unverified blog study-notes, or plot-summary padding',
        'AI-generated literary prose replacing student close reading'
      ]
    },
    learningOutcomes: [
      'Distinguish plot summary from claim-evidence-analysis academic paragraphs.',
      'Analyze how narrative perspective (first-person unreliable vs. third-person limited) shapes reader empathy.',
      'Cite primary editions and secondary scholarly criticism cleanly in MLA/Chicago style.'
    ],
    prerequisites: ['Basic reading comprehension and essay structure'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Use complete, verified public-domain editions (e.g., Project Gutenberg or standard university texts) so page/paragraph references stay exact, plus 2–3 scholarly articles found via Google Scholar.',
    safetyAndEthicsNote:
      'Academic integrity rule: Quote exact wording from verified texts in quotation marks, cite every secondary critic, and write every analytical paragraph in your own voice.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select Paired Texts & Perform Annotated Close Reading',
        toolUsed: 'Google Docs / Microsoft Word / LibreOffice Writer',
        instruction: 'Choose 2 public-domain short stories sharing a clear thematic tension and annotate recurring metaphors, shifts in tone, and narrative voice.',
        whyItMatters: 'Close annotation surfaces subtle contradictions and recurring symbols missed during casual reading.',
        howToComplete: 'Highlight at least 5 key quotes per text with paragraph/section numbers and a 1-sentence note on *how* language works.',
        expectedOutput: 'Annotated Passage Log across both primary texts.',
        howToVerify: 'Confirm every quote is copied word-for-word from the verified edition.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Comparative Textual Evidence Matrix',
        toolUsed: 'Google Docs / Microsoft Word / LibreOffice Writer',
        instruction: 'Create a 4-row comparison table (`Narrative Voice`, `Key Symbol/Motif`, `Social Constraint`, `Ending Resolution`) contrasting Text A and Text B side by side.',
        whyItMatters: 'Prevents the classic "Text A in first half, Text B in second half" disconnected essay trap.',
        howToComplete: 'Ensure every row places direct quotes from both authors next to an analytical insight.',
        expectedOutput: 'Comparative Literary Matrix + Working Thesis Statement.',
        howToVerify: 'Test whether your thesis makes a specific *how/why* claim rather than merely saying "Both stories deal with family."'
      },
      {
        stepNumber: 3,
        stageTitle: 'Integrate Secondary Literary Criticism',
        toolUsed: 'Google Scholar + Zotero',
        instruction: 'Search Google Scholar for 2–3 peer-reviewed articles on the authors or themes, record bibliographic details in Zotero, and engage constructively with one critic’s view.',
        whyItMatters: 'Academic literary writing enters an ongoing scholarly conversation rather than reading in isolation.',
        howToComplete: 'Export clean MLA 9 or Chicago citations from Zotero and verify edition dates.',
        expectedOutput: 'Verified Zotero bibliography + 2 scholarly engagement notes.',
        howToVerify: 'Verify every cited author, journal title, and publication year actually exists in the paper you read.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Draft & Revise 1,500-Word Comparative Essay',
        toolUsed: 'Google Docs / Microsoft Word / LibreOffice Writer',
        instruction: 'Write an integrated thematic essay using topic sentences anchored in comparison, weave short embedded quotes into your prose, and trim plot recap.',
        whyItMatters: 'Teaches clear humanities argumentation prized across publishing, teaching, law, and graduate admissions.',
        howToComplete: 'Read aloud once to check paragraph transitions and remove unsupported generalizations.',
        expectedOutput: 'Polished 1,500-Word Comparative Literary Essay + Works Cited.',
        howToVerify: 'Confirm every paragraph includes specific textual evidence and avoids ungrounded plot retelling.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Primary Reading & Quote Matrix',
        tasksSummary: 'Read both public-domain works closely and complete Comparative Evidence Matrix.',
        expectedOutput: 'Working Thesis + 4-row Comparative Matrix.',
        verificationCheck: 'All quotes verified word-for-word.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Scholarly Context & Full Draft',
        tasksSummary: 'Consult 2–3 Google Scholar papers and draft the 1,500-word comparative essay.',
        expectedOutput: 'Complete first draft with inline citations.',
        verificationCheck: 'Uses thematic integration rather than two separate summaries.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Revision & Citation Polish',
        tasksSummary: 'Trim plot summary, sharpen thesis transitions, and verify MLA/Chicago Works Cited.',
        expectedOutput: 'Submission-ready Literary Analysis Essay.',
        verificationCheck: '100% of citations match Zotero bibliography.'
      }
    ],
    deliverables: [
      'Comparative Textual Evidence Matrix (Primary Quotes + Literary Devices)',
      '1,500-Word Comparative Literary Analysis Essay',
      'Formatted MLA/Chicago Bibliography (Zotero-verified)'
    ],
    evaluationChecklist: [
      { id: 'art_lit_1_c1', criterion: 'Arguable Comparative Thesis', weightLabel: '25%', checkDetail: 'Advances a clear analytical claim beyond "similarities and differences."' },
      { id: 'art_lit_1_c2', criterion: 'Close Textual Evidence', weightLabel: '30%', checkDetail: 'Analyzes specific word choice, imagery, and narrative voice from exact quotes.' },
      { id: 'art_lit_1_c3', criterion: 'Thematic Synthesis', weightLabel: '25%', checkDetail: 'Integrates both texts within body paragraphs instead of summarizing separately.' },
      { id: 'art_lit_1_c4', criterion: 'Citation Integrity', weightLabel: '20%', checkDetail: 'Every primary quote and secondary critic is accurately cited.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present your side-by-side Comparative Matrix comparing two short quotes to show how two writers frame the same conflict differently.',
      'Ideal writing sample for BA English, MA Humanities, Editorial, and Civil Services applications.'
    ],
    advancedExtension:
      'Compare two different English translations of the same regional-language short story to examine how translator word choices shift tone.',
    reportApplicable: true,
    skillsPracticed: ['Close Textual Reading', 'Comparative Literary Analysis', 'Humanities Argumentation', 'MLA/Chicago Citation'],
    techStack: ['Google Docs / Word', 'Google Scholar', 'Zotero'],
    expectedOutput: 'A Comparative Textual Evidence Matrix and 1,500-word MLA/Chicago-cited literary analysis essay.',
    aiIntegrationNote: 'NEVER let AI write literary analysis paragraphs or invent quotes—perform close reading and synthesis in your own voice.'
  }),

  createProject({
    id: 'art_lit_2',
    title: 'Systematic Academic Literature Review, Source Credibility Audit & Synthesis Matrix',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Literature, Languages & Humanities Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Academic Literature Review & Research Methodology Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Essential pre-dissertation research project across BA/MA, B.Ed./M.Ed., Social Sciences, and UG/PG Honours with Research tracks. Students learn how to formulate a focused research question, query Google Scholar and Semantic Scholar systematically, audit source credibility, manage citations in Zotero, and synthesize 12+ peer-reviewed papers into an original research-gap map.',
    problemStatement:
      'Undergraduate and postgraduate students frequently dump 10 disconnected paper summaries ("Author A said X. Author B said Y.") without evaluating methodology quality, checking whether sources are peer-reviewed, or synthesizing agreements, contradictions, and unanswered research gaps. Conduct a structured literature review on a focused academic question backed by a transparent search log and Synthesis Matrix.',
    fieldRelevance:
      'Directly teaches the universal scholarly skill required for honours dissertations, postgraduate theses, policy briefs, and evidence-based research careers.',
    targetUsers: [
      'UG Honours with Research, BA/MA, and first-year Postgraduate students preparing thesis proposals',
      'Academic mentors evaluating literature-search rigor and source-evaluation hygiene'
    ],
    objectives: [
      'Formulate a narrow, answerable research question using Population/Context/Concept framing',
      'Execute and document reproducible Boolean keyword searches in Google Scholar & Semantic Scholar',
      'Audit 12–15 candidate sources using credibility criteria (peer review, sample/method transparency, recency, primary vs. secondary)',
      'Synthesize themes across papers in a Concept Synthesis Matrix and write a cohesive Literature Review identifying 2 concrete gaps'
    ],
    requirements: [
      'Google Scholar & Semantic Scholar (or PubMed if studying health/education topics)',
      'Zotero reference manager for organizing PDFs, tags, and APA/MLA bibliographies',
      'Synthesis Matrix in LibreOffice Calc / Google Sheets + structured paper in Google Docs / Word'
    ],
    scopeBoundary: {
      inScope: [
        'Transparent search-string log + 12–15 peer-reviewed or primary scholarly sources',
        'Credibility Evaluation Scorecard + Theme-by-Author Synthesis Matrix + 2,000-word Literature Review'
      ],
      outOfScope: [
        'Citing unverified blogs, AI-hallucinated DOIs, or papers whose full abstract/methods were never read',
        'Collecting new human-subjects field data (focuses strictly on secondary scholarly synthesis)'
      ]
    },
    learningOutcomes: [
      'Distinguish peer-reviewed empirical studies, systematic reviews, and theoretical essays from opinion pieces.',
      'Organize references, tags, and multi-style citations cleanly in Zotero.',
      'Move from paper-by-paper summary to theme-driven synthesis ("What do multiple scholars agree/disagree on?").'
    ],
    prerequisites: ['Basic academic reading comprehension', 'Interest in one clear humanities, social, or interdisciplinary question'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.semantic_scholar,
      VERIFIED_TOOLS.zotero,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Search exclusively real, verifiable academic records via Google Scholar, Semantic Scholar, DOAJ, or institutional open repositories. Open and verify every cited paper’s title, authors, journal, year, and abstract/findings directly.',
    safetyAndEthicsNote:
      'RESEARCH INTEGRITY RULE: Never copy-paste abstracts verbatim (paraphrase with attribution), never invent references or DOIs, and clearly note if only abstract vs. full text was accessible.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Research Question & Reproducible Search Log',
        toolUsed: 'Google Scholar + Semantic Scholar',
        instruction: 'Narrow a broad topic into 1 specific question, design 3 Boolean search queries (e.g., `"formative feedback" AND "undergraduate"`), and log hit counts and inclusion/exclusion rules.',
        whyItMatters: 'Prevents confirmation bias—cherry-picking only papers that agree with your hunch.',
        howToComplete: 'Filter for peer-reviewed articles, check "Cited by" trails in Semantic Scholar, and save 12–15 relevant papers.',
        expectedOutput: 'Search Strategy & Screening Log (Queries, Dates, Inclusion Criteria).',
        howToVerify: 'Confirm every saved paper maps directly to your defined inclusion criteria.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Organize Library & Audit Source Credibility',
        toolUsed: 'Zotero / Citation Checklist',
        instruction: 'Import all 12–15 references into Zotero, verify metadata accuracy (author, year, journal, DOI), and score each source’s methodology transparency and limitations.',
        whyItMatters: 'Even published papers vary widely in sample size, context limits, and methodological strength.',
        howToComplete: 'Flag whether each paper is Empirical, Conceptual/Theoretical, or Review, and note key sample/era boundaries.',
        expectedOutput: 'Zotero Collection + 12-Source Credibility & Annotated Appraisal Table.',
        howToVerify: 'Click/check every title and DOI to guarantee zero broken or hallucinated citations.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Construct Theme-by-Author Synthesis Matrix',
        toolUsed: 'LibreOffice Calc / Google Docs',
        instruction: 'Create a matrix with 4–5 analytical themes as columns and your 12+ papers as rows, mapping agreements, contradictions, and methodological caveats.',
        whyItMatters: 'Turns scattered notes into a visual grid revealing where evidence clusters and where gaps remain.',
        howToComplete: 'Group papers by shared findings and note conflicting results side by side.',
        expectedOutput: 'Theme-by-Author Synthesis Matrix.',
        howToVerify: 'Verify every theme column includes at least 3 distinct scholarly sources.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Author Theme-Driven Literature Review & Gap Brief',
        toolUsed: 'Google Docs / Microsoft Word / LibreOffice Writer',
        instruction: 'Organize your 2,000-word review by analytical themes rather than one paragraph per author, concluding with 2 justified future research questions.',
        whyItMatters: 'Theme-based synthesis is the hallmark distinguishing graduate-ready researchers from beginners.',
        howToComplete: 'Insert clean Zotero citations throughout and state honestly which sources were abstract-only vs. full-text.',
        expectedOutput: 'Complete Systematic Literature Review & Gap Proposal.',
        howToVerify: 'Check that every in-text citation appears in the final reference list—and vice versa.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Search Protocol & Zotero Library',
        tasksSummary: 'Run documented Scholar/Semantic Scholar queries and screen 12–15 credible papers.',
        expectedOutput: 'Search Screening Log + Zotero collection.',
        verificationCheck: 'Zero unverified blogs or hallucinated citations.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Credibility Audit & Synthesis Matrix',
        tasksSummary: 'Appraise methods/limits of each paper and fill Theme-by-Author matrix.',
        expectedOutput: 'Credibility Scorecard + Synthesis Matrix.',
        verificationCheck: 'Matrix tracks agreements, contradictions, and context limits.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Thematic Literature Review Paper',
        tasksSummary: 'Write theme-structured review and articulate 2 concrete research gaps.',
        expectedOutput: 'Submission-ready Literature Review + Zotero Bibliography.',
        verificationCheck: '100% citation consistency and paraphrase originality.'
      }
    ],
    deliverables: [
      'Documented Search Strategy & Source Credibility Audit Table',
      'Theme-by-Author Literature Synthesis Matrix (12+ verified papers)',
      'Theme-Organized Academic Literature Review & Research Gap Brief'
    ],
    evaluationChecklist: [
      { id: 'art_lit_2_c1', criterion: 'Search Transparency', weightLabel: '20%', checkDetail: 'Documents exact search terms, databases, and inclusion/exclusion rules.' },
      { id: 'art_lit_2_c2', criterion: 'Thematic Synthesis vs. Summary', weightLabel: '35%', checkDetail: 'Synthesizes findings across papers by theme instead of isolated author summaries.' },
      { id: 'art_lit_2_c3', criterion: 'Critical Method Appraisal', weightLabel: '25%', checkDetail: 'Evaluates sample/context limitations rather than treating every paper equally.' },
      { id: 'art_lit_2_c4', criterion: 'Zero Citation Errors', weightLabel: '20%', checkDetail: 'Every reference verified in Zotero with accurate author/year/journal details.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your visual Theme-by-Author Synthesis Matrix on Slide 3—thesis supervisors immediately recognize real research structure.',
      'Highlight one specific contradiction between two papers that defines your proposed research gap.'
    ],
    advancedExtension:
      'Export a Semantic Scholar citation-network map showing foundational vs. recent papers in your micro-topic.',
    reportApplicable: true,
    skillsPracticed: ['Systematic Literature Search', 'Source Credibility Evaluation', 'Synthesis Matrix Design', 'Zotero Reference Management'],
    techStack: ['Google Scholar', 'Semantic Scholar', 'Zotero', 'Google Docs / Word'],
    expectedOutput: 'A reproducible literature search log, 12-paper Synthesis Matrix, and theme-structured Literature Review.',
    aiIntegrationNote: 'NEVER use AI to generate citations or summaries of papers you have not opened—verify every paper directly in Google Scholar / Semantic Scholar.'
  }),

  createProject({
    id: 'art_lit_3',
    title: 'Multilingual Idiom, Cultural Register & Translation Equivalence Study (Languages & Linguistics)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Literature, Languages & Humanities Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Applied Linguistics & Translation Corpus Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Designed for BA Languages (Hindi/Regional/English Literature) and Linguistics students. You compile a parallel corpus of 15 authentic idioms, proverbs, or literary lines across two languages and evaluate literal vs. cultural/pragmatic translation choices.',
    problemStatement:
      'Word-for-word machine translation frequently strips away cultural register, politeness markers, and metaphorical humor in regional Indian languages and literary texts. Build a documented 15-item bilingual parallel corpus comparing literal translation, idiomatic human translation, and machine output across linguistic equivalence dimensions.',
    fieldRelevance:
      'Connects theoretical Linguistics and Comparative Literature to real translation, localization, lexicography, and language-preservation work.',
    learningOutcomes: [
      'Classify translation shifts using Vinay & Darbelnet / Eugene Nida concepts (Literal vs. Dynamic/Cultural Equivalence).',
      'Identify where honorifics, kinship terms, or cultural metaphors fail under literal rendering.',
      'Document bilingual examples cleanly with phonetic transliteration and pragmatic context notes.'
    ],
    prerequisites: ['Reading fluency in English plus one regional/classical language (Hindi, Telugu, Tamil, Bengali, Marathi, etc.)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Source 15 authentic proverbs, folk expressions, or public-domain literary excerpts from verified dictionaries, folklore collections, or literature textbooks—never invent fake "traditional proverbs."',
    safetyAndEthicsNote:
      'Cultural respect rule: Represent regional idioms accurately with source attribution and avoid mocking dialects or non-standard speech varieties.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Curate 15 Verified Bilingual Expressions',
        toolUsed: 'Google Docs / LibreOffice Calc',
        instruction: 'Collect 15 authentic idioms/lines spanning 3 domains (Kinship/Politeness, Nature Metaphors, Everyday Civic/Humor) with dictionary or text citations.',
        whyItMatters: 'Authentic corpus building guarantees real linguistic phenomena rather than contrived classroom sentences.',
        howToComplete: 'Record original script, Roman transliteration, and intended pragmatic meaning in context.',
        expectedOutput: '15-Entry Annotated Source Corpus Sheet.',
        howToVerify: 'Verify every expression has an authentic source or standard dictionary citation.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Compare Literal, Idiomatic & Cultural Renderings',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'For each item, tabulate (a) Word-for-Word Gloss, (b) Natural Target-Language Idiom Equivalent, and (c) Loss/Gain Assessment.',
        whyItMatters: 'Makes hidden grammatical, honorific, and cultural losses visible systematically.',
        howToComplete: 'Tag primary translation strategy (`Modulation`, `Equivalence`, `Adaptation`, `Calque`, `Borrowing`).',
        expectedOutput: 'Parallel Translation Strategy Matrix.',
        howToVerify: 'Check strategy labels align consistently with standard translation-studies definitions.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Audit Pragmatic & Register Failures',
        toolUsed: 'Google Docs / Microsoft Word / LibreOffice Writer',
        instruction: 'Select the 4 sharpest mismatches (e.g., honorific pronoun shifts `aap/tum/tu` or culturally specific metaphors) for deep linguistic breakdown.',
        whyItMatters: 'Demonstrates grammatical and sociolinguistic depth beyond surface vocabulary lists.',
        howToComplete: 'Explain morphosyntactic and cultural context clearly for readers unfamiliar with the source language.',
        expectedOutput: '4 Deep Case-Analysis Paragraphs.',
        howToVerify: 'Confirm glosses accurately reflect word order and grammatical markers.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Compile Linguistics & Translation Report',
        toolUsed: 'Google Scholar + Zotero + Google Docs',
        instruction: 'Ground your study in 3–4 translation-theory references (Nida, Venuti, or Indian translation scholars) and synthesize patterns across the 15-item corpus.',
        whyItMatters: 'Elevates bilingual curiosity into structured comparative linguistics.',
        howToComplete: 'Include quantitative summary of which strategies occurred most across domains.',
        expectedOutput: 'Bilingual Translation & Cultural Register Study.',
        howToVerify: 'Verify all references and transliterations remain consistent.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: '15-Item Bilingual Corpus',
        tasksSummary: 'Curate and transliterate 15 authentic expressions with citations.',
        expectedOutput: 'Annotated Source Corpus.',
        verificationCheck: 'Zero invented idioms; sources cited.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Strategy Matrix & Pragmatic Breakdown',
        tasksSummary: 'Compare gloss vs. cultural equivalence and code translation strategies.',
        expectedOutput: 'Parallel Translation Matrix.',
        verificationCheck: 'Consistent strategy taxonomy across all 15 rows.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Scholarly Grounding & Final Essay',
        tasksSummary: 'Integrate Google Scholar / Zotero linguistics theory and write final paper.',
        expectedOutput: 'Complete Applied Linguistics & Translation Study.',
        verificationCheck: 'Clear linguistic notation and cultural context.'
      }
    ],
    deliverables: [
      '15-Item Annotated Bilingual Parallel Corpus Workbook',
      'Translation Strategy & Pragmatic Loss Matrix',
      'Comparative Linguistics & Translation Analysis Paper'
    ],
    evaluationChecklist: [
      { id: 'art_lit_3_c1', criterion: 'Corpus Authenticity', weightLabel: '25%', checkDetail: 'All 15 source expressions carry accurate script, transliteration, and provenance.' },
      { id: 'art_lit_3_c2', criterion: 'Translation-Theory Precision', weightLabel: '30%', checkDetail: 'Applies equivalence/adaptation concepts accurately across items.' },
      { id: 'art_lit_3_c3', criterion: 'Sociolinguistic Depth', weightLabel: '25%', checkDetail: 'Explains honorifics, register, and cultural metaphors insightfully.' },
      { id: 'art_lit_3_c4', criterion: 'Academic Citations', weightLabel: '20%', checkDetail: 'Cites translation-studies scholarship and dictionaries cleanly.' }
    ],
    presentationAndPortfolioGuidance: [
      'Present one vivid "Literal vs. Cultural Equivalent" pair visually to show how meaning breaks when cultural context is stripped.',
      'Excellent portfolio piece for Localization, Publishing, Editing, and MA Linguistics/Literature.'
    ],
    advancedExtension:
      'Evaluate how two public-domain translations of a classic poem from different decades handled the same cultural metaphor.',
    reportApplicable: true,
    skillsPracticed: ['Parallel Corpus Design', 'Translation Equivalence', 'Sociolinguistic Analysis', 'Bilingual Documentation'],
    techStack: ['Google Docs / Word', 'LibreOffice Calc', 'Google Scholar', 'Zotero'],
    expectedOutput: 'An annotated 15-item bilingual parallel corpus and translation-equivalence research study.',
    aiIntegrationNote: 'Do NOT outsource idiomatic translations to AI—compare human cultural judgment and cite authentic dictionaries directly.'
  }),

  createProject({
    id: 'art_lit_4',
    title: 'Postgraduate Literary Historiography & Critical Reception Research Paper',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Literature, Languages & Humanities Research',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'Postgraduate Literary & Archival Research Capstone',
    estimatedDuration: '4–5 Weeks',
    projectOverview:
      'A postgraduate MA English / Comparative Literature / Humanities capstone tracing how scholarly and public critical reception of a canonical, regional, or post-colonial literary work evolved across three historical decades.',
    problemStatement:
      'Literary texts do not stay fixed in meaning; critics in the 1960s often read a novel purely for moral realism, whereas 1990s and 2020s scholars re-read the exact same work through gender, ecological, or post-colonial lenses. Trace and critique the shifting scholarly reception of one major public-domain or canonical text across at least three decades using peer-reviewed criticism.',
    fieldRelevance:
      'Mirrors MA dissertation methodology, historiography of criticism, and academic publishing standards.',
    learningOutcomes: [
      'Trace critical reception shifts chronologically across at least 10 scholarly articles/reviews spanning 30+ years.',
      'Analyze how historical/theoretical frameworks (Formalism, Post-Colonialism, Ecocriticism, Feminist Theory) reframe identical passages.',
      'Craft an original 3,000-word postgraduate research paper with rigorous Zotero-managed bibliography.'
    ],
    prerequisites: ['Undergraduate literary theory familiarity', 'Academic essay writing'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.semantic_scholar,
      VERIFIED_TOOLS.zotero,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Select one major literary text alongside 10–12 verifiable critical essays, book chapters, or historical reviews indexed in Google Scholar, Semantic Scholar, or open university library archives.',
    safetyAndEthicsNote:
      'Scholarly honesty rule: Distinguish clearly between primary text quotes, each critic’s actual argument, and your meta-critical synthesis; verify every publication year and page number.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select Primary Text & Map 3 Reception Eras',
        toolUsed: 'Google Scholar + Semantic Scholar',
        instruction: 'Choose one major text and locate 3–4 scholarly reviews or articles from each of 3 distinct eras (e.g., Early/Mid-20th c., 1980s–90s, 2010s–present).',
        whyItMatters: 'Longitudinal sourcing ensures you capture genuine historical shifts rather than a single modern consensus.',
        howToComplete: 'Verify exact publication years and journal titles inside Zotero.',
        expectedOutput: 'Chronological 10–12 Source Reception Dossier.',
        howToVerify: 'Confirm all 3 eras have at least 3 verified scholarly sources each.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Anchor Reception Shifts to Specific Textual Passages',
        toolUsed: 'Google Docs / Microsoft Word',
        instruction: 'Select 3 pivotal scenes/passages in the primary work and chart how critics from each era interpreted those same passages differently.',
        whyItMatters: 'Anchors theoretical abstractions directly to primary textual evidence.',
        howToComplete: 'Build a Passage × Era Critical Interpretation Grid.',
        expectedOutput: 'Passage-Anchored Reception Comparison Grid.',
        howToVerify: 'Check that each critic’s position is paraphrased accurately without caricaturing older scholarship.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Evaluate Blind Spots & Formulate Meta-Critical Thesis',
        toolUsed: 'Google Docs / Zotero',
        instruction: 'Identify what modern theories illuminated—and what earlier formal/historical insights contemporary critics sometimes overlook.',
        whyItMatters: 'Demonstrates mature postgraduate critical balance rather than dismissive presentism.',
        howToComplete: 'Draft a clear meta-critical thesis organizing your 3,000-word paper.',
        expectedOutput: 'Annotated Outline & Meta-Critical Thesis.',
        howToVerify: 'Verify thesis links historical context, theoretical lens, and textual evidence.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write & Proof 3,000-Word Postgraduate Research Paper',
        toolUsed: 'Google Docs / Word + Zotero',
        instruction: 'Complete the full paper with abstract, reception historiography sections, textual close-readings, limitations, and MLA/Chicago bibliography.',
        whyItMatters: 'Produces a conference- or PhD-application-ready humanities writing sample.',
        howToComplete: 'Run a complete citation cross-audit using Zotero.',
        expectedOutput: 'Postgraduate Reception-Historiography Capstone Paper.',
        howToVerify: 'Confirm 100% of quoted critics and primary excerpts match source records.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: '3-Era Critical Bibliography',
        tasksSummary: 'Screen and verify 10–12 scholarly sources across 3 decades in Zotero.',
        expectedOutput: 'Verified Zotero reception dossier.',
        verificationCheck: 'All 3 eras represented with real verified papers.'
      },
      {
        timeframe: 'Week 2–3',
        milestoneTitle: 'Passage-Anchored Grid & First Draft',
        tasksSummary: 'Map critical shifts onto 3 primary passages and draft paper body.',
        expectedOutput: 'Reception Grid + 2,500–3,000 word draft.',
        verificationCheck: 'Each theoretical lens tied to exact primary quotes.'
      },
      {
        timeframe: 'Week 4–5',
        milestoneTitle: 'Revision, Balance Audit & Final Paper',
        tasksSummary: 'Refine meta-critical thesis, limitations, and MLA/Chicago bibliography.',
        expectedOutput: 'Publication-standard Postgraduate Paper.',
        verificationCheck: 'Zero broken citations or unattributed paraphrases.'
      }
    ],
    deliverables: [
      'Chronological 3-Era Reception Bibliography (Zotero-verified)',
      'Passage × Era Critical Interpretation Matrix',
      '3,000-Word Postgraduate Literary Historiography Paper'
    ],
    evaluationChecklist: [
      { id: 'art_lit_4_c1', criterion: 'Historical Breadth', weightLabel: '25%', checkDetail: 'Traces genuine critical shifts across at least 3 distinct eras.' },
      { id: 'art_lit_4_c2', criterion: 'Textual Grounding', weightLabel: '25%', checkDetail: 'Connects critical theory directly to specific primary passages.' },
      { id: 'art_lit_4_c3', criterion: 'Meta-Critical Nuance', weightLabel: '30%', checkDetail: 'Evaluates strengths and blind spots of each critical school fairly.' },
      { id: 'art_lit_4_c4', criterion: 'Citation & Prose Rigor', weightLabel: '20%', checkDetail: 'Clean academic prose and zero bibliographic discrepancies.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one 3-column timeline chart illustrating how a single passage’s critical meaning shifted across 1960s -> 1990s -> 2020s.',
      'Strong academic writing sample for MA thesis defense, PhD applications, and editorial fellowships.'
    ],
    advancedExtension:
      'Add a brief reception comparison examining how translation or stage/film adaptation shifted popular interpretation alongside academic criticism.',
    reportApplicable: true,
    skillsPracticed: ['Literary Historiography', 'Critical Theory Synthesis', 'Archival Scholarly Search', 'Postgraduate Academic Writing'],
    techStack: ['Google Scholar', 'Semantic Scholar', 'Zotero', 'Google Docs / Word'],
    expectedOutput: 'A 3-era critical reception matrix and 3,000-word postgraduate literary research paper.',
    aiIntegrationNote: 'NEVER rely on AI to summarize critical articles or generate theoretical citations—read primary criticism directly.'
  }),

  // ===========================================================================
  // STREAM 6 (ADDITIVE IN EXISTING SPECIALIZATION): Education & Learning Design (+2 -> 4 total)
  // ===========================================================================
  createProject({
    id: 'art_edu_3',
    title: 'Differentiated 45-Minute Lesson Plan, Active-Learning Activity & Micro-Teaching Rubric (B.Ed.)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Education & Learning Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate'],
    level: 'Intermediate',
    projectFormat: 'Teaching Methods & Classroom Lesson Design Pack',
    estimatedDuration: '2–3 Weeks',
    projectOverview:
      'Hands-on pedagogy project for B.Ed., BA Education, and Teaching aspirants. Students convert a passive lecture topic into an inclusive 45-minute differentiated lesson plan featuring a concrete hook, visual scaffold, tiered practice tasks, 5-minute exit ticket, and a structured micro-teaching observation rubric.',
    problemStatement:
      'Mixed-ability classrooms often lose struggling learners when lessons rely on unbroken chalk-and-talk lecturing, while faster learners disengage without extension depth. Design a practical 45-minute differentiated lesson package—complete with teaching aids and a 3-tier activity sheet—for one core syllabus concept.',
    fieldRelevance:
      'Directly mirrors B.Ed. micro-teaching practicums, lesson-planning assessments, and school teaching demonstration interviews.',
    targetUsers: [
      'B.Ed. and BA Education undergraduates preparing micro-teaching portfolios',
      'Teaching mentors and school hiring panels evaluating classroom clarity and scaffolding'
    ],
    objectives: [
      'Structure a timed 45-minute lesson flow (`Hook 5m -> Concept Model 12m -> Guided Pair Work 15m -> Tiered Practice 8m -> Exit Ticket 5m`)',
      'Create 3 differentiated activity tiers (Foundation Scaffold, Core Mastery, Stretch Application) for the same learning objective',
      'Design a clear visual teaching aid / slide deck and a 3-question diagnostic exit ticket',
      'Test pacing and clarity via a 10-minute peer micro-teaching rehearsal using an observation rubric'
    ],
    requirements: [
      'Lesson Plan & Tiered Worksheet in Google Docs / Word',
      'Visual Teaching Aid in Canva / Google Slides / PowerPoint',
      'Peer micro-teaching rehearsal conducted strictly with consenting adult peers (no minors’ data)'
    ],
    scopeBoundary: {
      inScope: [
        'Complete 45-minute differentiated lesson plan + 3-tier worksheet + 5-slide visual teaching aid + exit ticket',
        '10-minute adult peer micro-teaching run and reflection revision log'
      ],
      outOfScope: [
        'Recording school minors or publishing real classroom student assessment marks',
        'Trying to cover an entire textbook chapter in 45 minutes'
      ]
    },
    learningOutcomes: [
      'Apply Universal Design & Zone of Proximal Development scaffolding to mixed-readiness classrooms.',
      'Align timed classroom transitions cleanly with a single measurable learning objective.',
      'Evaluate teaching delivery objectively using a structured micro-teaching rubric.'
    ],
    prerequisites: ['Mastery of one school/college subject topic', 'Basic instructional sequencing'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.slides_powerpoint,
      VERIFIED_TOOLS.canva,
      VERIFIED_TOOLS.google_scholar
    ],
    dataAndSourcesGuidance:
      'Anchor topic scope to an official public syllabus (NCERT / SCERT / undergraduate syllabus PDF) and ground teaching strategy choices in 2–3 pedagogy papers from Google Scholar.',
    safetyAndEthicsNote:
      'Rehearse micro-teaching strictly with consenting adult classmates or educators—never film minors or collect school student identifiers.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Lock Single Learning Objective & 45-Minute Pacing Map',
        toolUsed: 'Google Docs / Microsoft Word',
        instruction: 'Pick one focused topic, define 1 measurable learning objective ("Students will be able to..."), and budget every minute of a 45-minute session.',
        whyItMatters: 'Overstuffed lesson plans rush practice time and leave learners confused.',
        howToComplete: 'Allocate at least 45% of class time to active student thinking rather than teacher talk.',
        expectedOutput: 'Minute-by-Minute 45-Min Lesson Blueprint.',
        howToVerify: 'Sum all time blocks to confirm they strictly equal 45 minutes including buffer.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build 3-Tier Differentiated Worksheet & Visual Aid',
        toolUsed: 'Canva + Google Slides / PowerPoint',
        instruction: 'Design a 5-slide visual aid using diagrams/worked steps, plus 3 practice tiers (Tier A: guided step prompts; Tier B: standard; Tier C: real-world transfer).',
        whyItMatters: 'Gives every student an entry point without watering down core expectations.',
        howToComplete: 'Ensure font sizes (≥20pt on slides) and contrast stay readable from the back of a room.',
        expectedOutput: '5-Slide Visual Teaching Deck + 3-Tier Practice Sheet + Exit Ticket.',
        howToVerify: 'Verify Tier A scaffolds the exact skill tested by the Exit Ticket.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design Micro-Teaching Rubric & Rehearse 10-Min Segment',
        toolUsed: 'Google Docs / Word',
        instruction: 'Create a 6-criterion observation rubric (clarity, board/slide pacing, check-for-understanding questions, wait time) and deliver a 10-minute segment to consenting adult peers.',
        whyItMatters: 'Live rehearsal immediately exposes rushed explanations and confusing instructions.',
        howToComplete: 'Collect anonymous rubric scores and verbal feedback from 2–3 consenting peers.',
        expectedOutput: 'Completed Observation Rubric + Peer Clarity Feedback.',
        howToVerify: 'Confirm zero private student data appears in rehearsal notes.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Refine Lesson Plan & Write Pedagogy Rationale',
        toolUsed: 'Google Scholar + Google Docs',
        instruction: 'Document 2 concrete revisions from your rehearsal and cite 2–3 active-learning / scaffolding studies supporting your design choices.',
        whyItMatters: 'Demonstrates reflective teaching practice valued by B.Ed. faculty and schools.',
        howToComplete: 'Attach before/after pacing or slide refinements.',
        expectedOutput: 'Final Differentiated Lesson Package & Reflective Pedagogy Report.',
        howToVerify: 'Confirm revisions map directly to observed rehearsal feedback.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Lesson Blueprint & Tiered Materials',
        tasksSummary: 'Complete 45-minute pacing map, visual deck, and 3-tier activity sheet.',
        expectedOutput: 'Draft lesson pack + slides.',
        verificationCheck: 'Pacing sums to 45m; >45% active learner time.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Adult Peer Micro-Teaching & Rubric Check',
        tasksSummary: 'Rehearse 10-minute core modeling segment and gather peer rubric notes.',
        expectedOutput: 'Completed micro-teaching observation log.',
        verificationCheck: 'Consenting adult peers only; zero minors involved.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Iteration & Pedagogy Report',
        tasksSummary: 'Revise materials and integrate Google Scholar pedagogy citations.',
        expectedOutput: 'Submission-ready B.Ed. Teaching Portfolio Pack.',
        verificationCheck: 'Shows concrete post-rehearsal improvement.'
      }
    ],
    deliverables: [
      'Timed 45-Minute Differentiated Lesson Plan & 3-Tier Practice Worksheet',
      'Visual Teaching Aid Deck (5 readable slides) + 5-Min Diagnostic Exit Ticket',
      'Micro-Teaching Observation Rubric & Reflective Revision Report'
    ],
    evaluationChecklist: [
      { id: 'art_edu_3_c1', criterion: 'Constructive Alignment & Pacing', weightLabel: '25%', checkDetail: 'Objective, visual modeling, tiered task, and exit ticket align tightly within 45 min.' },
      { id: 'art_edu_3_c2', criterion: 'Meaningful Differentiation', weightLabel: '30%', checkDetail: 'Tiered scaffolds adjust support thoughtfully without busywork.' },
      { id: 'art_edu_3_c3', criterion: 'Reflective Iteration', weightLabel: '25%', checkDetail: 'Shows measurable lesson improvement after adult peer rehearsal.' },
      { id: 'art_edu_3_c4', criterion: 'Pedagogical Literature Grounding', weightLabel: '20%', checkDetail: 'Cites scaffolding/active-learning research accurately.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your 3-Tier Practice Strip side by side and highlight the exact slide adjustment made after peer micro-teaching.',
      'Ready-to-use teaching demonstration pack for B.Ed. practicums and school interviews.'
    ],
    advancedExtension:
      'Add a teacher answer key noting the top 2 student errors expected in Tier A/B and a 30-second verbal corrective prompt for each.',
    reportApplicable: true,
    skillsPracticed: ['Differentiated Lesson Planning', 'Active-Learning Design', 'Micro-Teaching Delivery', 'Formative Exit Tickets'],
    techStack: ['Google Docs / Word', 'Google Slides / PowerPoint', 'Canva', 'Google Scholar'],
    expectedOutput: 'A complete 45-minute differentiated lesson plan, tiered worksheet, visual deck, and micro-teaching reflection report.',
    aiIntegrationNote: 'Use AI only to brainstorm analogy ideas—design classroom pacing, scaffolds, and micro-teaching reflections yourself.'
  }),

  createProject({
    id: 'art_edu_4',
    title: 'Open Ed-Tech Usability & Universal Design for Learning (UDL) Evaluation Study',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Education & Learning Design',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Ed-Tech Accessibility & Learning Evaluation Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Evaluates how accessible and pedagogically clear public online learning resources (e.g., an open DIKSHA chapter, NPTEL video unit, or Khan Academy module) really are for diverse learners using Universal Design for Learning (UDL) checkpoints and an anonymous adult peer usability survey.',
    problemStatement:
      'Free digital education portals expand access, yet many modules suffer from dense uncaptioned video lectures, tiny mobile text, missing worked examples, or passive quizzes. Audit one open educational module systematically against UDL guidelines and gather anonymous adult-learner comprehension feedback.',
    fieldRelevance:
      'Connects Education, Instructional Design, Ed-Tech Product Research, and Accessibility Auditing.',
    learningOutcomes: [
      'Apply the 3 CAST Universal Design for Learning pillars (Engagement, Representation, Action & Expression) via a scored rubric.',
      'Design a privacy-safe anonymous learner usability survey in Google Forms / Microsoft Forms.',
      'Synthesize accessibility & pedagogical friction into a low-cost redesign prototype or checklist.'
    ],
    prerequisites: ['Familiarity with online learning portals', 'Descriptive spreadsheet percentages'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_docs_writer,
      VERIFIED_TOOLS.zotero
    ],
    dataAndSourcesGuidance:
      'Audit strictly public open-access learning pages (DIKSHA, NPTEL, NCERT e-textbooks, or Khan Academy) plus an optional anonymous survey of 12–20 consenting adult peers trying one 10-minute lesson unit.',
    safetyAndEthicsNote:
      'Constructive educational audit only—disable email/name collection in Google/Microsoft Forms, never survey minors, and never scrape or bypass paywalled portals.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Build 15-Point UDL & Accessibility Audit Rubric',
        toolUsed: 'LibreOffice Calc + Google Docs',
        instruction: 'Translate UDL guidelines into 15 observable checkpoints (captions/transcripts, mobile legibility, worked examples, language clarity, self-check hints).',
        whyItMatters: 'Prevents vague personal opinions ("I liked it") by anchoring review in explicit accessibility criteria.',
        howToComplete: 'Score each criterion 0/1/2 with concrete screenshot evidence notes.',
        expectedOutput: '15-Point UDL Rubric & Scored Module Audit.',
        howToVerify: 'Verify every score links to an observable feature inside the open learning unit.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Run Anonymous Adult-Learner Usability Survey',
        toolUsed: 'Google Forms / Microsoft Forms (Anonymous Survey Mode)',
        instruction: 'Ask 12–20 consenting adult peers (or simulate a clearly labeled 15-row pilot) to explore the 10-minute unit and rate clarity, cognitive load, and mobile comfort anonymously.',
        whyItMatters: 'Real learner stumbling points often expose jargon instructors overlook.',
        howToComplete: 'Disable email collection and ask 1 open-ended "Which moment felt most confusing?" prompt.',
        expectedOutput: 'Anonymous Usability Survey Tally in Calc.',
        howToVerify: 'Verify zero personal identifiers appear in exported CSV.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Cross-Compare UDL Gaps vs. Learner Friction',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Tabulate survey clarity scores alongside your UDL checklist gaps to pinpoint top 3 high-impact fixes (e.g., adding glossary callouts or worked step hints).',
        whyItMatters: 'Connects expert rubric inspection with actual learner experience.',
        howToComplete: 'Plot grouped bar chart of average ratings across Clarity, Pace, and Accessibility.',
        expectedOutput: 'UDL vs. Learner Friction Summary Chart.',
        howToVerify: 'Show sample size `n` transparently on every chart.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Ed-Tech Evaluation & Redesign Brief',
        toolUsed: 'Google Docs + Zotero',
        instruction: 'Draft an evaluation report pairing UDL citations with 3 concrete, low-cost module improvements (e.g., bilingual key-term box, mobile summary card).',
        whyItMatters: 'Produces actionable product/curriculum recommendations rather than purely negative critique.',
        howToComplete: 'Cite CAST UDL guidelines and multimedia-learning principles (Mayer) accurately.',
        expectedOutput: 'Complete Ed-Tech UDL Evaluation Report.',
        howToVerify: 'Confirm constructive, non-defamatory tone and honest sample limitations.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'UDL Rubric & Expert Inspection',
        tasksSummary: 'Build 15-point rubric and audit chosen open learning module.',
        expectedOutput: 'Scored UDL Audit Matrix.',
        verificationCheck: 'Scores backed by concrete feature observations.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Anonymous Survey & Calc Charts',
        tasksSummary: 'Collect anonymous adult learner feedback and visualize friction points.',
        expectedOutput: 'Cleaned survey workbook & charts.',
        verificationCheck: 'Zero PII; sample size clearly reported.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Redesign Brief & Final Report',
        tasksSummary: 'Synthesize UDL literature and draft low-cost redesign recommendations.',
        expectedOutput: 'Submission-ready Ed-Tech Evaluation Study.',
        verificationCheck: 'Cites UDL & cognitive-load principles cleanly.'
      }
    ],
    deliverables: [
      '15-Point UDL & Accessibility Audit Scorecard',
      'Anonymous Learner Usability Survey Workbook & Charts',
      'Ed-Tech Module Evaluation & Redesign Report'
    ],
    evaluationChecklist: [
      { id: 'art_edu_4_c1', criterion: 'UDL Rubric Precision', weightLabel: '25%', checkDetail: 'Covers Representation, Engagement, and Accessibility with concrete evidence.' },
      { id: 'art_edu_4_c2', criterion: 'Ethical Anonymous Survey', weightLabel: '25%', checkDetail: 'Consenting adult peers only, zero PII, honest reporting of `n`.' },
      { id: 'art_edu_4_c3', criterion: 'Actionable Redesign', weightLabel: '30%', checkDetail: 'Proposes specific, feasible module upgrades tied directly to gaps.' },
      { id: 'art_edu_4_c4', criterion: 'Theory & Citation Hygiene', weightLabel: '20%', checkDetail: 'References UDL and multimedia-learning research accurately.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show one Annotated Module Screenshot highlighting the 2 UDL friction points and your proposed 1-minute fix.',
      'Valuable portfolio sample for Education, Ed-Tech Product Management, and Learning Experience Design.'
    ],
    advancedExtension:
      'Build a 1-page Canva/Figma "Companion Accessibility Aid" (glossary + visual recap) addressing the #1 learner confusion point.',
    reportApplicable: true,
    skillsPracticed: ['Universal Design for Learning (UDL)', 'Ed-Tech Usability Evaluation', 'Anonymous Survey Analysis', 'Accessibility Auditing'],
    techStack: ['Google / Microsoft Forms', 'LibreOffice Calc', 'Google Docs', 'Zotero'],
    expectedOutput: 'A 15-point UDL module audit, anonymous usability survey analysis, and constructive redesign report.',
    aiIntegrationNote: 'Use AI only to check survey wording for bias—perform UDL scoring and usability synthesis yourself.'
  }),

  // ===========================================================================
  // STREAM 6 (ADDITIVE IN EXISTING SPECIALIZATIONS): Political Science, Human Geography & Sociology/Social Work
  // ===========================================================================
  createProject({
    id: 'art_eco_5',
    title: 'Local Civic Governance & Citizen Charter Service-Delivery Audit (Political Science & Public Policy)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Political Science & Public Governance Case Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Designed specifically for BA/MA Political Science, Public Administration, and International Relations students. Evaluates how clearly a municipal body or state department publishes its Citizen Charter, service turnaround timelines, and public grievance escalation mechanisms.',
    problemStatement:
      'Democratic accountability at the local level depends on whether ordinary citizens can actually discover service deadlines (e.g., birth/income certificates, streetlight repair, water connection), fee schedules, and appellate officers without paying intermediaries. Audit the published Citizen Charters and public service portals of two municipalities or state service portals using a transparent governance benchmark.',
    fieldRelevance:
      'Connects Political Science and Public Administration theory (administrative accountability, e-governance transparency, citizen rights) to real institutional evaluation.',
    targetUsers: [
      'BA/MA Political Science and Public Administration students building governance case portfolios',
      'Civic policy learners examining last-mile administrative transparency'
    ],
    objectives: [
      'Compare two published Citizen Charters / public e-governance portals across 12 transparency & accessibility criteria',
      'Track promised Service Level Agreements (SLAs), required documents, fee clarity, and escalation tiers',
      'Evaluate public grievance/RTI disclosure visibility objectively using primary government documents',
      'Draft balanced institutional reform recommendations grounded in administrative feasibility'
    ],
    requirements: [
      'Official published Citizen Charters & public government service portals (`data.gov.in` / state portals)',
      'Structured Audit Matrix in LibreOffice Calc / Google Sheets',
      'Policy & Governance Analysis Report in Google Docs / Word with Zotero citations'
    ],
    scopeBoundary: {
      inScope: [
        'Comparative documentary audit of 2 public civic charters/portals across 4–5 everyday citizen services',
        '12-Criterion Transparency & Grievance Clarity Scorecard + Governance Policy Brief'
      ],
      outOfScope: [
        'Filing frivolous RTI requests, naming individual clerks/officials, or partisan political commentary',
        'Automated scraping of government websites'
      ]
    },
    learningOutcomes: [
      'Analyze formal vs. practical accessibility in local public administration.',
      'Evaluate administrative escalation pathways (First Appellate Authority, timeline guarantees, fee transparency).',
      'Write balanced, non-partisan public policy evaluations citing primary charters and governance literature.'
    ],
    prerequisites: ['Basic Indian Polity / Public Administration concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_scholar,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Inspect publicly published official Municipal/State Citizen Charters, DARPG public Right-to-Services summaries, and `data.gov.in` governance datasets directly in a browser.',
    safetyAndEthicsNote:
      'Objective institutional analysis only—cite official charter documents by publication year, avoid partisan framing, and never publish private citizens’ grievance records.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select 2 Public Civic Portals & 5 Core Services',
        toolUsed: 'Official Public Portals (`data.gov.in` / State Portals)',
        instruction: 'Choose 2 municipalities or state e-district portals and locate official published timelines/rules for 5 everyday civic services.',
        whyItMatters: 'Comparative pairing reveals best practices already working in peer jurisdictions.',
        howToComplete: 'Save exact official PDF links and publication dates for audit traceability.',
        expectedOutput: 'Primary Charter Source Dossier.',
        howToVerify: 'Confirm all documents come from official `.gov.in` / `.nic.in` or municipal portals.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Score 12 Governance Transparency Criteria',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Build a structured scorecard covering Regional Language Availability, Exact SLA Days, Document Checklist Clarity, Statutory Fee Visibility, Online Status Tracking, and Appellate Officer Contact.',
        whyItMatters: 'Measures practical usability for ordinary citizens rather than judging solely by policy titles.',
        howToComplete: 'Score each criterion transparently (`0 = Absent`, `1 = Partial/Buried`, `2 = Clear & Current`) with notes.',
        expectedOutput: '12-Criterion Civic Transparency Matrix.',
        howToVerify: 'Ensure every score cites an exact page or portal section.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Analyze Escalation & Accountability Gaps',
        toolUsed: 'Google Docs / Word',
        instruction: 'Evaluate what happens when an SLA deadline is missed—examining whether citizen charters specify clear appellate tiers and automatic escalation.',
        whyItMatters: 'Rights without enforceable escalation timelines often remain symbolic on paper.',
        howToComplete: 'Compare both portals’ Right-to-Services / grievance redressal provisions.',
        expectedOutput: 'Accountability & Escalation Comparison Memo.',
        howToVerify: 'Distinguish statutory legal guarantees from voluntary charter guidelines accurately.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Governance Policy Brief with Citations',
        toolUsed: 'Google Scholar + Google Docs',
        instruction: 'Connect your audit to 3–4 public-administration studies (e.g., 2nd ARC Citizen-Centric Administration reports / Google Scholar governance papers) and propose 3 feasible upgrades.',
        whyItMatters: 'Bridges empirical observation with constitutional and administrative reform frameworks.',
        howToComplete: 'Keep tone neutral, constructive, and evidence-backed.',
        expectedOutput: 'Complete Political Science & Public Governance Policy Brief.',
        howToVerify: 'Confirm all citations and SLA numbers reconcile accurately.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Charter Collection & Services Mapping',
        tasksSummary: 'Collect official Citizen Charters/portals for 2 jurisdictions.',
        expectedOutput: 'Verified primary portal source log.',
        verificationCheck: 'Official `.gov.in` sources verified.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: '12-Point Transparency Scoring',
        tasksSummary: 'Score 5 core civic services and escalation tiers in Calc.',
        expectedOutput: 'Comparative Governance Scorecard.',
        verificationCheck: 'Scores backed by exact section notes.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: '2nd ARC Grounding & Policy Brief',
        tasksSummary: 'Integrate scholarly/ARC literature and finalize recommendations.',
        expectedOutput: 'Submission-ready Public Governance Study.',
        verificationCheck: 'Non-partisan, constructive policy tone.'
      }
    ],
    deliverables: [
      '12-Criterion Citizen Charter Transparency Scorecard Workbook',
      'Service-Timeline & Grievance Escalation Comparison Table',
      'Political Science & Public Governance Policy Brief'
    ],
    evaluationChecklist: [
      { id: 'art_eco_5_c1', criterion: 'Primary Official Sources', weightLabel: '25%', checkDetail: 'Uses verified official government charters/portals with exact dates.' },
      { id: 'art_eco_5_c2', criterion: 'Rubric Consistency', weightLabel: '30%', checkDetail: 'Applies identical 12 criteria fairly across both civic bodies.' },
      { id: 'art_eco_5_c3', criterion: 'Accountability Depth', weightLabel: '25%', checkDetail: 'Examines SLA enforcement and appellate redressal—not website aesthetics alone.' },
      { id: 'art_eco_5_c4', criterion: 'Policy & Literature Grounding', weightLabel: '20%', checkDetail: 'Cites ARC/public administration literature and keeps tone strictly neutral.' }
    ],
    presentationAndPortfolioGuidance: [
      'Highlight a side-by-side comparison grid showing Citizen A vs. Citizen B journey to find SLA days and appellate officers.',
      'Great portfolio piece for Political Science, Public Policy, UPSC/State PCS prep, and Civic Tech.'
    ],
    advancedExtension:
      'Evaluate mobile-browser readability and regional-language translation completeness across the two civic portals.',
    reportApplicable: true,
    skillsPracticed: ['Citizen Charter Auditing', 'Comparative Public Administration', 'E-Governance Evaluation', 'Policy Writing'],
    techStack: ['Official Civic Portals', 'LibreOffice Calc', 'Google Scholar', 'Google Docs'],
    expectedOutput: 'A comparative 12-point civic transparency scorecard and Political Science public-governance policy brief.',
    aiIntegrationNote: 'Use AI only to polish concise policy prose—inspect every official charter timeline and fee rule directly yourself.'
  }),

  createProject({
    id: 'art_eco_6',
    title: 'Neighborhood Public-Space, Library & Transit Access Equity Map (Human Geography)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Economics, Public Policy & History',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Human Geography & Urban Spatial Equity Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Designed for BA/MA Geography, Urban Studies, and Public Policy learners. Uses QGIS or Google Earth alongside open city ward maps/Census summaries to measure physical walking-distance access to public amenities (public parks, bus stops, or libraries) across contrasting neighborhoods.',
    problemStatement:
      'Citywide averages ("20 public parks in the city") conceal sharp spatial inequality when amenities cluster in two affluent wards while peripheral wards face >2 km walks without safe transit links. Map amenity distribution and 500m / 1,000m walking-radius coverage across 4–6 sample city wards using QGIS or Google Earth.',
    fieldRelevance:
      'Applies core Human & Urban Geography methods—spatial equity, service-catchment buffers, and cartographic visualization—without paid GIS licenses.',
    learningOutcomes: [
      'Plot public civic amenity points (bus hubs, public parks, libraries/clinics) accurately in Google Earth / QGIS.',
      'Construct 500m and 1,000m catchment buffers across contrasting central vs. peripheral wards.',
      'Quantify spatial access gaps in a ward comparison table and produce a clear urban-equity map brief.'
    ],
    prerequisites: ['Basic Geography map scale & urban concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.qgis_google_earth,
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Use open municipal ward directories, OpenStreetMap public amenity pins, Census ward area figures (`data.gov.in`), and Google Earth / QGIS measurement tools.',
    safetyAndEthicsNote:
      'Public urban infrastructure mapping only—never tag private homes, schools with minor routines, or sensitive security installations.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Select 4–6 Contrasting Wards & Plot Public Amenities',
        toolUsed: 'QGIS / Google Earth',
        instruction: 'Outline 4–6 wards (mixing older core and newer peripheral zones) and drop verified pins for public parks, libraries, or transit stops.',
        whyItMatters: 'Stratified ward sampling reveals spatial disparities masked by citywide totals.',
        howToComplete: 'Verify each pin against public civic listings or visible OpenStreetMap/street signs.',
        expectedOutput: 'Ward Boundary & Public Amenity KML/GeoJSON layer.',
        howToVerify: 'Confirm coordinates fall accurately inside the chosen ward boundaries.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Measure 500m & 1,000m Access Radii',
        toolUsed: 'QGIS / Google Earth',
        instruction: 'Generate 500m (~6-min walk) and 1,000m circles around each amenity and estimate share of residential blocks outside 1,000m coverage.',
        whyItMatters: 'Distance friction sharply reduces usage by elderly residents, students, and non-car households.',
        howToComplete: 'Record ward area (`km²`), amenity count per `km²`, and rough uncovered residential share in Google Sheets.',
        expectedOutput: 'Ward Amenity Density & Walk-Radius Table.',
        howToVerify: 'Note transparently that straight-line buffer radius underestimates real street-network walking distance.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Pair Spatial Metrics with Public Ward Population',
        toolUsed: 'Open Gov Data (`data.gov.in`) + Google Sheets',
        instruction: 'Normalize amenity counts per 10,000 ward residents using public Census/municipal figures so dense wards aren’t misread.',
        whyItMatters: 'One small park in a 60,000-resident ward faces far higher crowding than one in a 10,000-resident ward.',
        howToComplete: 'Plot amenity-per-capita vs. uncovered area scatter/bar charts.',
        expectedOutput: 'Per-Capita Spatial Equity Chart.',
        howToVerify: 'Cite exact Census/municipal year for ward population numbers.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Deliver Cartographic Plate & Urban Policy Brief',
        toolUsed: 'QGIS / Google Docs',
        instruction: 'Export a crisp buffer map (with legend, scale bar, north arrow) and write a Human Geography policy brief proposing micro-park/feeder-bus priorities.',
        whyItMatters: 'Connects GIS visual evidence directly to feasible municipal planning choices.',
        howToComplete: 'Discuss data caveats (informal green spaces or unmapped private facilities).',
        expectedOutput: 'Urban Spatial Equity Map Plate & Policy Report.',
        howToVerify: 'Confirm map scale, legend, and source credits are complete.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Ward Boundaries & Amenity Pins',
        tasksSummary: 'Define 4–6 contrasting wards and verify public amenity coordinates.',
        expectedOutput: 'Annotated KML/GeoJSON layer.',
        verificationCheck: 'Pins verified against open public maps.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Buffer Radii & Per-Capita Math',
        tasksSummary: 'Compute 500m/1km coverage gaps and per-10,000 resident metrics.',
        expectedOutput: 'Spatial Equity Workbook.',
        verificationCheck: 'Uses consistent `km²` and population denominators.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Map Plate & Geography Report',
        tasksSummary: 'Export complete cartographic layout and urban policy report.',
        expectedOutput: 'Complete Human Geography Spatial Study.',
        verificationCheck: 'Explicitly notes straight-line vs. street-walk limits.'
      }
    ],
    deliverables: [
      'Ward-Level Public Amenity & Catchment Buffer Map Plate',
      'Per-Capita & Spatial Density Comparison Workbook',
      'Human Geography Urban Access Equity Report'
    ],
    evaluationChecklist: [
      { id: 'art_eco_6_c1', criterion: 'Cartographic Completeness', weightLabel: '25%', checkDetail: 'Includes title, north arrow, scale bar, clear legend, and map source.' },
      { id: 'art_eco_6_c2', criterion: 'Per-Capita Normalization', weightLabel: '30%', checkDetail: 'Evaluates both area coverage and population density cleanly.' },
      { id: 'art_eco_6_c3', criterion: 'Methodological Honesty', weightLabel: '25%', checkDetail: 'Acknowledges Euclidean buffer vs. real pedestrian road-crossing barriers.' },
      { id: 'art_eco_6_c4', criterion: 'Practical Urban Synthesis', weightLabel: '20%', checkDetail: 'Recommends feasible micro-interventions for underserved wards.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your 500m/1,000m catchment buffer overlay highlighting "Access Gap Zones" in peripheral wards.',
      'Standout portfolio piece for BA/MA Geography, Urban Planning, and Governance Analytics.'
    ],
    advancedExtension:
      'Trace actual street-network walking distance in Google Maps/OSM for 5 sample residential points to measure how far real walking distance exceeds straight-line radius.',
    reportApplicable: true,
    skillsPracticed: ['Human Geography', 'GIS Catchment Buffers', 'Spatial Equity Analysis', 'Cartographic Presentation'],
    techStack: ['QGIS / Google Earth', 'Open Gov Data', 'Google Sheets', 'Google Docs'],
    expectedOutput: 'A ward-level catchment buffer map plate, per-capita access workbook, and urban geography policy brief.',
    aiIntegrationNote: 'Use AI only to clarify urban-geography terminology—perform all map pin placement and radius measurements directly in QGIS/Google Earth.'
  }),

  createProject({
    id: 'art_psy_5',
    title: 'Community Resource Mapping & Social-Support Access Gap Study (Sociology & Social Work)',
    streamId: 'arts_humanities_law',
    streamLabel: 'Arts, Humanities, Social Sciences & Law',
    specialization: 'Psychology & Social Research',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Sociology & Social Work Field-Directory Study',
    estimatedDuration: '3 Weeks',
    projectOverview:
      'Tailored for BA/MA Sociology and BSW/MSW Social Work students. Builds an ethics-first, public-directory audit of community social-support services (public health clinics, legal aid desks, senior citizen centers, adult literacy/skill centers) across two blocks/wards to uncover information and accessibility barriers.',
    problemStatement:
      'Vulnerable residents frequently miss existing welfare schemes, free legal aid clinics, or community health resources not solely because programs do not exist, but because public directories contain outdated addresses, missing timings, or language/accessibility barriers. Construct a verified public-service resource directory across two neighborhoods and audit accessibility barriers ethically.',
    fieldRelevance:
      'Directly reflects Social Work community-organization practicums (`BSW`/`MSW`) and applied Sociology research without touching sensitive private beneficiary records.',
    targetUsers: [
      'BA/MA Sociology, Anthropology, and BSW/MSW Social Work students building ethical community-research portfolios',
      'Local NGOs or civic volunteers needing verified, plain-language service directories'
    ],
    objectives: [
      'Compile a structured inventory of 15–20 publicly listed civic/social-support centers across 2 wards from official portals',
      'Audit public information completeness (timings, eligibility documents, phone validity, step-free access notes, local-language clarity)',
      'Map structural access barriers using sociological frameworks (informational, linguistic, physical, digital divide)',
      'Produce a clean 1-page Plain-Language Community Referral Guide + Sociological Gap Report'
    ],
    requirements: [
      'Public government/NGO directories (e.g., NALSA/DLSA legal aid listings, municipal clinic lists, `data.gov.in`)',
      'Structured Inventory Workbook in LibreOffice Calc / Google Sheets',
      'Plain-language referral leaflet in Canva / Google Docs + Zotero/Google Scholar sociology references'
    ],
    scopeBoundary: {
      inScope: [
        'Public-directory audit of 15–20 official community support services across 2 wards',
        'Structured Access-Barrier Matrix + Plain-Language Referral Guide + Sociological Field Report'
      ],
      outOfScope: [
        'Interviewing minors, collecting beneficiary personal identities/case histories, or offering clinical/legal representation',
        'Entering restricted shelters or health wards without institutional authorization'
      ]
    },
    learningOutcomes: [
      'Apply ethical, non-extractive social-work research principles using public institutional records.',
      'Analyze multi-dimensional social barriers (digital-only notices excluding offline seniors, missing transit links).',
      'Translate bureaucratic scheme rules into respectful, plain-language community guides.'
    ],
    prerequisites: ['Introductory sociology or social-work ethics concepts'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.canva,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Collect strictly public institutional information from official municipal, state welfare, or District Legal Services Authority (DLSA) portals (plus optional visual street-front signage observation from public roads without photographing individuals).',
    safetyAndEthicsNote:
      'SOCIAL WORK ETHICS: Zero private beneficiary data, zero names/photos of vulnerable individuals, and explicitly label your guide as an educational student directory requiring confirmation of current office hours.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Compile Verified Public Service Directory',
        toolUsed: 'Official Directories (`data.gov.in`) + LibreOffice Calc',
        instruction: 'List 15–20 public/community centers (Primary Health Centers, Free Legal Aid Clinics, Anganwadi/Skill Centers, Ration/Citizen Seva Kendras) across 2 wards.',
        whyItMatters: 'Establishes a unified baseline across fragmented departmental websites.',
        howToComplete: 'Record service category, official address, listed hours, public helpline, and official source URL.',
        expectedOutput: '2-Ward Community Resource Inventory Sheet.',
        howToVerify: 'Confirm every entry originates from an official public listing or published directory.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Audit Informational & Accessibility Friction',
        toolUsed: 'LibreOffice Calc (Spreadsheet)',
        instruction: 'Audit each public listing across 6 access checks: Clear Timings Listed?, Required Documents Stated?, Regional Language Info?, Non-Digital Walk-In Option?, Public Transit Proximity?, Clear Fee/Free Status?.',
        whyItMatters: 'Reveals hidden institutional exclusion even when welfare schemes are technically "free and open."',
        howToComplete: 'Compute % completeness by service category and compare Ward A vs. Ward B.',
        expectedOutput: 'Access-Barrier Frequency Table & Bar Chart.',
        howToVerify: 'Ensure scoring relies strictly on verifiable published information rather than guesswork.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Design 1-Page Plain-Language Community Referral Sheet',
        toolUsed: 'Canva (Free Tier) / Google Docs',
        instruction: 'Distill top verified public resources into a crisp, readable 1-page guide grouped by everyday need ("Need Healthcare / Free Legal Help / Documents") with simple icons and large fonts.',
        whyItMatters: 'Demonstrates practical social-work value—turning fragmented bureaucracy into usable community knowledge.',
        howToComplete: 'Avoid legalistic jargon and include a clear "Sample educational directory—verify hours before visiting" footer.',
        expectedOutput: '1-Page Printable Community Resource Leaflet.',
        howToVerify: 'Check readability, clear typography, and zero outdated unverified phone numbers.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write Sociological Analysis & Ethics Reflection',
        toolUsed: 'Google Docs + Google Scholar',
        instruction: 'Interpret systemic barriers (administrative burden, digital divide, spatial mismatch) using 3–4 sociology/social-work articles and reflect on ethical field boundaries.',
        whyItMatters: 'Connects practical directory building to sociological theory on administrative burden and structural access.',
        howToComplete: 'Cite Google Scholar papers cleanly and state scope limitations.',
        expectedOutput: 'Complete Sociology & Social Work Field Study Report.',
        howToVerify: 'Confirm zero private individual data appears anywhere in the package.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Public Service Inventory',
        tasksSummary: 'Gather 15–20 official community service listings across 2 wards.',
        expectedOutput: 'Verified inventory sheet.',
        verificationCheck: 'All URLs and addresses cross-checked.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Access-Barrier Audit & Referral Leaflet',
        tasksSummary: 'Score 6 access criteria and design plain-language referral guide.',
        expectedOutput: 'Access scorecard + 1-page Canva/Docs guide.',
        verificationCheck: 'Readable layout; zero private beneficiary PII.'
      },
      {
        timeframe: 'Week 3',
        milestoneTitle: 'Sociological Synthesis & Final Report',
        tasksSummary: 'Integrate sociology literature on administrative burden and finalize report.',
        expectedOutput: 'Submission-ready BSW/MSW/Sociology Report.',
        verificationCheck: 'Cites primary directories and scholarly literature accurately.'
      }
    ],
    deliverables: [
      '2-Ward Community Resource Inventory & Access-Barrier Workbook',
      '1-Page Plain-Language Community Referral Leaflet',
      'Sociology & Social Work Access Gap Report'
    ],
    evaluationChecklist: [
      { id: 'art_psy_5_c1', criterion: 'Ethics & Non-PII Compliance', weightLabel: '25%', checkDetail: 'Strictly public institutional data; zero vulnerable beneficiary details.' },
      { id: 'art_psy_5_c2', criterion: 'Barrier Audit Rigor', weightLabel: '30%', checkDetail: 'Measures informational, linguistic, digital, and transit barriers systematically.' },
      { id: 'art_psy_5_c3', criterion: 'Referral Leaflet Usability', weightLabel: '25%', checkDetail: 'Plain-language, well-organized, and clearly dated/disclaimed.' },
      { id: 'art_psy_5_c4', criterion: 'Sociological Grounding', weightLabel: '20%', checkDetail: 'Connects findings to administrative-burden or access-equity literature.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your Access-Barrier bar chart (e.g., "% of clinics missing clear regional-language timings") beside your 1-page referral leaflet.',
      'Strong practical artifact for BSW/MSW, BA/MA Sociology, and Social-Impact NGO roles.'
    ],
    advancedExtension:
      'Translate the 1-page referral guide into a bilingual version matching the predominant local language of your study ward.',
    reportApplicable: true,
    skillsPracticed: ['Community Resource Mapping', 'Social-Work Ethics', 'Administrative Burden Analysis', 'Plain-Language Communication'],
    techStack: ['Open Public Directories', 'LibreOffice Calc', 'Canva', 'Google Docs'],
    expectedOutput: 'A verified 2-ward community resource inventory, plain-language referral sheet, and sociological access-gap report.',
    aiIntegrationNote: 'Use AI only to simplify bureaucratic text into plain language—verify every address, phone number, and scheme eligibility rule yourself.'
  }),

  // ===========================================================================
  // STREAM 4 (ADDITIVE IN EXISTING SPECIALIZATIONS): Entrepreneurship & Business Research / Rural-Agri Ops
  // ===========================================================================
  createProject({
    id: 'mgmt_ent_3',
    title: 'Business Research, Competitive Positioning & Anonymous Demand-Survey Feasibility Study',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Entrepreneurship & New Ventures',
    academicLevel: 'Undergraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Intermediate',
    projectFormat: 'Business Research & Market Feasibility Study',
    estimatedDuration: '3–4 Weeks',
    projectOverview:
      'Covers BBA/MBA Business Research Methods and Entrepreneurship. Students design an unbiased research questionnaire with explicit sampling rules, benchmark 5 competitors across price/value features, analyze anonymous survey responses in spreadsheets, and test whether demand supports break-even.',
    problemStatement:
      'Many business-research assignments collect sloppy convenience surveys ("Do you want cheap fast food? Yes/No") that fail to inform pricing, feature trade-offs, or competitive differentiation. Execute a disciplined mixed-method Business Research study combining a 5-competitor positioning matrix with an anonymous, bias-checked willingness-to-pay survey.',
    fieldRelevance:
      'Bridges Business Research Methods, Competitive Intelligence, Pricing Strategy, and New-Venture Feasibility for BBA and MBA learners.',
    targetUsers: [
      'BBA and MBA students completing Business Research Methods or Entrepreneurship feasibility projects',
      'Aspiring founders and product managers practicing quantitative demand estimation'
    ],
    objectives: [
      'Define a clear research problem, null/working hypotheses, and transparent sampling plan',
      'Construct a 5-competitor attribute & pricing positioning matrix from public listings/menus',
      'Deploy an anonymous, non-leading demand & willingness-to-pay survey (Van Westendorp / tiered choice) via Google/Microsoft Forms',
      'Test demand sensitivity against unit break-even and deliver an executive slide deck + feasibility report'
    ],
    requirements: [
      'Google Forms / Microsoft Forms (anonymous mode—no emails/names collected)',
      'Microsoft Excel / Google Sheets / LibreOffice Calc for survey cross-tabulation & break-even sensitivity',
      'Google Slides / PowerPoint + Google Docs / Word'
    ],
    scopeBoundary: {
      inScope: [
        '5-competitor public positioning audit + 30–50 anonymous adult peer responses (or clearly labeled synthetic benchmark)',
        'Cross-tabulation by segment + price-sensitivity chart + executive feasibility presentation'
      ],
      outOfScope: [
        'Collecting personal contact lists for spam marketing or fabricating survey rows',
        'Claiming nationally representative market forecasts from a campus sample'
      ]
    },
    learningOutcomes: [
      'Detect and eliminate leading, double-barreled, and loaded survey questions.',
      'Compare stated preference vs. current spending behavior using cross-tabulations.',
      'Connect market-research demand estimates directly to commercial break-even viability.'
    ],
    prerequisites: ['Basic business management & percentages', 'Introductory spreadsheet charting'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.google_forms,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.slides_powerpoint,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Gather competitor prices/features strictly from public websites, catalogs, or menus; collect 30–50 anonymous adult peer responses (disabling email collection) or run a clearly labeled 40-response simulated benchmark table.',
    safetyAndEthicsNote:
      'RESEARCH ETHICS: Keep survey participation optional and strictly anonymous (zero emails/phone numbers), and explicitly disclose convenience-sampling limits in your management brief.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Define Research Hypotheses & 5-Competitor Matrix',
        toolUsed: 'Google Sheets + Google Docs',
        instruction: 'Pick a realistic consumer/campus product or service category, log 5 real competitors across 6 attributes (price tier, delivery speed, quality cue, target niche), and write 3 testable hypotheses.',
        whyItMatters: 'Anchors survey questions in real market white space rather than generic curiosity.',
        howToComplete: 'Plot a 2×2 Competitive Positioning Map (e.g., Price vs. Convenience/Customization).',
        expectedOutput: '5-Competitor Positioning Matrix + Research Hypotheses.',
        howToVerify: 'Confirm competitor attributes cite public dates/prices accurately.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Build Bias-Checked Demand & Pricing Questionnaire',
        toolUsed: 'Google Forms / Microsoft Forms (Anonymous Survey Mode)',
        instruction: 'Draft 10 neutral items covering current frequency, current monthly spend, top frustration, and 3-tier pricing choices (avoiding leading "would you love..." wording).',
        whyItMatters: 'Asking current spend first anchors willingness-to-pay in reality instead of wishful thinking.',
        howToComplete: 'Pilot test with 2 peers for question clarity before collecting main responses.',
        expectedOutput: 'Live/Archived Anonymous Survey Form + Pilot Edits Log.',
        howToVerify: 'Verify email/name collection is OFF and consent text appears at the top.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Cross-Tabulate Demand & Test Break-Even Feasibility',
        toolUsed: 'Google Sheets (PivotTables)',
        instruction: 'Segment responses by usage frequency or budget bracket, plot price-acceptance curve, and test whether conservative adoption (`20%` of interested segment) covers fixed monthly costs.',
        whyItMatters: 'Prevents classic over-optimism where 80% "interested" survey replies are mistaken for paying customers.',
        howToComplete: 'Apply an explicit survey-to-paid haircut (`e.g., 25% realization factor`) in the break-even sheet.',
        expectedOutput: 'Survey Cross-Tab Workbook + Feasibility Sensitivity Sheet.',
        howToVerify: 'Confirm sample size `n` and realization haircut assumptions are labeled clearly.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Prepare Executive Slide Deck & Research Report',
        toolUsed: 'Google Slides / PowerPoint + Google Docs',
        instruction: 'Synthesize methodology, positioning gap, survey charts, sampling bias critique, and Go / Refine / No-Go verdict into a clean 7-slide deck and research report.',
        whyItMatters: 'Trains BBA/MBA analysts to present research limitations honestly alongside business decisions.',
        howToComplete: 'Pair every slide headline with the supporting chart and sample `n`.',
        expectedOutput: '7-Slide Executive Deck + Business Research Feasibility Report.',
        howToVerify: 'Verify conclusions account honestly for convenience-sample limits.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Competitor Audit & Survey Instrument',
        tasksSummary: 'Complete 5-competitor map and pilot-tested anonymous survey.',
        expectedOutput: 'Positioning matrix + clean survey form.',
        verificationCheck: 'Zero leading questions; anonymous mode verified.'
      },
      {
        timeframe: 'Week 2',
        milestoneTitle: 'Data Collection & Pivot Cross-Tabs',
        tasksSummary: 'Gather responses (or simulated dataset) and build PivotTables + sensitivity.',
        expectedOutput: 'Cross-tab & break-even feasibility sheet.',
        verificationCheck: 'Applies conservative paid-conversion haircut.'
      },
      {
        timeframe: 'Week 3–4',
        milestoneTitle: 'Executive Deck & Feasibility Report',
        tasksSummary: 'Deliver presentation slides and full Business Research report.',
        expectedOutput: 'Deck + Research Feasibility Report.',
        verificationCheck: 'Explicitly critiques convenience-sampling bias.'
      }
    ],
    deliverables: [
      '5-Competitor Positioning Matrix & Bias-Checked Questionnaire',
      'Survey Cross-Tabulation & Break-Even Feasibility Workbook',
      '7-Slide Executive Research Deck & Methodology Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ent_3_c1', criterion: 'Questionnaire Neutrality', weightLabel: '25%', checkDetail: 'Anchors in current behavior/spend without leading sales pitches.' },
      { id: 'mgmt_ent_3_c2', criterion: 'Cross-Tab & Haircut Realism', weightLabel: '30%', checkDetail: 'Segments respondents meaningfully and discounts stated intent before break-even.' },
      { id: 'mgmt_ent_3_c3', criterion: 'Competitive White-Space Logic', weightLabel: '25%', checkDetail: 'Connects survey findings cleanly to competitor gaps.' },
      { id: 'mgmt_ent_3_c4', criterion: 'Sampling Ethics & Honesty', weightLabel: '20%', checkDetail: 'Reports `n`, anonymity, and convenience-sample limits transparently.' }
    ],
    presentationAndPortfolioGuidance: [
      'Show your 2×2 Competitive Map alongside the Price-Acceptance Curve highlighting the survey-to-paid haircut.',
      'Strong artifact for BBA/MBA Marketing Research, Product Analyst, and Venture Studio interviews.'
    ],
    advancedExtension:
      'Run a Chi-Square test of independence in Sheets/Python checking whether willingness-to-pay differs meaningfully across buyer frequency segments.',
    reportApplicable: true,
    skillsPracticed: ['Business Research Methods', 'Competitive Positioning', 'Unbiased Survey Design', 'Commercial Feasibility'],
    techStack: ['Google / Microsoft Forms', 'Google Sheets / Excel', 'Google Slides / PowerPoint', 'Google Docs'],
    expectedOutput: 'A competitive positioning map, anonymous demand-survey feasibility workbook, and 7-slide executive research deck.',
    aiIntegrationNote: 'Use AI to critique questionnaire wording for leading bias—never fabricate survey responses or competitor prices.'
  }),

  createProject({
    id: 'mgmt_ops_5',
    title: 'Rural & Agribusiness Cooperative Collection-Center & Perishable Logistics Case (MBA Level)',
    streamId: 'business_management',
    streamLabel: 'Business & Management',
    specialization: 'Operations & Supply Chain',
    academicLevel: 'MBA / Postgraduate',
    applicableLevels: ['Undergraduate', 'MBA / Postgraduate'],
    level: 'Capstone',
    projectFormat: 'MBA Rural & Agri-Operations Strategy Case',
    estimatedDuration: '4–5 Weeks',
    projectOverview:
      'Designed specifically for MBA Rural Management, MBA Agribusiness Management, and MBA Operations & Supply Chain students. Models a hub-and-spoke village collection network for perishable produce or dairy—balancing transport aggregation costs, cooling capacity, and spoilage shrinkage reduction.',
    problemStatement:
      'Small rural producers lose both bargaining power and shelf life when fragmented individual trips deliver warm, ungraded perishable loads slowly to distant regional hubs. Model a two-tier village collection-center (VCC) and chilled-milk/produce trunk-route network, evaluating whether hub aggregation saves enough spoilage and transport cost to justify center capex.',
    fieldRelevance:
      'Connects Operations Research (hub location, route consolidation, capacity utilization) directly to Indian rural cooperatives, dairy networks, and agri-tech procurement.',
    targetUsers: [
      'MBA Rural Management, Agribusiness, and Operations students building network-design case studies',
      'Agri-supply chain and rural-enterprise mentors evaluating logistics unit economics'
    ],
    objectives: [
      'Map a 12-village to 3-Collection-Center to 1-Central-Hub aggregation network using transparent distance and volume assumptions',
      'Compare Direct-to-Hub unchilled transport vs. Village Collection Center (VCC) chilled aggregation across cost/kg and spoilage %',
      'Model VCC daily capacity utilization, peak seasonal flush stress (+35% volume), and payback period',
      'Deliver an MBA Operations Implementation Memo covering farmer quality-grading incentives and operational risks'
    ],
    requirements: [
      'Multi-tab network optimization & economics model in Excel / Google Sheets / LibreOffice Calc',
      'Hub-and-Spoke Network Flowchart in Diagrams.net',
      'Public rural infrastructure/agri context from `data.gov.in` + formal MBA Strategy Memo'
    ],
    scopeBoundary: {
      inScope: [
        '12-village simulated hub-and-spoke logistics model grounded in realistic regional distances and public agri/dairy benchmarks',
        'Before-vs.-After transport + spoilage cost per kg + peak-season capacity utilization stress test'
      ],
      outOfScope: [
        'Live GPS vehicle tracking or proprietary dairy/FPO internal financial accounts',
        'Claims of guaranteed farmer income without cooperative governance assumptions'
      ]
    },
    learningOutcomes: [
      'Evaluate hub-and-spoke consolidation trade-offs (spoke collection frequency vs. trunk-truck fill rate).',
      'Quantify how reducing transit heat/time spoilage offsets fixed chilling-center operating overhead.',
      'Design transparent quality-testing and payment-settlement governance for rural supplier retention.'
    ],
    prerequisites: ['Operations & logistics cost basics', 'Spreadsheet modeling (`SUMPRODUCT`, scenario tabs)'],
    toolsAndMaterials: [
      VERIFIED_TOOLS.libreoffice_calc,
      VERIFIED_TOOLS.google_sheets,
      VERIFIED_TOOLS.draw_diagrams,
      VERIFIED_TOOLS.data_gov_in,
      VERIFIED_TOOLS.google_docs_writer
    ],
    dataAndSourcesGuidance:
      'Anchor regional crop/dairy yields and road-distance assumptions in public state agriculture/animal husbandry statistics (`data.gov.in` / NDDB/NABARD public reports), labeling simulated village volumes cleanly.',
    safetyAndEthicsNote:
      'Academic network-design case only—avoid copying proprietary cooperative financials and state realistic small-farmer adoption constraints.',
    stepByStepInstructions: [
      {
        stepNumber: 1,
        stageTitle: 'Design 12-Village Hub-and-Spoke Network Diagram',
        toolUsed: 'Diagrams.net (draw.io) + data.gov.in',
        instruction: 'Assign 12 simulated villages (daily surplus kg, distance to hub) into 3 Village Collection Clusters vs. direct uncoordinated trips, and draw the network topology.',
        whyItMatters: 'Visualizing cluster radii immediately clarifies empty-mile waste before writing formulas.',
        howToComplete: 'Ensure cluster distances remain realistic (e.g., 4–12 km village-to-VCC; 25–45 km VCC-to-Central Hub).',
        expectedOutput: 'Hub-and-Spoke Network Diagram + Village Input Table.',
        howToVerify: 'Confirm every village is assigned cleanly to exactly one collection path.'
      },
      {
        stepNumber: 2,
        stageTitle: 'Model Baseline vs. VCC Aggregation Cost & Spoilage',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'Compare Option A (Direct small-vehicle unchilled runs with 11% heat/delay rejection) vs. Option B (3 VCCs with bulk chiller + insulated trunk van reducing rejection to 3%).',
        whyItMatters: 'Demonstrates that higher fixed hub overhead can still lower *total landed cost per salable kg*.',
        howToComplete: 'Calculate Freight/kg, Chilling/Handling/kg, Spoilage Loss/kg, and Net Landed Cost/kg.',
        expectedOutput: 'Before-vs.-After Landed Cost & Spoilage Waterfall.',
        howToVerify: 'Ensure cost/kg divides total cost by *net salable kg* after spoilage loss rather than gross picked-up kg.'
      },
      {
        stepNumber: 3,
        stageTitle: 'Run Seasonal Flush Capacity & Utilization Stress Test',
        toolUsed: 'LibreOffice Calc / Google Sheets',
        instruction: 'Stress-test +35% harvest/flush volume and -20% lean-season utilization to check tank/cold-room overflow and fixed-cost drag.',
        whyItMatters: 'Agri supply chains fail during seasonal swings if sized only for annual average volume.',
        howToComplete: 'Calculate VCC payback months and break-even daily kg throughput.',
        expectedOutput: 'Seasonal Utilization & Break-Even Sensitivity Matrix.',
        howToVerify: 'Verify fixed electricity/staff costs stay invariant during lean-season sensitivity runs.'
      },
      {
        stepNumber: 4,
        stageTitle: 'Write MBA Rural Operations Implementation Memo',
        toolUsed: 'Google Docs + Zotero',
        instruction: 'Address digital weighing/quality transparency at the VCC, quick farmer UPI/bank payout cycles, and power-backup risks in an MBA-grade strategy report.',
        whyItMatters: 'Rural networks fail on trust and payout delays even when route math looks optimal.',
        howToComplete: 'Cite NDDB/NABARD/peer-reviewed rural supply-chain literature.',
        expectedOutput: 'MBA Rural & Agribusiness Operations Strategy Case.',
        howToVerify: 'Confirm all numbers in prose match workbook tabs exactly.'
      }
    ],
    milestonesPlan: [
      {
        timeframe: 'Week 1',
        milestoneTitle: 'Network Topology & Public Baselines',
        tasksSummary: 'Draw 12-village hub-and-spoke diagram and document public agri benchmarks.',
        expectedOutput: 'Network diagram + village distance/volume table.',
        verificationCheck: 'Distances and yields realistic and cited.'
      },
      {
        timeframe: 'Week 2–3',
        milestoneTitle: 'Landed Cost, Spoilage & Seasonal Stress Model',
        tasksSummary: 'Compare Direct vs. VCC aggregation and test +/- seasonal swings.',
        expectedOutput: 'Full Calc/Sheets Operations Model.',
        verificationCheck: 'Divides cost accurately by net salable kg post-spoilage.'
      },
      {
        timeframe: 'Week 4–5',
        milestoneTitle: 'Governance Risks & Executive Case',
        tasksSummary: 'Add farmer quality-trust SOPs and complete MBA Strategy Report.',
        expectedOutput: 'Submission-ready MBA Operations Case.',
        verificationCheck: 'Includes explicit implementation risks & limitations.'
      }
    ],
    deliverables: [
      '12-Village Hub-and-Spoke Network Diagram (`draw.io`)',
      'Agri-Logistics Landed Cost, Spoilage & Seasonal Utilization Workbook',
      'MBA Rural & Agribusiness Operations Strategy Report'
    ],
    evaluationChecklist: [
      { id: 'mgmt_ops_5_c1', criterion: 'Net-Salable Cost Precision', weightLabel: '30%', checkDetail: 'Computes cost per *salable* kg after spoilage rather than ignoring shrinkage.' },
      { id: 'mgmt_ops_5_c2', criterion: 'Seasonal Swing Stress Test', weightLabel: '25%', checkDetail: 'Evaluates both +35% peak flush bottlenecks and -20% lean-season drag.' },
      { id: 'mgmt_ops_5_c3', criterion: 'Network Design Clarity', weightLabel: '25%', checkDetail: 'Diagram and clustering logic align consistently with workbook routes.' },
      { id: 'mgmt_ops_5_c4', criterion: 'Rural Governance Insight', weightLabel: '20%', checkDetail: 'Addresses weighing transparency, payout speed, and power resilience.' }
    ],
    presentationAndPortfolioGuidance: [
      'Pair your 12-village Hub-and-Spoke map with a Landed Cost/kg Waterfall (Freight + Hub Handling + Spoilage Savings).',
      'Strong capstone for MBA Rural Management, MBA Agribusiness, and Operations Strategy.'
    ],
    advancedExtension:
      'Compare solar-thermal vs. diesel-generator backup operating cost per kg at the 3 Village Collection Centers.',
    reportApplicable: true,
    skillsPracticed: ['Hub-and-Spoke Network Design', 'Cold-Chain & Spoilage Economics', 'Capacity Utilization', 'Rural Supply Chains'],
    techStack: ['LibreOffice Calc / Google Sheets', 'Diagrams.net', 'data.gov.in', 'Google Docs'],
    expectedOutput: 'A 12-village hub-and-spoke agri-logistics model comparing direct vs. chilled aggregation and an MBA strategy report.',
    aiIntegrationNote: 'Use AI to review network-routing assumptions—verify all cost/kg, shrinkage, and capacity utilization math directly in your workbook.'
  })
];
