import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  Layers,
  Presentation,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

type ActiveGuidancePanel = 'none' | 'about' | 'research';

interface ToolResourceGroup {
  groupTitle: string;
  whenToUse: string;
  tools: Array<{
    name: string;
    bestFor: string;
    streams: string;
    url?: string;
  }>;
}

const FIVE_PROJECT_STAGES = [
  {
    step: '01',
    title: 'Idea & Problem Framing',
    detail:
      'Pick a focused question tied to your stream, check what is in scope vs. out of scope, and lock your target user or reader.',
  },
  {
    step: '02',
    title: 'Research & Source Gathering',
    detail:
      'Locate peer-reviewed papers, official public statistics, company annual filings, literary texts, or anonymous survey inputs before building.',
  },
  {
    step: '03',
    title: 'Practical Execution',
    detail:
      'Build the worksheet, prototype, close-reading matrix, lab observation log, spatial map, or code repository step by step.',
  },
  {
    step: '04',
    title: 'Analysis & Structured Report',
    detail:
      'Synthesize findings honestly—including limitations and edge cases—into an academic or professional report with verified citations.',
  },
  {
    step: '05',
    title: 'Presentation & Viva Readiness',
    detail:
      'Distill conclusions into clear slides and practice explaining your methodology, data choices, and trade-offs out loud.',
  },
];

const PRE_RESEARCH_CHECKLIST = [
  {
    title: '1. Clarify Your Core Question',
    text: 'Write one concrete sentence stating what you are testing, comparing, measuring, or designing before opening any tool.',
  },
  {
    title: '2. Separate Source Types Explicitly',
    text: 'Label whether each number or claim comes from an official public dataset, peer-reviewed paper, primary anonymous survey, or a clearly marked simulated classroom sample.',
  },
  {
    title: '3. Check Recency, Authority & Scope',
    text: 'Prefer primary sources (statutory filings, ICAR/WHO/Census releases, peer-reviewed journals) and always record publication year, author, and URL.',
  },
  {
    title: '4. Choose Only Discipline-Appropriate Tools',
    text: 'Do not force coding or BI dashboards onto humanities essays, and do not skip spreadsheets or reproducible logs in quantitative projects.',
  },
];

const EXTERNAL_RESOURCE_GROUPS: ToolResourceGroup[] = [
  {
    groupTitle: 'Academic Literature, Case Law & Citation Management',
    whenToUse:
      'Use during Stage 2 before forming hypotheses or writing essays, literature reviews, policy briefs, or capstones.',
    tools: [
      {
        name: 'Google Scholar',
        bestFor: 'Broad discovery of peer-reviewed journal articles, conference papers, theses, and citation counts.',
        streams: 'All streams (Arts, Science, Health, Commerce, Management, Engineering)',
        url: 'https://scholar.google.com',
      },
      {
        name: 'Semantic Scholar',
        bestFor: 'Finding influential papers, citation graphs, and concise paper abstracts in STEM and social sciences.',
        streams: 'IT, Engineering, Data Science, Sciences, Economics, Psychology',
        url: 'https://www.semanticscholar.org',
      },
      {
        name: 'PubMed (NCBI)',
        bestFor: 'Peer-reviewed biomedical, clinical, nutrition, pharmacy, and public-health abstracts and open-access articles.',
        streams: 'Pharmacy, Public Health, Biotechnology, Life Sciences, Nutrition',
        url: 'https://pubmed.ncbi.nlm.nih.gov',
      },
      {
        name: 'Zotero',
        bestFor: 'Organizing PDFs, tagging themes, and generating accurate APA, MLA, Chicago, or IEEE bibliographies.',
        streams: 'Literature Reviews, Humanities, Law, PG Research & Capstones',
        url: 'https://www.zotero.org',
      },
    ],
  },
  {
    groupTitle: 'Official Public Datasets, Economic Statistics & Company Filings',
    whenToUse:
      'Use when you need verified macro data, agricultural/health indicators, demographics, or audited corporate statements instead of guessing numbers.',
    tools: [
      {
        name: 'Open Government Data & Official Portals (data.gov.in / MoSPI / Census / ICAR / WHO)',
        bestFor: 'Verified public indicators covering crop yields, rainfall, nutrition, transit, demographics, and civic budgets.',
        streams: 'Agriculture, Geography, Economics, Public Policy, Public Health, Data Analytics',
        url: 'https://data.gov.in',
      },
      {
        name: 'Company Annual Reports, SEBI / RBI Filings & Exchange Disclosures',
        bestFor: 'Audited balance sheets, cash flows, working-capital notes, and risk disclosures for real financial analysis.',
        streams: 'Accounting, Finance, B.Com, BBA, MBA, Business Analysis',
      },
    ],
  },
  {
    groupTitle: 'Primary Anonymous Surveys & Structured Fieldwork',
    whenToUse:
      'Use only when primary human perception or small-sample feedback is needed—strictly anonymous, adult-only, and free of sensitive PII.',
    tools: [
      {
        name: 'Google Forms / Microsoft Forms',
        bestFor: 'Collecting anonymized 15–40 response surveys with clear consent text and clean CSV/spreadsheet export.',
        streams: 'Entrepreneurship, Marketing, Psychology, Sociology, Education, UX Research',
        url: 'https://docs.google.com/forms',
      },
    ],
  },
  {
    groupTitle: 'Quantitative Analysis, BI Dashboards, GIS Mapping & Code Prototyping',
    whenToUse:
      'Select based on project type: spreadsheets for budgets/audits/stats, BI for executive KPIs, QGIS/Google Earth for spatial studies, Python/Colab for code/ML.',
    tools: [
      {
        name: 'Microsoft Excel / Google Sheets / LibreOffice Calc',
        bestFor: 'Financial modeling, accounting ledgers, descriptive statistics, survey tabulations, and clean comparative charts.',
        streams: 'Commerce, Management, Sciences, Agriculture, Data Analytics',
      },
      {
        name: 'Power BI / Looker Studio',
        bestFor: 'Interactive KPI dashboards and multi-filter executive summaries from cleaned CSV datasets.',
        streams: 'Data Analytics, Finance, Supply Chain, Marketing, Operations',
      },
      {
        name: 'QGIS / Google Earth',
        bestFor: 'Boundary overlays, watershed/green-cover mapping, and urban transit or civic-facility proximity studies.',
        streams: 'Agriculture, Geography, Environmental Studies, Urban & Social Planning',
        url: 'https://qgis.org',
      },
      {
        name: 'Python / Jupyter Notebook / Google Colab',
        bestFor: 'Reproducible data cleaning, statistical tests, simulation, forecasting, and machine learning experiments.',
        streams: 'IT, Computer Science, AI/ML, Data Science, Quantitative Sciences',
        url: 'https://colab.research.google.com',
      },
      {
        name: 'Google AI Studio',
        bestFor: 'Prompt design, structured rubric prototyping, or testing LLM workflows where generative AI is part of the project.',
        streams: 'AI Engineering, Applied GenAI & EdTech Prototyping (optional)',
        url: 'https://aistudio.google.com',
      },
    ],
  },
  {
    groupTitle: 'Writing Reports, Visual Assets & Slide Presentations',
    whenToUse:
      'Use in Stages 4 and 5 to polish long-form documentation, UI wireframes, academic posters, and viva slide decks.',
    tools: [
      {
        name: 'Google Docs / Microsoft Word',
        bestFor: 'Drafting structured research reports, legal briefs, literary essays, and formatted academic appendices.',
        streams: 'All streams',
      },
      {
        name: 'Figma / Canva',
        bestFor: 'Wireframes and interactive prototypes (Figma) or clear campaign visuals, diagrams, and posters (Canva).',
        streams: 'Design, Marketing, Education, Product & UX',
      },
      {
        name: 'Google Slides / Microsoft PowerPoint / LibreOffice Impress',
        bestFor: 'Building crisp 8–12 slide capstone, seminar, and viva defense presentations.',
        streams: 'All streams',
      },
    ],
  },
];

export const HandsOnProjectsAboutAndGuideBar: React.FC = () => {
  const [activePanel, setActivePanel] = useState<ActiveGuidancePanel>('none');

  const togglePanel = (panel: Exclude<ActiveGuidancePanel, 'none'>) => {
    setActivePanel((prev) => (prev === panel ? 'none' : panel));
  };

  return (
    <div className="space-y-3">
      {/* Compact Trigger Strip */}
      <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>New to Academic &amp; Portfolio Projects? Start with Method &amp; Research Guidance</span>
          </p>
          <p className="text-[11px] text-[#5A454C] leading-relaxed">
            Understand the 5-stage project workflow and learn how to find credible research sources and pick external tools before opening a project.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => togglePanel('about')}
            aria-expanded={activePanel === 'about'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activePanel === 'about'
                ? 'bg-[#722F45] text-white'
                : 'bg-[#FAF4EE] border border-[#D5A3AE]/80 text-[#722F45] hover:border-[#722F45]'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>About Hands-On Projects</span>
            {activePanel === 'about' ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => togglePanel('research')}
            aria-expanded={activePanel === 'research'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activePanel === 'research'
                ? 'bg-[#722F45] text-white'
                : 'bg-[#FAF4EE] border border-[#D5A3AE]/80 text-[#722F45] hover:border-[#722F45]'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Research &amp; Tools Guide</span>
            {activePanel === 'research' ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* PANEL 1: BEGINNER-FRIENDLY ABOUT HANDS-ON PROJECTS */}
      {activePanel === 'about' && (
        <section
          aria-label="About Hands-On Projects"
          className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#722F45]/35 space-y-5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45]">
                About Hands-On Projects
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                Learn by Investigating Real Problems, Documenting Evidence &amp; Presenting Work
              </h3>
              <p className="text-xs text-[#2D2226] leading-relaxed max-w-3xl">
                Hands-On Projects turns classroom theory into structured, portfolio-ready academic and practical work. Every project in this sample college-style library gives you a real problem statement, research expectations, safe dataset or source ideas, step-by-step execution guidance, and an adaptive report and slide-deck studio.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel('none')}
              className="self-start px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE] text-[11px] font-bold text-[#722F45] hover:bg-[#DFCEBE]/40 cursor-pointer shrink-0"
            >
              Close
            </button>
          </div>

          {/* Who it is for + What students learn */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5">
              <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Who This Studio Is For</span>
              </h4>
              <p className="text-xs text-[#2D2226] leading-relaxed">
                Designed for <strong>Undergraduate, Polytechnic/Diploma, MBA / Postgraduate</strong>, and career-transition learners across Technology, Commerce, Management, Sciences, Agriculture, Healthcare, Arts, Humanities, Education, and Law. School students in Class 10 or Intermediate (Class 11–12) stay focused on Career Roadmaps, Courses, and Study Tracker.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5">
              <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>What You Actually Learn</span>
              </h4>
              <p className="text-xs text-[#2D2226] leading-relaxed">
                You practice framing clear questions, verifying credible sources, cleaning data or analyzing texts safely, documenting honest findings (including limitations), writing formal reports, and defending your choices in a viva or interview.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5">
              <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>How Tools Support Independent Thinking</span>
              </h4>
              <p className="text-xs text-[#2D2226] leading-relaxed">
                External tools—whether spreadsheets, GIS maps, citation managers, or code notebooks—speed up calculation and drafting. Your own domain judgment, verification of sources, ethical boundaries, and original synthesis remain the heart of the project.
              </p>
            </div>
          </div>

          {/* 5-Stage Journey */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-extrabold text-[#722F45] flex items-center gap-1.5">
              <Layers className="w-4 h-4 shrink-0" />
              <span>The 5-Stage Project Journey</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {FIVE_PROJECT_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/55 space-y-1"
                >
                  <span className="text-[11px] font-extrabold text-[#722F45] block">
                    Stage {stage.step}
                  </span>
                  <h5 className="text-xs font-extrabold text-[#2D2226]">{stage.title}</h5>
                  <p className="text-[11px] text-[#5A454C] leading-relaxed">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PANEL 2: RESEARCH & DATA COLLECTION RESOURCE GUIDE */}
      {activePanel === 'research' && (
        <section
          aria-label="Research and Data Collection Resource Guide"
          className="p-5 sm:p-6 rounded-2xl bg-[#FAF4EE] border border-[#722F45]/35 space-y-5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#722F45]">
                Pre-Project Research &amp; Tools Playbook
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#722F45]">
                How to Find Verified Information &amp; Choose Discipline-Appropriate Tools
              </h3>
              <p className="text-xs text-[#2D2226] leading-relaxed max-w-3xl">
                Strong projects start with reliable information—not guesswork. Follow the 4-step preparation check below, then select only the external tools that match your stream and project format.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePanel('none')}
              className="self-start px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE] text-[11px] font-bold text-[#722F45] hover:bg-[#DFCEBE]/40 cursor-pointer shrink-0"
            >
              Close
            </button>
          </div>

          {/* Explicit Honesty Callout */}
          <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-950">
            <ShieldCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>External Tools Used Independently: </strong>
              Google Scholar, Semantic Scholar, PubMed, government data portals, Excel/Sheets, Power BI, Looker Studio, QGIS, Google Earth, Python/Jupyter/Colab, Zotero, Docs/Word, Slides/PowerPoint, Canva, Figma, and Google AI Studio are <strong>external tools you use on your own outside PathFinder AI</strong>—not built-in integrations. Pick only what fits your project; never force unnecessary tools onto humanities or qualitative work.
            </p>
          </div>

          {/* 4-Step Pre-Research Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRE_RESEARCH_CHECKLIST.map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1"
              >
                <h4 className="text-xs font-extrabold text-[#722F45]">{item.title}</h4>
                <p className="text-[11px] text-[#5A454C] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Grouped External Tools by Task */}
          <div className="space-y-3">
            {EXTERNAL_RESOURCE_GROUPS.map((group) => (
              <div
                key={group.groupTitle}
                className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-3"
              >
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-extrabold text-[#722F45] flex items-center gap-1.5">
                    {group.groupTitle.includes('Dataset') ? (
                      <Database className="w-4 h-4 shrink-0" />
                    ) : group.groupTitle.includes('Writing') ? (
                      <Presentation className="w-4 h-4 shrink-0" />
                    ) : group.groupTitle.includes('Literature') ? (
                      <FileText className="w-4 h-4 shrink-0" />
                    ) : (
                      <Wrench className="w-4 h-4 shrink-0" />
                    )}
                    <span>{group.groupTitle}</span>
                  </h4>
                  <p className="text-[11px] text-[#5A454C]">{group.whenToUse}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {group.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="p-3 rounded-lg bg-[#FAF4EE]/75 border border-[#D5A3AE]/45 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <strong className="text-xs font-extrabold text-[#2D2226]">
                          {tool.name}
                        </strong>
                        {tool.url && (
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#722F45] hover:underline shrink-0"
                          >
                            <span>Open</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <p className="text-[11px] text-[#2D2226] leading-relaxed">{tool.bestFor}</p>
                      <p className="text-[10px] font-semibold text-[#6C555C]">
                        Best suited for: {tool.streams}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
