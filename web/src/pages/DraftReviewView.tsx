import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Database,
  Eye,
  GitBranch,
  GlobeLock,
  Lock,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { UserRole } from '../App';
import { ToolTile } from '../components/ToolTile';
import { DirectionAwareTabs } from '../components/ui/direction-aware-tabs';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { TextureButton } from '../components/ui/texture-button';
import { MEASUREMENT_TOOL_TEMPLATE } from '../data/tools';

export interface DraftReviewViewProps {
  role: UserRole;
  onSwitchRole: (role: UserRole) => void;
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
  role,
  onSwitchRole,
  isReleased,
  itRiskApproved,
  onApproveItRisk,
  onRelease,
  onOpenCatalog,
  onOpenReleasedTool,
  onOpenRegister,
}) => {
  const [scenario, setScenario] = useState<GateScenario>('it_approval');
  const [showPreview, setShowPreview] = useState(true);
  const [sampleFile, setSampleFile] = useState<'valid.csv' | 'semicolon.csv'>('valid.csv');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({});

  const checks = GATE_CHECKS[scenario];
  const isBlocked = scenario === 'blocked';
  const needsItSignoff = scenario === 'it_approval' && !itRiskApproved;
  const releaseDisabled = isBlocked || needsItSignoff;

  const isStageExpanded = (check: GateCheckRow) => {
    if (check.stage in expandedStages) return expandedStages[check.stage];
    return check.status !== 'pass';
  };

  const toggleStage = (stage: string, current: boolean) => {
    setExpandedStages((prev) => ({ ...prev, [stage]: !current }));
  };

  const passedStages = checks.filter((c) => c.status === 'pass');
  const allPassedExpanded =
    passedStages.length > 0 && passedStages.every((c) => isStageExpanded(c));

  const toggleAllPassed = () => {
    const nextValue = !allPassedExpanded;
    setExpandedStages((prev) => {
      const next = { ...prev };
      for (const c of passedStages) {
        next[c.stage] = nextValue;
      }
      return next;
    });
  };

  const combinedAgentPrompt = checks
    .filter((c) => c.agentPrompt)
    .map((c) => c.agentPrompt)
    .join('\n\n');

  const handleCopyPrompt = async () => {
    if (!combinedAgentPrompt || !navigator.clipboard?.writeText) {
      setCopyState('error');
      setTimeout(() => setCopyState('idle'), 2400);
      return;
    }
    try {
      await navigator.clipboard.writeText(combinedAgentPrompt);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    setTimeout(() => setCopyState('idle'), 2000);
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12 pt-7 pb-16 flex flex-col gap-6">
      {/* Header + Submit Draft (moved out of public Tool catalog) */}
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-[58ch]">
            <div className="flex items-center gap-2.5">
              <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
                Drafts
              </h1>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
                {isReleased ? '0 waiting' : '1 waiting'}
              </span>
            </div>
            <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
              Draft versions submitted by coding agents wait here for Gate verification, one-time IT scope approval, and deliberate human Release.
            </p>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <TextureButton variant="secondary" size="default">
                <Plus size={14} strokeWidth={2.2} />
                <span>Submit draft</span>
              </TextureButton>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={8} className="w-[336px] p-4">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]">
                  <Terminal size={14} />
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[var(--ink)]">
                    Push from your coding agent
                  </div>
                  <p className="mt-0.5 text-[12px] leading-[1.45] text-[var(--ink-muted)]">
                    Submit a branch from Claude Code, Cursor, Codex, or Git via{' '}
                    <code className="font-mono text-[11px] font-medium text-[var(--ink)]">
                      pw mcp
                    </code>
                    . Coding agents hold submit-only tokens and never release.
                  </p>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {!isReleased && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-[12px] text-[var(--ink-muted)]">
              Inspecting <strong className="font-semibold text-[var(--ink)]">Measurement File Checker</strong> (<code className="font-mono text-[11px]">draft-042</code>)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium text-[var(--ink-faint)]">
                Sample state:
              </span>
              <DirectionAwareTabs
                layoutId="draft-scenario-tabs"
                value={scenario}
                onChange={(next) => {
                  setScenario(next);
                  setExpandedStages({});
                  if (next === 'blocked') setShowPreview(false);
                }}
                tabs={[
                  { id: 'passed', label: 'Everyday update' },
                  { id: 'it_approval', label: 'IT scope approval', tone: 'accent' },
                  { id: 'blocked', label: 'Gate blocked', tone: 'signal' },
                ]}
              />
            </div>
          </div>
        )}
      </div>

      {isReleased ? (
        <div className="rounded-[12px] border border-[var(--pass-border)] bg-[var(--bg-surface)] p-6 flex flex-col gap-5 max-w-[720px]">
          <div className="flex items-start gap-3.5">
            <ToolTile
              size={40}
              className="border-[var(--pass-border)] bg-[var(--pass-soft)] text-[var(--pass)]"
            >
              <CheckCircle2 size={19} />
            </ToolTile>
            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                {MEASUREMENT_TOOL_TEMPLATE.name} v1.0 released
              </h2>
              <p className="text-[13px] leading-[1.5] text-[var(--ink-muted)] max-w-[60ch]">
                Pre-release /data snapshot saved, entry recorded in the Tool register, and access enabled via Company SSO for Quality Lab and Field Ops.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <TextureButton variant="primary" onClick={onOpenReleasedTool}>
              <span>Open Tool page</span>
            </TextureButton>
            <TextureButton variant="secondary" onClick={onOpenCatalog}>
              <span>Open catalog</span>
            </TextureButton>
            {role === 'it_admin' && (
              <TextureButton variant="minimal" onClick={onOpenRegister}>
                <span>Open register</span>
              </TextureButton>
            )}
          </div>
        </div>
      ) : (
        /* 2-Column Workbench: Inspection Canvas (left) + Unified 4-Step Decision Checklist (right) */
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_352px] gap-6 items-start">
          {/* LEFT: Main Inspection Surface */}
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden min-w-0">
            {/* Draft Identity Section */}
            <div className="p-5 sm:p-6 flex flex-col gap-4 border-b border-[var(--border)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <ToolTile size={38}>
                    <ShieldCheck size={18} />
                  </ToolTile>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                        {MEASUREMENT_TOOL_TEMPLATE.name}
                      </h2>
                      <span className="font-mono text-[12px] text-[var(--ink-faint)]">
                        draft-042
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.5] text-[var(--ink-muted)]">
                      {MEASUREMENT_TOOL_TEMPLATE.description}
                    </p>
                  </div>
                </div>

                {isBlocked ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--signal)] whitespace-nowrap">
                    <ShieldAlert size={13} />
                    <span>2 blocking findings</span>
                  </span>
                ) : needsItSignoff ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent-ink)] whitespace-nowrap">
                    <Lock size={13} />
                    <span>Needs IT scope approval</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--pass)] whitespace-nowrap">
                    <CheckCircle2 size={13} />
                    <span>Ready to Release</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <GitBranch size={13} className="text-[var(--ink-faint)]" />
                  <code className="font-mono text-[11px]">refs/drafts/draft-042</code>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GlobeLock size={13} className="text-[var(--ink-faint)]" />
                  <span>Isolated (default-deny egress)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Database size={13} className="text-[var(--ink-faint)]" />
                  <span>Persistent /data (SQLite)</span>
                </span>
                <span>
                  Owner:{' '}
                  <strong className="font-semibold text-[var(--ink)]">Anouk Vermeulen</strong>
                </span>
              </div>
            </div>

            {/* Automated Gate Checks Section */}
            <div className="border-b border-[var(--border)]">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-subtle)] px-5 sm:px-6 py-2.5 border-b border-[var(--border)]">
                <h3 className="text-[12px] font-semibold text-[var(--ink-muted)]">
                  Automated Gate checks
                </h3>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium text-[var(--ink-muted)] tabular-nums">
                    {isBlocked ? '2 blocking · 1 advisory' : '4 / 4 passed'}
                  </span>
                  {passedStages.length > 0 && (
                    <button
                      type="button"
                      onClick={toggleAllPassed}
                      className="text-[11px] font-medium text-[var(--accent-ink)] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {allPassedExpanded ? 'Collapse passed' : 'Expand all'}
                    </button>
                  )}
                </div>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {checks.map((check) => {
                  const expanded = isStageExpanded(check);
                  const rowTint =
                    check.status === 'block'
                      ? 'bg-[var(--signal-soft)]/25'
                      : check.status === 'warn'
                        ? 'bg-[var(--warn-soft)]/25'
                        : '';
                  return (
                    <div key={check.stage} className={rowTint}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => toggleStage(check.stage, expanded)}
                        className="flex w-full items-center justify-between gap-3 px-5 sm:px-6 py-3 text-left hover:bg-[var(--bg-subtle)]/60 transition-colors cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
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
                          <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                            {check.tool}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`text-[11px] font-semibold whitespace-nowrap ${
                              check.status === 'pass'
                                ? 'text-[var(--pass)]'
                                : check.status === 'warn'
                                  ? 'text-[var(--warn)]'
                                  : 'text-[var(--signal)]'
                            }`}
                          >
                            {check.status === 'pass'
                              ? 'Passed'
                              : check.status === 'warn'
                                ? 'Scope notice'
                                : 'Blocking'}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`text-[var(--ink-faint)] transition-transform duration-150 ${
                              expanded ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {expanded && (
                        <p className="px-5 sm:px-6 pb-3.5 pl-[43px] sm:pl-[47px] text-[13px] leading-[1.5] text-[var(--ink-muted)] max-w-[70ch]">
                          {check.summary}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {isBlocked && (
                <div className="border-t border-[var(--border)] bg-[var(--bg-subtle)] px-5 sm:px-6 py-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-[var(--ink)]">
                      Fix prompt for your coding agent
                    </span>
                    <TextureButton variant="secondary" size="sm" onClick={handleCopyPrompt}>
                      {copyState === 'copied' ? <Check size={13} /> : <Copy size={13} />}
                      <span>
                        {copyState === 'copied'
                          ? 'Prompt copied'
                          : copyState === 'error'
                            ? 'Copy unavailable'
                            : 'Copy fix prompt'}
                      </span>
                    </TextureButton>
                  </div>
                  <pre className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] overflow-x-auto select-all border-y border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-[12px] leading-[1.55] text-[var(--ink-muted)]">
                    {combinedAgentPrompt}
                  </pre>
                </div>
              )}
            </div>

            {/* Sample Data Preview Section */}
            {!isBlocked && (
              <div className="px-5 sm:px-6 py-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                      Sample data preview
                    </h3>
                    <p className="text-[12px] text-[var(--ink-muted)]">
                      Isolated fixture <code className="font-mono text-[11px]">/data</code> — never reads live production files.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {showPreview && (
                      <DirectionAwareTabs
                        layoutId="draft-sample-file-tabs"
                        value={sampleFile}
                        onChange={setSampleFile}
                        tabs={[
                          { id: 'valid.csv', label: 'valid.csv' },
                          { id: 'semicolon.csv', label: 'semicolon.csv' },
                        ]}
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setShowPreview((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye size={13} />
                      <span>{showPreview ? 'Hide preview' : 'Show preview'}</span>
                    </button>
                  </div>
                </div>

                {showPreview && (
                  <div className="overflow-x-auto border-t border-[var(--border)] pt-3">
                    <table className="w-full min-w-[460px] text-left text-[13px] border-collapse">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[12px] text-[var(--ink-muted)]">
                          <th className="py-2 font-semibold">Measurement</th>
                          <th className="py-2 text-right font-semibold">Readings</th>
                          <th className="py-2 text-right font-semibold">Average</th>
                          <th className="py-2 text-right font-semibold">Threshold</th>
                          <th className="py-2 text-right font-semibold">Above threshold</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)] text-[var(--ink)] tabular-nums">
                        <tr>
                          <td className="py-2.5 font-medium">Temperature (°C)</td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">48</td>
                          <td className="py-2.5 text-right">
                            {sampleFile === 'valid.csv' ? '20.4 °C' : '20.1 °C'}
                          </td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">25.0 °C</td>
                          <td className="py-2.5 text-right">0</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-medium">Humidity (%)</td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">48</td>
                          <td className="py-2.5 text-right">
                            {sampleFile === 'valid.csv' ? '54.2 %' : '55.8 %'}
                          </td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">60.0 %</td>
                          <td className="py-2.5 text-right font-semibold text-[var(--warn)]">2</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-medium">Air pressure (hPa)</td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">48</td>
                          <td className="py-2.5 text-right">1014.8 hPa</td>
                          <td className="py-2.5 text-right text-[var(--ink-muted)]">1030.0 hPa</td>
                          <td className="py-2.5 text-right">0</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT: Single De-duplicated 4-Step Release Checklist */}
          <aside className="xl:sticky xl:top-[76px] rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
              Release checklist
            </div>

            <ol className="divide-y divide-[var(--border)] text-[13px]">
              {/* Step 1: Git intake (compact completed line) */}
              <li className="px-5 py-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                  <CheckCircle2 size={15} className="shrink-0 text-[var(--pass)]" />
                  <span>1. Git intake</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--pass)]">draft-042</span>
              </li>

              {/* Step 2: Automated Gate (compact status line) */}
              <li className="px-5 py-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                  {isBlocked ? (
                    <ShieldAlert size={15} className="shrink-0 text-[var(--signal)]" />
                  ) : (
                    <CheckCircle2 size={15} className="shrink-0 text-[var(--pass)]" />
                  )}
                  <span>2. Automated Gate</span>
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    isBlocked ? 'text-[var(--signal)]' : 'text-[var(--pass)]'
                  }`}
                >
                  {isBlocked ? '2 blocked' : '4/4 passed'}
                </span>
              </li>

              {/* Step 3: IT risk scope (collapses to 1 line once approved; expands inline when pending) */}
              {needsItSignoff ? (
                <li className="p-5 bg-[var(--accent-soft)]/50 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink)]">
                      <Lock size={14} className="shrink-0 text-[var(--accent-ink)]" />
                      <span>3. IT risk scope</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--accent-ink)]">
                      One-time approval
                    </span>
                  </div>

                  <p className="text-[12px] leading-[1.5] text-[var(--ink-muted)]">
                    First release declares <strong className="text-[var(--ink)]">persistent /data (SQLite)</strong> with default-deny egress. Everyday updates within this scope will not wait on IT.
                  </p>

                  {role === 'it_admin' ? (
                    <TextureButton
                      variant="primary"
                      size="default"
                      className="w-full"
                      onClick={onApproveItRisk}
                    >
                      <Check size={14} />
                      <span>Approve /data scope</span>
                    </TextureButton>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                        Requires IT Admin sign-off (Koen Maes).
                      </span>
                      <TextureButton
                        variant="secondary"
                        size="sm"
                        className="w-full"
                        onClick={() => onSwitchRole('it_admin')}
                      >
                        <span>Switch to IT Admin</span>
                      </TextureButton>
                    </div>
                  )}
                </li>
              ) : (
                <li className="px-5 py-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                    <CheckCircle2 size={15} className="shrink-0 text-[var(--pass)]" />
                    <span>3. IT risk scope</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--pass)]">
                    {scenario === 'it_approval' ? 'Approved by IT' : 'Approved scope'}
                  </span>
                </li>
              )}

              {/* Step 4: Deliberate Human Release */}
              <li className="p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink)]">
                    <span
                      className={`h-3.5 w-3.5 rounded-full border inline-block shrink-0 ${
                        releaseDisabled
                          ? 'border-[var(--border-strong)]'
                          : 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      }`}
                    />
                    <span>4. Human Release</span>
                  </span>
                  <span className="text-[11px] text-[var(--ink-faint)]">Tool owner</span>
                </div>

                <p className="text-[12px] leading-[1.5] text-[var(--ink-muted)]">
                  {isBlocked
                    ? 'Locked until blocking Gate findings are fixed. Agents cannot bypass the Gate.'
                    : needsItSignoff
                      ? 'Unlocks once IT approves persistent /data storage in step 3.'
                      : 'Saves a pre-release /data snapshot before merging to main. Agents never release.'}
                </p>

                {role === 'maker' ? (
                  <TextureButton
                    variant="primary"
                    size="lg"
                    className="w-full mt-0.5"
                    disabled={releaseDisabled}
                    onClick={onRelease}
                  >
                    <span>Release to catalog</span>
                  </TextureButton>
                ) : releaseDisabled ? (
                  <TextureButton
                    variant="secondary"
                    size="default"
                    className="w-full mt-0.5"
                    disabled
                  >
                    <span>Release to catalog</span>
                  </TextureButton>
                ) : (
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-medium text-[var(--pass)]">
                      Ready for Tool owner release (Anouk Vermeulen).
                    </span>
                    <TextureButton
                      variant="secondary"
                      size="default"
                      className="w-full"
                      onClick={() => onSwitchRole('maker')}
                    >
                      <span>Switch to Maker to release</span>
                    </TextureButton>
                  </div>
                )}
              </li>
            </ol>
          </aside>
        </div>
      )}
    </div>
  );
};
