import React, { useState } from 'react';
import {
  AlertCircle,
  Archive,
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
import { ChamferTile } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';
import { ToolIcon } from '../components/ToolIcon';
import type { CatalogTool, ToolSuggestion } from '../data/tools';

export interface ToolPageViewProps {
  tool: CatalogTool;
  serifTitles: boolean;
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
  serifTitles,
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
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-14 flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onBack}
          className="self-start text-[12px] text-[var(--accent)] hover:underline cursor-pointer"
        >
          ← Back to Tool catalog
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <ChamferTile tone={tool.tone} size={42} cut={9} radius={5}>
              <ToolIcon kind={tool.icon} size={20} />
            </ChamferTile>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className={`text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
                    serifTitles ? 'font-heading-serif' : ''
                  }`}
                >
                  {tool.name}
                </h1>
                <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                  {tool.category} · {tool.version}
                </span>
                <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                  {tool.dataClassification}
                </span>
                {tool.isDisabled && (
                  <span className="rounded-[4px] bg-[var(--signal)]/15 px-2 py-0.5 text-[11px] font-medium text-[var(--signal)]">
                    Disabled by IT
                  </span>
                )}
                {tool.isArchived && (
                  <span className="rounded-[4px] bg-[var(--tile-sand-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tile-sand-ink)]">
                    Archived
                  </span>
                )}
              </div>
              <p className="text-[14px] text-[var(--ink-muted)]">{tool.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {tool.requiresAccessRequest ? (
              <button
                type="button"
                disabled={accessRequested}
                onClick={() => onRequestAccess(tool.id)}
                className={`inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-[12px] font-medium transition-colors ${
                  accessRequested
                    ? 'border border-[var(--border)] bg-[var(--bg-badge)] text-[var(--ink-muted)] cursor-default'
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white cursor-pointer'
                }`}
              >
                <Lock size={13} />
                <span>{accessRequested ? 'Access requested (sent to owner)' : 'Request access'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={Boolean(tool.isDisabled)}
                onClick={() => setToolOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-[12px] font-medium transition-colors ${
                  tool.isDisabled
                    ? 'border border-[var(--border)] bg-[var(--bg-badge)] text-[var(--ink-faint)] cursor-not-allowed'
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
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck size={14} className="text-[var(--ink-faint)]" />
              <span>
                Tool owner:{' '}
                <strong className="font-medium text-[var(--ink)]">{tool.owner}</strong>
                {tool.ownerMissing && (
                  <span className="ml-1 text-[var(--signal)] font-medium">(inactive)</span>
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
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[var(--tile-sage-ink)]" />
              <span>{tool.gateSummary}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!tool.isArchived && (
              <button
                type="button"
                onClick={() => onToggleDisableTool(tool.id)}
                className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-faint)] hover:text-[var(--signal)] transition-colors cursor-pointer"
                title="Immediate IT kill-switch"
              >
                {tool.isDisabled ? <RotateCcw size={13} /> : <Ban size={13} />}
                <span>{tool.isDisabled ? 'Re-enable' : 'Disable'}</span>
              </button>
            )}
            {!tool.isArchived && (
              <button
                type="button"
                onClick={() => onArchiveTool(tool.id)}
                className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-faint)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                title="Hide from catalog without blocking existing users"
              >
                <Archive size={13} />
                <span>Archive</span>
              </button>
            )}
          </div>
        </div>

        {tool.isDisabled && (
          <div className="rounded-[5px] border border-[var(--signal)]/30 bg-[var(--signal)]/10 px-4 py-2.5 text-[12px] text-[var(--signal)]">
            <strong>Disabled (IT kill-switch):</strong> All incoming traffic is blocked at the SSO edge proxy until an administrator re-enables this tool. Code and audit logs are preserved.
          </div>
        )}

        {tool.isArchived && !tool.isDisabled && (
          <div className="rounded-[5px] border border-[var(--border)] bg-[var(--bg-sidebar)] px-4 py-2.5 text-[12px] text-[var(--ink-muted)]">
            <strong>Soft Archived:</strong> Hidden from the active Tool catalog while preserving code, history, and existing users&apos; access.
          </div>
        )}

        {tool.requiresAccessRequest && (
          <div className="rounded-[5px] border border-[var(--border)] bg-[var(--bg-sidebar)] px-4 py-2.5 text-[12px] text-[var(--ink-muted)]">
            This tool is discoverable in the company catalog, but restricted to the <strong>Finance</strong> SSO group. Request access above to notify the Tool owner.
          </div>
        )}
      </div>

      {/* Embedded Running Tool Preview (Hosted behind SSO) */}
      {toolOpen && canRun && (
        <div className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-sidebar)] px-4 py-2.5 text-[12px]">
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              https://{tool.id}.meridian-ops.eu
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--tile-sage-ink)]">
              <CheckCircle2 size={12} />
              <span>EU-sovereign runtime · Identity-aware SSO</span>
            </span>
          </div>

          <div className="p-5 flex flex-col gap-4">
            {tool.id === 'measurement-file-demo' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[13px] font-medium text-[var(--ink)]">
                    Measurement summary
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-[var(--ink-faint)]">CSV file:</span>
                    {(['valid.csv', 'missing-values.csv'] as const).map((file) => (
                      <button
                        key={file}
                        type="button"
                        onClick={() => setSampleFile(file)}
                        className={`rounded-[4px] px-2.5 py-1 font-mono transition-colors cursor-pointer ${
                          sampleFile === file
                            ? 'bg-[var(--bg-active)] font-medium text-[var(--ink)]'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar)]'
                        }`}
                      >
                        {file}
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
                      <td className="py-2">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2">20.4 °C</td>
                      <td className="py-2">25.0 °C</td>
                      <td className="py-2">0</td>
                    </tr>
                    <tr>
                      <td className="py-2">Humidity (%)</td>
                      <td className="py-2">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2">54.2 %</td>
                      <td className="py-2">60.0 %</td>
                      <td className="py-2">2</td>
                    </tr>
                    <tr>
                      <td className="py-2">Air pressure (hPa)</td>
                      <td className="py-2">{sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}</td>
                      <td className="py-2">1014.8 hPa</td>
                      <td className="py-2">1030.0 hPa</td>
                      <td className="py-2">0</td>
                    </tr>
                  </tbody>
                </table>
              </>
            ) : (
              <div className="flex flex-col gap-1.5 py-2">
                <span className="text-[13px] font-medium text-[var(--ink)]">
                  {tool.name} ({tool.version}) is running in an isolated EU microVM
                </span>
                <p className="text-[12px] text-[var(--ink-muted)]">
                  Access: {tool.accessLabel} · Network: {tool.egressSummary}. Zero local Python, Node, or .env setup required.
                </p>
              </div>
            )}

            {/* Workplace Feedback Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5 text-[12px]">
              <span className="text-[var(--ink-muted)]">
                Spot something missing or broken? Share it directly with{' '}
                <strong className="font-medium text-[var(--ink)]">{tool.owner}</strong>.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setComposerKind('suggestion');
                    setJustReportedProblem(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--signal)] px-3 py-1.5 text-[12px] font-medium text-[var(--signal)] transition-colors cursor-pointer"
                >
                  <AlertCircle size={13} />
                  <span>Report problem</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Suggestions & Problem Composer */}
      {composerKind && (
        <form
          onSubmit={handleSubmit}
          className="rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-semibold text-[var(--ink)]">
              {composerKind === 'problem'
                ? 'Report a problem (raises a Signal for the Tool owner)'
                : 'Submit a Suggestion for a future draft branch'}
            </span>
            <button
              type="button"
              onClick={() => setComposerKind(null)}
              className="text-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
              aria-label="Close form"
            >
              <X size={15} />
            </button>
          </div>

          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              composerKind === 'problem'
                ? 'e.g. Average air pressure looks too low on missing-values.csv'
                : 'e.g. Show a separate chart per measurement'
            }
            className="w-full rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
          />

          <textarea
            rows={2}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Optional context or example file so a Maker or Contributing maker can pull this onto a draft branch."
            className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
          />

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposerKind(null)}
              className="rounded-[5px] border border-[var(--border)] px-3 py-1.5 text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[5px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-3.5 py-1.5 text-[12px] font-medium text-white cursor-pointer"
            >
              {composerKind === 'problem' ? 'Report problem' : 'Submit suggestion'}
            </button>
          </div>
        </form>
      )}

      {justReportedProblem && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[5px] border border-[var(--signal)]/30 bg-[var(--signal)]/10 px-4 py-2.5 text-[12px] text-[var(--ink)]">
          <span>
            Problem logged under Suggestions and notified via <strong>Signals</strong>.
          </span>
          <button
            type="button"
            onClick={onOpenSignals}
            className="font-medium text-[var(--signal)] hover:underline cursor-pointer"
          >
            View in Signals →
          </button>
        </div>
      )}

      {/* Suggestions List */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2.5 pb-2">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
              SUGGESTIONS
            </span>
            <span className="text-[11px] text-[var(--ink-muted)]">
              {suggestions.length} {suggestions.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <span className="text-[11px] text-[var(--ink-faint)]">
            Pull via <span className="font-mono">th mcp</span> onto a draft branch and merge on Release
          </span>
        </div>
        <SectionAnchorRule accentWidth={64} />

        {suggestions.length === 0 ? (
          <p className="py-8 text-[13px] text-[var(--ink-faint)]">
            No suggestions yet. Colleagues can suggest improvements or report issues above without writing code.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {suggestions.map((s) => (
              <div key={s.id} className="py-4 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-[var(--ink)]">{s.title}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyBranchPrompt(s)}
                      className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      {copiedSugId === s.id ? <Check size={11} /> : <Copy size={11} />}
                      <span>{copiedSugId === s.id ? 'Copied' : 'Copy branch prompt'}</span>
                    </button>
                    <span
                      className={`rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
                        s.kind === 'problem'
                          ? 'bg-[var(--signal)]/10 text-[var(--signal)]'
                          : 'bg-[var(--bg-badge)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {s.kind === 'problem' ? 'Problem' : 'Suggestion'}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] text-[var(--ink-muted)]">{s.detail}</p>
                <span className="text-[11px] text-[var(--ink-faint)]">
                  By {s.author} · {s.createdAt}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
