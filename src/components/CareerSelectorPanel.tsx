import React, { useMemo, useState } from 'react';
import { Check, Layers, Search, Sparkles, X } from 'lucide-react';
import {
  CareerCategoryId,
  CareerPathwayDefinition,
  CareerSpecializationOption
} from '../types/careerRoadmapTypes';
import { CareerCategoryInfo, FEATURED_CORE_ROLE_IDS } from '../data/roadmap';

interface CareerSelectorPanelProps {
  pathways: CareerPathwayDefinition[];
  categories: CareerCategoryInfo[];
  selectedCareerId: string;
  selectedSpecializationId: string;
  specializations: CareerSpecializationOption[];
  onSelectCareer: (careerId: string) => void;
  onSelectSpecialization: (specId: string) => void;
}

export const CareerSelectorPanel: React.FC<CareerSelectorPanelProps> = ({
  pathways,
  categories,
  selectedCareerId,
  selectedSpecializationId,
  specializations,
  onSelectCareer,
  onSelectSpecialization
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CareerCategoryId | 'all'>('all');
  const [showAllInCategory, setShowAllInCategory] = useState(false);

  const featuredSet = useMemo(() => new Set(FEATURED_CORE_ROLE_IDS), []);

  const filteredPathways = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return pathways.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const specText = (p.specializations || [])
        .map((s) => `${s.title} ${s.summary}`)
        .join(' ')
        .toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        specText.includes(q)
      );
    });
  }, [pathways, activeCategory, searchQuery]);

  // Prioritize selected career & 8 preserved starter roles near top when browsing 'all' without search
  const orderedPathways = useMemo(() => {
    if (searchQuery.trim() || activeCategory !== 'all') return filteredPathways;
    const starter: CareerPathwayDefinition[] = [];
    const others: CareerPathwayDefinition[] = [];
    for (const p of filteredPathways) {
      if (featuredSet.has(p.id) || p.id === 'doctor' || p.id === 'fashion-designer' || p.id === 'school-teacher' || p.id === 'human-resources' || p.id === 'lawyer') {
        starter.push(p);
      } else {
        others.push(p);
      }
    }
    return [...starter, ...others];
  }, [filteredPathways, searchQuery, activeCategory, featuredSet]);

  const visiblePathways = useMemo(() => {
    if (searchQuery.trim() || showAllInCategory || orderedPathways.length <= 12) {
      return orderedPathways;
    }
    const base = orderedPathways.slice(0, 12);
    if (!base.some((p) => p.id === selectedCareerId)) {
      const selected = orderedPathways.find((p) => p.id === selectedCareerId);
      if (selected) return [selected, ...base.slice(0, 11)];
    }
    return base;
  }, [orderedPathways, searchQuery, showAllInCategory, selectedCareerId]);

  return (
    <div className="bg-[#FFFDFB] border border-[#DFCEBE] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#392337]">
            Explore Professions & Career Areas
          </h2>
          <p className="text-xs text-[#5E4A5C]">
            Search by profession or specialization ({pathways.length} structured pathways across {categories.length} career areas).
          </p>
        </div>

        {/* Live Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#722F45] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search role or specialty (e.g. Fashion, Doctor, SEO)..."
            aria-label="Search professions and specializations"
            className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl border border-[#DFCEBE] bg-[#FAF4EE]/60 text-sm text-[#392337] placeholder:text-[#8E768A] focus:outline-none focus:ring-2 focus:ring-[#722F45]/30 focus:border-[#722F45]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear career search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#5E4A5C] hover:text-[#392337] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Career area filters">
        <button
          type="button"
          onClick={() => {
            setActiveCategory('all');
            setShowAllInCategory(false);
          }}
          className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#722F45] text-white border-[#722F45]'
              : 'bg-[#FAF4EE] text-[#392337] border-[#DFCEBE] hover:border-[#722F45]/50'
          }`}
        >
          All Areas ({pathways.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setActiveCategory(cat.id);
              setShowAllInCategory(true);
            }}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-[#722F45] text-white border-[#722F45]'
                : 'bg-[#FAF4EE] text-[#392337] border-[#DFCEBE] hover:border-[#722F45]/50'
            }`}
          >
            {cat.label} ({cat.count})
          </button>
        ))}
      </div>

      {/* Profession Selection Grid */}
      {visiblePathways.length === 0 ? (
        <div className="rounded-2xl bg-[#FAF4EE]/70 border border-[#DFCEBE] p-5 text-center">
          <p className="text-sm font-semibold text-[#392337]">No matching profession found for "{searchQuery}".</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#DFCEBE] text-xs font-semibold text-[#722F45] hover:border-[#722F45] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
            {visiblePathways.map((item) => {
              const isSelected = item.id === selectedCareerId;
              const specCount = item.specializations?.length || 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCareer(item.id)}
                  className={`text-left rounded-2xl p-3 border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#722F45] text-white border-[#722F45] shadow-md'
                      : 'bg-[#FAF4EE]/55 text-[#392337] border-[#DFCEBE] hover:border-[#722F45]/60 hover:bg-[#FAF4EE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold leading-snug">{item.title}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span className={isSelected ? 'text-[#F8E7EB]' : 'text-[#6B5768]'}>
                      {item.categoryLabel}
                    </span>
                    {specCount > 0 && (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isSelected ? 'text-white' : 'text-[#722F45]'
                        }`}
                      >
                        <Layers className="w-3 h-3" />
                        {specCount} specializations
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {orderedPathways.length > 12 && !searchQuery.trim() && activeCategory === 'all' && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInCategory((prev) => !prev)}
                className="px-4 py-2 rounded-xl border border-[#DFCEBE] bg-[#FAF4EE] hover:border-[#722F45] text-xs font-semibold text-[#722F45] cursor-pointer"
              >
                {showAllInCategory
                  ? 'Show Featured Professions Only'
                  : `Show All ${orderedPathways.length} Professions`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Optional Specialization Selector */}
      {specializations.length > 0 && (
        <div className="pt-3 border-t border-[#DFCEBE]/80">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#722F45]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#392337]">
                Choose a Specialization (Optional)
              </span>
            </div>
            <span className="text-xs text-[#5E4A5C]">
              Progress is tracked separately for each specialization.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelectSpecialization('')}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                !selectedSpecializationId
                  ? 'bg-[#392337] text-white border-[#392337]'
                  : 'bg-white text-[#392337] border-[#DFCEBE] hover:border-[#722F45]'
              }`}
            >
              Broad Overview (All Focus Areas)
            </button>
            {specializations.map((spec) => {
              const active = selectedSpecializationId === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => onSelectSpecialization(spec.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#722F45] text-white border-[#722F45]'
                      : 'bg-white text-[#392337] border-[#DFCEBE] hover:border-[#722F45]'
                  }`}
                >
                  {spec.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
