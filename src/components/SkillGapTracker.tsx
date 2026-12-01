import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Target,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3,
  BookOpen,
  PlayCircle,
  RotateCcw,
  GraduationCap,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { StudentProfile, AssessmentResult } from '../types';
import {
  buildAcademicWeaknessReport,
  generateSkillGapItems,
  SubjectWeaknessItem
} from '../services/skillGapService';
import { storageService } from '../services/storageService';

interface SkillGapTrackerProps {
  profile: StudentProfile | null;
  assessmentResults: AssessmentResult[];
  onTakeAssessment: (specialization: string) => void;
  onOpenProfileModal?: () => void;
}

export const SkillGapTracker: React.FC<SkillGapTrackerProps> = ({
  profile,
  assessmentResults,
  onTakeAssessment,
  onOpenProfileModal
}) => {
  const report = useMemo(
    () => buildAcademicWeaknessReport(profile, assessmentResults),
    [profile, assessmentResults]
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    () => report.subjects[0]?.id || ''
  );
  const [showAllHistory, setShowAllHistory] = useState<boolean>(false);

  // Sync subject-level summary to localStorage for portfolio/roadmap compatibility
  useEffect(() => {
    const items = generateSkillGapItems(profile, assessmentResults);
    storageService.saveSkillGapItems(items);
  }, [profile, assessmentResults]);

  // Keep selectedSubjectId valid when profile/subjects change, prioritizing weak subjects first
  useEffect(() => {
    if (!report.subjects.length) {
      setSelectedSubjectId('');
      return;
    }
    if (!selectedSubjectId || !report.subjects.some((s) => s.id === selectedSubjectId)) {
      const priority =
        report.weakSubjects[0] ||
        report.developingSubjects[0] ||
        report.subjects[0];
      setSelectedSubjectId(priority?.id || '');
    }
  }, [report, selectedSubjectId]);

  const selectedSubject: SubjectWeaknessItem | undefined =
    report.subjects.find((s) => s.id === selectedSubjectId) || report.subjects[0];

  const displayedAssessments = useMemo(() => {
    if (showAllHistory || report.relevantAssessments.length === 0) {
      return [...assessmentResults].sort(
        (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );
    }
    return report.relevantAssessments;
  }, [showAllHistory, report.relevantAssessments, assessmentResults]);

  const assessedCount =
    report.weakSubjects.length +
    report.developingSubjects.length +
    report.masteredSubjects.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Top Academic Weakness Tracker Banner */}
      <div className="bg-[#722F45] text-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#E8D5C4]">
              <Target className="w-3.5 h-3.5 text-[#D5A3AE] shrink-0" />
              <span>Subject-Wise Weakness &amp; Progress Tracker</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif-accent leading-tight">
              Academic Skill Gap Tracker
            </h1>
            <p className="text-sm sm:text-base text-[#FAF4EE]/90 font-normal leading-relaxed">
              Track your assessment performance across every subject in your selected course and stream, identify weak areas needing improvement, and monitor your score progress over time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!report.hasProfile && onOpenProfileModal && (
              <button
                type="button"
                onClick={onOpenProfileModal}
                className="px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Select Student Profile</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onTakeAssessment(report.streamAssessmentKey)}
              className="px-5 py-3 rounded-xl bg-white hover:bg-[#FAF4EE] text-[#722F45] text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span>{report.hasProfile ? 'Assess Full Stream / Course' : 'Start General Diagnostic'}</span>
            </button>
          </div>
        </div>

        {/* Active Student Academic Context Strip */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <span className="text-[10px] uppercase tracking-wider text-[#E8D5C4]/80 block font-bold">
              Education Level
            </span>
            <span className="font-bold text-white mt-0.5 block truncate" title={report.educationLevelLabel}>
              {report.educationLevelLabel}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <span className="text-[10px] uppercase tracking-wider text-[#E8D5C4]/80 block font-bold">
              Course / Stream
            </span>
            <span className="font-bold text-white mt-0.5 block truncate" title={report.courseOrStreamLabel}>
              {report.courseOrStreamLabel}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <span className="text-[10px] uppercase tracking-wider text-[#E8D5C4]/80 block font-bold">
              Board / University
            </span>
            <span className="font-bold text-white mt-0.5 block truncate" title={report.boardOrUniversityLabel}>
              {report.boardOrUniversityLabel}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <span className="text-[10px] uppercase tracking-wider text-[#E8D5C4]/80 block font-bold">
              Overall Accuracy
            </span>
            <span className="font-bold text-white mt-0.5 block">
              {report.overallAccuracy !== null
                ? `${report.overallAccuracy}% (${assessedCount}/${report.subjects.length} subjects assessed)`
                : `Not assessed yet (0/${report.subjects.length} subjects)`}
            </span>
          </div>
        </div>
      </div>

      {/* General Diagnostic Notice when no Education Level / Course Profile is selected */}
      {!report.hasProfile && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#F9ECE0] text-[#722F45] flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 text-xs text-[#5A454C] leading-relaxed">
              <p className="font-bold text-[#722F45]">
                General Diagnostic Mode (No Course Profile Selected)
              </p>
              <p>
                The 4 broad areas below are a <strong>General Diagnostic</strong>—not your specific school, degree, or diploma syllabus. You can take them right away or select your student profile to map your exact course subjects.
              </p>
            </div>
          </div>
          {onOpenProfileModal && (
            <button
              type="button"
              onClick={onOpenProfileModal}
              className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-colors cursor-pointer shrink-0 self-start sm:self-center"
            >
              Select Your Profile
            </button>
          )}
        </div>
      )}

      {/* Aggregate KPI Stats Bar */}
      <div className="space-y-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
          <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
              {report.hasProfile ? 'Stream Subjects' : 'General Diagnostic Areas'}
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#722F45] mt-1 block tabular-nums">
              {report.subjects.length}
            </span>
            <span className="text-[10px] text-[#5A454C] block truncate">
              {assessedCount} assessed · {report.unassessedSubjects.length} pending
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
              Weak Subjects (&lt;67%)
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-rose-700 mt-1 block tabular-nums">
              {report.weakSubjects.length}
            </span>
            <span className="text-[10px] text-rose-800 font-semibold block">
              {assessedCount === 0 ? 'No completed results yet' : 'Needs improvement'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
              Developing (67%–84%)
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1 block tabular-nums">
              {report.developingSubjects.length}
            </span>
            <span className="text-[10px] text-amber-900 font-medium block">
              {assessedCount === 0 ? 'No completed results yet' : 'Approaching target'}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-[#8C4057] block">
              Mastered (85%+)
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1 block tabular-nums">
              {report.masteredSubjects.length}
            </span>
            <span className="text-[10px] text-emerald-800 font-semibold block">
              {assessedCount === 0 ? 'No completed results yet' : 'Target achieved'}
            </span>
          </div>
        </div>
        <p className="text-[11px] text-[#5A454C] text-center">
          Weak, Developing, and Mastered counts are calculated only from completed assessments{assessedCount === 0 ? ' (0 completed so far)' : ''}.
        </p>
      </div>

      {/* Academic Strengths vs Weaknesses Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weaknesses & Priority Areas Needing Improvement */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D5A3AE]/40">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                  Weak Subjects &amp; Priority Gaps
                </h2>
                <p className="text-[11px] text-[#5A454C]">
                  Subjects and topics scoring below 67% in your assessments
                </p>
              </div>
            </div>
          </div>

          {report.weakSubjects.length === 0 && report.priorityWeakTopics.length === 0 ? (
            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/40 text-xs text-[#5A454C] leading-relaxed">
              {assessedCount === 0 ? (
                <>
                  No subject assessments have been completed for your stream yet. Select any subject below and click <strong className="text-[#722F45]">Assess Subject</strong> to pinpoint your weak areas.
                </>
              ) : (
                <span className="text-emerald-800 font-semibold">
                  No weak subjects flagged below 67% in your assessed subjects. Keep retaking diagnostics periodically to stay sharp.
                </span>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {report.weakSubjects.map((subj) => (
                <div
                  key={subj.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedSubjectId(subj.id)}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedSubjectId(subj.id);
                    }
                  }}
                  className="p-3.5 rounded-xl bg-white border border-rose-200 hover:border-rose-400 transition-all cursor-pointer flex items-center justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#2D2226] block truncate">
                      {subj.subjectName}
                    </span>
                    <span className="text-[11px] text-rose-800 block mt-0.5 truncate">
                      {subj.weakAreas.length > 0
                        ? `Focus areas: ${subj.weakAreas.slice(0, 2).join(', ')}`
                        : `${subj.correctAnswers}/${subj.totalQuestions} correct`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-900 font-extrabold text-xs tabular-nums">
                      {subj.currentProficiency}%
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTakeAssessment(subj.assessmentKey);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#722F45] hover:bg-[#5C2436] text-white text-[11px] font-bold cursor-pointer"
                    >
                      Retake
                    </button>
                  </div>
                </div>
              ))}

              {report.priorityWeakTopics.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] block">
                    Specific Weak Topics Identified
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {report.priorityWeakTopics.slice(0, 6).map((tp, idx) => (
                      <span
                        key={`${tp.topic}-${idx}`}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-[11px] font-semibold"
                      >
                        {tp.topic} ({tp.percentage}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Academic Strengths */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/60 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D5A3AE]/40">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                  Academic Strengths &amp; Mastered Areas
                </h2>
                <p className="text-[11px] text-[#5A454C]">
                  Subjects and topics where you reached 85%+ proficiency
                </p>
              </div>
            </div>
          </div>

          {report.masteredSubjects.length === 0 && report.topStrengthTopics.length === 0 ? (
            <div className="p-4 rounded-xl bg-white border border-[#D5A3AE]/40 text-xs text-[#5A454C] leading-relaxed">
              {assessedCount === 0
                ? 'Complete a subject or stream assessment to see your strongest subjects and mastered topics here.'
                : report.developingSubjects.length > 0
                  ? `You have ${report.developingSubjects.length} developing subject${report.developingSubjects.length > 1 ? 's' : ''} between 67% and 84%. A little more practice will push them above the 85% mastery benchmark.`
                  : 'Complete more questions to reach the 85% mastery threshold.'}
            </div>
          ) : (
            <div className="space-y-3">
              {report.masteredSubjects.map((subj) => (
                <div
                  key={subj.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedSubjectId(subj.id)}
                  onKeyDown={(e) => {
                    if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedSubjectId(subj.id);
                    }
                  }}
                  className="p-3.5 rounded-xl bg-white border border-emerald-200 hover:border-emerald-400 transition-all cursor-pointer flex items-center justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-[#722F45]"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[#2D2226] block truncate">
                      {subj.subjectName}
                    </span>
                    <span className="text-[11px] text-emerald-800 block mt-0.5">
                      {subj.correctAnswers}/{subj.totalQuestions} correct · {subj.attemptCount} attempt{subj.attemptCount > 1 ? 's' : ''}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold text-xs tabular-nums shrink-0">
                    {subj.currentProficiency}%
                  </span>
                </div>
              ))}

              {report.topStrengthTopics.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                    Strong Topics (85%+)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {report.topStrengthTopics.slice(0, 6).map((tp, idx) => (
                      <span
                        key={`${tp.topic}-${idx}`}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-semibold"
                      >
                        {tp.topic} ({tp.percentage}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subject-Wise Assessment & Weakness Cards */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#722F45] font-serif-accent">
              Subject-Wise Performance &amp; Weakness Breakdown
            </h2>
            <p className="text-xs text-[#5A454C]">
              Click a subject card to view topic-level weaknesses, attempt history, or launch an assessment.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {report.subjects.map((subj) => {
            const isSelected = selectedSubject?.id === subj.id;
            return (
              <div
                key={subj.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedSubjectId(subj.id)}
                onKeyDown={(e) => {
                  if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setSelectedSubjectId(subj.id);
                  }
                }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between shadow-xs focus:outline-none focus:ring-2 focus:ring-[#722F45] ${
                  isSelected
                    ? 'bg-white border-[#722F45] ring-2 ring-[#722F45]/30'
                    : 'bg-[#FFF9F2] border-[#D5A3AE]/60 hover:border-[#722F45] hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded ${
                        !subj.isAssessed
                          ? 'bg-[#F9ECE0] text-[#722F45] border border-[#D5A3AE]/50'
                          : subj.status === 'Mastered'
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            : subj.status === 'Developing'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : 'bg-rose-100 text-rose-900 border border-rose-300'
                      }`}
                    >
                      {subj.status}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {subj.progressDelta !== null && subj.progressDelta !== 0 && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            subj.progressDelta > 0
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-rose-50 text-rose-800'
                          }`}
                        >
                          {subj.progressDelta > 0 ? `+${subj.progressDelta}%` : `${subj.progressDelta}%`}
                        </span>
                      )}
                      <span className="text-[11px] font-bold text-[#8C4057] tabular-nums">
                        {subj.isAssessed ? `${subj.currentProficiency}%` : 'Pending'}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-sm text-[#2D2226] leading-snug line-clamp-2">
                    {subj.subjectName}
                  </h3>
                  <p className="text-[11px] text-[#5A454C] mt-1 font-medium">
                    {subj.category}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#D5A3AE]/30 space-y-2">
                  {subj.isAssessed ? (
                    <>
                      <div className="flex justify-between text-[11px] text-[#5A454C]">
                        <span className="font-bold text-[#722F45]">
                          {subj.correctAnswers} Correct
                        </span>
                        <span>{subj.incorrectAnswers} Incorrect</span>
                      </div>
                      <div className="w-full bg-[#F9ECE0] h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            subj.status === 'Mastered'
                              ? 'bg-emerald-600'
                              : subj.status === 'Developing'
                                ? 'bg-amber-600'
                                : 'bg-rose-600'
                          }`}
                          style={{ width: `${subj.currentProficiency}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTakeAssessment(subj.assessmentKey);
                      }}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-[#F9ECE0] hover:bg-[#722F45] text-[#722F45] hover:text-white text-[11px] font-bold transition-colors border border-[#D5A3AE]/60 cursor-pointer flex items-center justify-center gap-1"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Assess Subject</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Subject: Detailed Weakness & Progress Panel */}
      {selectedSubject && (
        <div className="bg-[#FFF9F2] rounded-2xl sm:rounded-3xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D5A3AE]/40">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057] bg-[#F9ECE0] px-2.5 py-0.5 rounded border border-[#D5A3AE]/50">
                  {selectedSubject.category}
                </span>
                {selectedSubject.lastAssessedAt && (
                  <span className="text-xs text-[#5A454C]">
                    Last assessed: {new Date(selectedSubject.lastAssessedAt).toLocaleDateString()}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#722F45] font-serif-accent">
                {selectedSubject.subjectName}
              </h2>
              <p className="text-xs text-[#5A454C] mt-1">
                {selectedSubject.isAssessed ? (
                  <>
                    Current Proficiency:{' '}
                    <strong className="text-[#722F45]">
                      {selectedSubject.currentProficiency}% ({selectedSubject.status})
                    </strong>{' '}
                    · Target: <strong>{selectedSubject.targetProficiency}%</strong> ·{' '}
                    {selectedSubject.attemptCount} attempt{selectedSubject.attemptCount > 1 ? 's' : ''}
                  </>
                ) : (
                  <>
                    Not assessed yet · Target: <strong>{selectedSubject.targetProficiency}%</strong>
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onTakeAssessment(selectedSubject.assessmentKey)}
              className="px-4 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              {selectedSubject.isAssessed ? (
                <RotateCcw className="w-3.5 h-3.5" />
              ) : (
                <PlayCircle className="w-3.5 h-3.5" />
              )}
              <span>
                {selectedSubject.isAssessed ? 'Retake Subject Assessment' : 'Take Subject Assessment'}
              </span>
            </button>
          </div>

          {!selectedSubject.isAssessed ? (
            <div className="p-6 rounded-2xl bg-white border border-[#D5A3AE]/50 text-center space-y-3">
              <BarChart3 className="w-8 h-8 text-[#8C4057] mx-auto" />
              <h3 className="text-sm font-bold text-[#722F45]">
                No Assessment Data for {selectedSubject.subjectName} Yet
              </h3>
              <p className="text-xs text-[#5A454C] max-w-md mx-auto leading-relaxed">
                {report.hasProfile
                  ? `Take the diagnostic assessment for this subject or your full stream (${report.streamAssessmentLabel}) to identify specific weak topics and track improvement over time.`
                  : 'Take the diagnostic assessment for this area or the General Diagnostic to identify specific weak topics and track improvement over time.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Topic / Area Breakdown */}
              <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#722F45] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-[#8C4057]" />
                    <span>Topic Performance &amp; Areas Needing Improvement</span>
                  </h3>
                </div>

                {selectedSubject.topicBreakdown.length === 0 ? (
                  <p className="text-xs text-[#5A454C]">
                    Topic-level details were not recorded in this attempt.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedSubject.topicBreakdown.map((tp, idx) => {
                      const tone =
                        tp.percentage >= 85
                          ? 'emerald'
                          : tp.percentage >= 67
                            ? 'amber'
                            : 'rose';
                      return (
                        <div
                          key={`${tp.topic}-${idx}`}
                          className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/40 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[#2D2226] break-words">
                              {tp.topic}
                            </span>
                            <span
                              className={`text-[11px] font-extrabold px-2 py-0.5 rounded shrink-0 ${
                                tone === 'emerald'
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : tone === 'amber'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-rose-100 text-rose-900'
                              }`}
                            >
                              {tp.correct}/{tp.total} ({tp.percentage}%)
                            </span>
                          </div>
                          <div className="w-full bg-[#F9ECE0] h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                tone === 'emerald'
                                  ? 'bg-emerald-600'
                                  : tone === 'amber'
                                    ? 'bg-amber-600'
                                    : 'bg-rose-600'
                              }`}
                              style={{ width: `${tp.percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Subject Progress Across Attempts */}
              <div className="p-5 rounded-2xl bg-white border border-[#D5A3AE]/60 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#722F45] flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#8C4057]" />
                    <span>Progress Across Attempts</span>
                  </h3>
                  {selectedSubject.progressDelta !== null && (
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        selectedSubject.progressDelta > 0
                          ? 'bg-emerald-100 text-emerald-900'
                          : selectedSubject.progressDelta < 0
                            ? 'bg-rose-100 text-rose-900'
                            : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {selectedSubject.progressDelta > 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : selectedSubject.progressDelta < 0 ? (
                        <TrendingDown className="w-3 h-3" />
                      ) : (
                        <Minus className="w-3 h-3" />
                      )}
                      {selectedSubject.progressDelta > 0
                        ? `+${selectedSubject.progressDelta}% vs previous`
                        : selectedSubject.progressDelta < 0
                          ? `${selectedSubject.progressDelta}% vs previous`
                          : 'Same as previous'}
                    </span>
                  )}
                </div>

                <div className="space-y-2.5">
                  {selectedSubject.attempts.map((att, idx) => (
                    <div
                      key={`${att.resultId}-${idx}`}
                      className="p-3 rounded-xl bg-[#FFF9F2] border border-[#D5A3AE]/40 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-[#2D2226] block truncate">
                          {att.assessmentTitle}
                        </span>
                        <span className="text-[11px] text-[#5A454C] flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" />
                          {new Date(att.completedAt).toLocaleDateString()} · {att.correct}/{att.total} correct
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-lg font-extrabold text-xs shrink-0 tabular-nums ${
                          att.percentage >= 85
                            ? 'bg-emerald-100 text-emerald-900'
                            : att.percentage >= 67
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-rose-100 text-rose-900'
                        }`}
                      >
                        {att.percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Assessment Results & Progress Log */}
      <div className="bg-[#FFF9F2] rounded-2xl sm:rounded-3xl border border-[#D5A3AE]/60 p-5 sm:p-8 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#D5A3AE]/40">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#722F45] font-serif-accent">
              Assessment Results &amp; Progress History
            </h2>
            <p className="text-xs text-[#5A454C]">
              Completed diagnostics used to calculate your subject-wise skill gaps.
            </p>
          </div>

          {assessmentResults.length > report.relevantAssessments.length && (
            <button
              type="button"
              onClick={() => setShowAllHistory((prev) => !prev)}
              className="px-3.5 py-1.5 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold cursor-pointer shrink-0"
            >
              {showAllHistory
                ? 'Show Stream-Relevant Only'
                : `Show All Assessments (${assessmentResults.length})`}
            </button>
          )}
        </div>

        {displayedAssessments.length === 0 ? (
          <div className="p-8 text-center bg-[#F9ECE0]/70 rounded-2xl border border-[#D5A3AE]/50 space-y-3">
            <GraduationCap className="w-8 h-8 text-[#8C4057] mx-auto" />
            <h3 className="text-sm font-bold text-[#722F45]">
              No Completed Assessments Found
            </h3>
            <p className="text-xs text-[#5A454C] max-w-md mx-auto">
              {report.hasProfile
                ? 'Start an assessment for your course or any individual subject above to begin tracking strengths, weaknesses, and progress.'
                : 'Start the General Diagnostic or any individual area above, or select your student profile to track your actual course subjects.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onTakeAssessment(report.streamAssessmentKey)}
                className="px-5 py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{report.hasProfile ? 'Start Stream Assessment' : 'Start General Diagnostic'}</span>
              </button>
              {!report.hasProfile && onOpenProfileModal && (
                <button
                  type="button"
                  onClick={onOpenProfileModal}
                  className="px-4 py-2.5 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#FAF4EE] text-[#722F45] text-xs font-bold cursor-pointer"
                >
                  Select Your Profile
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {displayedAssessments.slice(0, 10).map((ar) => (
              <div
                key={ar.id}
                className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 hover:border-[#722F45] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#5A454C]">
                    <span className="font-bold uppercase text-[#8C4057]">
                      {ar.educationLevel}
                    </span>
                    <span>·</span>
                    <span>{new Date(ar.completedAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-bold text-sm text-[#2D2226] truncate">
                    {ar.assessmentTitle}
                  </h3>
                  {ar.skillGaps.length > 0 ? (
                    <p className="text-xs text-rose-800 truncate">
                      Weak areas: {ar.skillGaps.join(', ')}
                    </p>
                  ) : (
                    <p className="text-xs text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>All tested topics above benchmark</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span
                      className={`text-sm font-extrabold block tabular-nums ${
                        ar.percentage >= 85
                          ? 'text-emerald-700'
                          : ar.percentage >= 67
                            ? 'text-amber-700'
                            : 'text-rose-700'
                      }`}
                    >
                      {ar.percentage}%
                    </span>
                    <span className="text-[11px] text-[#5A454C] tabular-nums">
                      {ar.score}/{ar.totalQuestions}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTakeAssessment(ar.specialization || report.streamAssessmentKey)}
                    className="px-3 py-2 rounded-xl border border-[#D5A3AE] bg-[#F9ECE0] hover:bg-[#722F45] text-[#722F45] hover:text-white text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Retake</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
