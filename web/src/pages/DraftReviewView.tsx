import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Eye,
  GitBranch,
  GlobeLock,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { ToolTile } from '../components/ToolTile';
import { MEASUREMENT_TOOL_TEMPLATE } from '../data/tools';

export interface DraftReviewViewProps {
  isReleased: boolean;
  itRiskApproved: boolean;
  onApproveItRisk: () => void;
  onRelease: () => void;
  onOpenCatalog: () => void;
  onOpenReleasedTool: () => void;
  onOpenRegister: () => void;
}

type GateScenario = 'passed' | 'it_approval' | 'blocked';

interface GateCheckRow {
  stage: string;
  tool: string;
  status: 'pass' | 'warn' | 'block';
  summary: string;
  agentPrompt?: string;
}

const GATE_CHECKS: Record<GateScenario, GateCheckRow[]> = {
  passed: [
    {
      stage: 'Secrets scan',
      tool: 'Gitleaks',
      status: 'pass',
      summary:
        'No API keys, passwords, or tokens found in submitted files. (.env and .venv/ excluded before upload.)',
    },
    {
      stage: 'Dependency vulnerabilities',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'All 14 Python packages in uv.lock passed offline vulnerability checks.',
    },
    {
      stage: 'Static security & declared scope',
      tool: 'Ruff & Opengrep',
      status: 'pass',
      summary:
        'No unsafe shell execution or new outbound domains; stays within already-approved isolated scope.',
    },
    {
      stage: 'Container smoke check',
      tool: 'HTTP probe & AppTest',
      status: 'pass',
      summary:
        'App booted on isolated sample /data and rendered valid.csv and semicolon.csv without errors.',
    },
  ],
  it_approval: [
    {
      stage: 'Secrets scan',
      tool: 'Gitleaks',
      status: 'pass',
      summary: 'No hardcoded credentials found in repository files.',
    },
    {
      stage: 'Dependency vulnerabilities',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'All 14 Python packages in uv.lock passed offline vulnerability checks.',
    },
    {
      stage: 'Static security & declared scope',
      tool: 'Ruff & Opengrep',
      status: 'warn',
      summary:
        'New capability declared in tool.toml: persistent /data storage (SQLite). Requires one-time IT approval before first Release.',
    },
    {
      stage: 'Container smoke check',
      tool: 'HTTP probe & AppTest',
      status: 'pass',
      summary:
        'App booted on clean sample /data (never touches live production data) and passed all checks.',
    },
  ],
  blocked: [
    {
      stage: 'Secrets scan',
      tool: 'Gitleaks',
      status: 'block',
      summary:
        'Hardcoded API token found in measurements/export.py (line 14). Route external calls through the secretless proxy instead.',
      agentPrompt:
        'Gate blocked (Secrets): remove the hardcoded token in measurements/export.py:14. Keep real credentials out of the repository and use sample data only.',
    },
    {
      stage: 'Dependency vulnerabilities',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'No malware or fixable high-severity vulnerabilities found.',
    },
    {
      stage: 'Static security & declared scope',
      tool: 'Ruff & Opengrep',
      status: 'warn',
      summary:
        'Advisory: raw outbound HTTP call detected in measurements/export.py. Direct internet egress is blocked by default.',
    },
    {
      stage: 'Container smoke check',
      tool: 'HTTP probe & AppTest',
      status: 'block',
      summary:
        'Check failed on missing-values.csv: empty cells were counted as 0, pulling average air pressure below the lowest reading.',
      agentPrompt:
        'Gate blocked (Smoke check): test_missing_values_count_as_missing_not_as_zero failed in measurements/analysis.py. Exclude empty cells from the average instead of counting them as 0. Do not weaken the test.',
    },
  ],
};

export const DraftReviewView: React.FC<DraftReviewViewProps> = ({
  isReleased,
  itRiskApproved,
  onApproveItRisk,
  onRelease,
  onOpenCatalog,
  onOpenReleasedTool,
  onOpenRegister,
}) => {
  const [scenario, setScenario] = useState<GateScenario>('it_approval');
  const [showPreview, setShowPreview] = useState(false);
  const [sampleFile, setSampleFile] = useState<'valid.csv' | 'semicolon.csv'>('valid.csv');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const checks = GATE_CHECKS[scenario];
  const isBlocked = scenario === 'blocked';
  const needsItSignoff = scenario === 'it_approval' && !itRiskApproved;
  const releaseDisabled = isBlocked || needsItSignoff;

  const combinedAgentPrompt = checks
    .filter((c) => c.agentPrompt)
    .map((c) => c.agentPrompt)
    .join('\n\n');

  const handleCopyPrompt = () => {
    if (navigator.clipboard && combinedAgentPrompt) {
      navigator.clipboard.writeText(combinedAgentPrompt).catch(() => {});
    }
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-[65ch]">
          <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
            Draft version review
          </h1>
          <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
            Inspect automated Gate checks, approve new storage or connector scope once, and release deliberately to colleagues.
          </p>
        </div>

        {!isReleased && (
          <div className="inline-flex flex-wrap items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1 text-[12px]">
            <button
              type="button"
              onClick={() => setScenario('passed')}
              className={`rounded-[6px] px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                scenario === 'passed'
                  ? 'bg-[var(--bg-active)] font-semibold text-[var(--ink)]'
                  : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Everyday update
            </button>
            <button
              type="button"
              onClick={() => setScenario('it_approval')}
              className={`rounded-[6px] px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                scenario === 'it_approval'
                  ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent-ink)]'
                  : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              New tool / IT approval
            </button>
            <button
              type="button"
              onClick={() => {
                setScenario('blocked');
                setShowPreview(false);
              }}
              className={`rounded-[6px] px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                scenario === 'blocked'
                  ? 'bg-[var(--signal-soft)] font-semibold text-[var(--signal)]'
                  : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Gate blocked
            </button>
          </div>
        )}
      </div>

      {/* Signature Move: Connected 4-Stage Clearance Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-4 rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] overflow-hidden text-[12px]">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <span className="font-semibold text-[var(--ink)]">1. Git intake</span>
          <span className="font-mono text-[11px] text-[var(--pass)]">draft-042</span>
        </div>
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <span className="font-semibold text-[var(--ink)]">2. Automated Gate</span>
          <span
            className={`text-[12px] font-semibold tabular-nums ${
              isBlocked ? 'text-[var(--signal)]' : 'text-[var(--pass)]'
            }`}
          >
            {isBlocked ? '2 blocked' : '4/4 passed'}
          </span>
        </div>
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <span className="font-semibold text-[var(--ink)]">3. IT risk scope</span>
          <span
            className={`text-[12px] font-semibold ${
              needsItSignoff ? 'text-[var(--accent-ink)]' : 'text-[var(--pass)]'
            }`}
          >
            {needsItSignoff ? 'Pending IT' : 'Approved'}
          </span>
        </div>
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <span className="font-semibold text-[var(--ink)]">4. Human Release</span>
          <span
            className={`text-[12px] font-medium ${
              isReleased ? 'font-mono text-[11px] text-[var(--pass)]' : 'text-[var(--ink-faint)]'
            }`}
          >
            {isReleased ? 'v1.0' : 'Awaiting click'}
          </span>
        </div>
      </div>

      {isReleased ? (
        <div className="rounded-[12px] border border-[var(--pass-border)] bg-[var(--bg-surface)] p-6 flex flex-col gap-4">
          <div className="flex items-start gap-3.5">
            <ToolTile tone="mint" size={40}>
              <CheckCircle2 size={20} />
            </ToolTile>
            <div className="flex flex-col gap-1">
              <h2 className="text-[17px] font-semibold text-[var(--ink)]">
                {MEASUREMENT_TOOL_TEMPLATE.name} v1.0 is now live in the Tool catalog
              </h2>
              <p className="text-[13px] text-[var(--ink-muted)] max-w-[65ch]">
                Pre-release /data snapshot saved, added to the NIS2 Tool register, and available via Company SSO to Quality Lab and Field Ops.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenReleasedTool}
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2 text-[13px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Open Tool page</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View in Tool catalog</span>
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View in Tool register</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Draft Summary Panel */}
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 min-w-0">
                <ToolTile tone="blue" size={40}>
                  <ShieldCheck size={19} />
                </ToolTile>
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[17px] font-semibold text-[var(--ink)]">
                      {MEASUREMENT_TOOL_TEMPLATE.name}
                    </h2>
                    <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                      draft-042
                    </span>
                    <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      Hidden until Release
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--ink-muted)]">
                    {MEASUREMENT_TOOL_TEMPLATE.description}
                  </p>
                </div>
              </div>

              {isBlocked ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--signal)]">
                  <ShieldAlert size={13} />
                  <span>Gate blocked (2 findings)</span>
                </span>
              ) : needsItSignoff ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--accent-ink)]">
                  <Lock size={13} />
                  <span>Awaiting IT scope approval</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--pass)]">
                  <CheckCircle2 size={13} />
                  <span>Ready to Release</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[var(--border)] pt-3 text-[12px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <GitBranch size={13} className="text-[var(--ink-faint)]" />
                <span>
                  Branch <code className="font-mono text-[11px]">refs/drafts/draft-042</code>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GlobeLock size={13} className="text-[var(--ink-faint)]" />
                <span>Isolated (no outbound internet)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Database size={13} className="text-[var(--ink-faint)]" />
                <span>Persistent /data (SQLite)</span>
              </span>
              <span>
                Tool owner: <strong className="font-semibold text-[var(--ink)]">Anouk Vermeulen</strong>
              </span>
            </div>
          </div>

          {/* Step 1 of 2: One-time IT Risk Approval */}
          {scenario === 'it_approval' && (
            <div className="rounded-[12px] border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-[62ch]">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                    One-time IT scope approval
                  </h3>
                  {itRiskApproved ? (
                    <span className="rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--pass)]">
                      Approved by Koen Maes (IT)
                    </span>
                  ) : (
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-ink)]">
                      Pending IT Admin
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[var(--ink-muted)]">
                  First release declares <strong>persistent /data storage (SQLite)</strong> with no personal data and default-deny egress. Future code updates within this scope will not wait on IT.
                </p>
              </div>

              {!itRiskApproved && (
                <button
                  type="button"
                  onClick={onApproveItRisk}
                  className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2 text-[13px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Check size={14} />
                  <span>Approve as IT Admin</span>
                </button>
              )}
            </div>
          )}

          {/* Automated Gate Checks */}
          <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-3">
              <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                Automated Gate checks
              </h3>
              <span className="text-[12px] font-medium text-[var(--ink-muted)] tabular-nums">
                {isBlocked ? '2 blocking findings' : '4 of 4 passed'}
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {checks.map((check) => (
                <div key={check.stage} className="px-5 py-4 flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {check.status === 'pass' && (
                        <CheckCircle2 size={15} className="shrink-0 text-[var(--pass)]" />
                      )}
                      {check.status === 'warn' && (
                        <AlertTriangle size={15} className="shrink-0 text-[var(--warn)]" />
                      )}
                      {check.status === 'block' && (
                        <ShieldAlert size={15} className="shrink-0 text-[var(--signal)]" />
                      )}
                      <span className="text-[13px] font-semibold text-[var(--ink)]">
                        {check.stage}
                      </span>
                      <span className="text-[12px] text-[var(--ink-faint)]">
                        ({check.tool})
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        check.status === 'pass'
                          ? 'border-[var(--pass-border)] bg-[var(--pass-soft)] text-[var(--pass)]'
                          : check.status === 'warn'
                            ? 'border-[var(--warn-border)] bg-[var(--warn-soft)] text-[var(--warn)]'
                            : 'border-[var(--signal-border)] bg-[var(--signal-soft)] text-[var(--signal)]'
                      }`}
                    >
                      {check.status === 'pass'
                        ? 'Passed'
                        : check.status === 'warn'
                          ? 'Scope notice'
                          : 'Blocking'}
                    </span>
                  </div>

                  <p className="pl-[23px] text-[13px] text-[var(--ink-muted)] max-w-[72ch]">
                    {check.summary}
                  </p>
                </div>
              ))}
            </div>

            {isBlocked && (
              <div className="border-t border-[var(--border)] bg-[var(--bg-subtle)] p-5 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">
                    Plain-language fix prompt for your coding agent
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedPrompt ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedPrompt ? 'Copied' : 'Copy for coding agent'}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-3.5 font-mono text-[12px] leading-[1.55] text-[var(--ink-muted)]">
                  {combinedAgentPrompt}
                </pre>
              </div>
            )}
          </section>

          {/* Isolated Sample Preview */}
          {!isBlocked && (
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                    Isolated Draft version preview
                  </h3>
                  <p className="text-[13px] text-[var(--ink-muted)]">
                    Runs on clean sample <code className="font-mono text-[12px]">/data</code> and never touches live production files.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-3.5 py-2 text-[13px] font-semibold text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye size={14} />
                  <span>{showPreview ? 'Hide preview' : 'Try Draft preview'}</span>
                </button>
              </div>

              {showPreview && (
                <div className="rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] p-4 flex flex-col gap-3 overflow-x-auto">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                    <span className="text-[13px] font-semibold text-[var(--ink)]">
                      Measurement File Checker (sample preview)
                    </span>
                    <div className="flex items-center gap-1.5 text-[12px]">
                      <span className="text-[var(--ink-muted)]">Sample file:</span>
                      {(['valid.csv', 'semicolon.csv'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setSampleFile(f)}
                          className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                            sampleFile === f
                              ? 'bg-[var(--bg-surface)] font-semibold text-[var(--ink)] border border-[var(--border-strong)]'
                              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <table className="w-full min-w-[460px] text-left text-[13px] border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                        <th className="py-2 font-semibold">Measurement</th>
                        <th className="py-2 text-right font-semibold">Readings</th>
                        <th className="py-2 text-right font-semibold">Average</th>
                        <th className="py-2 text-right font-semibold">Threshold</th>
                        <th className="py-2 text-right font-semibold">Above threshold</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-[var(--ink)] tabular-nums">
                      <tr>
                        <td className="py-2">Temperature (°C)</td>
                        <td className="py-2 text-right">48</td>
                        <td className="py-2 text-right">
                          {sampleFile === 'valid.csv' ? '20.4 °C' : '20.1 °C'}
                        </td>
                        <td className="py-2 text-right">25.0 °C</td>
                        <td className="py-2 text-right">0</td>
                      </tr>
                      <tr>
                        <td className="py-2">Humidity (%)</td>
                        <td className="py-2 text-right">48</td>
                        <td className="py-2 text-right">
                          {sampleFile === 'valid.csv' ? '54.2 %' : '55.8 %'}
                        </td>
                        <td className="py-2 text-right">60.0 %</td>
                        <td className="py-2 text-right">2</td>
                      </tr>
                      <tr>
                        <td className="py-2">Air pressure (hPa)</td>
                        <td className="py-2 text-right">48</td>
                        <td className="py-2 text-right">1014.8 hPa</td>
                        <td className="py-2 text-right">1030.0 hPa</td>
                        <td className="py-2 text-right">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Deliberate Human Release Bar */}
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3 max-w-[60ch]">
              <Lock size={16} className="mt-0.5 shrink-0 text-[var(--ink-faint)]" />
              <div className="flex flex-col gap-0.5">
                <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                  Deliberate human Release
                </h3>
                <p className="text-[13px] text-[var(--ink-muted)]">
                  {isBlocked
                    ? 'Release is locked until blocking Gate findings are fixed. Coding agents cannot bypass the Gate.'
                    : needsItSignoff
                      ? 'Waiting on one-time IT approval for persistent /data storage above before the Tool owner can release.'
                      : 'An automatic /data snapshot is saved before Release. Coding agents hold submit-only tokens and never release.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={releaseDisabled}
              onClick={onRelease}
              className={`inline-flex items-center gap-2 rounded-[8px] px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                releaseDisabled
                  ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-faint)] cursor-not-allowed'
                  : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white cursor-pointer'
              }`}
            >
              <span>Release to Tool catalog</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
