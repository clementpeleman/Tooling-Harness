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
import { ChamferTile } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';
import { MEASUREMENT_TOOL_TEMPLATE } from '../data/tools';

export interface DraftReviewViewProps {
  serifTitles: boolean;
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
      stage: 'Secrets',
      tool: 'Gitleaks',
      status: 'pass',
      summary:
        'No API keys, passwords, or tokens found in submitted files. (.env and .venv/ excluded before upload.)',
    },
    {
      stage: 'Dependencies',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'All 14 Python packages in uv.lock have no blocking vulnerabilities.',
    },
    {
      stage: 'Static security & scope',
      tool: 'Ruff & Opengrep',
      status: 'pass',
      summary:
        'No unsafe shell execution or new outbound domains; stays within already-approved isolated scope.',
    },
    {
      stage: 'Smoke check',
      tool: 'HTTP probe & AppTest',
      status: 'pass',
      summary:
        'App started in isolated container on clean sample /data and rendered valid.csv and semicolon.csv without errors.',
    },
  ],
  it_approval: [
    {
      stage: 'Secrets',
      tool: 'Gitleaks',
      status: 'pass',
      summary: 'No hardcoded credentials found; uses platform secretless proxy declaration.',
    },
    {
      stage: 'Dependencies',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'All 14 Python packages in uv.lock have no blocking vulnerabilities.',
    },
    {
      stage: 'Static security & scope',
      tool: 'Ruff & Opengrep',
      status: 'warn',
      summary:
        'New capability declared in tool.toml: persistent /data storage (SQLite) — requires one-time IT approval before first Release.',
    },
    {
      stage: 'Smoke check',
      tool: 'HTTP probe & AppTest',
      status: 'pass',
      summary:
        'App started on isolated sample /data (never touches live production data) and passed all checks.',
    },
  ],
  blocked: [
    {
      stage: 'Secrets',
      tool: 'Gitleaks',
      status: 'block',
      summary:
        'Hardcoded API token found in measurements/export.py (line 14). Use the secretless proxy instead of keys in code.',
      agentPrompt:
        'Gate blocked (Secrets): remove the hardcoded token in measurements/export.py:14. Keep real credentials out of the repository and use sample data only.',
    },
    {
      stage: 'Dependencies',
      tool: 'OSV-Scanner',
      status: 'pass',
      summary: 'No malware or fixable high-severity vulnerabilities found.',
    },
    {
      stage: 'Static security & scope',
      tool: 'Ruff & Opengrep',
      status: 'warn',
      summary:
        'Advisory: raw outbound HTTP call detected in measurements/export.py. Direct internet egress is blocked by default.',
    },
    {
      stage: 'Smoke check',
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
  serifTitles,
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
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-14 flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-col gap-2.5">
        <p className="text-[12px] leading-[1.45] text-[var(--ink-muted)]">
          Workspace <span className="mx-1 text-[var(--ink-subtle)]">/</span> Draft version review
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ChamferTile tone="blue" size={36} cut={8} radius={5}>
              <ShieldCheck size={19} strokeWidth={1.75} />
            </ChamferTile>
            <h1
              className={`text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
                serifTitles ? 'font-heading-serif' : ''
              }`}
            >
              Draft version review
            </h1>
          </div>

          {/* Calm 3-state toggle to demonstrate everyday update, one-time IT approval, and Gate block */}
          {!isReleased && (
            <div className="inline-flex flex-wrap items-center rounded-[5px] border border-[var(--border)] bg-[var(--bg-sidebar)] p-0.5 text-[12px]">
              <button
                type="button"
                onClick={() => setScenario('passed')}
                className={`rounded-[4px] px-2.5 py-1.5 transition-colors cursor-pointer ${
                  scenario === 'passed'
                    ? 'bg-[var(--bg-surface)] font-medium text-[var(--ink)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Everyday update
              </button>
              <button
                type="button"
                onClick={() => setScenario('it_approval')}
                className={`rounded-[4px] px-2.5 py-1.5 transition-colors cursor-pointer ${
                  scenario === 'it_approval'
                    ? 'bg-[var(--bg-surface)] font-medium text-[var(--accent)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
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
                className={`rounded-[4px] px-2.5 py-1.5 transition-colors cursor-pointer ${
                  scenario === 'blocked'
                    ? 'bg-[var(--bg-surface)] font-medium text-[var(--signal)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Gate blocked
              </button>
            </div>
          )}
        </div>

        <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
          Inspect automated Gate checks, verify new storage or connector requests, and release deliberately to colleagues.
        </p>
      </div>

      {/* Released confirmation banner */}
      {isReleased ? (
        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-6 flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[var(--tile-sage-ink)]" />
            <div className="flex flex-col gap-1">
              <h2 className="text-[16px] font-semibold text-[var(--ink)]">
                {MEASUREMENT_TOOL_TEMPLATE.name} v1.0 is now live in the Tool catalog
              </h2>
              <p className="text-[13px] text-[var(--ink-muted)]">
                Pre-release /data snapshot saved, registered in the Tool register, and available via Company SSO to Quality Lab &amp; Field Ops.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onOpenReleasedTool}
              className="inline-flex items-center gap-1.5 rounded-[5px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-3.5 py-2 text-[12px] font-medium text-white transition-colors cursor-pointer"
            >
              <span>Open Tool page</span>
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] px-3.5 py-2 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
            >
              <span>View in Tool catalog</span>
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)] px-3.5 py-2 text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <span>View in Tool register</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Draft metadata card */}
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[16px] font-semibold text-[var(--ink)]">
                    {MEASUREMENT_TOOL_TEMPLATE.name}
                  </h2>
                  <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    draft-042
                  </span>
                  <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                    Not in Tool catalog
                  </span>
                </div>
                <p className="text-[13px] text-[var(--ink-muted)]">
                  {MEASUREMENT_TOOL_TEMPLATE.description}
                </p>
              </div>

              {isBlocked ? (
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--signal)]/30 bg-[var(--signal)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--signal)]">
                  <ShieldAlert size={13} />
                  <span>Gate blocked (2 findings)</span>
                </span>
              ) : needsItSignoff ? (
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent)]">
                  <Lock size={13} />
                  <span>Awaiting one-time IT approval</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--tile-sage-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--tile-sage-ink)]">
                  <CheckCircle2 size={13} />
                  <span>Ready to Release</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-[var(--border)] pt-3 text-[12px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <GitBranch size={13} className="text-[var(--ink-faint)]" />
                <span>
                  CLI/MCP or Git push (<span className="font-mono text-[11px]">refs/drafts/draft-042</span>)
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
                Owner: <strong className="font-medium text-[var(--ink)]">Anouk Vermeulen</strong>
              </span>
            </div>
          </div>

          {/* Two-step IT Risk Approval Banner (only when scenario === 'it_approval') */}
          {scenario === 'it_approval' && (
            <div className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-[600px]">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">
                    Step 1 of 2 · One-time IT risk approval
                  </span>
                  {itRiskApproved ? (
                    <span className="rounded-[4px] bg-[var(--tile-sage-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tile-sage-ink)]">
                      Approved by Koen Maes (IT)
                    </span>
                  ) : (
                    <span className="rounded-[4px] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                      Pending IT Admin
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  First release requests <strong>persistent /data storage (SQLite)</strong> with No personal data and default-deny egress. Once approved, future code updates within this scope will not wait on IT.
                </p>
              </div>

              {!itRiskApproved && (
                <button
                  type="button"
                  onClick={onApproveItRisk}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--accent)] bg-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-white px-3.5 py-2 text-[12px] font-medium text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Check size={14} />
                  <span>Approve as IT Admin</span>
                </button>
              )}
            </div>
          )}

          {/* Gate Checks */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-2.5 pb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
                  GATE CHECKS
                </span>
                <span className="text-[11px] text-[var(--ink-muted)]">
                  {isBlocked ? '2 blocking findings' : '4 of 4 passed'}
                </span>
              </div>
              <span className="text-[11px] text-[var(--ink-faint)]">
                Automated security, scope &amp; smoke scan
              </span>
            </div>
            <SectionAnchorRule accentWidth={64} />

            <div className="divide-y divide-[var(--border)]">
              {checks.map((check) => (
                <div key={check.stage} className="py-4 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {check.status === 'pass' && (
                        <CheckCircle2 size={15} className="shrink-0 text-[var(--tile-sage-ink)]" />
                      )}
                      {check.status === 'warn' && (
                        <AlertTriangle size={15} className="shrink-0 text-[var(--tile-sand-ink)]" />
                      )}
                      {check.status === 'block' && (
                        <ShieldAlert size={15} className="shrink-0 text-[var(--signal)]" />
                      )}
                      <span className="text-[13px] font-medium text-[var(--ink)]">
                        {check.stage}
                      </span>
                      <span className="text-[11px] text-[var(--ink-faint)]">
                        · {check.tool}
                      </span>
                    </div>

                    <span
                      className={`rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
                        check.status === 'pass'
                          ? 'bg-[var(--tile-sage-bg)] text-[var(--tile-sage-ink)]'
                          : check.status === 'warn'
                            ? 'bg-[var(--tile-sand-bg)] text-[var(--tile-sand-ink)]'
                            : 'bg-[var(--signal)]/10 text-[var(--signal)]'
                      }`}
                    >
                      {check.status === 'pass'
                        ? 'Passed'
                        : check.status === 'warn'
                          ? 'Scope notice'
                          : 'Blocking'}
                    </span>
                  </div>

                  <p className="pl-[23px] text-[13px] text-[var(--ink-muted)]">
                    {check.summary}
                  </p>
                </div>
              ))}
            </div>

            {isBlocked && (
              <div className="mt-3 rounded-[6px] border border-[var(--border)] bg-[var(--bg-sidebar)] p-4 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[var(--ink)]">
                    Plain-language fix prompt for your coding agent
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {copiedPrompt ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedPrompt ? 'Copied' : 'Copy for coding agent'}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface)] p-3 font-mono text-[11px] leading-[1.55] text-[var(--ink-muted)]">
                  {combinedAgentPrompt}
                </pre>
              </div>
            )}
          </div>

          {/* Live Draft Preview (only when Gate passed) */}
          {!isBlocked && (
            <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] font-medium text-[var(--ink)]">
                    Isolated Draft version preview
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)]">
                    Runs on clean sample /data (<span className="font-mono text-[11px]">draft-042.preview</span>) — never touches live production data.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-3 py-2 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <Eye size={14} />
                  <span>{showPreview ? 'Hide preview' : 'Try Draft preview'}</span>
                </button>
              </div>

              {showPreview && (
                <div className="rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                    <span className="text-[12px] font-medium text-[var(--ink)]">
                      Measurement File Checker · Sample /data preview
                    </span>
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="text-[var(--ink-faint)]">Sample file:</span>
                      {(['valid.csv', 'semicolon.csv'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setSampleFile(f)}
                          className={`rounded-[4px] px-2 py-1 font-mono transition-colors cursor-pointer ${
                            sampleFile === f
                              ? 'bg-[var(--bg-active)] font-medium text-[var(--ink)]'
                              : 'text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar)]'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <table className="w-full text-left text-[12px] border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] text-[var(--ink-faint)]">
                        <th className="py-2 font-medium">Measurement</th>
                        <th className="py-2 font-medium">Readings</th>
                        <th className="py-2 font-medium">Average</th>
                        <th className="py-2 font-medium">Threshold</th>
                        <th className="py-2 font-medium">Above threshold</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-[var(--ink)]">
                      <tr>
                        <td className="py-2">Temperature (°C)</td>
                        <td className="py-2">48</td>
                        <td className="py-2">
                          {sampleFile === 'valid.csv' ? '20.4 °C' : '20.1 °C'}
                        </td>
                        <td className="py-2">25.0 °C</td>
                        <td className="py-2">0</td>
                      </tr>
                      <tr>
                        <td className="py-2">Humidity (%)</td>
                        <td className="py-2">48</td>
                        <td className="py-2">
                          {sampleFile === 'valid.csv' ? '54.2 %' : '55.8 %'}
                        </td>
                        <td className="py-2">60.0 %</td>
                        <td className="py-2">2</td>
                      </tr>
                      <tr>
                        <td className="py-2">Air pressure (hPa)</td>
                        <td className="py-2">48</td>
                        <td className="py-2">1014.8 hPa</td>
                        <td className="py-2">1030.0 hPa</td>
                        <td className="py-2">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Deliberate Human Release Bar */}
          <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 max-w-[580px]">
              <Lock size={15} className="mt-0.5 shrink-0 text-[var(--ink-faint)]" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-medium text-[var(--ink)]">
                  {scenario === 'it_approval'
                    ? 'Step 2 of 2 · Deliberate Tool owner Release'
                    : 'Deliberate human Release'}
                </span>
                <span className="text-[12px] text-[var(--ink-muted)]">
                  {isBlocked
                    ? 'Release is disabled until blocking Gate findings are resolved. Coding agents can never bypass the Gate.'
                    : needsItSignoff
                      ? 'Waiting on one-time IT approval for persistent /data storage above before the Tool owner can click Release.'
                      : 'An automatic /data snapshot is saved before Release. Coding agents hold submit-only tokens and can never click Release.'}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={releaseDisabled}
              onClick={onRelease}
              className={`inline-flex items-center gap-2 rounded-[5px] px-4 py-2.5 text-[12px] font-medium transition-colors ${
                releaseDisabled
                  ? 'border border-[var(--border)] bg-[var(--bg-badge)] text-[var(--ink-faint)] cursor-not-allowed'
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
