import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  HelpCircle,
  AlertTriangle,
  Languages,
  CheckCircle2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BYOK_PROVIDER_ORDER,
  ByokProviderId,
} from '../utils/geminiKeyValidation';
import { PROVIDER_TUTORIAL_SPECS } from '../data/byokTutorials';
import {
  SCHEDULED_LANGUAGES,
  interpolateGuideTokens,
} from '../../shared/indicSetupI18n';
import type {
  ScheduledLanguageCode,
  ScheduledLanguageMeta,
  SetupGuideMessages,
} from '../../shared/indicSetupI18n';

interface ApiSetupGuideProps {
  selectedProvider: ByokProviderId;
  onSelectProvider: (pid: ByokProviderId) => void;
  languageCode: ScheduledLanguageCode;
  languageMeta: ScheduledLanguageMeta;
  messages: SetupGuideMessages;
  onSelectLanguage: (code: ScheduledLanguageCode) => void;
  onTriggerTranslate: (code?: ScheduledLanguageCode) => void;
  isTranslating?: boolean;
  isUnder18?: boolean;
  isGuardianAuthorizedMinor?: boolean;
  onClose?: () => void;
}

type GuideTab = 'tutorial' | 'what_is_key' | 'troubleshoot';

export const ApiSetupGuidePanel: React.FC<ApiSetupGuideProps> = ({
  selectedProvider,
  onSelectProvider,
  languageCode,
  languageMeta,
  messages,
  onSelectLanguage,
  onTriggerTranslate,
  isTranslating = false,
  isUnder18 = false,
  isGuardianAuthorizedMinor = false,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<GuideTab>('tutorial');

  const spec = PROVIDER_TUTORIAL_SPECS[selectedProvider] || PROVIDER_TUTORIAL_SPECS.google_gemini;

  const tokens: Record<string, string> = {
    provider: spec.providerName,
    console: spec.consoleName,
    website: spec.websiteHost,
    menuPath: spec.consoleMenuPath,
    genBtn: spec.generateButtonLabel,
  };

  const elevenSteps = [
    { num: 1, title: messages.step1Title, desc: messages.step1Desc },
    { num: 2, title: messages.step2Title, desc: messages.step2Desc },
    { num: 3, title: messages.step3Title, desc: messages.step3Desc },
    { num: 4, title: messages.step4Title, desc: messages.step4Desc },
    { num: 5, title: messages.step5Title, desc: messages.step5Desc },
    { num: 6, title: messages.step6Title, desc: messages.step6Desc },
    { num: 7, title: messages.step7Title, desc: messages.step7Desc },
    { num: 8, title: messages.step8Title, desc: messages.step8Desc },
    { num: 9, title: messages.step9Title, desc: messages.step9Desc },
    { num: 10, title: messages.step10Title, desc: messages.step10Desc },
    { num: 11, title: messages.step11Title, desc: messages.step11Desc },
  ].map((step) => ({
    num: step.num,
    title: interpolateGuideTokens(step.title, tokens),
    desc: interpolateGuideTokens(step.desc, tokens),
  }));

  const beginnerFaqs = [
    { q: messages.faq1Q, a: messages.faq1A },
    { q: messages.faq2Q, a: messages.faq2A },
    { q: messages.faq3Q, a: messages.faq3A },
    { q: messages.faq4Q, a: messages.faq4A },
    { q: messages.faq5Q, a: messages.faq5A },
    { q: messages.faq6Q, a: messages.faq6A },
    { q: messages.faq7Q, a: messages.faq7A },
    { q: messages.faq8Q, a: messages.faq8A },
  ];

  const errorFixes = [
    {
      title: messages.errInvalidTitle,
      fix: messages.errInvalidFix,
      code: 'HTTP 400 / 401',
    },
    {
      title: messages.errQuotaTitle,
      fix: messages.errQuotaFix,
      code: 'HTTP 429',
    },
    {
      title: messages.errAgeTitle,
      fix: messages.errAgeFix,
      code: spec.minAge === 18 ? '18+ Only' : '13–17 w/ Guardian',
    },
    {
      title: messages.errCopyTitle,
      fix: messages.errCopyFix,
      code: 'Copy Check',
    },
  ];

  return (
    <div
      id="api-setup-guide-section"
      dir={languageMeta.dir}
      className="font-multilingual rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE] overflow-hidden shadow-xs"
    >
      {/* Top Bar: Title, 22-Language Selector + Explicit Translate Button */}
      <div className="p-4 sm:p-5 bg-[#F9ECE0] border-b border-[#D5A3AE]/60 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <BookOpen className="w-5 h-5 text-[#722F45] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#722F45]">
                {messages.howToGetKeyBtn} — {spec.providerName}
              </h3>
              <p className="text-xs text-[#5A454C] leading-snug mt-0.5">
                {spec.consoleName} ({spec.websiteHost})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="guide-language-select"
              className="sr-only"
            >
              {messages.languageLabel}
            </label>
            <div className="flex items-center gap-1.5 bg-white border border-[#D5A3AE] rounded-xl px-2.5 min-h-[44px] flex-1 sm:flex-initial">
              <Languages className="w-4 h-4 text-[#722F45] shrink-0" />
              <select
                id="guide-language-select"
                value={languageCode}
                onChange={(e) => onSelectLanguage(e.target.value as ScheduledLanguageCode)}
                className="bg-transparent text-xs font-semibold text-[#2D2226] py-2 pr-1 focus:outline-none min-w-0 max-w-[210px] cursor-pointer"
              >
                {SCHEDULED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} — {lang.englishName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={isTranslating}
              onClick={() => onTriggerTranslate(languageCode)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <span>{isTranslating ? '...' : messages.translateBtn}</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label={messages.closeGuideBtn}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">{messages.closeGuideBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* All 6 Provider Switcher Tabs (Preserves Chosen Language) */}
        <div
          dir="ltr"
          className="flex flex-wrap gap-1.5 pt-1"
          role="tablist"
          aria-label="Supported AI Providers"
        >
          {BYOK_PROVIDER_ORDER.map((pid) => {
            const item = PROVIDER_TUTORIAL_SPECS[pid];
            const isActive = pid === selectedProvider;
            return (
              <button
                key={pid}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectProvider(pid)}
                className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#722F45] text-white border-[#722F45]'
                    : 'bg-white text-[#4A383E] border-[#D5A3AE]/70 hover:bg-[#FFF9F2]'
                }`}
              >
                {item.providerName}
              </button>
            );
          })}
        </div>

        {/* Sub-view Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('tutorial')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'tutorial'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#FFF9F2]'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{messages.tabTutorial}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('what_is_key')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'what_is_key'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#FFF9F2]'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{messages.tabWhatIsKey}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('troubleshoot')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'troubleshoot'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-[#722F45] border-[#D5A3AE] hover:bg-[#FFF9F2]'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{messages.tabTroubleshoot}</span>
          </button>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-4 sm:p-6 space-y-5">
        {activeTab === 'tutorial' && (
          <div className="space-y-5">
            {/* Official Provider Card + Links + Age Eligibility */}
            <div className="p-4 rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/70 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#722F45]">
                      {spec.providerName} — {spec.consoleName}
                    </span>
                    <span
                      dir="ltr"
                      className={`px-2 py-0.5 rounded text-[11px] font-bold border ${
                        spec.guardianEligible13To17
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border-amber-200'
                      }`}
                    >
                      {spec.minAge === 18 ? '18+ Only' : '13–17 w/ Guardian · 18+'}
                    </span>
                  </div>
                  <p dir="ltr" className="text-xs text-[#4A383E] leading-relaxed">
                    {spec.eligibilitySummary}
                  </p>
                  {isUnder18 && !spec.guardianEligible13To17 && (
                    <p className="text-xs font-bold text-rose-800">
                      {messages.errAgeFix}
                    </p>
                  )}
                  {isUnder18 && spec.guardianEligible13To17 && !isGuardianAuthorizedMinor && (
                    <p className="text-xs font-semibold text-amber-900">
                      {messages.errAgeFix}
                    </p>
                  )}
                </div>

                <div dir="ltr" className="flex flex-wrap gap-2 shrink-0">
                  <a
                    href={spec.apiKeysUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>{messages.officialWebsiteBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={spec.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>{messages.officialDocsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={spec.billingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FFF9F2] text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>{messages.billingCheckBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div dir="ltr" className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 border-t border-[#D5A3AE]/40 text-[11px] text-[#4A383E]">
                <div className="p-2.5 rounded-xl bg-white border border-[#D5A3AE]/50">
                  <span className="font-bold text-[#722F45] block mb-0.5">Account &amp; API Setup</span>
                  {spec.accountSetupDetail}
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#D5A3AE]/50">
                  <span className="font-bold text-[#722F45] block mb-0.5">Billing &amp; Free Limits</span>
                  {spec.billingCheckDetail}
                </div>
              </div>
            </div>

            {/* Explicitly Labelled 4-Phase Visual Walkthrough Diagram */}
            <div className="p-4 rounded-2xl bg-white border border-[#D5A3AE]/70 space-y-3">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <p className="text-xs font-semibold text-[#5A454C]">
                  {messages.diagramCaption}
                </p>
                <span
                  dir="ltr"
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#F9ECE0] text-[#722F45] border border-[#D5A3AE]"
                >
                  Illustrative Diagram
                </span>
              </div>

              <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Diagram 1: Open Console */}
                <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Steps 1–3 · Browser
                  </span>
                  <svg
                    viewBox="0 0 220 96"
                    className="w-full h-24 rounded-lg border border-[#D5A3AE]/50 bg-white"
                    role="img"
                    aria-label={`Illustrative diagram showing browser address bar for ${spec.websiteHost}`}
                  >
                    <rect x="0" y="0" width="220" height="22" fill="#F9ECE0" />
                    <circle cx="12" cy="11" r="3.5" fill="#D5A3AE" />
                    <circle cx="23" cy="11" r="3.5" fill="#D5A3AE" />
                    <rect x="34" y="5" width="176" height="12" rx="4" fill="#FFFFFF" stroke="#D5A3AE" strokeWidth="1" />
                    <text x="41" y="13.5" fontSize="7.5" fontFamily="monospace" fill="#722F45" fontWeight="bold">
                      https://{spec.websiteHost}
                    </text>
                    <rect x="14" y="32" width="192" height="52" rx="6" fill="#FFF9F2" stroke="#D5A3AE" strokeWidth="1" />
                    <text x="24" y="50" fontSize="9" fontFamily="sans-serif" fill="#722F45" fontWeight="bold">
                      {spec.consoleName}
                    </text>
                    <rect x="24" y="58" width="102" height="16" rx="4" fill="#722F45" />
                    <text x="32" y="68.5" fontSize="7.5" fontFamily="sans-serif" fill="#FFFFFF" fontWeight="bold">
                      Sign In ({spec.minAge}+)
                    </text>
                  </svg>
                  <p className="text-[11px] font-semibold text-[#2D2226]">
                    Open {spec.websiteHost} &amp; verify HTTPS
                  </p>
                </div>

                {/* Diagram 2: Locate & Generate */}
                <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Steps 4–5 · Generate Key
                  </span>
                  <svg
                    viewBox="0 0 220 96"
                    className="w-full h-24 rounded-lg border border-[#D5A3AE]/50 bg-white"
                    role="img"
                    aria-label={`Illustrative diagram showing ${spec.generateButtonLabel} button`}
                  >
                    <rect x="8" y="8" width="60" height="80" rx="5" fill="#F9ECE0" />
                    <rect x="14" y="18" width="48" height="10" rx="3" fill="#FFFFFF" />
                    <rect x="14" y="34" width="48" height="14" rx="3" fill="#722F45" />
                    <text x="19" y="43.5" fontSize="7" fontFamily="sans-serif" fill="#FFFFFF" fontWeight="bold">
                      API Keys
                    </text>
                    <rect x="76" y="8" width="136" height="80" rx="5" fill="#FFF9F2" stroke="#D5A3AE" strokeWidth="1" />
                    <text x="86" y="28" fontSize="8" fontFamily="sans-serif" fill="#2D2226" fontWeight="bold">
                      Secret API Keys
                    </text>
                    <rect x="86" y="42" width="116" height="22" rx="5" fill="#047857" />
                    <text x="94" y="56" fontSize="8" fontFamily="sans-serif" fill="#FFFFFF" fontWeight="bold">
                      + {spec.generateButtonLabel}
                    </text>
                  </svg>
                  <p className="text-[11px] font-semibold text-[#2D2226]">
                    Click &ldquo;{spec.generateButtonLabel}&rdquo;
                  </p>
                </div>

                {/* Diagram 3: Copy Cleanly */}
                <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Step 6 · Copy Key Only
                  </span>
                  <svg
                    viewBox="0 0 220 96"
                    className="w-full h-24 rounded-lg border border-[#D5A3AE]/50 bg-white"
                    role="img"
                    aria-label="Illustrative diagram showing copying secret key safely"
                  >
                    <rect x="14" y="14" width="192" height="32" rx="6" fill="#F9ECE0" stroke="#D5A3AE" strokeWidth="1" />
                    <text x="24" y="34" fontSize="9.5" fontFamily="monospace" fill="#2D2226" fontWeight="bold">
                      ••••-••••-••••-9xKp
                    </text>
                    <rect x="150" y="20" width="48" height="20" rx="4" fill="#722F45" />
                    <text x="163" y="33" fontSize="8" fontFamily="sans-serif" fill="#FFFFFF" fontWeight="bold">
                      Copy
                    </text>
                    <rect x="14" y="56" width="192" height="26" rx="5" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
                    <text x="24" y="72.5" fontSize="7.5" fontFamily="sans-serif" fill="#065F46" fontWeight="bold">
                      No quotes · No spaces · Private
                    </text>
                  </svg>
                  <p className="text-[11px] font-semibold text-[#2D2226]">
                    Tap Copy immediately &amp; keep private
                  </p>
                </div>

                {/* Diagram 4: Paste & Verify & Save */}
                <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/60 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Steps 7–11 · PathFinder
                  </span>
                  <svg
                    viewBox="0 0 220 96"
                    className="w-full h-24 rounded-lg border border-[#D5A3AE]/50 bg-white"
                    role="img"
                    aria-label="Illustrative diagram showing PathFinder Verify and Save step"
                  >
                    <rect x="14" y="10" width="192" height="20" rx="4" fill="#FFF9F2" stroke="#D5A3AE" strokeWidth="1" />
                    <text x="22" y="23" fontSize="8" fontFamily="monospace" fill="#5A454C">
                      Paste API Key here
                    </text>
                    <rect x="14" y="36" width="192" height="22" rx="5" fill="#722F45" />
                    <text x="72" y="50" fontSize="8.5" fontFamily="sans-serif" fill="#FFFFFF" fontWeight="bold">
                      Verify &amp; Save
                    </text>
                    <rect x="14" y="65" width="124" height="20" rx="10" fill="#D1FAE5" stroke="#6EE7B7" strokeWidth="1" />
                    <text x="26" y="78.5" fontSize="8" fontFamily="sans-serif" fill="#065F46" fontWeight="bold">
                      ✓ Active &amp; Verified
                    </text>
                  </svg>
                  <p className="text-[11px] font-semibold text-[#2D2226]">
                    Select {spec.providerName}, paste, &amp; Verify &amp; Save
                  </p>
                </div>
              </div>
            </div>

            {/* Numbered 11-Step Localized Tutorial */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {elevenSteps.map((step) => (
                <div
                  key={step.num}
                  className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/60 flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-full bg-[#722F45] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <h4 className="text-xs sm:text-sm font-bold text-[#722F45] leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[#4A383E] leading-relaxed break-words">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'what_is_key' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-1">
              <h4 className="text-sm sm:text-base font-bold text-[#722F45]">
                {messages.whatIsTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#4A383E] leading-relaxed">
                {messages.whatIsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {beginnerFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-1.5"
                >
                  <h5 className="text-xs sm:text-sm font-bold text-[#722F45]">
                    {faq.q}
                  </h5>
                  <p className="text-xs text-[#4A383E] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'troubleshoot' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {errorFixes.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-xs sm:text-sm font-bold text-rose-800">
                      {item.title}
                    </h5>
                    <span
                      dir="ltr"
                      className="px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-mono font-bold shrink-0"
                    >
                      {item.code}
                    </span>
                  </div>
                  <p className="text-xs text-[#4A383E] leading-relaxed">
                    {item.fix}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-950">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed font-medium">{messages.localEngineNote}</p>
            </div>
          </div>
        )}

        {/* Security & Local Academic Engine Footer Reminder */}
        <div className="p-3.5 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60 flex items-start gap-2.5 text-xs text-[#4A383E]">
          <ShieldCheck className="w-4 h-4 text-[#722F45] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{messages.securityQuotaNote}</p>
        </div>
      </div>
    </div>
  );
};
