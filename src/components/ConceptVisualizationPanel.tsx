import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Compass,
  Cpu,
  FlaskConical,
  GitBranch,
  IndianRupee,
  Layers,
  RefreshCw,
  Sliders,
  Sparkles,
  Zap
} from 'lucide-react';
import { ChapterLearningSuite } from '../data/mpcLearningHubData';
import {
  BoardClassLevel
} from '../data/boardChapterBuilder';
import {
  ChapterTopicItem,
  detectSubjectDomain,
  SubjectDomain
} from '../data/intermediateTopicEnhancer';

interface ConceptVisualizationPanelProps {
  subjectTitle: string;
  chapter: ChapterLearningSuite;
  selectedTopic: ChapterTopicItem | null;
  boardLabel: string;
  classLevel: BoardClassLevel;
  stream: string;
}

export const ConceptVisualizationPanel: React.FC<ConceptVisualizationPanelProps> = ({
  subjectTitle,
  chapter,
  selectedTopic,
  boardLabel,
  classLevel,
  stream
}) => {
  const domain: SubjectDomain = useMemo(() => detectSubjectDomain(subjectTitle), [subjectTitle]);
  const contextText = `${subjectTitle} ${chapter.chapterName} ${selectedTopic?.title || ''}`.toLowerCase();
  const focusTitle = selectedTopic ? selectedTopic.title : chapter.chapterName;
  const primaryNote = chapter.conceptNotes?.[0];
  const formulaDisplay = selectedTopic?.formula || primaryNote?.formula;

  // Interactive visual controls
  const [sliderVal, setSliderVal] = useState<number>(45);
  const [vennMode, setVennMode] = useState<'union' | 'intersection' | 'onlyA'>('intersection');
  const [chemExothermic, setChemExothermic] = useState<boolean>(true);
  const [chemCatalyst, setChemCatalyst] = useState<boolean>(false);
  const [econDemandShift, setEconDemandShift] = useState<-1 | 0 | 1>(0);
  const [econSupplyShift, setEconSupplyShift] = useState<-1 | 0 | 1>(0);
  const [activeFlowStep, setActiveFlowStep] = useState<number>(0);
  const [csStack, setCsStack] = useState<number[]>([12, 27, 45]);

  // Helper to decide domain visual sub-mode
  const mathMode = useMemo(() => {
    if (domain !== 'math' && domain !== 'statistics') return 'curve';
    if (domain === 'statistics' || /stat|prob|correl|dist|variance|mean|median|data/.test(contextText)) {
      return 'statistics';
    }
    if (/set|venn|relation|logic/.test(contextText)) return 'venn';
    if (/trig|angle|sine|cos|wave|radian/.test(contextText)) return 'trig';
    return 'curve';
  }, [domain, contextText]);

  const physicsMode = useMemo(() => {
    if (domain !== 'physics') return 'motion';
    if (/optic|lens|mirror|refract|ray|wave/.test(contextText)) return 'optics';
    if (/current|ohm|circuit|electro|magnet|induct|capacitor/.test(contextText)) return 'circuit';
    return 'motion';
  }, [domain, contextText]);

  // Domain header icon & color theme
  const domainMeta: Record<
    SubjectDomain,
    { label: string; badge: string; accent: string }
  > = {
    math: { label: 'Interactive Mathematical Visual', badge: 'Coordinate & Structural Diagram', accent: 'text-indigo-700' },
    statistics: { label: 'Statistical Distribution Visual', badge: 'Data Spread & Probability Plot', accent: 'text-sky-700' },
    physics: { label: 'Physics Concept Schematic', badge: 'Interactive Law & Vector Simulator', accent: 'text-amber-700' },
    chemistry: { label: 'Chemistry Energy & Molecular Diagram', badge: 'Reaction & Electron Flow Visual', accent: 'text-emerald-700' },
    biology: { label: 'Biological Process Flowchart', badge: 'Stepwise Cellular & Organ Pathway', accent: 'text-teal-700' },
    economics: { label: 'Economic Curve & Equilibrium Graph', badge: 'Interactive Supply-Demand Model', accent: 'text-purple-700' },
    commerce: { label: 'Accounting & Business Flow Diagram', badge: 'Transaction Cycle & Balance Model', accent: 'text-rose-700' },
    cs: { label: 'Computing Logic & Data Structure Visual', badge: 'Interactive Execution Step Diagram', accent: 'text-blue-700' },
    civics: { label: 'Constitutional & Governance Structure', badge: 'Checks, Balances & Hierarchy', accent: 'text-orange-700' },
    history: { label: 'Historical Cause & Timeline Diagram', badge: 'Sequence & Impact Mapping', accent: 'text-amber-800' }
  };

  const renderDomainIcon = () => {
    if (domain === 'physics') return <Zap className="w-5 h-5 text-amber-300" />;
    if (domain === 'chemistry') return <FlaskConical className="w-5 h-5 text-emerald-300" />;
    if (domain === 'commerce' || domain === 'economics') return <IndianRupee className="w-5 h-5 text-amber-300" />;
    if (domain === 'cs') return <Cpu className="w-5 h-5 text-sky-300" />;
    if (domain === 'statistics') return <BarChart3 className="w-5 h-5 text-sky-300" />;
    if (domain === 'biology') return <Activity className="w-5 h-5 text-emerald-300" />;
    return <Compass className="w-5 h-5 text-amber-300" />;
  };

  // Renders subject-appropriate SVG visual
  const renderVisualizationCanvas = () => {
    // 1. MATHEMATICS — VENN DIAGRAM
    if (domain === 'math' && mathMode === 'venn') {
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF4EE] p-3 rounded-2xl border border-[#D5A3AE]/60">
            <span className="text-xs font-bold text-[#722F45] flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              Highlight Set Operation:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'intersection' as const, label: 'A ∩ B (Both)' },
                { id: 'union' as const, label: 'A ∪ B (All)' },
                { id: 'onlyA' as const, label: 'A − B (Only A)' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setVennMode(m.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                    vennMode === m.id
                      ? 'bg-[#722F45] text-white shadow-xs'
                      : 'bg-white text-[#2D2226] border border-[#D5A3AE]/60 hover:bg-[#D5A3AE]/20'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 560 270" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <rect x="16" y="14" width="528" height="242" rx="14" fill="#FAF4EE" stroke="#D5A3AE" strokeWidth="2" />
            <text x="30" y="36" fontSize="12" fontWeight="700" fill="#722F45">Universal Set U (Total Elements = 50)</text>

            {/* Set A */}
            <circle
              cx="225"
              cy="140"
              r="78"
              fill={vennMode === 'union' || vennMode === 'onlyA' ? 'rgba(114,47,69,0.22)' : 'rgba(213,163,174,0.18)'}
              stroke="#722F45"
              strokeWidth="3"
            />
            {/* Set B */}
            <circle
              cx="335"
              cy="140"
              r="78"
              fill={vennMode === 'union' ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.10)'}
              stroke="#059669"
              strokeWidth="3"
            />
            {/* Highlight intersection lens */}
            {vennMode === 'intersection' && (
              <path
                d="M 280 83 A 78 78 0 0 1 280 197 A 78 78 0 0 1 280 83 Z"
                fill="rgba(245,158,11,0.55)"
                stroke="#D97706"
                strokeWidth="2.5"
              />
            )}

            <text x="168" y="135" fontSize="14" fontWeight="800" fill="#722F45">Set A</text>
            <text x="160" y="154" fontSize="11" fontWeight="600" fill="#5A454C">Only A = 20</text>

            <text x="256" y="134" fontSize="13" fontWeight="800" fill="#92400E">A ∩ B</text>
            <text x="262" y="153" fontSize="11" fontWeight="700" fill="#92400E">= 10</text>

            <text x="362" y="135" fontSize="14" fontWeight="800" fill="#065F46">Set B</text>
            <text x="352" y="154" fontSize="11" fontWeight="600" fill="#5A454C">Only B = 15</text>

            <text x="280" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2D2226">
              {vennMode === 'intersection'
                ? 'Active Region: A ∩ B = 10 common elements shared by A and B'
                : vennMode === 'union'
                ? 'Active Region: n(A ∪ B) = 30 + 25 − 10 = 45 distinct elements'
                : 'Active Region: A − B = 30 − 10 = 20 elements strictly inside A'}
            </text>
          </svg>
        </div>
      );
    }

    // 2. MATHEMATICS — UNIT CIRCLE & SINE/COSINE WAVE
    if (domain === 'math' && mathMode === 'trig') {
      const rad = (sliderVal * Math.PI) / 180;
      const cosV = Math.cos(rad);
      const sinV = Math.sin(rad);
      const cx = 135;
      const cy = 135;
      const r = 78;
      const px = cx + r * cosV;
      const py = cy - r * sinV;

      const wavePts = Array.from({ length: 73 }, (_, i) => {
        const deg = i * 5;
        const x = 270 + (deg / 360) * 255;
        const y = 135 - Math.sin((deg * Math.PI) / 180) * 72;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      const markerX = 270 + (sliderVal / 360) * 255;
      const markerY = 135 - sinV * 72;

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
            <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
              <Sliders className="w-4 h-4" />
              <span>Adjust Angle θ: <strong>{sliderVal}°</strong> ({(rad / Math.PI).toFixed(2)}π rad)</span>
            </label>
            <input
              type="range"
              min={0}
              max={360}
              step={5}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-48 accent-[#722F45] cursor-pointer"
            />
          </div>

          <svg viewBox="0 0 560 270" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            {/* Unit Circle axes */}
            <line x1="35" y1={cy} x2="235" y2={cy} stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1={cx} y1="35" x2={cx} y2="235" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r={r} fill="#FAF4EE" stroke="#722F45" strokeWidth="2.5" />
            {/* Radius vector + sin projection */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="#722F45" strokeWidth="3" />
            <line x1={px} y1={cy} x2={px} y2={py} stroke="#10B981" strokeWidth="3" strokeDasharray="4 2" />
            <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#0EA5E9" strokeWidth="3" />
            <circle cx={px} cy={py} r="6" fill="#F59E0B" stroke="#722F45" strokeWidth="2" />
            <text x={cx} y="252" textAnchor="middle" fontSize="11" fontWeight="700" fill="#722F45">
              Unit Circle: cos θ = {cosV.toFixed(2)}, sin θ = {sinV.toFixed(2)}
            </text>

            {/* Wave axes */}
            <line x1="270" y1="135" x2="535" y2="135" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="270" y1="45" x2="270" y2="225" stroke="#94A3B8" strokeWidth="1.5" />
            <polyline fill="none" stroke="#10B981" strokeWidth="3" points={wavePts} />
            <line x1={px} y1={py} x2={markerX} y2={markerY} stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx={markerX} cy={markerY} r="6" fill="#722F45" stroke="#FCD34D" strokeWidth="2" />
            <text x="400" y="252" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
              y = sin(θ) Periodic Curve (0° to 360°)
            </text>
          </svg>
        </div>
      );
    }

    // 3. MATHEMATICS — INTERACTIVE PARABOLA & TANGENT SLOPE (ALGEBRA / CALCULUS / COORDINATE)
    if (domain === 'math') {
      const xPos = ((sliderVal - 50) / 50) * 2.2; // -2.2 to +2.2
      const yVal = 0.55 * xPos * xPos - 0.8;
      const slope = 1.1 * xPos;
      const toSvgX = (x: number) => 280 + x * 62;
      const toSvgY = (y: number) => 170 - y * 52;

      const pts = Array.from({ length: 49 }, (_, i) => {
        const xv = -2.4 + i * 0.1;
        const yv = 0.55 * xv * xv - 0.8;
        return `${toSvgX(xv).toFixed(1)},${toSvgY(yv).toFixed(1)}`;
      }).join(' ');

      const tx1 = xPos - 1.1;
      const tx2 = xPos + 1.1;
      const ty1 = yVal + slope * (tx1 - xPos);
      const ty2 = yVal + slope * (tx2 - xPos);

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
            <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
              <Sliders className="w-4 h-4" />
              <span>Move Point x: <strong>{xPos.toFixed(2)}</strong> &rarr; Instant Slope f′(x) = <strong>{slope.toFixed(2)}</strong></span>
            </label>
            <input
              type="range"
              min={10}
              max={90}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-48 accent-[#722F45] cursor-pointer"
            />
          </div>

          <svg viewBox="0 0 560 270" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <line x1="50" y1="170" x2="510" y2="170" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="280" y1="22" x2="280" y2="245" stroke="#CBD5E1" strokeWidth="1.5" />
            <polyline fill="none" stroke="#722F45" strokeWidth="3.5" points={pts} />
            <line
              x1={toSvgX(tx1)}
              y1={toSvgY(ty1)}
              x2={toSvgX(tx2)}
              y2={toSvgY(ty2)}
              stroke="#0EA5E9"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
            <circle cx={toSvgX(xPos)} cy={toSvgY(yVal)} r="7" fill="#F59E0B" stroke="#722F45" strokeWidth="2.5" />
            <text x="280" y="258" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#722F45">
              Curve y = f(x) with Tangent Line at ({xPos.toFixed(1)}, {yVal.toFixed(2)}) • Slope m = {slope.toFixed(2)}
            </text>
          </svg>
        </div>
      );
    }

    // 4. STATISTICS — INTERACTIVE DISTRIBUTION & DISPERSION VISUAL
    if (domain === 'statistics') {
      const spread = 18 + (sliderVal / 100) * 34; // std dev visual width
      const pts = Array.from({ length: 61 }, (_, i) => {
        const x = 60 + i * 7.3;
        const z = (x - 280) / spread;
        const h = Math.exp(-0.5 * z * z) * 155;
        return `${x.toFixed(1)},${(215 - h).toFixed(1)}`;
      }).join(' ');

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
            <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
              <Sliders className="w-4 h-4" />
              <span>Data Spread (Std. Deviation σ): <strong>{(spread / 15).toFixed(1)} units</strong></span>
            </label>
            <input
              type="range"
              min={10}
              max={95}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-48 accent-[#722F45] cursor-pointer"
            />
          </div>

          <svg viewBox="0 0 560 265" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <line x1="45" y1="215" x2="515" y2="215" stroke="#94A3B8" strokeWidth="2" />
            <line x1="280" y1="30" x2="280" y2="215" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="5 3" />
            <line x1={280 - spread} y1="125" x2={280 + spread} y2="125" stroke="#10B981" strokeWidth="3" />
            <polyline fill="none" stroke="#722F45" strokeWidth="3.5" points={pts} />
            <text x="280" y="238" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#722F45">
              Mean (μ) Centerline • Green Span = ±1σ ({sliderVal < 40 ? 'Consistent Data' : 'High Variability'})
            </text>
          </svg>
        </div>
      );
    }

    // 5. PHYSICS — OPTICS / CIRCUITS / MOTION
    if (domain === 'physics') {
      if (physicsMode === 'circuit') {
        const voltage = Math.max(2, Math.round((sliderVal / 100) * 24));
        const resistance = 4;
        const current = (voltage / resistance).toFixed(1);
        const glowOpacity = Math.min(1, 0.25 + (voltage / 24) * 0.75);

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
              <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                <span>Battery Voltage (V): <strong>{voltage} V</strong> &bull; R = {resistance} Ω &rarr; Current I = <strong>{current} A</strong></span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                value={sliderVal}
                onChange={(e) => setSliderVal(Number(e.target.value))}
                className="w-48 accent-[#722F45] cursor-pointer"
              />
            </div>

            <svg viewBox="0 0 560 260" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
              <rect x="115" y="55" width="330" height="150" rx="14" fill="none" stroke="#722F45" strokeWidth="4" />
              {/* Battery */}
              <rect x="82" y="102" width="66" height="54" rx="10" fill="#FAF4EE" stroke="#722F45" strokeWidth="2.5" />
              <text x="115" y="126" textAnchor="middle" fontSize="12" fontWeight="800" fill="#722F45">{voltage} V</text>
              <text x="115" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5A454C">Source</text>
              {/* Resistor */}
              <rect x="230" y="38" width="100" height="34" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="280" y="59" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350F">R = {resistance} Ω</text>
              {/* Lamp / Load */}
              <circle cx="445" cy="130" r="28" fill={`rgba(250,204,21,${glowOpacity})`} stroke="#D97706" strokeWidth="3" />
              <text x="445" y="134" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">{current} A</text>
              {/* Current direction arrow */}
              <path d="M 240 205 L 320 205" stroke="#10B981" strokeWidth="4" />
              <polygon points="320,198 336,205 320,212" fill="#10B981" />
              <text x="280" y="236" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065F46">
                Ohm’s Law Flow: I = V / R = {voltage} / {resistance} = {current} Amperes
              </text>
            </svg>
          </div>
        );
      }

      if (physicsMode === 'optics') {
        const incDeg = Math.max(10, Math.min(75, Math.round(10 + (sliderVal / 100) * 65)));
        const nGlass = 1.5;
        const refRad = Math.asin(Math.sin((incDeg * Math.PI) / 180) / nGlass);
        const refDeg = ((refRad * 180) / Math.PI).toFixed(1);
        const ix = 280 - 110 * Math.sin((incDeg * Math.PI) / 180);
        const iy = 135 - 110 * Math.cos((incDeg * Math.PI) / 180);
        const rx = 280 + 110 * Math.sin(refRad);
        const ry = 135 + 110 * Math.cos(refRad);

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
              <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                <span>Angle of Incidence i = <strong>{incDeg}°</strong> &rarr; Refracted Angle r = <strong>{refDeg}°</strong></span>
              </label>
              <input
                type="range"
                min={10}
                max={95}
                value={sliderVal}
                onChange={(e) => setSliderVal(Number(e.target.value))}
                className="w-48 accent-[#722F45] cursor-pointer"
              />
            </div>

            <svg viewBox="0 0 560 265" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
              <rect x="30" y="135" width="500" height="105" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="1.5" />
              <line x1="280" y1="20" x2="280" y2="245" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
              <line x1={ix} y1={iy} x2="280" y2="135" stroke="#F59E0B" strokeWidth="3.5" />
              <line x1="280" y1="135" x2={rx} y2={ry} stroke="#722F45" strokeWidth="3.5" />
              <circle cx="280" cy="135" r="5" fill="#722F45" />
              <text x="70" y="45" fontSize="11.5" fontWeight="700" fill="#475569">Medium 1: Air (n₁ = 1.0)</text>
              <text x="70" y="160" fontSize="11.5" fontWeight="700" fill="#0369A1">Medium 2: Glass (n₂ = 1.5)</text>
              <text x="280" y="256" textAnchor="middle" fontSize="11" fontWeight="700" fill="#722F45">
                Snell’s Law: 1.0 sin({incDeg}°) = 1.5 sin({refDeg}°) — Ray bends toward the normal
              </text>
            </svg>
          </div>
        );
      }

      // Default Physics: Projectile / Motion Vectors
      const angleDeg = Math.max(15, Math.min(75, Math.round(15 + (sliderVal / 100) * 60)));
      const rad = (angleDeg * Math.PI) / 180;
      const g = 9.8;
      const v0 = 28;
      const totalT = (2 * v0 * Math.sin(rad)) / g;
      const range = v0 * Math.cos(rad) * totalT;
      const maxH = (v0 * Math.sin(rad)) ** 2 / (2 * g);
      const scaleX = 4.5;
      const scaleY = 4.2;

      const arcPts = Array.from({ length: 33 }, (_, i) => {
        const t = (i / 32) * totalT;
        const x = 65 + v0 * Math.cos(rad) * t * scaleX;
        const y = 215 - (v0 * Math.sin(rad) * t - 0.5 * g * t * t) * scaleY;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF4EE] p-3.5 rounded-2xl border border-[#D5A3AE]/60">
            <label className="text-xs font-bold text-[#722F45] flex items-center gap-2">
              <Sliders className="w-4 h-4" />
              <span>Launch Angle θ: <strong>{angleDeg}°</strong> &bull; Max Height: <strong>{maxH.toFixed(1)} m</strong> &bull; Range: <strong>{range.toFixed(1)} m</strong></span>
            </label>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="w-48 accent-[#722F45] cursor-pointer"
            />
          </div>

          <svg viewBox="0 0 560 260" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <line x1="40" y1="215" x2="520" y2="215" stroke="#94A3B8" strokeWidth="2.5" />
            <polyline fill="none" stroke="#722F45" strokeWidth="3.5" strokeDasharray="6 3" points={arcPts} />
            <circle cx="65" cy="215" r="6" fill="#F59E0B" stroke="#722F45" strokeWidth="2" />
            <line x1="65" y1="215" x2={65 + Math.cos(rad) * 75} y2={215 - Math.sin(rad) * 75} stroke="#10B981" strokeWidth="3" />
            <text x="280" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#722F45">
              Parabolic Motion: Horizontal Range R = (u² sin 2θ)/g • Peak occurs at t = u sin θ / g
            </text>
          </svg>
        </div>
      );
    }

    // 6. CHEMISTRY — REACTION ENERGY PROFILE (EXOTHERMIC vs ENDOTHERMIC + CATALYST)
    if (domain === 'chemistry') {
      const reactantY = chemExothermic ? 115 : 175;
      const productY = chemExothermic ? 185 : 105;
      const peakY = chemCatalyst ? 78 : 42;

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF4EE] p-3 rounded-2xl border border-[#D5A3AE]/60">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setChemExothermic(true)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  chemExothermic ? 'bg-[#722F45] text-white' : 'bg-white border border-[#D5A3AE]/60 text-[#2D2226]'
                }`}
              >
                Exothermic (ΔH &lt; 0)
              </button>
              <button
                type="button"
                onClick={() => setChemExothermic(false)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  !chemExothermic ? 'bg-[#722F45] text-white' : 'bg-white border border-[#D5A3AE]/60 text-[#2D2226]'
                }`}
              >
                Endothermic (ΔH &gt; 0)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setChemCatalyst((p) => !p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                chemCatalyst
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white text-emerald-800 border-emerald-400'
              }`}
            >
              {chemCatalyst ? '✓ Catalyst Active (Lower Eₐ)' : '+ Add Catalyst'}
            </button>
          </div>

          <svg viewBox="0 0 560 265" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <line x1="65" y1="25" x2="65" y2="220" stroke="#64748B" strokeWidth="2" />
            <line x1="65" y1="220" x2="515" y2="220" stroke="#64748B" strokeWidth="2" />
            <text x="20" y="125" fontSize="11" fontWeight="700" fill="#475569" transform="rotate(-90 20 125)">Potential Energy</text>
            <text x="290" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#475569">Reaction Progress &rarr;</text>

            {/* Uncatalyzed dashed reference if catalyst on */}
            {chemCatalyst && (
              <path
                d={`M 85 ${reactantY} L 160 ${reactantY} C 225 ${reactantY}, 235 42, 285 42 C 335 42, 345 ${productY}, 410 ${productY} L 495 ${productY}`}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
            )}
            {/* Active energy curve */}
            <path
              d={`M 85 ${reactantY} L 160 ${reactantY} C 225 ${reactantY}, 235 ${peakY}, 285 ${peakY} C 335 ${peakY}, 345 ${productY}, 410 ${productY} L 495 ${productY}`}
              fill="none"
              stroke={chemCatalyst ? '#059669' : '#722F45'}
              strokeWidth="4"
            />
            <text x="122" y={reactantY - 10} textAnchor="middle" fontSize="12" fontWeight="800" fill="#722F45">Reactants</text>
            <text x="452" y={productY - 10} textAnchor="middle" fontSize="12" fontWeight="800" fill="#065F46">Products</text>
            <text x="285" y={peakY - 10} textAnchor="middle" fontSize="11" fontWeight="800" fill="#D97706">
              {chemCatalyst ? 'Lowered Eₐ Peak (Catalyzed)' : 'Activation Energy (Eₐ)'}
            </text>
          </svg>
        </div>
      );
    }

    // 7. ECONOMICS — INTERACTIVE DEMAND & SUPPLY CURVES
    if (domain === 'economics') {
      const dOffset = econDemandShift * 42;
      const sOffset = econSupplyShift * 42;
      // Intersection of Demand: y = 60 + 0.6*(x - 140 - dOffset) and Supply: y = 210 - 0.6*(x - 140 - sOffset)
      const eqX = 280 + (dOffset + sOffset) / 2;
      const eqY = 135 - (dOffset - sOffset) * 0.3;

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF4EE] p-3 rounded-2xl border border-[#D5A3AE]/60 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-[#722F45]">Demand:</span>
              {(['Decrease', 'Normal', 'Increase'] as const).map((lbl, idx) => {
                const val = (idx - 1) as -1 | 0 | 1;
                return (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setEconDemandShift(val)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      econDemandShift === val ? 'bg-[#722F45] text-white' : 'bg-white border border-[#D5A3AE]/60'
                    }`}
                  >
                    {lbl}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-emerald-800">Supply:</span>
              {(['Decrease', 'Normal', 'Increase'] as const).map((lbl, idx) => {
                const val = (idx - 1) as -1 | 0 | 1;
                return (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setEconSupplyShift(val)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      econSupplyShift === val ? 'bg-emerald-700 text-white' : 'bg-white border border-emerald-300'
                    }`}
                  >
                    {lbl}
                  </button>
                );
              })}
            </div>
          </div>

          <svg viewBox="0 0 560 265" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <line x1="75" y1="25" x2="75" y2="215" stroke="#64748B" strokeWidth="2" />
            <line x1="75" y1="215" x2="500" y2="215" stroke="#64748B" strokeWidth="2" />
            <text x="35" y="120" fontSize="11" fontWeight="700" fill="#475569" transform="rotate(-90 35 120)">Price (P)</text>
            <text x="290" y="238" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Quantity (Q)</text>

            {/* Demand Curve D */}
            <line x1={165 + dOffset} y1="55" x2={395 + dOffset} y2="200" stroke="#722F45" strokeWidth="3.5" />
            <text x={398 + dOffset} y="198" fontSize="12" fontWeight="800" fill="#722F45">D</text>

            {/* Supply Curve S */}
            <line x1={165 + sOffset} y1="200" x2={395 + sOffset} y2="55" stroke="#059669" strokeWidth="3.5" />
            <text x={398 + sOffset} y="58" fontSize="12" fontWeight="800" fill="#059669">S</text>

            {/* Equilibrium guides */}
            <line x1="75" y1={eqY} x2={eqX} y2={eqY} stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={eqX} y1={eqY} x2={eqX} y2="215" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx={eqX} cy={eqY} r="7" fill="#F59E0B" stroke="#722F45" strokeWidth="2" />
            <text x={eqX + 12} y={eqY - 6} fontSize="11.5" fontWeight="800" fill="#92400E">E* (Equilibrium)</text>
          </svg>
        </div>
      );
    }

    // 8. COMMERCE / ACCOUNTANCY — ACCOUNTING PIPELINE & DUAL-ASPECT SCALE
    if (domain === 'commerce') {
      const stages = [
        { title: '1. Voucher', detail: 'Invoices, receipts & bank slips record exact transaction value.' },
        { title: '2. Journal', detail: 'Every transaction splits cleanly into equal Debit & Credit entries.' },
        { title: '3. Ledger', detail: 'Entries group by account (Cash, Sales, Capital, Suppliers).' },
        { title: '4. Trial Balance', detail: 'Confirms Total Debits = Total Credits before closing.' },
        { title: '5. Final Accounts', detail: 'Produces Profit & Loss Statement and Balance Sheet.' }
      ];
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {stages.map((st, idx) => (
              <button
                key={st.title}
                type="button"
                onClick={() => setActiveFlowStep(idx)}
                className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                  activeFlowStep === idx
                    ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                    : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
                }`}
              >
                <span className={`text-[10px] font-extrabold uppercase block ${activeFlowStep === idx ? 'text-amber-300' : 'text-[#8C4057]'}`}>
                  Stage {idx + 1}
                </span>
                <span className="text-xs font-extrabold">{st.title.replace(/^\d\.\s/, '')}</span>
              </button>
            ))}
          </div>

          <svg viewBox="0 0 560 190" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            {stages.map((st, idx) => {
              const x = 18 + idx * 108;
              const isAct = activeFlowStep === idx;
              return (
                <g key={st.title}>
                  {idx < stages.length - 1 && (
                    <line x1={x + 92} y1="70" x2={x + 108} y2="70" stroke="#722F45" strokeWidth="2.5" />
                  )}
                  <rect
                    x={x}
                    y="38"
                    width="92"
                    height="64"
                    rx="12"
                    fill={isAct ? '#722F45' : '#FAF4EE'}
                    stroke={isAct ? '#F59E0B' : '#D5A3AE'}
                    strokeWidth="2.5"
                  />
                  <text
                    x={x + 46}
                    y="73"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={isAct ? '#FFFFFF' : '#722F45'}
                  >
                    {st.title.replace(/^\d\.\s/, '')}
                  </text>
                </g>
              );
            })}
            <text x="280" y="142" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2D2226">
              {stages[activeFlowStep]?.detail}
            </text>
            <text x="280" y="168" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">
              Golden Balance Check: Assets = Liabilities + Owner’s Capital
            </text>
          </svg>
        </div>
      );
    }

    // 9. COMPUTER SCIENCE — INTERACTIVE LIFO STACK VISUALIZER
    if (domain === 'cs') {
      const handlePush = () => {
        if (csStack.length >= 5) return;
        const nextVal = 10 + ((csStack.length * 19 + 33) % 85);
        setCsStack((prev) => [...prev, nextVal]);
      };
      const handlePop = () => {
        if (csStack.length === 0) return;
        setCsStack((prev) => prev.slice(0, -1));
      };
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF4EE] p-3 rounded-2xl border border-[#D5A3AE]/60">
            <span className="text-xs font-bold text-[#722F45]">
              Interactive Stack (LIFO — Last In, First Out) &bull; Size: {csStack.length}/5
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePush}
                disabled={csStack.length >= 5}
                className="px-3 py-1.5 rounded-xl bg-[#722F45] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Push Item
              </button>
              <button
                type="button"
                onClick={handlePop}
                disabled={csStack.length === 0}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#D5A3AE] text-[#722F45] text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                Pop Top
              </button>
            </div>
          </div>

          <svg viewBox="0 0 560 220" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
            <path d="M 205 30 L 205 190 L 355 190 L 355 30" fill="none" stroke="#722F45" strokeWidth="4" />
            {csStack.map((val, idx) => {
              const y = 156 - idx * 30;
              const isTop = idx === csStack.length - 1;
              return (
                <g key={`${val}-${idx}`}>
                  <rect
                    x="215"
                    y={y}
                    width="130"
                    height="25"
                    rx="6"
                    fill={isTop ? '#722F45' : '#FAF4EE'}
                    stroke={isTop ? '#F59E0B' : '#D5A3AE'}
                    strokeWidth="2"
                  />
                  <text x="280" y={y + 16} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={isTop ? '#FFFFFF' : '#2D2226'}>
                    Value: {val} {isTop ? '(TOP)' : ''}
                  </text>
                </g>
              );
            })}
            <text x="450" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
              O(1) Time Complexity
            </text>
            <text x="450" y="114" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748B">
              Used in Undo, Call Stack
            </text>
          </svg>
        </div>
      );
    }

    // 10. BIOLOGY / CIVICS / HISTORY — INTERACTIVE CONNECTED PATHWAY FLOWCHART
    const pathwaySteps =
      domain === 'biology'
        ? [
            { title: '1. Input / Stimulus', detail: 'Cells or organs receive water, nutrients, signals, or genetic code.' },
            { title: '2. Biochemical Process', detail: 'Enzymes & organelles convert energy or express genes accurately.' },
            { title: '3. Regulation', detail: 'Feedback mechanisms maintain internal homeostasis & balance.' },
            { title: '4. Living Outcome', detail: 'Growth, immunity, ATP energy, or adaptation occurs reliably.' }
          ]
        : domain === 'civics'
        ? [
            { title: '1. Constitution', detail: 'Supreme legal framework defining Fundamental Rights & Structure.' },
            { title: '2. Legislature', detail: 'Parliament & State Assemblies debate and enact public laws.' },
            { title: '3. Executive', detail: 'Ministers and civil services implement welfare & policies.' },
            { title: '4. Judiciary', detail: 'Courts uphold constitutional validity and protect citizens’ rights.' }
          ]
        : [
            { title: '1. Background Causes', detail: 'Social, economic, and political conditions build momentum.' },
            { title: '2. Primary Sources', detail: 'Inscriptions, charters, and eyewitness archives verify facts.' },
            { title: '3. Turning Point', detail: 'Key reforms, movements, or events reshape institutions.' },
            { title: '4. Long-Term Impact', detail: 'Lasting cultural, constitutional, and regional legacy emerges.' }
          ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {pathwaySteps.map((st, idx) => (
            <button
              key={st.title}
              type="button"
              onClick={() => setActiveFlowStep(idx)}
              className={`p-3 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                activeFlowStep === idx
                  ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                  : 'bg-[#FAF4EE] text-[#2D2226] border-[#D5A3AE]/60 hover:border-[#722F45]'
              }`}
            >
              <span className={`text-[10px] font-extrabold uppercase block ${activeFlowStep === idx ? 'text-amber-300' : 'text-[#8C4057]'}`}>
                Step {idx + 1}
              </span>
              <span className="text-xs font-extrabold">{st.title.replace(/^\d\.\s/, '')}</span>
            </button>
          ))}
        </div>

        <svg viewBox="0 0 560 190" className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-[#D5A3AE]/60 p-2">
          {pathwaySteps.map((st, idx) => {
            const x = 22 + idx * 134;
            const isAct = activeFlowStep === idx;
            return (
              <g key={st.title}>
                {idx < pathwaySteps.length - 1 && (
                  <line x1={x + 114} y1="72" x2={x + 134} y2="72" stroke="#722F45" strokeWidth="3" />
                )}
                <rect
                  x={x}
                  y="40"
                  width="114"
                  height="64"
                  rx="14"
                  fill={isAct ? '#722F45' : '#FAF4EE'}
                  stroke={isAct ? '#F59E0B' : '#D5A3AE'}
                  strokeWidth="2.5"
                />
                <text
                  x={x + 57}
                  y="76"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill={isAct ? '#FFFFFF' : '#722F45'}
                >
                  {st.title.replace(/^\d\.\s/, '')}
                </text>
              </g>
            );
          })}
          <text x="280" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2D2226">
            {pathwaySteps[activeFlowStep]?.detail}
          </text>
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-[#D5A3AE]/70 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#722F45] text-white flex items-center justify-center shadow-sm shrink-0">
              {renderDomainIcon()}
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057] block">
                {boardLabel} &bull; {classLevel} ({stream}) &bull; {domainMeta[domain].badge}
              </span>
              <h3 className="font-extrabold text-base sm:text-lg text-[#722F45] leading-tight">
                {domainMeta[domain].label}: {focusTitle}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSliderVal(45);
              setActiveFlowStep(0);
              setChemExothermic(true);
              setChemCatalyst(false);
              setEconDemandShift(0);
              setEconSupplyShift(0);
            }}
            className="px-3 py-1.5 rounded-xl bg-[#FAF4EE] border border-[#D5A3AE] text-xs font-bold text-[#722F45] hover:bg-[#D5A3AE]/20 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Visual</span>
          </button>
        </div>

        <p className="text-xs text-[#5A454C] leading-relaxed">
          Visualizing <strong>{focusTitle}</strong> ({subjectTitle}, Chapter {chapter.chapterNumber}) makes abstract rules easier to see and remember. Use the interactive controls below to observe how values, curves, or steps respond.
        </p>
      </div>

      {/* Main Interactive Visual Canvas */}
      <div className="p-5 sm:p-7 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 shadow-md">
        {renderVisualizationCanvas()}
      </div>

      {/* How to Read & Connect This Visual */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-1.5 shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#722F45] flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-[#8C4057]" />
            1. What This Diagram Shows
          </span>
          <p className="text-xs text-[#2D2226] leading-relaxed">
            {selectedTopic ? selectedTopic.simpleExplanation : chapter.introSimpleEnglish}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-300 space-y-1.5 shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            2. Governing Formula / Rule
          </span>
          <p className="text-xs font-mono font-bold text-[#722F45] break-words leading-relaxed">
            {formulaDisplay || primaryNote?.shortSummary || `Core steps inside ${chapter.chapterName}`}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-300 space-y-1.5 shadow-2xs">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1">
            <GitBranch className="w-3.5 h-3.5 text-emerald-600" />
            3. Exam Memory Tip
          </span>
          <p className="text-xs text-emerald-950 leading-relaxed font-medium">
            {selectedTopic?.revisionTakeaway ||
              primaryNote?.shortSummary ||
              `Connect ${focusTitle} visually before memorizing definitions.`}
          </p>
        </div>
      </div>
    </div>
  );
};
