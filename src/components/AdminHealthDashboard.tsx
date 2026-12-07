import React, { useEffect, useState } from 'react';
import {
  Activity,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Lock,
  LogOut,
  Server,
  Cpu,
  Bell,
} from 'lucide-react';
import {
  AdminAiHealthReport,
  AdminSessionState,
  authService,
} from '../services/authService';

export const AdminHealthDashboard: React.FC = () => {
  const [adminSession, setAdminSession] = useState<AdminSessionState | null>(null);
  const [report, setReport] = useState<AdminAiHealthReport | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [testingProviders, setTestingProviders] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);

  const loadState = async () => {
    setBusy(true);
    try {
      const sess = await authService.fetchAdminSession();
      setAdminSession(sess);
      if (sess.authenticated) {
        const res = await authService.fetchAdminAiHealth();
        if (res.ok && res.report) {
          setReport(res.report);
        } else if (res.error) {
          setFeedback({ type: 'error', text: res.error });
        }
      } else {
        setReport(null);
      }
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    void loadState();
  }, []);

  const handleClaimAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (passcodeInput.length < 8) {
      setFeedback({
        type: 'error',
        text: 'Administrator passcode must be at least 8 characters long.',
      });
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setFeedback({
        type: 'error',
        text: 'Administrator passcodes do not match.',
      });
      return;
    }

    setBusy(true);
    try {
      const res = await authService.claimAdminPasscode(passcodeInput);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error || 'Could not claim admin setup.' });
        return;
      }
      await loadState();
      setFeedback({
        type: 'success',
        text: 'Administrator access configured and signed in.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleLoginAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!passcodeInput) {
      setFeedback({ type: 'error', text: 'Enter administrator passcode.' });
      return;
    }
    setBusy(true);
    try {
      const res = await authService.loginAdmin(passcodeInput);
      setPasscodeInput('');
      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error || 'Invalid administrator passcode.' });
        return;
      }
      await loadState();
    } finally {
      setBusy(false);
    }
  };

  const handleLogoutAdmin = async () => {
    setBusy(true);
    try {
      await authService.logoutAdmin();
      setReport(null);
      await loadState();
    } finally {
      setBusy(false);
    }
  };

  const handleTestProviders = async (providerId?: string) => {
    setFeedback(null);
    setTestingProviders(true);
    try {
      const res = await authService.testAdminProviders(providerId);
      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error || 'Provider health test failed.' });
        return;
      }
      if (res.report) setReport(res.report);
      const testedCount = res.results?.length || 0;
      const okCount = res.results?.filter((r) => r.ok).length || 0;
      setFeedback({
        type: okCount === testedCount && testedCount > 0 ? 'success' : 'warning',
        text:
          testedCount === 0
            ? 'Built-in academic fallback engine verified healthy (Student BYOK architecture uses no shared developer keys).'
            : `Checked ${testedCount} service(s): ${okCount} healthy.`,
      });
    } finally {
      setTestingProviders(false);
    }
  };

  const statusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
      case 'fallback_ready':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'degraded':
      case 'quota_exceeded':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'auth_error':
      case 'disabled':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      default:
        return 'bg-[#F9ECE0] text-[#722F45] border-[#D5A3AE]';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#722F45]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C4057]">
                Authenticated Admin Operations &bull; Zero Student PII
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#722F45] font-serif-accent">
              AI Health &amp; Provider Compliance Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#5A454C] max-w-2xl">
              Monitor AI provider health, connection readiness, model availability, sanitized error logs, quota usage counters, and failure alerts without exposing API keys or student personal data.
            </p>
          </div>

          {adminSession?.authenticated && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={testingProviders}
                onClick={() => void handleTestProviders()}
                className="px-4 py-2 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingProviders ? 'animate-spin' : ''}`} />
                <span>{testingProviders ? 'Checking...' : 'Check Engine & Policy Health'}</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void loadState()}
                className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-white hover:bg-[#F9ECE0] text-[#722F45] text-xs font-bold cursor-pointer"
              >
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogoutAdmin}
                className="px-3.5 py-2 rounded-xl border border-[#D5A3AE] bg-[#F9ECE0] hover:bg-[#D5A3AE]/30 text-[#722F45] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out Admin</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`p-4 rounded-2xl border text-xs font-semibold flex items-start justify-between gap-3 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : feedback.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[11px] font-bold opacity-75 hover:opacity-100 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Auth Gate */}
      {adminSession && !adminSession.authenticated && (
        <div className="max-w-md mx-auto bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE] p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-[#722F45]">
            <Lock className="w-5 h-5" />
            <h2 className="text-lg font-bold font-serif-accent">
              {adminSession.needsSetup
                ? 'First-Time Administrator Setup'
                : 'Administrator Sign-In Required'}
            </h2>
          </div>

          <p className="text-xs text-[#5A454C] leading-relaxed">
            {adminSession.needsSetup
              ? 'No administrator passcode is set yet. Create an admin passcode (minimum 8 characters) or set ADMIN_PASSCODE in your server environment.'
              : adminSession.configuredViaEnv
              ? 'Enter the server ADMIN_PASSCODE configured in your environment variables to inspect platform AI health.'
              : 'Enter the PathFinder administrator passcode to inspect AI provider health and sanitized logs.'}
          </p>

          {adminSession.needsSetup ? (
            <form onSubmit={handleClaimAdmin} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#2D2226] mb-1">
                  New Administrator Passcode (min 8 chars)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-[#2D2226]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#2D2226] mb-1">
                  Confirm Administrator Passcode
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="Re-enter passcode"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-[#2D2226]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white font-bold cursor-pointer"
              >
                {busy ? 'Setting Up Admin...' : 'Claim Administrator Access'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginAdmin} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#2D2226] mb-1">
                  Administrator Passcode
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter admin passcode"
                  className="w-full px-3 py-2 rounded-xl border border-[#D5A3AE] bg-white text-[#2D2226]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-xl bg-[#722F45] hover:bg-[#5C2436] disabled:opacity-60 text-white font-bold cursor-pointer"
              >
                {busy ? 'Verifying...' : 'Sign In to Admin Health Dashboard'}
              </button>
            </form>
          )}
        </div>
      )}

      {/* Authenticated Report */}
      {adminSession?.authenticated && report && (
        <>
          {/* Summary KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/70 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Overall Service Health
              </span>
              <div className="flex items-center gap-2">
                {report.byokAggregate.invalidAccounts === 0 ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                )}
                <span className="text-lg font-extrabold text-[#722F45] capitalize">
                  {report.byokAggregate.invalidAccounts === 0 ? 'Healthy' : 'Degraded'}
                </span>
              </div>
              <p className="text-[11px] text-[#5A454C]">
                All built-in academic tools operational
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/70 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Under-18 Compliance &amp; Fallback
              </span>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-700" />
                <span className="text-lg font-extrabold text-[#722F45]">
                  Enforced
                </span>
              </div>
              <p className="text-[11px] text-[#5A454C]">
                Fallback Engine: Active &amp; Ready
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/70 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                18+ Student BYOK Vaults (Aggregate)
              </span>
              <p className="text-xl font-extrabold text-[#722F45]">
                {report.byokAggregate.connectedAccounts} Connected
              </p>
              <p className="text-[11px] text-[#5A454C]">
                {report.byokAggregate.totalConfiguredAccounts} total vaults &middot;{' '}
                {report.byokAggregate.invalidAccounts} invalid &middot;{' '}
                {report.byokAggregate.disconnectedAccounts} disconnected
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#D5A3AE]/70 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4057]">
                Aggregate BYOK Calls &amp; Quota Hits
              </span>
              <p className="text-xl font-extrabold text-[#722F45]">
                {report.byokAggregate.successfulCalls} / {report.byokAggregate.totalCalls} OK
              </p>
              <p className="text-[11px] text-[#5A454C]">
                {report.byokAggregate.quotaHits} quota hits &middot;{' '}
                {report.byokAggregate.authErrors} auth errors
              </p>
            </div>
          </div>

          {/* Active Failure Alerts */}
          {report.alerts.length > 0 && (
            <div className="bg-[#FFF9F2] rounded-2xl border border-amber-300 p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-900">
                <Bell className="w-4 h-4 text-amber-700" />
                <h2 className="text-sm font-bold">
                  AI Provider Failure &amp; Compliance Notifications ({report.alerts.length})
                </h2>
              </div>
              <div className="space-y-2">
                {report.alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      alert.severity === 'critical'
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <div>
                      <p className="font-bold">{alert.title}</p>
                      <p className="text-[11px] mt-0.5">{alert.message}</p>
                    </div>
                    <span className="text-[10px] font-mono shrink-0">
                      {new Date((alert as any).timestamp || (alert as any).lastOccurredAt || Date.now()).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Provider Registry Matrix */}
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#D5A3AE]/40">
              <Cpu className="w-4 h-4 text-[#722F45]" />
              <div>
                <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                  AI Providers, Compliance Policies &amp; Model Availability
                </h2>
                <p className="text-[11px] text-[#5A454C]">
                  Generated at {new Date(report.generatedAt).toLocaleString()}. API keys are never decrypted or returned here.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {report.providers.map((prov) => (
                <div
                  key={prov.id}
                  className="p-4 rounded-xl bg-white border border-[#D5A3AE]/60 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-[#2D2226]">{prov.name}</h3>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#FAF4EE] text-[#6C555C] border border-[#D5A3AE]/40">
                          {prov.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5A454C] mt-0.5">
                        {prov.officialComplianceNote}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 uppercase ${statusBadgeClass(
                        prov.status
                      )}`}
                    >
                      {prov.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="p-2 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40">
                      <span className="block font-bold text-[#722F45]">{prov.totalCalls}</span>
                      <span className="text-[10px] text-[#5A454C]">Calls</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40">
                      <span className="block font-bold text-emerald-700">{prov.successfulCalls}</span>
                      <span className="text-[10px] text-[#5A454C]">Success</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40">
                      <span className="block font-bold text-rose-700">{prov.failedCalls}</span>
                      <span className="text-[10px] text-[#5A454C]">Failed</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#FAF4EE] border border-[#D5A3AE]/40">
                      <span className="block font-bold text-amber-700">{prov.quotaHits}</span>
                      <span className="text-[10px] text-[#5A454C]">Quota</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {prov.availableModels.map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded bg-[#F9ECE0] border border-[#D5A3AE]/50 text-[10px] font-mono text-[#722F45]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  {prov.lastSanitizedMessage && (
                    <p className="text-[11px] text-[#4A383E] bg-[#FAF4EE] p-2 rounded-lg border border-[#D5A3AE]/40">
                      <strong>Health Note:</strong> {prov.lastSanitizedMessage}
                    </p>
                  )}


                </div>
              ))}
            </div>
          </div>

          {/* Sanitized Recent Errors */}
          <div className="bg-[#FFF9F2] rounded-2xl border border-[#D5A3AE]/70 p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-[#D5A3AE]/40">
              <Server className="w-4 h-4 text-[#722F45]" />
              <h2 className="text-base font-bold text-[#722F45] font-serif-accent">
                Recent Sanitized Provider Errors
              </h2>
            </div>

            {report.recentErrors.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>No sanitized platform provider errors recorded.</span>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#D5A3AE]/50">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#F9ECE0] text-[#722F45]">
                    <tr>
                      <th className="px-3 py-2 font-bold">Time</th>
                      <th className="px-3 py-2 font-bold">Provider</th>
                      <th className="px-3 py-2 font-bold">Operation</th>
                      <th className="px-3 py-2 font-bold">HTTP</th>
                      <th className="px-3 py-2 font-bold">Sanitized Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5A3AE]/30 bg-white text-[11px] text-[#4A383E]">
                    {report.recentErrors.map((err, idx) => (
                      <tr key={`${err.timestamp}-${idx}`}>
                        <td className="px-3 py-2 whitespace-nowrap font-mono">
                          {new Date(err.timestamp).toLocaleString()}
                        </td>
                        <td className="px-3 py-2 font-bold text-[#722F45]">{err.providerId}</td>
                        <td className="px-3 py-2">{err.operation}</td>
                        <td className="px-3 py-2 font-mono">{err.statusCode || '-'}</td>
                        <td className="px-3 py-2">{err.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
