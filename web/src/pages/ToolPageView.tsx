import React, { useState } from 'react';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  GlobeLock,
  Lock,
  MessageSquarePlus,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { ToolIcon } from '../components/ToolIcon';
import { ToolTile } from '../components/ToolTile';
import type { CatalogTool, ToolSuggestion } from '../data/tools';

export interface ToolPageViewProps {
  tool: CatalogTool;
  suggestions: ToolSuggestion[];
  onBack: () => void;
  onAddSuggestion: (input: {
    toolId: string;
    kind: 'suggestion' | 'problem';
    title: string;
    detail: string;
  }) => void;
  onArchiveTool: (toolId: string) => void;
  onToggleDisableTool: (toolId: string) => void;
  onRequestAccess: (toolId: string) => void;
  accessRequested: boolean;
  onOpenSignals: () => void;
}

export const ToolPageView: React.FC<ToolPageViewProps> = ({
  tool,
  suggestions,
  onBack,
  onAddSuggestion,
  onArchiveTool,
  onToggleDisableTool,
  onRequestAccess,
  accessRequested,
  onOpenSignals,
}) => {
  const [toolOpen, setToolOpen] = useState(true);
  const [composerKind, setComposerKind] = useState<'suggestion' | 'problem' | null>(null);
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [justReportedProblem, setJustReportedProblem] = useState(false);
  const [copiedSugId, setCopiedSugId] = useState<string | null>(null);
  const [sampleFile, setSampleFile] = useState<'valid.csv' | 'missing-values.csv'>('valid.csv');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composerKind || !title.trim()) return;
    onAddSuggestion({
      toolId: tool.id,
      kind: composerKind,
      title: title.trim(),
      detail: detail.trim() || 'Submitted from the Tool page.',
    });
    const wasProblem = composerKind === 'problem';
    setTitle('');
    setDetail('');
    setComposerKind(null);
    setJustReportedProblem(wasProblem);
  };

  const handleCopyBranchPrompt = (sug: ToolSuggestion) => {
    const prompt = `Pick up Suggestion "${sug.title}" on ${tool.id} (branch draft/${sug.id}): ${sug.detail}\nSubmit a new Draft version via th mcp when tests pass.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(prompt).catch(() => {});
    }
    setCopiedSugId(sug.id);
    setTimeout(() => setCopiedSugId(null), 1800);
  };

  const canRun = !tool.isDisabled && !tool.requiresAccessRequest;

  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3.5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-[var(--accent-ink)] hover:underline cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Tool catalog</span>
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <ToolTile tone={tool.tone} size={44}>
              <ToolIcon kind={tool.icon} size={21} />
            </ToolTile>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
                  {tool.name}
                </h1>
                <span className="rounded-[6px] bg-[var(--bg-badge)] px-2.5 py-0.5 font-mono text-[12px] text-[var(--ink-muted)]">
                  {tool.version}
                </span>
                <span className="rounded-[6px] bg-[var(--bg-badge)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--ink-muted)]">
                  {tool.dataClassification}
                </span>
                {tool.isDisabled && (
                  <span className="rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                    Disabled by IT
                  </span>
                )}
                {tool.isArchived && (
                  <span className="rounded-full border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--warn)]">
                    Archived
                  </span>
                )}
              </div>
              <p className="text-[14px] text-[var(--ink-muted)] max-w-[65ch]">
                {tool.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {tool.requiresAccessRequest ? (
              <button
                type="button"
                disabled={accessRequested}
                onClick={() => onRequestAccess(tool.id)}
                className={`inline-flex items-center gap-1.5 rounded-[8px] px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  accessRequested
                    ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-muted)] cursor-default'
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white cursor-pointer'
                }`}
              >
                <Lock size={14} />
                <span>{accessRequested ? 'Access requested' : 'Request access'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={Boolean(tool.isDisabled)}
                onClick={() => setToolOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-[8px] px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  tool.isDisabled
                    ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-faint)] cursor-not-allowed'
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white cursor-pointer'
                }`}
              >
                <ExternalLink size={14} />
                <span>{toolOpen && canRun ? 'Hide running tool' : 'Open tool'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Metadata & Governance bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck size={14} className="text-[var(--ink-faint)]" />
              <span>
                Tool owner:{' '}
                <strong className="font-semibold text-[var(--ink)]">{tool.owner}</strong>
                {tool.ownerMissing && (
                  <span className="ml-1 font-semibold text-[var(--signal)]">(inactive)</span>
                )}{' '}
                <span className="text-[var(--ink-faint)]">(backup: {tool.backupOwner})</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GlobeLock size={14} className="text-[var(--ink-faint)]" />
              <span>{tool.egressSummary}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Database size={14} className="text-[var(--ink-faint)]" />
              <span>{tool.persistentStorage ? 'Persistent /data + snapshot' : 'Stateless'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--pass)] font-medium">
              <ShieldCheck size={14} />
              <span>{tool.gateSummary}</span>
            </span>
          </div>

          {!tool.isArchived && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleDisableTool(tool.id)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--signal)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {tool.isDisabled ? <RotateCcw size={13} /> : <Ban size={13} />}
                <span>{tool.isDisabled ? 'Re-enable' : 'Disable'}</span>
              </button>
              <button
                type="button"
                onClick={() => onArchiveTool(tool.id)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Archive size={13} />
                <span>Archive</span>
              </button>
            </div>
          )}
        </div>

        {tool.isDisabled && (
          <div className="rounded-[12px] border border-[var(--signal-border)] bg-[var(--signal-soft)] px-4 py-3 text-[13px] text-[var(--signal)]">
            <strong>Disabled (IT kill-switch):</strong> Incoming traffic is blocked at the SSO edge proxy until an administrator re-enables this tool. Code and audit logs remain intact.
          </div>
        )}

        {tool.isArchived && !tool.isDisabled && (
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-[13px] text-[var(--ink-muted)]">
            <strong>Soft Archived:</strong> Hidden from the active Tool catalog while preserving code, history, and existing users&apos; access.
          </div>
        )}

        {tool.requiresAccessRequest && (
          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-[13px] text-[var(--ink-muted)]">
            Discoverable in the company catalog, restricted to the <strong>Finance</strong> SSO group. Request access above to notify the Tool owner.
          </div>
        )}
      </div>

      {/* Embedded Running Tool Preview */}
      {toolOpen && canRun && (
        <div className="rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-[12px]">
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              https://{tool.id}.apps.company.eu
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--pass)]">
              <CheckCircle2 size={13} />
              <span>EU-sovereign runtime · Identity-aware SSO</span>
            </span>
          </div>

          <div className="p-5 flex flex-col gap-4">
            {tool.id === 'measurement-file-demo' ? (
              <div className="overflow-x-auto">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
                  <h2 className="text-[14px] font-semibold text-[var(--ink)]">
                    Measurement summary
                  </h2>
                  <div className="flex items-center gap-1.5 text-[12px]">
                    <span className="text-[var(--ink-muted)]">CSV file:</span>
                    {(['valid.csv', 'missing-values.csv'] as const).map((file) => (
                      <button
                        key={file}
                        type="button"
                        onClick={() => setSampleFile(file)}
                        className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          sampleFile === file
                            ? 'bg-[var(--bg-active)] font-semibold text-[var(--ink)]'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        {file}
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
                      <td className="py-2 text-right">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2 text-right">20.4 °C</td>
                      <td className="py-2 text-right">25.0 °C</td>
                      <td className="py-2 text-right">0</td>
                    </tr>
                    <tr>
                      <td className="py-2">Humidity (%)</td>
                      <td className="py-2 text-right">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2 text-right">54.2 %</td>
                      <td className="py-2 text-right">60.0 %</td>
                      <td className="py-2 text-right">2</td>
                    </tr>
                    <tr>
                      <td className="py-2">Air pressure (hPa)</td>
                      <td className="py-2 text-right">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2 text-right">1014.8 hPa</td>
                      <td className="py-2 text-right">1030.0 hPa</td>
                      <td className="py-2 text-right">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5 py-1">
                <h2 className="text-[14px] font-semibold text-[var(--ink)]">
                  {tool.name} ({tool.version}) running in isolated EU microVM
                </h2>
                <p className="text-[13px] text-[var(--ink-muted)] max-w-[65ch]">
                  Access: {tool.accessLabel}. Network: {tool.egressSummary}. Colleagues run this tool directly in the browser with zero local Python, Node, or .env setup.
                </p>
              </div>
            )}

            {/* Workplace Feedback Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5 text-[13px]">
              <span className="text-[var(--ink-muted)]">
                Spot something missing or broken? Share it with{' '}
                <strong className="font-semibold text-[var(--ink)]">{tool.owner}</strong>.
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setComposerKind('suggestion');
                    setJustReportedProblem(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3 py-1.5 text-[12px] font-semibold text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageSquarePlus size={13} />
                  <span>Submit suggestion</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setComposerKind('problem');
                    setJustReportedProblem(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--signal-border)] bg-[var(--signal-soft)] px-3 py-1.5 text-[12px] font-semibold text-[var(--signal)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <AlertCircle size={13} />
                  <span>Report problem</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions & Problem Composer (explicit labels above inputs) */}
      {composerKind && (
        <form
          onSubmit={handleSubmit}
          className="rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[var(--ink)]">
              {composerKind === 'problem'
                ? 'Report a problem (raises a Signal for the Tool owner)'
                : 'Submit a Suggestion for a future draft branch'}
            </h2>
            <button
              type="button"
              onClick={() => setComposerKind(null)}
              className="text-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="Close feedback form"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="feedback-title"
              className="text-[12px] font-semibold text-[var(--ink)]"
            >
              Summary
            </label>
            <input
              id="feedback-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                composerKind === 'problem'
                  ? 'Example: Average air pressure looks too low on missing-values.csv'
                  : 'Example: Show a separate chart per measurement'
              }
              className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="feedback-detail"
              className="text-[12px] font-semibold text-[var(--ink)]"
            >
              Context or sample file (optional)
            </label>
            <textarea
              id="feedback-detail"
              rows={2}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Describe what happened so a Maker can pull this onto a draft branch."
              className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposerKind(null)}
              className="rounded-[8px] border border-[var(--border-strong)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-1.5 text-[13px] font-semibold text-white cursor-pointer"
            >
              {composerKind === 'problem' ? 'Send problem report' : 'Save suggestion'}
            </button>
          </div>
        </form>
      )}

      {justReportedProblem && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--signal-border)] bg-[var(--signal-soft)] px-4 py-3 text-[13px] text-[var(--ink)]">
          <span>
            Problem logged under Suggestions and notified via <strong>Signals</strong>.
          </span>
          <button
            type="button"
            onClick={onOpenSignals}
            className="font-semibold text-[var(--signal)] hover:underline cursor-pointer"
          >
            View in Signals →
          </button>
        </div>
      )}

      {/* Suggestions List */}
      <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-3">
          <h2 className="text-[14px] font-semibold text-[var(--ink)]">
            Workplace Suggestions ({suggestions.length})
          </h2>
          <span className="text-[12px] text-[var(--ink-muted)]">
            Pull via <code className="font-mono text-[11px]">th mcp</code> onto a draft branch
          </span>
        </div>

        {suggestions.length === 0 ? (
          <p className="px-5 py-8 text-[13px] text-[var(--ink-muted)]">
            No suggestions yet. Colleagues can suggest improvements or report problems above without writing code.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {suggestions.map((s) => (
              <div key={s.id} className="px-5 py-4 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-[var(--ink)]">{s.title}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyBranchPrompt(s)}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedSugId === s.id ? <Check size={11} /> : <Copy size={11} />}
                      <span>{copiedSugId === s.id ? 'Copied' : 'Copy branch prompt'}</span>
                    </button>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        s.kind === 'problem'
                          ? 'border-[var(--signal-border)] bg-[var(--signal-soft)] text-[var(--signal)]'
                          : 'border-[var(--border)] bg-[var(--bg-badge)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {s.kind === 'problem' ? 'Problem' : 'Suggestion'}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] text-[var(--ink-muted)] max-w-[70ch]">{s.detail}</p>
                <span className="text-[12px] text-[var(--ink-faint)]">
                  By {s.author} · {s.createdAt}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
