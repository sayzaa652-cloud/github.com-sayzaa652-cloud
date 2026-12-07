import React, { useState, useEffect, useRef } from 'react';
import {
  Compass, GraduationCap, Sparkles, User, BrainCircuit,
  FileCheck, Map, Target, Bot, Briefcase, MessageSquare,
  Menu, X, ChevronDown, Home, Mic, Bookmark, CheckSquare,
  ShieldCheck, Activity
} from 'lucide-react';
import { StudentProfile } from '../types';

export type NavTab =
  | 'home'
  | 'quiz'
  | 'explorer'
  | 'weekly-quiz'
  | 'assessments'
  | 'roadmap'
  | 'skill-gaps'
  | 'chat'
  | 'voice-coach'
  | 'study-planet'
  | 'mentor'
  | 'careers'
  | 'ai-readiness'
  | 'privacy'
  | 'admin-health'
  | 'profile';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  profile: StudentProfile | null;
  onOpenProfileModal: () => void;
}

interface NavItemConfig {
  id: NavTab;
  label: string;
  mobileLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'primary' | 'xl-only' | 'more';
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'home', label: 'Home', icon: Home, group: 'primary' },
  { id: 'quiz', label: 'Find Stream', mobileLabel: 'Stream Quiz', icon: Sparkles, group: 'xl-only' },
  { id: 'explorer', label: 'Courses', icon: GraduationCap, group: 'primary' },
  { id: 'weekly-quiz', label: 'Weekly Quiz', mobileLabel: 'Quiz', icon: CheckSquare, group: 'primary' },
  { id: 'assessments', label: 'Assessments', icon: FileCheck, group: 'primary' },
  { id: 'roadmap', label: 'Roadmap', icon: Map, group: 'primary' },
  { id: 'skill-gaps', label: 'Skill Gaps', icon: Target, group: 'xl-only' },
  { id: 'chat', label: 'AI Chat', icon: MessageSquare, group: 'primary' },
  { id: 'voice-coach', label: 'English Voice', icon: Mic, group: 'more' },
  { id: 'study-planet', label: 'Study Planet', icon: Bookmark, group: 'more' },
  { id: 'mentor', label: 'Mentorship', icon: Bot, group: 'more' },
  { id: 'careers', label: 'Careers', icon: Briefcase, group: 'more' },
  { id: 'ai-readiness', label: 'AI Readiness', icon: BrainCircuit, group: 'more' },
  { id: 'privacy', label: 'Privacy Center', icon: ShieldCheck, group: 'more' },
  { id: 'admin-health', label: 'AI Health Admin', icon: Activity, group: 'more' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  profile,
  onOpenProfileModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
  };

  const isMoreActive = ['voice-coach', 'study-planet', 'mentor', 'careers', 'ai-readiness', 'privacy', 'admin-health'].includes(activeTab);
  const isXlOnlyActiveInLg = ['quiz', 'skill-gaps'].includes(activeTab);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#E8D5C4]/95 backdrop-blur-md border-b border-[#D5A3AE]/50 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16 sm:h-20">

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleSelectTab('home')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none group shrink-0 text-left min-w-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#722F45] text-white flex items-center justify-center shadow-md group-hover:bg-[#5C2436] transition-colors shrink-0">
              <Compass className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-serif-accent text-lg sm:text-2xl font-bold tracking-tight text-[#722F45] truncate">
                  PathFinder
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest font-bold px-1.5 sm:px-2 py-0.5 rounded bg-[#D5A3AE]/35 text-[#722F45] border border-[#D5A3AE]">
                  AI
                </span>
              </div>
              <p className="hidden sm:block text-[11px] font-medium text-[#6C555C] tracking-wide">
                Student Growth &amp; AI Readiness
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links (lg+ single clean row + More dropdown) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 min-w-0">
            {NAV_ITEMS.filter((item) => item.group === 'primary' || item.group === 'xl-only').map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const visibilityClass = item.group === 'xl-only' ? 'hidden xl:flex' : 'flex';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`${visibilityClass} items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#722F45] text-white shadow-xs'
                      : 'text-[#2D2226] hover:text-[#722F45] hover:bg-[#D5A3AE]/25'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-[#722F45]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* More Dropdown for Secondary Tools & xl-only items on lg viewports */}
            <div className="relative" ref={moreMenuRef}>
              <button
                type="button"
                aria-expanded={moreMenuOpen}
                aria-haspopup="menu"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                className={`flex items-center gap-1 px-3 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMoreActive || isXlOnlyActiveInLg
                    ? 'bg-[#722F45] text-white shadow-xs'
                    : 'text-[#2D2226] hover:text-[#722F45] hover:bg-[#D5A3AE]/25'
                }`}
              >
                <span>More Tools</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#FAF4EE] border border-[#D5A3AE]/70 shadow-xl p-1.5 z-50 animate-fade-in"
                >
                  {NAV_ITEMS.filter((item) => item.group === 'xl-only').map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectTab(item.id)}
                        className={`xl:hidden w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#722F45] text-white'
                            : 'text-[#2D2226] hover:text-[#722F45] hover:bg-[#D5A3AE]/20'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#722F45]'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  {NAV_ITEMS.filter((item) => item.group === 'more').map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectTab(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#722F45] text-white'
                            : 'text-[#2D2226] hover:text-[#722F45] hover:bg-[#D5A3AE]/20'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#722F45]'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls: Profile CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {profile ? (
              <button
                type="button"
                onClick={() => handleSelectTab('profile')}
                className={`flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border transition-all shadow-xs text-left cursor-pointer min-h-[40px] ${
                  activeTab === 'profile'
                    ? 'bg-[#722F45] text-white border-[#722F45]'
                    : 'bg-[#FAF4EE] hover:bg-[#D5A3AE]/20 border-[#D5A3AE]/60 text-[#722F45]'
                }`}
                aria-label="Open Student Profile"
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                  activeTab === 'profile' ? 'bg-white text-[#722F45]' : 'bg-[#722F45] text-white'
                }`}>
                  {profile.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className={`font-bold truncate max-w-[110px] text-[13px] ${
                    activeTab === 'profile' ? 'text-white' : 'text-[#722F45]'
                  }`}>
                    {profile.name}
                  </p>
                  <p className={`text-[10px] truncate max-w-[110px] ${
                    activeTab === 'profile' ? 'text-[#F5EDE4]/90' : 'text-[#6C555C]'
                  }`}>
                    {profile.specialization || profile.streamOrGroup || profile.educationLevel}
                  </p>
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenProfileModal();
                }}
                className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all shadow-sm cursor-pointer min-h-[40px] whitespace-nowrap"
              >
                <User className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Onboarding</span>
                <span className="hidden sm:inline">Student Onboarding</span>
              </button>
            )}

            {/* Mobile & Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-[#FAF4EE] hover:bg-[#D5A3AE]/25 border border-[#D5A3AE]/60 text-[#722F45] flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer (< lg) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#D5A3AE]/50 bg-[#FAF4EE] shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto animate-fade-in"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#722F45] text-white shadow-xs'
                        : 'bg-white/70 text-[#2D2226] hover:bg-[#D5A3AE]/20 hover:text-[#722F45] border border-[#D5A3AE]/35'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#722F45]'}`} />
                    <span>{item.mobileLabel || item.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleSelectTab('profile')}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-3 cursor-pointer sm:col-span-2 ${
                  activeTab === 'profile'
                    ? 'bg-[#722F45] text-white shadow-xs'
                    : 'bg-white/70 text-[#2D2226] hover:bg-[#D5A3AE]/20 hover:text-[#722F45] border border-[#D5A3AE]/35'
                }`}
              >
                <User className={`w-4 h-4 shrink-0 ${activeTab === 'profile' ? 'text-white' : 'text-[#722F45]'}`} />
                <span>Portfolio &amp; Profile</span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
