import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Hash, Grid, ShieldCheck, Layers, Combine, PieChart, Sparkles,
  Zap, Compass, Monitor, Code, FileSpreadsheet, Brain, FlaskConical,
  MessageSquare, Shield, Globe, IndianRupee, Lightbulb, ChevronRight,
  CheckCircle2, ZoomIn, ZoomOut, Maximize2, ArrowDownRight
} from 'lucide-react';
import { EnhancedMindMapData, EnhancedMindMapBranch } from '../data/intermediateTopicEnhancer';

interface ConnectedMindMapViewerProps {
  mindMap: EnhancedMindMapData;
  contextSubtitle?: string;
  onSelectBranchJumpToNote?: (branchTitle: string) => void;
}

const COLOR_THEMES: Record<EnhancedMindMapBranch['colorTheme'], {
  nodeBg: string;
  nodeBorder: string;
  badgeBg: string;
  stroke: string;
  text: string;
  lightBg: string;
  gradient: string;
}> = {
  amber: {
    nodeBg: 'bg-[#FEF3C7]',
    nodeBorder: 'border-[#F59E0B]',
    badgeBg: 'bg-[#F59E0B]/20 text-[#78350F]',
    stroke: '#F59E0B',
    text: 'text-[#78350F]',
    lightBg: 'bg-[#FFFBEB]',
    gradient: 'from-[#F59E0B] to-[#D97706]'
  },
  emerald: {
    nodeBg: 'bg-[#D1FAE5]',
    nodeBorder: 'border-[#10B981]',
    badgeBg: 'bg-[#10B981]/20 text-[#065F46]',
    stroke: '#10B981',
    text: 'text-[#065F46]',
    lightBg: 'bg-[#ECFDF5]',
    gradient: 'from-[#10B981] to-[#059669]'
  },
  sky: {
    nodeBg: 'bg-[#E0F2FE]',
    nodeBorder: 'border-[#0EA5E9]',
    badgeBg: 'bg-[#0EA5E9]/20 text-[#075985]',
    stroke: '#0EA5E9',
    text: 'text-[#075985]',
    lightBg: 'bg-[#F0F9FF]',
    gradient: 'from-[#0EA5E9] to-[#0284C7]'
  },
  purple: {
    nodeBg: 'bg-[#F3E8FF]',
    nodeBorder: 'border-[#A855F7]',
    badgeBg: 'bg-[#A855F7]/20 text-[#581C87]',
    stroke: '#A855F7',
    text: 'text-[#581C87]',
    lightBg: 'bg-[#FAF5FF]',
    gradient: 'from-[#A855F7] to-[#7E22CE]'
  },
  rose: {
    nodeBg: 'bg-[#FFE4E6]',
    nodeBorder: 'border-[#F43F5E]',
    badgeBg: 'bg-[#F43F5E]/20 text-[#881337]',
    stroke: '#F43F5E',
    text: 'text-[#881337]',
    lightBg: 'bg-[#FFF1F2]',
    gradient: 'from-[#F43F5E] to-[#BE123C]'
  },
  indigo: {
    nodeBg: 'bg-[#E0E7FF]',
    nodeBorder: 'border-[#6366F1]',
    badgeBg: 'bg-[#6366F1]/20 text-[#3730A3]',
    stroke: '#6366F1',
    text: 'text-[#3730A3]',
    lightBg: 'bg-[#EEF2FF]',
    gradient: 'from-[#6366F1] to-[#4338CA]'
  },
  teal: {
    nodeBg: 'bg-[#CCFBF1]',
    nodeBorder: 'border-[#14B8A6]',
    badgeBg: 'bg-[#14B8A6]/20 text-[#134E4A]',
    stroke: '#14B8A6',
    text: 'text-[#134E4A]',
    lightBg: 'bg-[#F0FDF4]',
    gradient: 'from-[#14B8A6] to-[#0D9488]'
  },
  coral: {
    nodeBg: 'bg-[#FFEDD5]',
    nodeBorder: 'border-[#F97316]',
    badgeBg: 'bg-[#F97316]/20 text-[#7C2D12]',
    stroke: '#F97316',
    text: 'text-[#7C2D12]',
    lightBg: 'bg-[#FFF7ED]',
    gradient: 'from-[#F97316] to-[#EA580C]'
  }
};

function renderIconByName(name: string, className = 'w-4 h-4') {
  switch (name) {
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Hash': return <Hash className={className} />;
    case 'Grid': return <Grid className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'Combine': return <Combine className={className} />;
    case 'PieChart': return <PieChart className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'Monitor': return <Monitor className={className} />;
    case 'Code': return <Code className={className} />;
    case 'FileSpreadsheet': return <FileSpreadsheet className={className} />;
    case 'Brain': return <Brain className={className} />;
    case 'FlaskConical': return <FlaskConical className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'IndianRupee': return <IndianRupee className={className} />;
    default: return <Lightbulb className={className} />;
  }
}

export const ConnectedMindMapViewer: React.FC<ConnectedMindMapViewerProps> = ({
  mindMap,
  contextSubtitle,
  onSelectBranchJumpToNote
}) => {
  const [mindMapViewMode, setMindMapViewMode] = useState<'radial' | 'hierarchy'>('radial');
  const [mindMapZoom, setMindMapZoom] = useState<number>(1);
  const [expandAllMindMapSubtopics, setExpandAllMindMapSubtopics] = useState<boolean>(true);
  const [activeBranchId, setActiveBranchId] = useState<string>(mindMap.branches[0]?.id || '');

  useEffect(() => {
    if (mindMap.branches.length > 0) {
      setActiveBranchId(mindMap.branches[0].id);
    }
  }, [mindMap.id, mindMap.branches]);

  const activeBranch = useMemo(() => {
    return mindMap.branches.find((b) => b.id === activeBranchId) || mindMap.branches[0] || null;
  }, [mindMap.branches, activeBranchId]);

  return (
    <div className="space-y-5">
      {/* Header & View Controls */}
      <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C4057]">
            Connected Clickable Mind Map &bull; {contextSubtitle || mindMap.tagline}
          </span>
          <h3 className="font-extrabold text-sm sm:text-base text-[#722F45]">
            {mindMap.conceptHeading} ({mindMap.branches.length} Connected Branches)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {mindMapViewMode === 'radial' && (
            <div className="hidden sm:flex items-center gap-1 bg-[#FAF4EE] p-1 rounded-xl border border-[#D5A3AE]/60">
              <button
                type="button"
                onClick={() => setMindMapZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(1))))}
                title="Zoom Out"
                className="p-1.5 rounded-lg text-[#722F45] hover:bg-white cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-bold text-[#722F45] px-1">
                {Math.round(mindMapZoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setMindMapZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(1))))}
                title="Zoom In"
                className="p-1.5 rounded-lg text-[#722F45] hover:bg-white cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setMindMapZoom(1)}
                title="Reset Zoom"
                className="p-1.5 rounded-lg text-[#5A454C] hover:bg-white cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setExpandAllMindMapSubtopics((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                  expandAllMindMapSubtopics
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-[#722F45] border border-[#D5A3AE]/60'
                }`}
              >
                {expandAllMindMapSubtopics ? 'All Subtopics Shown' : 'Focus Active Branch'}
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5 bg-[#FAF4EE] p-1 rounded-xl border border-[#D5A3AE]/60">
            <button
              type="button"
              onClick={() => setMindMapViewMode('radial')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mindMapViewMode === 'radial'
                  ? 'bg-[#722F45] text-white shadow-xs'
                  : 'text-[#5A454C] hover:text-[#722F45]'
              }`}
            >
              Connected Map View
            </button>
            <button
              type="button"
              onClick={() => setMindMapViewMode('hierarchy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                mindMapViewMode === 'hierarchy'
                  ? 'bg-[#722F45] text-white shadow-xs'
                  : 'text-[#5A454C] hover:text-[#722F45]'
              }`}
            >
              Structured Hierarchy Tree
            </button>
          </div>
        </div>
      </div>

      {mindMapViewMode === 'hierarchy' ? (
        <div className="p-5 sm:p-7 rounded-3xl bg-[#FAF4EE] border-2 border-[#D5A3AE]/70 space-y-6 shadow-md">
          <div className="p-5 rounded-2xl bg-linear-to-r from-[#722F45] to-[#4A1D2D] text-white border-2 border-amber-300/80 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                Central Topic Node &bull; {mindMap.subject}
              </span>
              <h4 className="text-lg font-extrabold font-serif-accent">{mindMap.chapterName}</h4>
              <p className="text-xs text-white/85 mt-1">{mindMap.summary}</p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-white/15 text-amber-200 text-xs font-bold shrink-0">
              {mindMap.branches.length} Connected Sections
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mindMap.branches.map((branch, idx) => {
              const theme = COLOR_THEMES[branch.colorTheme];
              const isActive = activeBranch?.id === branch.id;
              return (
                <div
                  key={branch.id}
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${theme.lightBg} ${theme.nodeBorder} ${
                    isActive ? 'ring-2 ring-amber-400 shadow-lg' : 'hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${theme.badgeBg}`}>
                      {branch.connectionLabel || `Concept ${idx + 1}`}
                    </span>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white bg-linear-to-r ${theme.gradient}`}>
                      {renderIconByName(branch.iconName, 'w-3.5 h-3.5')}
                    </div>
                  </div>

                  <h5 className={`font-extrabold text-sm ${theme.text}`}>{branch.title}</h5>
                  <p className="text-xs text-[#2D2226] leading-relaxed">{branch.whatDoesItMean}</p>

                  {branch.subtopics && branch.subtopics.length > 0 && (
                    <div className="pt-2 border-t border-black/10 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                        Connected Subtopics:
                      </span>
                      <ul className="space-y-1 text-[11px] text-[#2D2226]">
                        {branch.subtopics.map((st, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5">
                            <span className="font-bold text-[#722F45]">&rarr;</span>
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {branch.formula && (
                    <div className="p-2.5 rounded-xl bg-white border border-amber-300 font-mono text-[11px] font-bold text-[#722F45] break-words">
                      {branch.formula}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Connected Canvas (7 Cols) */}
          <div className="lg:col-span-7 bg-linear-to-br from-[#FAF4EE] via-[#FFFDF9] to-[#FAF4EE] p-4 sm:p-5 rounded-3xl border-2 border-[#D5A3AE]/70 shadow-md flex flex-col justify-between overflow-hidden">
            {/* Mobile Connected Vertical Spine Tree (< sm) */}
            <div className="sm:hidden space-y-3">
              <div className="p-4 rounded-2xl bg-linear-to-br from-[#722F45] to-[#4A1D2D] text-white shadow-md border-2 border-amber-300/80 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Layers className="w-4 h-4 text-amber-300" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                    Central Topic
                  </span>
                </div>
                <h4 className="font-extrabold text-base leading-tight font-serif-accent">
                  {mindMap.chapterName}
                </h4>
              </div>

              <div className="border-l-4 border-[#722F45]/50 ml-3 pl-3 space-y-3">
                {mindMap.branches.map((branch, idx) => {
                  const isActive = activeBranch?.id === branch.id;
                  const theme = COLOR_THEMES[branch.colorTheme];
                  return (
                    <div key={branch.id} className="relative space-y-1.5">
                      <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-[#D5A3AE] text-[#722F45]">
                        &rarr; {branch.connectionLabel || `Branch ${idx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveBranchId(branch.id)}
                        className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
                          theme.nodeBg
                        } ${theme.nodeBorder} ${
                          isActive ? 'ring-2 ring-amber-400 shadow-md' : 'opacity-95'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white bg-linear-to-r ${theme.gradient}`}>
                            {renderIconByName(branch.iconName, 'w-4 h-4')}
                          </div>
                          <div className="min-w-0">
                            <h5 className={`font-bold text-xs leading-tight break-words ${theme.text}`}>
                              {branch.title}
                            </h5>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 shrink-0 ${theme.text}`} />
                      </button>

                      {branch.subtopics && branch.subtopics.length > 0 && (
                        <div className="ml-3 pl-3 border-l-2 border-dashed border-[#D5A3AE] space-y-1">
                          {branch.subtopics.slice(0, 3).map((st, sIdx) => (
                            <div
                              key={sIdx}
                              className="px-2.5 py-1 rounded-lg bg-white border border-[#D5A3AE]/50 text-[11px] text-[#2D2226] font-medium break-words"
                            >
                              <span className="font-bold text-[#722F45] mr-1">&bull;</span>
                              {st}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop / Tablet Interactive Multi-Level Connected SVG Mind Map (>= sm) */}
            <div className="hidden sm:block w-full overflow-auto max-h-[640px] rounded-2xl bg-white/60 border border-[#D5A3AE]/40 p-2">
              <div
                style={{
                  width: `${Math.round(740 * mindMapZoom)}px`,
                  height: `${Math.round(580 * mindMapZoom)}px`
                }}
                className="relative mx-auto transition-all duration-200"
              >
                <svg
                  viewBox="0 0 1000 780"
                  className="absolute inset-0 w-full h-full pointer-events-none z-0"
                >
                  <defs>
                    <marker id={`deg-mm-arrow-${mindMap.id}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0,1 L7,4 L0,7 Z" fill="#722F45" />
                    </marker>
                  </defs>

                  {mindMap.branches.map((branch, idx) => {
                    const total = mindMap.branches.length;
                    const angle = idx * ((2 * Math.PI) / total) - Math.PI / 2;
                    const cx = 500;
                    const cy = 390;
                    const rx = 250;
                    const ry = 205;
                    const bx = cx + rx * Math.cos(angle);
                    const by = cy + ry * Math.sin(angle);

                    const cp1x = cx + rx * 0.45 * Math.cos(angle);
                    const cp1y = cy + ry * 0.45 * Math.sin(angle);
                    const cp2x = bx - rx * 0.2 * Math.cos(angle);
                    const cp2y = by - ry * 0.2 * Math.sin(angle);

                    const isActive = activeBranch?.id === branch.id;
                    const theme = COLOR_THEMES[branch.colorTheme];
                    const showSub = expandAllMindMapSubtopics || isActive;
                    const subtopics = (branch.subtopics || []).slice(0, 3);

                    const lx = (cx + bx) / 2;
                    const ly = (cy + by) / 2;

                    return (
                      <g key={branch.id}>
                        <path
                          d={`M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${bx} ${by}`}
                          fill="none"
                          stroke={isActive ? theme.stroke : '#C08A9A'}
                          strokeWidth={isActive ? 4 : 2.5}
                          strokeDasharray={isActive ? 'none' : '5 3'}
                          markerEnd={`url(#deg-mm-arrow-${mindMap.id})`}
                        />

                        {branch.connectionLabel && (
                          <g transform={`translate(${lx}, ${ly})`}>
                            <rect
                              x="-48"
                              y="-10"
                              width="96"
                              height="20"
                              rx="8"
                              fill="#FFFFFF"
                              stroke={theme.stroke}
                              strokeWidth="1.2"
                            />
                            <text
                              x="0"
                              y="4"
                              textAnchor="middle"
                              fontSize="10"
                              fontWeight="700"
                              fill="#722F45"
                            >
                              {branch.connectionLabel.slice(0, 15)}
                            </text>
                          </g>
                        )}

                        {showSub &&
                          subtopics.map((st, sIdx) => {
                            const spreadOffset = (sIdx - (subtopics.length - 1) / 2) * 0.26;
                            const subAngle = angle + spreadOffset;
                            const sx = bx + 145 * Math.cos(subAngle);
                            const sy = by + 125 * Math.sin(subAngle);
                            const clampedX = Math.max(85, Math.min(915, sx));
                            const clampedY = Math.max(32, Math.min(748, sy));
                            const labelText = st.length > 24 ? `${st.slice(0, 22)}..` : st;

                            return (
                              <g key={`${branch.id}_sub_${sIdx}`}>
                                <path
                                  d={`M ${bx} ${by} Q ${(bx + clampedX) / 2} ${by}, ${clampedX} ${clampedY}`}
                                  fill="none"
                                  stroke={theme.stroke}
                                  strokeWidth={isActive ? 2.2 : 1.5}
                                  strokeOpacity={isActive ? 0.95 : 0.65}
                                />
                                <rect
                                  x={clampedX - 72}
                                  y={clampedY - 13}
                                  width="144"
                                  height="26"
                                  rx="8"
                                  fill={isActive ? '#FFFFFF' : '#FAF4EE'}
                                  stroke={theme.stroke}
                                  strokeWidth={isActive ? '1.8' : '1.1'}
                                />
                                <text
                                  x={clampedX}
                                  y={clampedY + 4}
                                  textAnchor="middle"
                                  fontSize="10"
                                  fontWeight="700"
                                  fill="#2D2226"
                                >
                                  {labelText}
                                </text>
                              </g>
                            );
                          })}
                      </g>
                    );
                  })}
                </svg>

                {/* Central Node */}
                <div
                  style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
                  className="absolute z-10 text-center"
                >
                  <div className="p-4 rounded-3xl bg-linear-to-br from-[#722F45] to-[#4A1D2D] text-white shadow-2xl border-4 border-amber-300/85 w-[176px]">
                    <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#722F45] flex items-center justify-center mx-auto mb-1.5 shadow-md font-bold">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-amber-300 bg-black/25 px-2 py-0.5 rounded-full inline-block mb-1">
                      Topic {mindMap.chapterNumber} Center
                    </span>
                    <h4 className="font-extrabold text-xs leading-tight font-serif-accent break-words">
                      {mindMap.chapterName}
                    </h4>
                  </div>
                </div>

                {/* Clickable Major Concept Nodes */}
                {mindMap.branches.map((branch, idx) => {
                  const total = mindMap.branches.length;
                  const angle = idx * ((2 * Math.PI) / total) - Math.PI / 2;
                  const leftPct = 50 + 25 * Math.cos(angle);
                  const topPct = 50 + 26.3 * Math.sin(angle);

                  const isActive = activeBranch?.id === branch.id;
                  const theme = COLOR_THEMES[branch.colorTheme];

                  return (
                    <button
                      type="button"
                      key={branch.id}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      onClick={() => setActiveBranchId(branch.id)}
                      className={`absolute z-20 cursor-pointer transition-all duration-200 text-left ${
                        isActive
                          ? 'scale-105 ring-4 ring-amber-400 shadow-xl z-30'
                          : 'hover:scale-105 opacity-95 shadow-md'
                      }`}
                    >
                      <div className={`p-2 rounded-2xl border-2 flex items-center gap-2 w-[156px] ${theme.nodeBg} ${theme.nodeBorder}`}>
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-white bg-linear-to-r ${theme.gradient} shadow-2xs`}>
                          {renderIconByName(branch.iconName, 'w-3 h-3')}
                        </div>
                        <div className="overflow-hidden min-w-0">
                          <span className="text-[8px] font-extrabold uppercase tracking-wider block text-gray-600 truncate">
                            {branch.connectionLabel || `Branch ${idx + 1}`}
                          </span>
                          <h5 className={`font-bold text-[10.5px] leading-tight truncate ${theme.text}`}>
                            {branch.title}
                          </h5>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-[#D5A3AE]/40 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6C555C]">
              <span>Click any branch node to explore definition, subtopics, formulas &amp; examples</span>
              <span className="font-bold text-[#722F45]">
                {mindMap.branches.length} Major Branches Connected
              </span>
            </div>
          </div>

          {/* Active Branch Inspector (5 Cols) */}
          <div className="lg:col-span-5">
            {activeBranch ? (
              <div className={`p-6 rounded-3xl border-2 shadow-xl space-y-4 ${COLOR_THEMES[activeBranch.colorTheme].lightBg} ${COLOR_THEMES[activeBranch.colorTheme].nodeBorder}`}>
                <div className="flex items-start justify-between gap-3 border-b border-black/10 pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white bg-linear-to-r ${COLOR_THEMES[activeBranch.colorTheme].gradient} shadow-md shrink-0`}>
                      {renderIconByName(activeBranch.iconName, 'w-5 h-5')}
                    </div>
                    <div>
                      <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${COLOR_THEMES[activeBranch.colorTheme].badgeBg}`}>
                        Connected Node &bull; {activeBranch.connectionLabel}
                      </span>
                      <h3 className="font-extrabold text-base text-[#2D2226] leading-tight mt-0.5">
                        {activeBranch.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                    Explanation (Easy English)
                  </span>
                  <p className="text-xs text-[#2D2226] leading-relaxed font-medium">
                    {activeBranch.whatDoesItMean}
                  </p>
                </div>

                {activeBranch.exactDefinition && (
                  <div className="space-y-1 p-3.5 rounded-2xl bg-amber-50/90 border border-amber-300 shadow-2xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block font-serif">
                      Key Definition:
                    </span>
                    <blockquote className="text-xs italic text-[#2D2226] leading-relaxed">
                      &ldquo;{activeBranch.exactDefinition}&rdquo;
                    </blockquote>
                  </div>
                )}

                {activeBranch.subtopics && activeBranch.subtopics.length > 0 && (
                  <div className="space-y-1.5 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                      Connected Subtopics ({activeBranch.subtopics.length}):
                    </span>
                    <ul className="space-y-1 text-xs text-[#2D2226]">
                      {activeBranch.subtopics.map((st, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-1.5">
                          <span className="text-[#722F45] font-bold">&rarr;</span>
                          <span className="leading-snug">{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeBranch.keyPoints && activeBranch.keyPoints.length > 0 && (
                  <div className="space-y-1.5 p-3.5 rounded-2xl bg-white/90 border border-black/5 shadow-2xs">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#722F45] block">
                      Key Points &amp; Concepts:
                    </span>
                    <ul className="space-y-1 text-xs text-[#2D2226]">
                      {activeBranch.keyPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeBranch.formula && (
                  <div className="p-3.5 rounded-2xl bg-white/95 border border-amber-300 text-xs font-mono font-bold text-[#722F45] shadow-2xs leading-relaxed break-words overflow-x-auto">
                    {activeBranch.formula}
                  </div>
                )}

                {activeBranch.example && (
                  <div className="p-3.5 rounded-2xl bg-purple-50/80 border border-purple-200 text-xs space-y-1 shadow-2xs">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-900 block">
                      Example Concept:
                    </span>
                    <p className="text-[#2D2226] leading-relaxed">{activeBranch.example}</p>
                  </div>
                )}

                {activeBranch.realLifeApp && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50/90 border border-emerald-300 text-xs space-y-1 shadow-2xs">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-900 block">
                      Real-Life Application:
                    </span>
                    <p className="text-emerald-950 leading-relaxed">{activeBranch.realLifeApp}</p>
                  </div>
                )}

                {onSelectBranchJumpToNote && (
                  <button
                    type="button"
                    onClick={() => onSelectBranchJumpToNote(activeBranch.title)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ArrowDownRight className="w-4 h-4 text-amber-300" />
                    <span>Open Full Notes Section for &ldquo;{activeBranch.title}&rdquo;</span>
                  </button>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
