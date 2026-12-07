import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Download, Upload,
  Printer, RotateCcw, Edit3, Calendar, CheckCircle2,
  Target, TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp, XCircle,
  AlertCircle, X, Mail, Check, ShieldCheck, HardDrive, Server, Trash2, Users, Plus
} from 'lucide-react';
import { StudentProfile, AssessmentResult, CareerInterestResult, AptitudeTestAttempt } from '../types';
import { storageService, StoredDataInventory, validateStudentAge } from '../services/storageService';
import { ApiConfigurationPanel } from './ApiConfigurationPanel';
import { authService } from '../services/authService';

interface ProfileViewProps {
  profile: StudentProfile | null;
  onEditProfile: () => void;
  assessmentResults: AssessmentResult[];
  careerInterest: CareerInterestResult | null;
  onRetakeAssessment: (specialization: string) => void;
  onRetakeQuiz: () => void;
  onPortfolioImported?: () => void;
  onStartNewProfile?: () => void;
  onOpenPrivacyDashboard?: () => void;
}

interface PendingImportState {
  data: Record<string, any>;
  summary: {
    studentName: string;
    courseOrStream: string;
    assessmentCount: number;
    aptitudeCount: number;
    reflectionCount: number;
    extendedItemsCount: number;
    hasProfile: boolean;
    age?: number;
  };
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  onEditProfile,
  assessmentResults,
  careerInterest,
  onRetakeAssessment,
  onRetakeQuiz,
  onPortfolioImported,
  onStartNewProfile,
  onOpenPrivacyDashboard
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const studentId = useMemo(() => storageService.getOrCreateStudentId(profile), [profile]);
  const [aptitudeAttempts, setAptitudeAttempts] = useState<AptitudeTestAttempt[]>(() =>
    storageService.getAptitudeAttempts(studentId)
  );
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [pendingImport, setPendingImport] = useState<PendingImportState | null>(null);
  const [inventoryRefreshKey, setInventoryRefreshKey] = useState(0);
  const [serverSummary, setServerSummary] = useState<{
    aptitudeAttemptsCount: number;
    weeklyQuizAttemptsCount: number;
    projectSubmissionsCount: number;
  }>({ aptitudeAttemptsCount: 0, weeklyQuizAttemptsCount: 0, projectSubmissionsCount: 0 });

  // Inline age editor state
  const [isEditingAge, setIsEditingAge] = useState(false);
  const [inlineAgeInput, setInlineAgeInput] = useState<string>(
    typeof profile?.age === 'number' ? String(profile.age) : ''
  );
  const [inlineAgeError, setInlineAgeError] = useState<string | null>(null);

  // Scoped delete modal state
  const [showClearModal, setShowClearModal] = useState(false);
  const [clearMode, setClearMode] = useState<'clear_learning_only' | 'all' | 'keep_progress'>('clear_learning_only');
  const [alsoDeleteServerData, setAlsoDeleteServerData] = useState(true);
  const [alsoDeleteByokKey, setAlsoDeleteByokKey] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const inventory: StoredDataInventory = useMemo(() => {
    return storageService.getStoredDataInventory(studentId);
  }, [studentId, profile, assessmentResults, aptitudeAttempts, inventoryRefreshKey]);

  const savedProfiles = useMemo(() => {
    return storageService.getSavedProfiles();
  }, [profile, inventoryRefreshKey]);

  useEffect(() => {
    setInlineAgeInput(typeof profile?.age === 'number' ? String(profile.age) : '');
    setInlineAgeError(null);
    setIsEditingAge(false);
  }, [profile?.id, profile?.age]);

  useEffect(() => {
    let cancelled = false;
    setAptitudeAttempts(storageService.getAptitudeAttempts(studentId));
    fetch(`/api/aptitude/attempts?studentId=${encodeURIComponent(studentId)}`, {
      credentials: 'same-origin'
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.attempts)) {
          const merged = storageService.mergeAptitudeAttempts(data.attempts, studentId);
          setAptitudeAttempts(merged);
        }
      })
      .catch(() => {
        // Use local storage fallback silently
      });

    storageService.fetchServerDataSummary(studentId).then((sum) => {
      if (!cancelled && sum.ok) {
        setServerSummary({
          aptitudeAttemptsCount: sum.aptitudeAttemptsCount,
          weeklyQuizAttemptsCount: sum.weeklyQuizAttemptsCount,
          projectSubmissionsCount: sum.projectSubmissionsCount
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [studentId, inventoryRefreshKey]);

  const aptitudeTrend = useMemo(() => {
    if (aptitudeAttempts.length < 2) return null;
    const latest = aptitudeAttempts[0].percentage;
    const previous = aptitudeAttempts[1].percentage;
    const delta = latest - previous;
    if (delta >= 4) return { label: 'Improved', delta, tone: 'emerald' as const };
    if (delta <= -4) return { label: 'Declined', delta, tone: 'rose' as const };
    return { label: 'Consistent', delta, tone: 'amber' as const };
  }, [aptitudeAttempts]);

  const handleExport = () => {
    const hasAnyRecords =
      inventory.hasProfile ||
      inventory.counts.assessments > 0 ||
      inventory.counts.aptitudeAttempts > 0 ||
      inventory.counts.weeklyQuizResults > 0 ||
      inventory.counts.hasCareerInterest ||
      inventory.counts.reflections > 0 ||
      inventory.counts.chatSessions > 0 ||
      inventory.counts.studyPlanetCourses > 0 ||
      inventory.counts.studyPlanetTasksAndAssignments > 0 ||
      inventory.counts.studyPlanetNotes > 0 ||
      inventory.counts.studyPlanSlots > 0 ||
      inventory.counts.smartNotes > 0 ||
      inventory.counts.bookmarks > 0 ||
      inventory.counts.degreeDiplomaResults > 0 ||
      inventory.counts.aiReadinessAttempts > 0;

    if (!hasAnyRecords) {
      setStatusMessage({
        type: 'error',
        text: 'Nothing to export yet. Complete Student Onboarding or finish a practice test first.'
      });
      return;
    }

    try {
      const jsonStr = storageService.exportStudentPortfolio(studentId);
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const safeName = (profile?.name || 'student')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'student';
      const dateStamp = new Date().toISOString().slice(0, 10);

      const a = document.createElement('a');
      a.href = url;
      a.download = `pathfinder_portfolio_${safeName}_${dateStamp}.json`;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1500);

      setStatusMessage({
        type: 'success',
        text: 'Portfolio JSON downloaded with your saved profile and achievement records.'
      });
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to export your portfolio file. Please try again.'
      });
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = typeof event.target?.result === 'string' ? event.target.result : '';
      if (!content) {
        setStatusMessage({
          type: 'error',
          text: 'The selected file is empty. Please choose a valid PathFinder AI portfolio JSON file.'
        });
        return;
      }

      const validation = storageService.parseAndValidatePortfolio(content);
      if (!validation.valid || !validation.data || !validation.summary) {
        setStatusMessage({
          type: 'error',
          text: validation.error || 'Failed to parse portfolio file. Please check the file format.'
        });
        return;
      }

      setStatusMessage(null);
      setPendingImport({
        data: validation.data,
        summary: validation.summary
      });
    };

    reader.onerror = () => {
      setStatusMessage({
        type: 'error',
        text: 'Failed to read the selected file. Please try again.'
      });
    };

    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    const result = storageService.applyImportedPortfolioWithResult(pendingImport.data);
    if (result.ok) {
      const importedProfile = pendingImport.data.profile as StudentProfile | undefined;
      const nextStudentId = storageService.getOrCreateStudentId(importedProfile || profile);
      setAptitudeAttempts(storageService.getAptitudeAttempts(nextStudentId));
      setInventoryRefreshKey((k) => k + 1);
      onPortfolioImported?.();
      setPendingImport(null);
      setStatusMessage({
        type: 'success',
        text: `Imported portfolio for ${pendingImport.summary.studentName}. Isolated under student profile without overwriting other local students.`
      });
    } else {
      setPendingImport(null);
      setStatusMessage({
        type: 'error',
        text: result.error || 'Could not save the imported portfolio to browser storage. Existing data was restored safely.'
      });
    }
  };

  const handleSaveInlineAge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const validation = validateStudentAge(inlineAgeInput);
    if (!validation.valid) {
      setInlineAgeError(validation.error || 'Enter an age between 5 and 100.');
      return;
    }
    const updated: StudentProfile = {
      ...profile,
      age: validation.age,
      updatedAt: new Date().toISOString()
    };
    const res = storageService.saveProfile(updated);
    if (!res.ok) {
      setInlineAgeError(res.error || 'Unable to save age update.');
      return;
    }
    setIsEditingAge(false);
    setInlineAgeError(null);
    setInventoryRefreshKey((k) => k + 1);
    onPortfolioImported?.();
    setStatusMessage({
      type: 'success',
      text:
        validation.age !== undefined
          ? validation.age < 18
            ? `Saved age (${validation.age}). Under-18 privacy safeguards are active.`
            : `Saved age (${validation.age}).`
          : 'Cleared optional age from your local profile.'
    });
  };

  const handleSwitchProfile = (targetId: string) => {
    const ok = storageService.switchActiveProfile(targetId);
    if (ok) {
      setAptitudeAttempts(storageService.getAptitudeAttempts(targetId));
      setInventoryRefreshKey((k) => k + 1);
      onPortfolioImported?.();
      const targetProfile = storageService.getProfile(targetId);
      setStatusMessage({
        type: 'success',
        text: `Switched active workspace to ${targetProfile?.name || targetId}.`
      });
    }
  };

  const handleConfirmClearData = async () => {
    setIsClearing(true);
    try {
      const targetId = studentId;
      const res = storageService.deleteStudentData(targetId, clearMode);
      if (!res.ok) {
        setStatusMessage({
          type: 'error',
          text: res.error || 'Unable to clear browser storage cleanly.'
        });
        setIsClearing(false);
        return;
      }

      let serverNote = '';
      if ((clearMode === 'all' || clearMode === 'clear_learning_only') && alsoDeleteServerData) {
        const deleteKey = clearMode === 'all' && alsoDeleteByokKey;
        const srv = await storageService.deleteServerStudentData(targetId, deleteKey);
        if (deleteKey && srv.ok) {
          await authService.fetchByokStatus();
        }
        serverNote = srv.ok
          ? deleteKey
            ? ' Server-saved records and your encrypted personal AI API key(s) for this student account were also removed.'
            : ' Server-saved aptitude, quiz, and project submission records for this student ID were also removed.'
          : ' Local data was cleared, but server records could not be deleted (sign in as the owner account first if needed).';
      }

      setShowClearModal(false);
      setAptitudeAttempts(storageService.getAptitudeAttempts());
      setInventoryRefreshKey((k) => k + 1);
      onPortfolioImported?.();
      setStatusMessage({
        type: 'success',
        text:
          clearMode === 'clear_learning_only'
            ? `Cleared learning history and notes while keeping ${profile?.name || 'your'} profile.${serverNote}`
            : clearMode === 'keep_progress'
            ? 'Removed personal profile details while keeping learning records anonymized.'
            : `Deleted this student profile and local data without affecting other saved student profiles.${serverNote}`
      });
    } finally {
      setIsClearing(false);
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Print dialog could not be opened in this browser view.'
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">

      {/* Print-Only Portfolio Document Header */}
      <div className="print-only pb-4 mb-4 border-b-2 border-[#722F45]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest font-bold text-[#722F45]">
              PathFinder AI &mdash; Student Academic &amp; Readiness Portfolio
            </p>
            <h1 className="text-2xl font-bold text-[#2D2226] font-serif-accent mt-0.5">
              {profile?.name || 'Student Profile Summary'}
            </h1>
            {profile?.email && (
              <p className="text-xs text-[#5A454C] mt-0.5">{profile.email}</p>
            )}
          </div>
          <div className="text-right text-xs text-[#5A454C]">
            <p className="font-bold text-[#722F45]">
              Printed: {new Date().toLocaleDateString()}
            </p>
            {profile?.academicYear && (
              <p>Academic Year: {profile.academicYear}</p>
            )}
          </div>
        </div>
      </div>

      {/* Inline Feedback Banner */}
      {statusMessage && (
        <div
          role="status"
          className={`no-print flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-xs font-semibold animate-fade-in ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg hover:bg-black/5 shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Profile Header Card */}
      <div className="print-avoid-break bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D5A3AE]/40">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#722F45] text-white flex items-center justify-center font-bold text-2xl font-serif-accent shadow-xs shrink-0">
              {profile?.name ? profile.name.charAt(0).toUpperCase() : 'S'}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-[#722F45] font-serif-accent break-words">
                  {profile?.name || 'Student Profile'}
                </h1>
                <span
                  className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border shrink-0 ${
                    profile
                      ? 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]/50'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {profile ? 'Enrolled Student' : 'Onboarding Pending'}
                </span>
                {typeof profile?.age === 'number' && (
                  <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border bg-white text-[#5A454C] border-[#D5A3AE]/60 shrink-0">
                    Age {profile.age}
                  </span>
                )}
                {inventory.isMinor && (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border bg-emerald-50 text-emerald-800 border-emerald-200 shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    Under-18 Privacy Active
                  </span>
                )}
              </div>
              <p className="text-xs text-[#5A454C] mt-0.5 break-words">
                {[
                  profile?.classOrDegree || profile?.course,
                  profile?.branchOrCombination || profile?.streamOrGroup,
                  profile?.specialization
                ]
                  .filter(Boolean)
                  .join(' · ') || 'Complete Student Onboarding to display your academic details'}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-[11px] text-[#6C555C]">
                {profile?.email && (
                  <span className="inline-flex items-center gap-1">
                    <Mail className="w-3 h-3 text-[#8C4057]" />
                    {profile.email}
                  </span>
                )}
                {profile?.academicYear && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#8C4057]" />
                    Academic Year: {profile.academicYear}
                  </span>
                )}
                {profile && !isEditingAge && (
                  <button
                    type="button"
                    onClick={() => setIsEditingAge(true)}
                    className="no-print inline-flex items-center gap-1 text-[#722F45] font-semibold hover:underline cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{typeof profile.age === 'number' ? 'Update Age' : 'Add Age (Optional)'}</span>
                  </button>
                )}
              </div>

              {profile && isEditingAge && (
                <form onSubmit={handleSaveInlineAge} className="no-print mt-2.5 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={100}
                    step={1}
                    value={inlineAgeInput}
                    onChange={(e) => {
                      setInlineAgeInput(e.target.value);
                      if (inlineAgeError) setInlineAgeError(null);
                    }}
                    placeholder="Age (5-100)"
                    className="w-28 px-2.5 py-1 rounded-lg border border-[#D5A3AE] bg-white text-xs text-[#2D2226] focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1 rounded-lg bg-[#722F45] text-white text-xs font-bold hover:bg-[#5C2436] cursor-pointer"
                  >
                    Save Age
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingAge(false);
                      setInlineAgeInput(typeof profile.age === 'number' ? String(profile.age) : '');
                      setInlineAgeError(null);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-[#D5A3AE] bg-white text-xs font-semibold text-[#5A454C] cursor-pointer"
                  >
                    Cancel
                  </button>
                  {inlineAgeError && (
                    <span className="text-[11px] font-semibold text-red-700 w-full">{inlineAgeError}</span>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={onEditProfile}
              className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{profile ? 'Edit Profile' : 'Complete Onboarding'}</span>
            </button>

            <button
              type="button"
              onClick={handleExport}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-[#F9ECE0] hover:bg-[#D5A3AE]/30 text-[#722F45] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Portfolio</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImportFile}
              accept=".json,application/json"
              className="hidden"
            />
          </div>
        </div>

        {!profile && (
          <div className="no-print mt-5 p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#4A383E]">
              <p className="font-bold text-[#722F45]">No saved Student Onboarding profile found yet.</p>
              <p className="mt-0.5">
                Use Student Onboarding to save your degree, stream, board or university, and career goals once—your details will automatically appear here.
              </p>
            </div>
            <button
              type="button"
              onClick={onEditProfile}
              className="px-4 py-2 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold shrink-0 cursor-pointer"
            >
              Open Student Onboarding
            </button>
          </div>
        )}

        {/* Detailed Profile Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
            <span className="text-[#5A454C] block text-[10px] uppercase font-bold tracking-wider">Education Level</span>
            <span
              className={`font-bold mt-0.5 block truncate ${profile?.educationLevel ? 'text-[#722F45]' : 'text-[#6C555C]'}`}
              title={profile?.educationLevel || 'Not selected'}
            >
              {profile?.educationLevel || 'Not selected'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
            <span className="text-[#5A454C] block text-[10px] uppercase font-bold tracking-wider">Degree / Course</span>
            <span
              className={`font-bold mt-0.5 block truncate ${(profile?.classOrDegree || profile?.course) ? 'text-[#2D2226]' : 'text-[#6C555C]'}`}
              title={profile?.classOrDegree || profile?.course || 'Not selected'}
            >
              {profile?.classOrDegree || profile?.course || 'Not selected'}
            </span>
            {profile?.studyType &&
              /\bb\.?\s*sc\b|\bbachelor of science\b/i.test(`${profile?.classOrDegree || ''} ${profile?.course || ''}`) &&
              !/b\.?\s*sc\.?\s*ll\.?\s*b/i.test(`${profile?.classOrDegree || ''} ${profile?.course || ''}`) && (
              <span className="text-[10px] text-[#8C4057] font-semibold block truncate mt-0.5" title={profile.studyType}>
                {profile.studyType}
              </span>
            )}
          </div>

          <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
            <span className="text-[#5A454C] block text-[10px] uppercase font-bold tracking-wider">Stream / Branch</span>
            <span
              className={`font-bold mt-0.5 block truncate ${(profile?.branchOrCombination || profile?.streamOrGroup) ? 'text-[#2D2226]' : 'text-[#6C555C]'}`}
              title={profile?.branchOrCombination || profile?.streamOrGroup || 'Not selected'}
            >
              {profile?.branchOrCombination || profile?.streamOrGroup || 'Not selected'}
            </span>
          </div>

          <div className="p-3 rounded-xl border border-[#722F45] bg-[#FFF9F2]">
            <span className="text-[#8C4057] block text-[10px] uppercase font-bold tracking-wider">Subject / Specialization</span>
            <span
              className={`font-bold mt-0.5 block truncate ${profile?.specialization ? 'text-[#722F45]' : 'text-[#6C555C]'}`}
              title={profile?.specialization || 'Not selected'}
            >
              {profile?.specialization || 'Not selected'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
            <span className="text-[#5A454C] block text-[10px] uppercase font-bold tracking-wider">Board or University</span>
            <span
              className={`font-bold mt-0.5 block truncate ${profile?.boardOrUniversity ? 'text-[#2D2226]' : 'text-[#6C555C]'}`}
              title={profile?.boardOrUniversity || 'Not selected'}
            >
              {profile?.boardOrUniversity || 'Not selected'}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50">
            <span className="text-[#5A454C] block text-[10px] uppercase font-bold tracking-wider">Current Year &amp; Term</span>
            <span className={`font-bold mt-0.5 block truncate ${(profile?.yearOfStudy || profile?.semester) ? 'text-[#2D2226]' : 'text-[#6C555C]'}`}>
              {profile?.yearOfStudy
                ? (profile?.semester ? `${profile.yearOfStudy} · ${profile.semester}` : profile.yearOfStudy)
                : (profile?.semester || 'Not selected')}
            </span>
          </div>
        </div>

        {/* Prior Academic Context / Law Eligibility if present */}
        {(profile?.previousQualification || profile?.intermediateStream || profile?.lawSpecialization) && (
          <div className="mt-4 p-3.5 rounded-xl bg-[#F4EAE0] border border-[#722F45]/30 flex flex-wrap items-center gap-3 text-xs">
            {profile?.previousQualification && (
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#722F45]">Prior Degree / Qualification:</span>
                <span className="px-2 py-0.5 rounded bg-white font-semibold text-[#2D2226] border border-[#D5A3AE]">
                  {profile.previousQualification}
                </span>
              </div>
            )}
            {profile?.intermediateStream && (
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#722F45]">Intermediate (+2) Stream:</span>
                <span className="px-2 py-0.5 rounded bg-white font-semibold text-[#2D2226] border border-[#D5A3AE]">
                  {profile.intermediateStream}
                </span>
              </div>
            )}
            {profile?.lawSpecialization && (
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#722F45]">LLM Specialization:</span>
                <span className="px-2 py-0.5 rounded bg-white font-semibold text-[#2D2226] border border-[#D5A3AE]">
                  {profile.lawSpecialization}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Goals & Interests */}
        <div className="mt-5 pt-4 border-t border-[#D5A3AE]/40 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="font-bold text-[#722F45] uppercase tracking-wider block mb-1">
              Career Goal
            </span>
            <p className="text-[#5A454C] leading-relaxed">
              {profile?.careerGoals || 'No career goal added yet.'}
            </p>
          </div>

          <div>
            <span className="font-bold text-[#722F45] uppercase tracking-wider block mb-1">
              Subjects You Enjoy
            </span>
            <div className="flex flex-wrap gap-1.5">
              {profile?.interests?.length ? (
                profile.interests.map((i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded bg-[#F9ECE0] text-[#722F45] font-medium border border-[#D5A3AE]/50"
                  >
                    {i}
                  </span>
                ))
              ) : (
                <span className="text-[#5A454C]">No interests selected yet.</span>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Account Settings -> API Configuration (BYOK) & Usage Dashboard */}
      <ApiConfigurationPanel
        profile={profile}
        activeStudentId={studentId}
        onOpenPrivacyDashboard={onOpenPrivacyDashboard}
        onAuthWorkspaceChanged={() => {
          setInventoryRefreshKey((k) => k + 1);
          onPortfolioImported?.();
        }}
      />

      {/* Assessment Diagnostic Results Log */}
      <div className="print-avoid-break bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5A3AE]/40 mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#722F45] font-serif-accent">
              Your Test History (20 Questions Each)
            </h2>
            <p className="text-xs text-[#5A454C]">
              See your scores, accuracy, and test dates for completed practice quizzes.
            </p>
          </div>
          <span className="text-xs font-bold text-[#8C4057] shrink-0">
            {assessmentResults.length} Completed
          </span>
        </div>

        {assessmentResults.length === 0 ? (
          <div className="p-8 text-center bg-[#F9ECE0] rounded-xl border border-[#D5A3AE]/50">
            <BookOpen className="w-8 h-8 text-[#8C4057] mx-auto mb-2" />
            <h3 className="font-bold text-sm text-[#722F45]">No practice tests taken yet</h3>
            <p className="text-xs text-[#5A454C] mt-1 max-w-sm mx-auto">
              Pick any course or subject from the course explorer to take a 20-question practice test and track your scores here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {assessmentResults.map((ar) => (
              <div
                key={ar.id}
                className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase text-[#8C4057]">
                      {ar.educationLevel}
                    </span>
                    <span className="text-xs text-[#D5A3AE]">·</span>
                    <span className="text-xs text-[#5A454C]">
                      {new Date(ar.completedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#2D2226]">
                    {ar.assessmentTitle}
                  </h4>
                  <p className="text-xs text-[#5A454C] mt-0.5">
                    {ar.specialization} · Time: {Math.floor(ar.timeSpentSeconds / 60)}m {ar.timeSpentSeconds % 60}s
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-[#722F45]">
                      {ar.score} / 20
                    </span>
                    <span className="block text-[10px] font-bold text-[#8C4057]">
                      {ar.percentage}% Score
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRetakeAssessment(ar.specialization)}
                    className="no-print px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Retake
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Company-Based Aptitude Mock Test History */}
      <div className="print-avoid-break bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/40 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#722F45]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Placement &amp; Interview Readiness
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#722F45] font-serif-accent mt-0.5">
              My Aptitude History
            </h2>
            <p className="text-xs text-[#5A454C]">
              Saved aptitude mock tests, score progression, weak topics, and full answer review.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {aptitudeTrend && (
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1 ${
                  aptitudeTrend.tone === 'emerald'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : aptitudeTrend.tone === 'rose'
                    ? 'bg-rose-50 text-rose-800 border-rose-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {aptitudeTrend.tone === 'emerald' ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : aptitudeTrend.tone === 'rose' ? (
                  <TrendingDown className="w-3.5 h-3.5" />
                ) : (
                  <Minus className="w-3.5 h-3.5" />
                )}
                <span>
                  {aptitudeTrend.label} ({aptitudeTrend.delta >= 0 ? `+${aptitudeTrend.delta}%` : `${aptitudeTrend.delta}%`})
                </span>
              </span>
            )}
            <span className="text-xs font-bold text-[#8C4057]">
              {aptitudeAttempts.length} {aptitudeAttempts.length === 1 ? 'Attempt' : 'Attempts'}
            </span>
          </div>
        </div>

        {aptitudeAttempts.length === 0 ? (
          <div className="p-8 text-center bg-[#F9ECE0] rounded-xl border border-[#D5A3AE]/50">
            <Target className="w-8 h-8 text-[#8C4057] mx-auto mb-2" />
            <h3 className="font-bold text-sm text-[#722F45]">No aptitude mock tests completed yet</h3>
            <p className="text-xs text-[#5A454C] mt-1 max-w-md mx-auto">
              Open English Voice &rarr; Mock Interview &rarr; Aptitude Prep &amp; Mock Test to take a company-specific or role-based aptitude test. Your results will be saved here automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {aptitudeAttempts.map((attempt) => {
              const isExpanded = expandedAttemptId === attempt.id;
              return (
                <div
                  key={attempt.id}
                  className="rounded-xl bg-white border border-[#D5A3AE]/60 overflow-hidden transition-all"
                >
                  <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-bold text-[#722F45] bg-[#F9ECE0] px-2 py-0.5 rounded border border-[#D5A3AE]/50">
                          {attempt.company || 'General Placement'}
                        </span>
                        <span className="font-semibold text-[#8C4057]">{attempt.jobRole}</span>
                        <span className="text-[#D5A3AE]">&bull;</span>
                        <span className="text-[#5A454C]">
                          {new Date(attempt.completedAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#2D2226]">
                        {attempt.testTypeLabel || attempt.practiceMode} &middot;{' '}
                        {attempt.timingMode === 'timed' ? 'Timed Mock Test' : 'Untimed Practice'} &middot;{' '}
                        {attempt.experienceLevel === 'experienced'
                          ? `${attempt.yearsOfExperience || 1}+ yrs exp`
                          : 'Fresher'}
                      </p>
                      {attempt.weakTopics.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[10px] font-bold text-rose-700 uppercase">Weak Topics:</span>
                          {attempt.weakTopics.map((wt) => (
                            <span
                              key={wt}
                              className="px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200 text-[10px] font-semibold"
                            >
                              {wt}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <span className="text-2xl font-extrabold text-[#722F45]">
                          {attempt.correctCount} / {attempt.totalQuestions}
                        </span>
                        <span className="block text-[10px] font-bold text-[#8C4057]">
                          {attempt.percentage}% Score
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAttemptId(isExpanded ? null : attempt.id)
                        }
                        className="no-print px-3 py-1.5 rounded-lg bg-[#F9ECE0] hover:bg-[#E8D5C4] text-[#722F45] border border-[#D5A3AE] text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Review' : 'Review'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isExpanded && attempt.questions && attempt.questions.length > 0 && (
                    <div className="border-t border-[#D5A3AE]/40 bg-[#FAF6F0] p-4 space-y-3">
                      {attempt.questions.map((q, idx) => {
                        const chosen = attempt.userAnswers?.[q.id];
                        const isCorrect = chosen === q.correctAnswer;
                        return (
                          <div
                            key={q.id}
                            className="p-3.5 rounded-xl bg-white border border-[#D5A3AE]/50 space-y-2 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-bold text-[#2D2226]">
                                Q{idx + 1}. {q.question}
                              </p>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 flex items-center gap-1 ${
                                  isCorrect
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                                }`}
                              >
                                {isCorrect ? (
                                  <CheckCircle2 className="w-3 h-3" />
                                ) : (
                                  <XCircle className="w-3 h-3" />
                                )}
                                {isCorrect ? 'Correct' : 'Incorrect'}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                              <div className="p-2 rounded bg-[#FAF6F0] border border-[#E8D5C4]">
                                <span className="font-bold text-[#5A454C]">Your Answer: </span>
                                <span className={isCorrect ? 'text-emerald-800 font-bold' : 'text-rose-800 font-bold'}>
                                  {chosen || 'Not answered'}
                                </span>
                              </div>
                              <div className="p-2 rounded bg-emerald-50/60 border border-emerald-200">
                                <span className="font-bold text-emerald-900">Correct Answer: </span>
                                <span className="text-emerald-900 font-bold">{q.correctAnswer}</span>
                              </div>
                            </div>
                            <p className="text-[11px] text-[#4A383E] leading-relaxed bg-[#F9ECE0]/70 p-2.5 rounded-lg">
                              <span className="font-bold text-[#722F45]">Explanation: </span>
                              {q.explanation}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Stream Discovery Quiz Record */}
      {careerInterest && (
        <div className="print-avoid-break bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5A3AE]/40 mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Career Quiz Results
              </span>
              <h3 className="text-lg font-bold text-[#722F45] font-serif-accent">
                Stream Match: &quot;Which Stream Fits You Best?&quot;
              </h3>
            </div>
            <button
              type="button"
              onClick={onRetakeQuiz}
              className="no-print text-xs font-bold text-[#722F45] hover:underline flex items-center gap-1 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
            <div className="p-3 rounded-lg bg-[#F9ECE0] border border-[#D5A3AE]/50 text-center">
              <span className="text-[10px] text-[#5A454C] block">Technology &amp; AI</span>
              <span className="font-extrabold text-base text-[#722F45]">{careerInterest.scores.tech_ai} / 10</span>
            </div>
            <div className="p-3 rounded-lg bg-[#F9ECE0] border border-[#D5A3AE]/50 text-center">
              <span className="text-[10px] text-[#5A454C] block">Life Sciences &amp; Health</span>
              <span className="font-extrabold text-base text-[#722F45]">{careerInterest.scores.bio_health} / 10</span>
            </div>
            <div className="p-3 rounded-lg bg-[#F9ECE0] border border-[#D5A3AE]/50 text-center">
              <span className="text-[10px] text-[#5A454C] block">Finance &amp; Commerce</span>
              <span className="font-extrabold text-base text-[#722F45]">{careerInterest.scores.finance_business} / 10</span>
            </div>
            <div className="p-3 rounded-lg bg-[#F9ECE0] border border-[#D5A3AE]/50 text-center">
              <span className="text-[10px] text-[#5A454C] block">Humanities &amp; Social</span>
              <span className="font-extrabold text-base text-[#722F45]">{careerInterest.scores.humanities_social} / 10</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 text-xs text-[#2D2226]">
            <span className="font-bold text-[#722F45]">Top Match: </span>
            {careerInterest.recommendations[0]?.title} ({careerInterest.recommendations[0]?.percentage}% match)
          </div>
        </div>
      )}

      {/* Teacher Reviews & Endorsements */}
      {(() => {
        const reviews = storageService.getMentorReviews();
        if (reviews.length === 0) return null;
        return (
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5A3AE]/40 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                  Teacher Feedback
                </span>
                <h3 className="text-lg font-bold text-[#722F45] font-serif-accent">
                  Teacher Reviews &amp; Feedback
                </h3>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300 shrink-0">
                Teacher Approved
              </span>
            </div>

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-sm text-[#722F45]">{rev.mentorName}</h4>
                      <p className="text-[11px] text-[#5A454C]">{rev.mentorRole} &bull; {rev.institutionOrDept}</p>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-white text-[#722F45] border border-[#D5A3AE]/60 shrink-0">
                      {rev.overallRating}
                    </span>
                  </div>
                  <p className="text-xs text-[#2D2226] font-medium leading-relaxed italic">
                    &ldquo;{rev.comments}&rdquo;
                  </p>
                  {rev.verifiedSkills && rev.verifiedSkills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {rev.verifiedSkills.map((sk, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white text-[#722F45] border border-[#D5A3AE]/50">
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Student Reflection Journal Log */}
      {(() => {
        const reflections = storageService.getStudentReflections();
        if (reflections.length === 0) return null;
        return (
          <div className="print-avoid-break bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5A3AE]/40 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                  Daily Study Journal
                </span>
                <h3 className="text-lg font-bold text-[#722F45] font-serif-accent">
                  Your Reflection Journal
                </h3>
              </div>
              <span className="text-xs text-[#5A454C] shrink-0">{reflections.length} Entries Logged</span>
            </div>

            <div className="space-y-3">
              {reflections.map((rf) => (
                <div key={rf.id} className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-1.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[#8C4057] font-bold text-[11px]">
                    <span>{rf.skillContext}</span>
                    <span>{rf.date}</span>
                  </div>
                  <p className="font-semibold text-[#722F45]">{rf.prompt}</p>
                  <p className="text-[#2D2226] bg-white p-3 rounded-lg border border-[#D5A3AE]/40 leading-relaxed font-medium">
                    {rf.response}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Data Storage, Privacy & Student Control */}
      <div className="no-print bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/40">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#722F45]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Student Data Control &amp; Transparency
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#722F45] font-serif-accent mt-0.5">
              Where Your Data Is Stored &amp; Privacy Controls
            </h2>
            <p className="text-xs text-[#5A454C] mt-0.5">
              Inspect saved records for <strong className="text-[#722F45]">{inventory.profileName}</strong>, switch local profiles, export backups, or clear your data safely.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onOpenPrivacyDashboard && (
              <button
                type="button"
                onClick={onOpenPrivacyDashboard}
                className="px-3.5 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Open Privacy Dashboard</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExport}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-[#F9ECE0] hover:bg-[#D5A3AE]/30 text-[#722F45] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export All Data</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import Backup</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setClearMode('clear_learning_only');
                setAlsoDeleteServerData(true);
                setShowClearModal(true);
              }}
              className="px-3.5 py-2 rounded-xl border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear / Delete Data</span>
            </button>
          </div>
        </div>

        {inventory.storageWarning && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{inventory.storageWarning}</span>
          </div>
        )}

        {/* Saved Student Profiles on this Browser */}
        {(savedProfiles.length > 1 || onStartNewProfile) && (
          <div className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#722F45]">
                <Users className="w-4 h-4" />
                <span>Saved Local Student Profiles ({savedProfiles.length})</span>
              </div>
              {onStartNewProfile && (
                <button
                  type="button"
                  onClick={onStartNewProfile}
                  className="px-3 py-1.5 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Another Student Profile</span>
                </button>
              )}
            </div>
            {savedProfiles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {savedProfiles.map((sp) => {
                  const isActive = sp.id === studentId;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => !isActive && handleSwitchProfile(sp.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        isActive
                          ? 'bg-[#722F45] text-white border-[#722F45]'
                          : 'bg-white text-[#2D2226] border-[#D5A3AE] hover:border-[#722F45] cursor-pointer'
                      }`}
                    >
                      {sp.name}
                      {typeof sp.age === 'number' ? ` (${sp.age}y)` : ''}
                      {isActive ? ' · Active' : ''}
                    </button>
                  );
                })}
              </div>
            )}
            <p className="text-[11px] text-[#5A454C]">
              Each student profile stores assessments, roadmaps, notes, study plans, and chat sessions in a separate student-scoped workspace on this browser so profiles do not overwrite each other.
            </p>
          </div>
        )}

        {/* Storage Locations Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[#722F45]">
                <HardDrive className="w-4 h-4" />
                <span>Browser Storage (localStorage)</span>
              </div>
              <span className="text-[11px] font-semibold text-[#5A454C]">
                ~{(inventory.estimatedLocalBytes / 1024).toFixed(1)} KB used
              </span>
            </div>
            <p className="text-[11px] text-[#4A383E] leading-relaxed">
              Stores your profile, optional age, academic assessments, roadmaps, skill gaps, Study Planet courses/tasks/notes, Smart Notes, bookmarks, reflections, teacher reviews, CV skills, and AI chat history.
            </p>
            <p className="text-[11px] text-[#6C555C] leading-relaxed">
              <strong>Important limitations:</strong> Local browser data stays inside this browser on this device (clearing site data removes local records unless you export a JSON backup first). Sensitive AI API keys are never stored in browser localStorage.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/50 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-[#722F45]">
                <Server className="w-4 h-4" />
                <span>Server Storage &amp; AI Privacy</span>
              </div>
              <span className="text-[11px] font-semibold text-[#5A454C]">
                ID: {studentId.slice(0, 18)}
              </span>
            </div>
            <p className="text-[11px] text-[#4A383E] leading-relaxed">
              Aptitude mock tests ({serverSummary.aptitudeAttemptsCount}), Weekly Quiz attempts ({serverSummary.weeklyQuizAttemptsCount}), Project Submissions ({serverSummary.projectSubmissionsCount}), and your personal AI API key(s) (AES-256-GCM encrypted) are protected behind signed HttpOnly session cookies and per-student ownership checks.
            </p>
            <p className="text-[11px] text-[#6C555C] leading-relaxed">
              <strong>AI Privacy:</strong> Your email, phone, and age are never sent to AI services.{' '}
              {inventory.isMinor
                ? 'Because this profile is under 18, your name is also omitted from AI mentor and voice prompts.'
                : 'Only your academic level, subjects, and study goals are shared with AI features when you ask questions.'}
            </p>
          </div>
        </div>

        {/* Live Data Inventory Grid */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C4057] mb-3">
            Stored Records Inventory (Active Student Only)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
            {[
              { label: 'Subject Tests', count: inventory.counts.assessments },
              { label: 'Degree/Diploma Tests', count: inventory.counts.degreeDiplomaResults },
              { label: 'Aptitude Tests', count: inventory.counts.aptitudeAttempts },
              { label: 'Weekly Quizzes', count: inventory.counts.weeklyQuizResults },
              { label: 'AI Readiness', count: inventory.counts.aiReadinessAttempts },
              { label: 'Skill Gaps', count: inventory.counts.skillGaps },
              { label: 'Study Planet Tasks', count: inventory.counts.studyPlanetTasksAndAssignments },
              { label: 'Notes & Bookmarks', count: inventory.counts.smartNotes + inventory.counts.studyPlanetNotes + inventory.counts.bookmarks },
              { label: 'Reflections & Reviews', count: inventory.counts.reflections + inventory.counts.mentorReviews },
              { label: 'AI Chat Sessions', count: inventory.counts.chatSessions },
              { label: 'Projects Tracked', count: inventory.counts.handsOnProjects },
              { label: 'Extracted CV Skills', count: inventory.counts.cvSkills }
            ].map((item) => (
              <div
                key={item.label}
                className="p-2.5 rounded-xl bg-white border border-[#D5A3AE]/50 text-center"
              >
                <span className="block text-base font-extrabold text-[#722F45]">{item.count}</span>
                <span className="text-[10px] font-semibold text-[#5A454C] leading-tight block mt-0.5">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clear / Delete Student Data Confirmation Modal */}
      {showClearModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2226]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-data-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE] shadow-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-rose-700">
                  Student Data Control
                </span>
                <h3 id="clear-data-title" className="text-lg font-bold text-[#722F45] font-serif-accent mt-0.5">
                  Clear or Delete Student Data
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                aria-label="Close delete dialog"
                className="p-1.5 rounded-lg text-[#5A454C] hover:bg-[#F9ECE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#5A454C]">
              Actions apply only to <strong>{inventory.profileName}</strong>.{' '}
              {inventory.otherSavedProfilesCount > 0
                ? `${inventory.otherSavedProfilesCount} other saved local student profile(s) will not be affected.`
                : ''}
            </p>

            <div className="space-y-2.5 text-xs">
              <label className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer ${clearMode === 'clear_learning_only' ? 'bg-[#F9ECE0] border-[#722F45]' : 'bg-white border-[#D5A3AE]/60'}`}>
                <input
                  type="radio"
                  name="clearMode"
                  checked={clearMode === 'clear_learning_only'}
                  onChange={() => setClearMode('clear_learning_only')}
                  className="mt-0.5 accent-[#722F45]"
                />
                <div>
                  <span className="font-bold text-[#722F45] block">Clear Learning History &amp; Notes Only</span>
                  <span className="text-[11px] text-[#5A454C]">Keep your profile and age, but clear tests, study plans, chat history, and notes.</span>
                </div>
              </label>

              <label className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer ${clearMode === 'keep_progress' ? 'bg-[#F9ECE0] border-[#722F45]' : 'bg-white border-[#D5A3AE]/60'}`}>
                <input
                  type="radio"
                  name="clearMode"
                  checked={clearMode === 'keep_progress'}
                  onChange={() => setClearMode('keep_progress')}
                  className="mt-0.5 accent-[#722F45]"
                />
                <div>
                  <span className="font-bold text-[#722F45] block">Delete Personal Profile Only (Anonymize)</span>
                  <span className="text-[11px] text-[#5A454C]">Remove your name, email, age, and CV filename while keeping anonymized test records.</span>
                </div>
              </label>

              <label className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer ${clearMode === 'all' ? 'bg-rose-50 border-rose-500' : 'bg-white border-[#D5A3AE]/60'}`}>
                <input
                  type="radio"
                  name="clearMode"
                  checked={clearMode === 'all'}
                  onChange={() => setClearMode('all')}
                  className="mt-0.5 accent-rose-700"
                />
                <div>
                  <span className="font-bold text-rose-800 block">Delete This Student Profile &amp; All Local Data</span>
                  <span className="text-[11px] text-[#5A454C]">Permanently removes this student&apos;s profile and saved progress from this browser.</span>
                </div>
              </label>

              {(clearMode === 'all' || clearMode === 'clear_learning_only') && (
                <div className="space-y-1.5 pt-1">
                  <label className="flex items-center gap-2 text-[11px] font-semibold text-[#4A383E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={alsoDeleteServerData}
                      onChange={(e) => setAlsoDeleteServerData(e.target.checked)}
                      className="accent-[#722F45]"
                    />
                    <span>Also delete server-saved Aptitude, Weekly Quiz, and Project Submission records for this student ID</span>
                  </label>
                  {clearMode === 'all' && alsoDeleteServerData && (
                    <label className="flex items-center gap-2 text-[11px] font-semibold text-rose-800 cursor-pointer pl-5">
                      <input
                        type="checkbox"
                        checked={alsoDeleteByokKey}
                        onChange={(e) => setAlsoDeleteByokKey(e.target.checked)}
                        className="accent-rose-700"
                      />
                      <span>Also permanently delete my encrypted personal AI API key(s)</span>
                    </label>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                className="px-4 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isClearing}
                onClick={handleConfirmClearData}
                className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
              >
                {isClearing ? 'Clearing...' : 'Confirm & Clear'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Confirmation Modal */}
      {pendingImport && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2226]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="import-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE] shadow-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#8C4057]">
                  Confirm Portfolio Import
                </span>
                <h3 id="import-confirm-title" className="text-lg font-bold text-[#722F45] font-serif-accent mt-0.5">
                  Restore Saved Portfolio?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                aria-label="Cancel import"
                className="p-1.5 rounded-lg text-[#5A454C] hover:bg-[#F9ECE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#F9ECE0] border border-[#D5A3AE]/60 space-y-2 text-xs">
              <div>
                <span className="text-[#5A454C] block text-[10px] uppercase font-bold">Student</span>
                <span className="font-bold text-[#722F45] text-sm">
                  {pendingImport.summary.studentName}
                  {typeof pendingImport.summary.age === 'number' ? ` (Age ${pendingImport.summary.age})` : ''}
                </span>
              </div>
              <div>
                <span className="text-[#5A454C] block text-[10px] uppercase font-bold">Academic Track</span>
                <span className="font-semibold text-[#2D2226]">{pendingImport.summary.courseOrStream}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#D5A3AE]/40 text-center">
                <div className="p-2 rounded-lg bg-white border border-[#D5A3AE]/40">
                  <span className="block font-extrabold text-[#722F45]">{pendingImport.summary.assessmentCount}</span>
                  <span className="text-[10px] text-[#5A454C]">Tests</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#D5A3AE]/40">
                  <span className="block font-extrabold text-[#722F45]">{pendingImport.summary.aptitudeCount}</span>
                  <span className="text-[10px] text-[#5A454C]">Aptitude</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#D5A3AE]/40">
                  <span className="block font-extrabold text-[#722F45]">{pendingImport.summary.reflectionCount}</span>
                  <span className="text-[10px] text-[#5A454C]">Journal</span>
                </div>
                <div className="p-2 rounded-lg bg-white border border-[#D5A3AE]/40">
                  <span className="block font-extrabold text-[#722F45]">{pendingImport.summary.extendedItemsCount}</span>
                  <span className="text-[10px] text-[#5A454C]">Extended</span>
                </div>
              </div>
            </div>

            {profile && pendingImport.summary.hasProfile && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
                Restoring this portfolio will load it into <strong>{pendingImport.summary.studentName}</strong>&apos;s scoped profile (preserving other saved profiles). A pre-import snapshot is automatically restored if any storage error occurs.
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="px-4 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmImport}
                className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Confirm &amp; Import</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
