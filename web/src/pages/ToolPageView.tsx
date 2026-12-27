import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  Database,
  FileText,
  GlobeLock,
  History,
  Lock,
  MessageSquarePlus,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { UserRole } from '../App';
import { ToolIcon } from '../components/ToolIcon';
import { ToolTile } from '../components/ToolTile';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { DirectionAwareTabs } from '../components/ui/direction-aware-tabs';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { TextureButton } from '../components/ui/texture-button';
import type { CatalogTool, ToolSuggestion } from '../data/tools';

export interface ToolPageViewProps {
  role: UserRole;
  onSwitchRole: (role: UserRole) => void;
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
  onRollbackTool: (
    toolId: string,
    targetVersion: string,
    snapshotId: string,
    reason: string
  ) => void;
  onRequestAccess: (toolId: string) => void;
  accessRequested: boolean;
  onOpenSignals: () => void;
}

interface RollbackSnapshot {
  version: string;
  snapshotId: string;
  commit: string;
  releasedAt: string;
  summary: string;
  label: string;
}

function buildRollbackSnapshots(tool: CatalogTool): RollbackSnapshot[] {
  const match = /^v(\d+)\.(\d+)$/.exec(tool.version);
  const major = match ? Number(match[1]) : 1;
  const minor = match ? Number(match[2]) : 1;
  const slug = tool.id.split('-')[0] || 'tool';

  const prev1 = minor > 0 ? `v${major}.${minor - 1}` : `v${Math.max(0, major - 1)}.9`;
  const prev2 = minor > 1 ? `v${major}.${minor - 2}` : `v${Math.max(0, major - 1)}.8`;

  return [
    {
      version: prev1,
      snapshotId: `snap-${slug}-${prev1}`,
      commit: 'cb9cc43',
      releasedAt: '12 days ago',
      summary: tool.persistentStorage
        ? 'Verified release with automatic pre-release /data snapshot.'
        : 'Verified release before the latest code update.',
      label: 'Previous',
    },
    {
      version: prev2,
      snapshotId: `snap-${slug}-${prev2}`,
      commit: '0a2afc3',
      releasedAt: '28 days ago',
      summary: tool.persistentStorage
        ? 'Earlier baseline release with /data snapshot preserved.'
        : 'Earlier baseline release.',
      label: 'Baseline',
    },
  ];
}

const SAMPLE_INVOICE_BATCH = [
  {
    source: 'scan_0419_devries.pdf',
    pages: 1,
    output: '2026-04-12_de-vries-logistics_INV-4012.pdf',
    status: 'matched' as const,
  },
  {
    source: 'vandenberg_lab_apr.pdf',
    pages: 1,
    output: '2026-04-14_vandenberg-lab_INV-8831.pdf',
    status: 'matched' as const,
  },
  {
    source: 'koster_verpakkingen_2p.pdf',
    pages: 2,
    output: 'unknown-date_koster-verpakkingen_INV-219.pdf',
    status: 'fallback' as const,
  },
];

type ToolTab = 'runtime' | 'suggestions' | 'manage';

export const ToolPageView: React.FC<ToolPageViewProps> = ({
  role,
  onSwitchRole,
  tool,
  suggestions,
  onBack,
  onAddSuggestion,
  onArchiveTool,
  onToggleDisableTool,
  onRollbackTool,
  onRequestAccess,
  accessRequested,
  onOpenSignals,
}) => {
  const [activeTab, setActiveTab] = useState<ToolTab>('runtime');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [composerKind, setComposerKind] = useState<'suggestion' | 'problem'>('suggestion');
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [statusNotice, setStatusNotice] = useState<{
    message: string;
    showSignalsLink?: boolean;
  } | null>(null);
  const [copiedSug, setCopiedSug] = useState<{ id: string; state: 'copied' | 'error' } | null>(
    null
  );
  const [sampleFile, setSampleFile] = useState<'valid.csv' | 'missing-values.csv'>('valid.csv');

  const snapshots = useMemo(() => buildRollbackSnapshots(tool), [tool]);
  const [rollbackOpen, setRollbackOpen] = useState(false);
  const [selectedSnapshotIdx, setSelectedSnapshotIdx] = useState(0);
  const [rollbackReason, setRollbackReason] = useState('');

  const selectedSnapshot = snapshots[selectedSnapshotIdx] ?? snapshots[0];

  useEffect(() => {
    if (role === 'colleague' && activeTab === 'manage') {
      setActiveTab('runtime');
    }
  }, [role, activeTab]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddSuggestion({
      toolId: tool.id,
      kind: composerKind,
      title: title.trim(),
      detail: detail.trim() || 'Submitted from the Tool page.',
    });
    const wasProblem = composerKind === 'problem';
    setTitle('');
    setDetail('');
    setFeedbackOpen(false);
    setStatusNotice({
      message: wasProblem
        ? role === 'colleague'
          ? `Problem reported to ${tool.owner}.`
          : 'Problem saved under Suggestions and added to Signals.'
        : 'Suggestion saved for a future update.',
      showSignalsLink: wasProblem && role !== 'colleague',
    });
    setActiveTab('suggestions');
  };

  const handleCopyBranchPrompt = async (sug: ToolSuggestion) => {
    const prompt = `Pick up Suggestion "${sug.title}" on ${tool.id} (branch draft/${sug.id}): ${sug.detail}\nSubmit a new Draft version via th mcp when tests pass.`;
    if (!navigator.clipboard?.writeText) {
      setCopiedSug({ id: sug.id, state: 'error' });
      setTimeout(() => setCopiedSug(null), 2200);
      return;
    }
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedSug({ id: sug.id, state: 'copied' });
    } catch {
      setCopiedSug({ id: sug.id, state: 'error' });
    }
    setTimeout(() => setCopiedSug(null), 1800);
  };

  const handleToggleDisable = () => {
    const willDisable = !tool.isDisabled;
    onToggleDisableTool(tool.id);
    setStatusNotice({
      message: willDisable
        ? `${tool.name} disabled at the SSO edge proxy. Recorded in Audit log.`
        : `${tool.name} re-enabled for SSO group access. Recorded in Audit log.`,
    });
  };

  const handleArchive = () => {
    onArchiveTool(tool.id);
    setStatusNotice({
      message: `${tool.name} archived. Hidden from the active catalog while preserving existing user access.`,
    });
  };

  const handleConfirmRollback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSnapshot) return;
    onRollbackTool(
      tool.id,
      selectedSnapshot.version,
      selectedSnapshot.snapshotId,
      rollbackReason
    );
    setRollbackOpen(false);
    setRollbackReason('');
    setSelectedSnapshotIdx(0);
    setStatusNotice({
      message: `Rolled back ${tool.name} to ${selectedSnapshot.version} (${selectedSnapshot.snapshotId}). Recorded in Audit log.`,
    });
  };

  const canRun = !tool.isDisabled && !tool.requiresAccessRequest;
  const contactOwner =
    tool.ownerMissing && role === 'colleague' ? tool.backupOwner : tool.owner;

  const tabs =
    role === 'colleague'
      ? ([
          { id: 'runtime', label: 'Tool' },
          { id: 'suggestions', label: 'Suggestions', count: suggestions.length },
        ] as const)
      : ([
          { id: 'runtime', label: 'Tool' },
          { id: 'suggestions', label: 'Suggestions', count: suggestions.length },
          { id: 'manage', label: 'Manage & governance' },
        ] as const);

  return (
    <div className="view-settle mx-auto w-full max-w-[1080px] px-5 sm:px-8 lg:px-12 pt-7 pb-16 flex flex-col gap-5">
      {/* Header — pure tool identity + user feedback action (no admin buttons competing here) */}
      <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 self-start text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft size={13} />
          <span>Tool catalog</span>
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <ToolTile size={42}>
              <ToolIcon kind={tool.icon} size={20} />
            </ToolTile>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
                  {tool.name}
                </h1>
                {role !== 'colleague' && (
                  <span className="font-mono text-[12px] text-[var(--ink-faint)]">
                    {tool.version}
                  </span>
                )}
                {tool.isDisabled && (
                  <span className="rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                    Unavailable (disabled by IT)
                  </span>
                )}
                {tool.isArchived && (
                  <span className="rounded-full border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--warn)]">
                    Archived
                  </span>
                )}
              </div>
              <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)] max-w-[62ch]">
                {tool.description}
              </p>
              <span className="text-[12px] text-[var(--ink-faint)]">
                {tool.category} · Contact: {contactOwner}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {tool.requiresAccessRequest ? (
              <TextureButton
                variant={accessRequested ? 'secondary' : 'primary'}
                disabled={accessRequested}
                onClick={() => onRequestAccess(tool.id)}
              >
                <Lock size={14} />
                <span>{accessRequested ? 'Access requested' : 'Request access'}</span>
              </TextureButton>
            ) : (
              <Popover open={feedbackOpen} onOpenChange={setFeedbackOpen}>
                <PopoverTrigger asChild>
                  <TextureButton variant="secondary" size="default">
                    <MessageSquarePlus size={14} />
                    <span>Add suggestion</span>
                  </TextureButton>
                </PopoverTrigger>
                <PopoverContent align="end" sideOffset={8} className="w-[380px] p-4">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[var(--ink)]">
                        To {contactOwner}
                      </span>
                      <DirectionAwareTabs
                        layoutId="feedback-kind-tabs"
                        value={composerKind}
                        onChange={setComposerKind}
                        tabs={[
                          { id: 'suggestion', label: 'Suggestion' },
                          { id: 'problem', label: 'Problem', tone: 'signal' },
                        ]}
                      />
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
                            ? 'Average air pressure looks too low on missing-values.csv'
                            : 'Show a separate chart per measurement'
                        }
                        className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="feedback-detail"
                        className="text-[12px] font-semibold text-[var(--ink)]"
                      >
                        Details or file example (optional)
                      </label>
                      <textarea
                        id="feedback-detail"
                        rows={2}
                        value={detail}
                        onChange={(e) => setDetail(e.target.value)}
                        placeholder="Describe what you expected or paste an example."
                        className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <TextureButton
                        type="submit"
                        variant={composerKind === 'problem' ? 'destructive' : 'primary'}
                        size="sm"
                      >
                        <span>
                          {composerKind === 'problem' ? 'Report problem' : 'Save suggestion'}
                        </span>
                      </TextureButton>
                    </div>
                  </form>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>
      </div>

      {statusNotice && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-[13px] text-[var(--ink)]"
        >
          <span>{statusNotice.message}</span>
          {statusNotice.showSignalsLink && (
            <button
              type="button"
              onClick={onOpenSignals}
              className="font-semibold text-[var(--signal)] hover:underline cursor-pointer whitespace-nowrap"
            >
              Open Signals
            </button>
          )}
        </div>
      )}

      {/* Intent Switcher: Tool (primary) · Suggestions · Manage & governance (Owners/IT only) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DirectionAwareTabs
          layoutId="tool-page-tabs"
          value={activeTab}
          onChange={setActiveTab}
          tabs={tabs}
        />

        {canRun && activeTab === 'runtime' && (
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--pass)]">
            <CheckCircle2 size={13} />
            <span>SSO session active</span>
          </span>
        )}
      </div>

      {/* TAB 1: Full-width Running Tool Canvas */}
      {activeTab === 'runtime' && (
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          {tool.isDisabled ? (
            <div className="p-6 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--signal)]">
                <Ban size={16} />
                <span>Temporarily disabled by IT</span>
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)] max-w-[60ch]">
                Access is paused at the company SSO proxy while an issue is reviewed. Existing data and history remain intact.
              </p>
            </div>
          ) : tool.requiresAccessRequest ? (
            <div className="p-6 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--ink)]">
                <Lock size={15} className="text-[var(--ink-faint)]" />
                <span>Restricted to Finance SSO group</span>
              </div>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)] max-w-[60ch]">
                This tool is restricted to members of the Finance group. Click <strong>Request access</strong> above to notify {contactOwner}.
              </p>
            </div>
          ) : tool.id === 'measurement-file-demo' ? (
            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--ink)]">
                    Measurement summary (sample data)
                  </h2>
                  <p className="text-[12px] text-[var(--ink-muted)]">
                    Inspect CSV readings against lab thresholds.
                  </p>
                </div>
                <DirectionAwareTabs
                  layoutId="tool-csv-tabs"
                  value={sampleFile}
                  onChange={setSampleFile}
                  tabs={[
                    { id: 'valid.csv', label: 'valid.csv' },
                    { id: 'missing-values.csv', label: 'missing-values.csv' },
                  ]}
                />
              </div>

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
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">
                        {sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}
                      </td>
                      <td className="py-2.5 text-right">20.4 °C</td>
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">25.0 °C</td>
                      <td className="py-2.5 text-right">0</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium">Humidity (%)</td>
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">
                        {sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}
                      </td>
                      <td className="py-2.5 text-right">54.2 %</td>
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">60.0 %</td>
                      <td className="py-2.5 text-right font-semibold text-[var(--warn)]">2</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-medium">Air pressure (hPa)</td>
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">
                        {sampleFile === 'valid.csv' ? '48' : '44 (4 missing)'}
                      </td>
                      <td className="py-2.5 text-right">1014.8 hPa</td>
                      <td className="py-2.5 text-right text-[var(--ink-muted)]">1030.0 hPa</td>
                      <td className="py-2.5 text-right">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : tool.id === 'invoice-pdf-batch-renamer' ? (
            <div className="p-5 sm:p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--ink)]">
                    Batch rename output (sample run)
                  </h2>
                  <p className="text-[12px] text-[var(--ink-muted)]">
                    Naming format:{' '}
                    <code className="font-mono text-[11px]">YYYY-MM-DD_supplier_invoice.pdf</code>
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-faint)] tabular-nums">
                  3 PDFs · 2 matched · 1 fallback
                </span>
              </div>

              <div className="overflow-x-auto border-t border-[var(--border)] pt-2">
                <table className="w-full min-w-[500px] text-left text-[12px] border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[var(--ink-muted)]">
                      <th className="py-2 font-semibold">Uploaded file</th>
                      <th className="py-2 text-right font-semibold">Pages</th>
                      <th className="py-2 pl-4 font-semibold">Renamed output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] tabular-nums">
                    {SAMPLE_INVOICE_BATCH.map((row) => (
                      <tr key={row.source}>
                        <td className="py-2.5 font-mono text-[var(--ink-muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <FileText size={12} className="shrink-0 text-[var(--ink-faint)]" />
                            {row.source}
                          </span>
                        </td>
                        <td className="py-2.5 text-right text-[var(--ink-muted)]">{row.pages}</td>
                        <td
                          className={`py-2.5 pl-4 font-mono ${
                            row.status === 'fallback'
                              ? 'font-semibold text-[var(--signal)]'
                              : 'text-[var(--ink)]'
                          }`}
                        >
                          {row.output}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-6 flex flex-col gap-3">
              <h2 className="text-[15px] font-semibold text-[var(--ink)]">{tool.name}</h2>
              <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)] max-w-[62ch]">
                Runs directly in your browser behind company login ({tool.accessLabel.replace(' · SSO group', '')}).
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Suggestions & Problem Reports */}
      {activeTab === 'suggestions' && (
        <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5">
            <h2 className="text-[12px] font-semibold text-[var(--ink-muted)]">
              Colleague Suggestions &amp; Problem reports
            </h2>
            {role !== 'colleague' && (
              <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                Pull via th mcp onto a draft branch
              </span>
            )}
          </div>

          {suggestions.length === 0 ? (
            <p className="px-5 py-10 text-[13px] text-[var(--ink-muted)]">
              No suggestions yet. Use <strong>Add suggestion</strong> above to propose changes or report a problem.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border)]">
              {suggestions.map((s) => {
                const copyStatus = copiedSug?.id === s.id ? copiedSug.state : 'idle';
                return (
                  <div key={s.id} className="px-5 py-4 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        {s.kind === 'problem' && (
                          <AlertCircle size={14} className="shrink-0 text-[var(--signal)]" />
                        )}
                        <span className="text-[14px] font-semibold text-[var(--ink)]">
                          {s.title}
                        </span>
                      </div>
                      {role !== 'colleague' && (
                        <button
                          type="button"
                          onClick={() => handleCopyBranchPrompt(s)}
                          className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copyStatus === 'copied' ? <Check size={11} /> : <Copy size={11} />}
                          <span>
                            {copyStatus === 'copied'
                              ? 'Prompt copied'
                              : copyStatus === 'error'
                                ? 'Copy unavailable'
                                : 'Copy branch prompt'}
                          </span>
                        </button>
                      )}
                    </div>
                    <p className="text-[13px] leading-[1.5] text-[var(--ink-muted)] max-w-[68ch]">
                      {s.detail}
                    </p>
                    <span className="text-[12px] text-[var(--ink-faint)]">
                      {s.kind === 'problem' ? 'Problem report' : 'Suggestion'} · {s.author} ·{' '}
                      {s.createdAt}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Manage & Governance (Owners & IT only, cleanly separated from everyday usage) */}
      {activeTab === 'manage' && role !== 'colleague' && (
        <div className="flex flex-col gap-5">
          {/* Approved Scope & Continuity Matrix */}
          <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
              Approved scope &amp; continuity
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] text-[13px]">
              <div className="p-5 flex flex-col gap-3.5">
                <div className="flex items-start gap-2.5">
                  <UserCheck size={15} className="mt-0.5 shrink-0 text-[var(--ink-faint)]" />
                  <div>
                    <dt className="text-[11px] font-medium text-[var(--ink-faint)]">
                      Tool owner &amp; backup
                    </dt>
                    <dd className="font-semibold text-[var(--ink)]">
                      {tool.owner}
                      {tool.ownerMissing && (
                        <span className="ml-1.5 text-[11px] font-semibold text-[var(--signal)]">
                          SCIM inactive
                        </span>
                      )}
                    </dd>
                    <dd className="text-[12px] text-[var(--ink-muted)]">
                      Backup: {tool.backupOwner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[var(--pass)]" />
                  <div>
                    <dt className="text-[11px] font-medium text-[var(--ink-faint)]">
                      Release &amp; Gate status
                    </dt>
                    <dd className="font-medium text-[var(--ink)]">
                      <span className="font-mono text-[12px]">{tool.version}</span> ·{' '}
                      <span className="text-[var(--pass)]">{tool.gateSummary}</span>
                    </dd>
                  </div>
                </div>
              </div>

              <div className="p-5 flex flex-col gap-3.5">
                <div className="flex items-start gap-2.5">
                  <GlobeLock size={15} className="mt-0.5 shrink-0 text-[var(--ink-faint)]" />
                  <div>
                    <dt className="text-[11px] font-medium text-[var(--ink-faint)]">
                      Network &amp; secretless connectors
                    </dt>
                    <dd className="font-medium text-[var(--ink)]">{tool.egressSummary}</dd>
                    <dd className="text-[12px] text-[var(--ink-muted)]">
                      Access: {tool.accessLabel}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Database size={15} className="mt-0.5 shrink-0 text-[var(--ink-faint)]" />
                  <div>
                    <dt className="text-[11px] font-medium text-[var(--ink-faint)]">
                      Storage &amp; classification
                    </dt>
                    <dd className="font-medium text-[var(--ink)]">
                      {tool.persistentStorage ? 'Persistent /data + pre-release snapshot' : 'Stateless'}
                    </dd>
                    <dd className="text-[12px] text-[var(--ink-muted)]">
                      {tool.dataClassification}
                    </dd>
                  </div>
                </div>
              </div>
            </dl>
          </section>

          {/* Role-Separated Lifecycle Controls: Owner Actions vs. IT Emergency Kill-Switch */}
          {!tool.isArchived && (
            <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y divide-[var(--border)] overflow-hidden">
              {/* Row 1: Tool Owner Release Rollback */}
              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 max-w-[56ch]">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">
                    Instant rollback (Tool owner)
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)]">
                    Revert to a previous verified release
                    {tool.persistentStorage
                      ? ' and restore its automatic pre-release /data snapshot.'
                      : '.'}
                  </span>
                </div>
                <TextureButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSelectedSnapshotIdx(0);
                    setRollbackOpen(true);
                  }}
                >
                  <History size={13} />
                  <span>Rollback release</span>
                </TextureButton>
              </div>

              {/* Row 2: Tool Owner Soft Archive */}
              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 max-w-[56ch]">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">
                    Soft archive (Tool owner)
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)]">
                    Hide this tool from the active Tool catalog while preserving repository history and existing users&apos; access.
                  </span>
                </div>
                <TextureButton variant="secondary" size="sm" onClick={handleArchive}>
                  <Archive size={13} />
                  <span>Archive tool</span>
                </TextureButton>
              </div>

              {/* Row 3: IT Admin Hard Kill-Switch */}
              <div className="p-5 bg-[var(--bg-subtle)]/45 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5 max-w-[56ch]">
                  <span className="text-[13px] font-semibold text-[var(--ink)]">
                    Emergency kill-switch (IT Admin)
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)]">
                    Immediately block all incoming traffic at the company SSO edge proxy without deleting code or logs.
                  </span>
                </div>

                {role === 'it_admin' ? (
                  <TextureButton
                    variant={tool.isDisabled ? 'secondary' : 'destructive'}
                    size="sm"
                    onClick={handleToggleDisable}
                  >
                    {tool.isDisabled ? <RotateCcw size={13} /> : <Ban size={13} />}
                    <span>{tool.isDisabled ? 'Re-enable tool' : 'Disable tool'}</span>
                  </TextureButton>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSwitchRole('it_admin')}
                    className="text-[12px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] underline cursor-pointer whitespace-nowrap"
                  >
                    Switch to IT Admin
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Instant Rollback Dialog */}
      <Dialog open={rollbackOpen} onOpenChange={setRollbackOpen}>
        <DialogContent className="sm:max-w-[520px] border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink)]">
          <form onSubmit={handleConfirmRollback} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Instant rollback
              </DialogTitle>
              <DialogDescription className="text-[13px] text-[var(--ink-muted)]">
                Revert <strong className="font-semibold text-[var(--ink)]">{tool.name}</strong> to a verified prior release
                {tool.persistentStorage
                  ? ' and restore its automatic pre-release /data snapshot.'
                  : '.'}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-[var(--ink-faint)]">
                Rolling back from
              </span>
              <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-[13px]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono font-semibold text-[var(--ink)]">
                    {tool.version}
                  </span>
                  <span className="text-[12px] text-[var(--ink-muted)] truncate">
                    Owner: {tool.owner}
                  </span>
                </div>
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)]">
                  Current
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-[var(--ink-faint)]">
                Restore snapshot
              </span>
              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y divide-[var(--border)] overflow-hidden">
                {snapshots.map((snap, idx) => {
                  const selected = idx === selectedSnapshotIdx;
                  return (
                    <label
                      key={snap.snapshotId}
                      className={`flex items-start gap-3 px-3.5 py-3 cursor-pointer transition-colors ${
                        selected ? 'bg-[var(--accent-soft)]/50' : 'hover:bg-[var(--bg-subtle)]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="rollback-snapshot"
                        checked={selected}
                        onChange={() => setSelectedSnapshotIdx(idx)}
                        className="mt-1 accent-[var(--accent)]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[13px] font-semibold text-[var(--ink)]">
                              {snap.version}
                            </span>
                            <code className="font-mono text-[11px] text-[var(--ink-faint)]">
                              {snap.commit}
                            </code>
                          </div>
                          <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                            {snap.label}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                          {snap.summary}
                        </p>
                        <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-[var(--ink-faint)]">
                          <span>{snap.snapshotId}</span>
                          <span>·</span>
                          <span>{snap.releasedAt}</span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="rollback-reason"
                className="text-[12px] font-semibold text-[var(--ink)]"
              >
                Reason for rollback (logged in Audit log)
              </label>
              <textarea
                id="rollback-reason"
                rows={2}
                value={rollbackReason}
                onChange={(e) => setRollbackReason(e.target.value)}
                placeholder="Example: Multi-page supplier invoices skipped the invoice date on this release."
                className="w-full rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <DialogFooter className="pt-1">
              <TextureButton
                variant="secondary"
                size="default"
                onClick={() => setRollbackOpen(false)}
              >
                <span>Cancel</span>
              </TextureButton>
              <TextureButton type="submit" variant="primary" size="default">
                <RotateCcw size={13} />
                <span>Restore {selectedSnapshot?.version}</span>
              </TextureButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
