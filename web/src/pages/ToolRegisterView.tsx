import React, { useMemo, useState } from 'react';
import {
  Archive,
  Ban,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  EyeOff,
  GlobeLock,
  History,
  KeyRound,
  RotateCcw,
  Search,
  ShieldCheck,
  UserX,
} from 'lucide-react';
import { DirectionAwareTabs } from '../components/ui/direction-aware-tabs';
import { TextureButton } from '../components/ui/texture-button';
import type { AuditCategory, AuditLogEntry, CatalogTool } from '../data/tools';

export interface ToolRegisterViewProps {
  tools: CatalogTool[];
  archivedTools: CatalogTool[];
  auditLog: AuditLogEntry[];
  onSelectTool: (tool: CatalogTool) => void;
  onToggleDisableTool: (toolId: string) => void;
}

type AuditFilter = 'all' | AuditCategory;

const AUDIT_CATEGORY_LABELS: Record<AuditCategory, string> = {
  release: 'Release & rollback',
  approval: 'IT approval',
  access: 'Access & SCIM',
  lifecycle: 'Lifecycle',
};

function renderAuditIcon(action: string) {
  const lower = action.toLowerCase();
  if (lower.includes('deactivated')) {
    return <UserX size={14} className="mt-0.5 shrink-0 text-[var(--signal)]" />;
  }
  if (lower.includes('disabled')) {
    return <Ban size={14} className="mt-0.5 shrink-0 text-[var(--signal)]" />;
  }
  if (lower.includes('rolled back')) {
    return <History size={14} className="mt-0.5 shrink-0 text-[var(--warn)]" />;
  }
  if (lower.includes('archived')) {
    return <Archive size={14} className="mt-0.5 shrink-0 text-[var(--warn)]" />;
  }
  if (lower.includes('approved')) {
    return <ShieldCheck size={14} className="mt-0.5 shrink-0 text-[var(--accent-ink)]" />;
  }
  if (lower.includes('requested')) {
    return <KeyRound size={14} className="mt-0.5 shrink-0 text-[var(--ink-muted)]" />;
  }
  return <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[var(--pass)]" />;
}

export const ToolRegisterView: React.FC<ToolRegisterViewProps> = ({
  tools,
  archivedTools,
  auditLog,
  onSelectTool,
  onToggleDisableTool,
}) => {
  const [tab, setTab] = useState<'register' | 'audit'>('register');
  const [auditFilter, setAuditFilter] = useState<AuditFilter>('all');
  const [auditQuery, setAuditQuery] = useState('');
  const [selectedAuditId, setSelectedAuditId] = useState<string | null>(
    auditLog[0]?.id ?? null
  );
  const [copyJsonState, setCopyJsonState] = useState<'idle' | 'copied' | 'error'>('idle');

  const allTools = [...tools, ...archivedTools];
  const activeCount = tools.filter((t) => !t.isDisabled).length;
  const disabledCount = tools.filter((t) => t.isDisabled).length;
  const archivedCount = archivedTools.length;
  const isolatedCount = allTools.filter((t) =>
    t.egressSummary.toLowerCase().startsWith('isolated')
  ).length;
  const proxyCount = allTools.length - isolatedCount;
  const persistentCount = allTools.filter((t) => t.persistentStorage).length;

  const filteredAudit = useMemo(() => {
    return auditLog.filter((entry) => {
      if (auditFilter !== 'all' && entry.category !== auditFilter) return false;
      if (!auditQuery.trim()) return true;
      const q = auditQuery.toLowerCase();
      return (
        entry.action.toLowerCase().includes(q) ||
        entry.toolName.toLowerCase().includes(q) ||
        entry.actor.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q)
      );
    });
  }, [auditLog, auditFilter, auditQuery]);

  const selectedEntry =
    filteredAudit.find((e) => e.id === selectedAuditId) ?? filteredAudit[0] ?? null;

  const selectedPayloadJson = useMemo(() => {
    if (!selectedEntry) return '';
    return JSON.stringify(
      {
        event_id: selectedEntry.id,
        timestamp: selectedEntry.timestamp,
        category: selectedEntry.category,
        action: selectedEntry.action,
        tool: selectedEntry.toolName,
        actor: selectedEntry.actor,
        details: selectedEntry.metadata ?? {},
      },
      null,
      2
    );
  }, [selectedEntry]);

  const handleCopyEventJson = async () => {
    if (!selectedPayloadJson || !navigator.clipboard?.writeText) {
      setCopyJsonState('error');
      setTimeout(() => setCopyJsonState('idle'), 2200);
      return;
    }
    try {
      await navigator.clipboard.writeText(selectedPayloadJson);
      setCopyJsonState('copied');
    } catch {
      setCopyJsonState('error');
    }
    setTimeout(() => setCopyJsonState('idle'), 1800);
  };

  const handleExportCsv = () => {
    const headers = [
      'Tool',
      'Version',
      'Status',
      'Category',
      'Tool Owner',
      'Backup Owner',
      'Network & Connectors',
      'Persistent Storage (/data)',
      'Data & AI Classification',
      'Catalog Visibility',
      'Gate Status',
    ];
    const rows = allTools.map((t) => [
      t.name,
      t.version,
      t.isDisabled ? 'Disabled (kill-switch)' : t.isArchived ? 'Archived' : 'Active',
      t.category,
      t.ownerMissing ? `${t.owner} (INACTIVE)` : t.owner,
      t.backupOwner,
      t.egressSummary,
      t.persistentStorage ? 'Yes (SQLite + pre-release snapshot)' : 'No (stateless)',
      t.dataClassification,
      t.visibility,
      t.gateSummary,
    ]);

    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'tooling-harness-register.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12 pt-7 pb-16 flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-[58ch]">
          <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
            Tool register
          </h1>
          <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
            Live inventory of internal tools, owners, connectors, persistent storage, and release audit history for NIS2 and EU AI Act checks.
          </p>
        </div>

        <TextureButton variant="secondary" onClick={handleExportCsv}>
          <Download size={14} />
          <span>Export register CSV</span>
        </TextureButton>
      </div>

      {/* Live-Reconciling Inventory Summary Line */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[var(--border)] py-2.5 text-[13px] tabular-nums">
        <span className="text-[var(--ink)]">
          <strong className="font-semibold">{allTools.length}</strong> registered
        </span>
        <span className="text-[var(--ink-muted)]">
          <strong className="font-semibold text-[var(--pass)]">{activeCount}</strong> active ·{' '}
          <strong className="font-semibold text-[var(--ink)]">{archivedCount}</strong> archived
          {disabledCount > 0 && (
            <>
              {' '}
              · <strong className="font-semibold text-[var(--signal)]">{disabledCount}</strong>{' '}
              disabled
            </>
          )}
        </span>
        <span className="text-[var(--ink-muted)]">
          {proxyCount} secretless proxy · {isolatedCount} isolated · {persistentCount} with{' '}
          <code className="font-mono text-[12px]">/data</code>
        </span>
        <span className="sm:ml-auto text-[12px] text-[var(--ink-faint)]">
          EU microVMs · Entra ID SSO
        </span>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between gap-3">
        <DirectionAwareTabs
          layoutId="register-view-tabs"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'register', label: 'Tool inventory', count: allTools.length },
            { id: 'audit', label: 'Audit log', count: auditLog.length },
          ]}
        />
      </div>

      {tab === 'register' ? (
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.4fr)_minmax(0,1.1fr)_124px] items-center gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
            <span>Tool &amp; classification</span>
            <span>Network &amp; storage</span>
            <span>Tool owner &amp; backup</span>
            <span className="text-right">Emergency control</span>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {allTools.map((t) => (
              <div
                key={t.id}
                className="px-5 py-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1.4fr)_minmax(0,1.1fr)_124px] items-start lg:items-center gap-3 lg:gap-4"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTool(t)}
                      className="text-[14px] font-semibold text-[var(--ink)] hover:text-[var(--accent-ink)] hover:underline cursor-pointer text-left"
                    >
                      {t.name}
                    </button>
                    <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                      {t.version}
                    </span>

                    {t.isDisabled ? (
                      <span className="rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                        Disabled
                      </span>
                    ) : t.isArchived ? (
                      <span className="rounded-full border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--warn)]">
                        Archived
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--pass)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--pass)]" />
                        <span>Active</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12px]">
                    <span
                      className={
                        t.dataClassification === 'No personal data'
                          ? 'text-[var(--ink-faint)]'
                          : 'font-medium text-[var(--accent-ink)]'
                      }
                    >
                      {t.dataClassification}
                    </span>
                    {t.visibility === 'hidden' && (
                      <span className="inline-flex items-center gap-1 text-[var(--ink-faint)]">
                        <EyeOff size={11} />
                        <span>Hidden from catalog</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-[12px] text-[var(--ink-muted)] min-w-0">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <GlobeLock size={12} className="shrink-0 text-[var(--ink-faint)]" />
                    <span className="truncate">{t.egressSummary}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink-faint)]">
                    <Database size={12} className="shrink-0" />
                    <span>
                      {t.persistentStorage ? 'Persistent /data + snapshot' : 'Stateless'}
                    </span>
                  </span>
                </div>

                <div className="text-[12px] text-[var(--ink-muted)] min-w-0">
                  <div>
                    <strong className="font-semibold text-[var(--ink)]">{t.owner}</strong>
                    {t.ownerMissing && (
                      <span className="ml-1.5 font-semibold text-[var(--signal)]">
                        (inactive)
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--ink-faint)]">
                    Backup: {t.backupOwner}
                  </div>
                </div>

                <div className="flex items-center lg:justify-end">
                  {!t.isArchived ? (
                    <button
                      type="button"
                      onClick={() => onToggleDisableTool(t.id)}
                      className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        t.isDisabled
                          ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--accent)]'
                          : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-muted)] hover:border-[var(--signal)] hover:text-[var(--signal)]'
                      }`}
                    >
                      {t.isDisabled ? (
                        <>
                          <RotateCcw size={12} />
                          <span>Re-enable</span>
                        </>
                      ) : (
                        <>
                          <Ban size={12} />
                          <span>Disable</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <span className="text-[12px] text-[var(--ink-faint)]">Read-only</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Audit Log Master-Detail Inspector (WorkOS Events + Stripe Workbench pattern) */
        <div className="flex flex-col gap-4">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <DirectionAwareTabs
                layoutId="audit-filter-tabs"
                value={auditFilter}
                onChange={setAuditFilter}
                tabs={[
                  { id: 'all', label: 'All events' },
                  { id: 'release', label: 'Releases' },
                  { id: 'approval', label: 'Approvals' },
                  { id: 'access', label: 'Access & SCIM' },
                  { id: 'lifecycle', label: 'Lifecycle' },
                ]}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 h-9 w-full sm:w-[240px] focus-within:border-[var(--accent)]">
                <Search size={14} className="mr-2 shrink-0 text-[var(--ink-faint)]" />
                <input
                  type="search"
                  aria-label="Filter audit events"
                  value={auditQuery}
                  onChange={(e) => setAuditQuery(e.target.value)}
                  placeholder="Filter action, tool, or actor…"
                  className="w-full bg-transparent text-[12px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
                />
              </div>
              <span className="hidden sm:inline text-[12px] text-[var(--ink-faint)] tabular-nums whitespace-nowrap">
                {filteredAudit.length} of {auditLog.length}
              </span>
            </div>
          </div>

          {/* 2-Pane Master-Detail */}
          {filteredAudit.length === 0 ? (
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-12 text-center">
              <p className="text-[13px] font-medium text-[var(--ink)]">
                No audit events match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuditFilter('all');
                  setAuditQuery('');
                }}
                className="mt-2 text-[12px] font-semibold text-[var(--accent-ink)] hover:underline cursor-pointer"
              >
                Reset event filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-5 items-start">
              {/* LEFT: Event Stream */}
              <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
                <div className="hidden sm:grid sm:grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
                  <span>Operation &amp; actor</span>
                  <span>Timestamp</span>
                </div>
                <div className="divide-y divide-[var(--border)]">
                  {filteredAudit.map((entry) => {
                    const isSelected = selectedEntry?.id === entry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setSelectedAuditId(entry.id)}
                        className={`w-full px-5 py-3.5 grid grid-cols-[20px_minmax(0,1fr)] sm:grid-cols-[20px_minmax(0,1fr)_auto] gap-x-3 gap-y-1 items-start text-left text-[13px] transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--bg-active)]/75'
                            : 'hover:bg-[var(--bg-subtle)]/70'
                        }`}
                      >
                        {renderAuditIcon(entry.action)}

                        <div className="flex flex-col gap-0.5 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="font-semibold text-[var(--ink)]">
                              {entry.action}
                            </span>
                            <span className="text-[12px] font-medium text-[var(--ink-muted)]">
                              {entry.toolName}
                            </span>
                          </div>
                          <span className="text-[12px] text-[var(--ink-faint)] truncate">
                            {entry.actor}
                          </span>
                        </div>

                        <span className="col-start-2 sm:col-start-3 font-mono text-[11px] text-[var(--ink-faint)] shrink-0 tabular-nums sm:text-right">
                          {entry.timestamp}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Selected Event Inspector */}
              {selectedEntry && (
                <aside className="xl:sticky xl:top-[76px] rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5">
                    <span className="text-[12px] font-semibold text-[var(--ink-muted)]">
                      Event inspector
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                      {selectedEntry.id}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        {renderAuditIcon(selectedEntry.action)}
                        <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                          {selectedEntry.action}
                        </h3>
                      </div>
                      <p className="text-[12px] leading-[1.5] text-[var(--ink-muted)]">
                        {selectedEntry.detail}
                      </p>
                    </div>

                    <dl className="grid grid-cols-[88px_minmax(0,1fr)] gap-y-2 gap-x-3 border-t border-[var(--border)] pt-3.5 text-[12px]">
                      <dt className="text-[var(--ink-faint)]">Tool</dt>
                      <dd className="font-medium text-[var(--ink)] truncate">
                        {selectedEntry.toolName}
                      </dd>

                      <dt className="text-[var(--ink-faint)]">Actor</dt>
                      <dd className="font-medium text-[var(--ink)] truncate">
                        {selectedEntry.actor}
                      </dd>

                      <dt className="text-[var(--ink-faint)]">Category</dt>
                      <dd className="text-[var(--ink-muted)]">
                        {AUDIT_CATEGORY_LABELS[selectedEntry.category]}
                      </dd>

                      <dt className="text-[var(--ink-faint)]">Recorded</dt>
                      <dd className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {selectedEntry.timestamp}
                      </dd>
                    </dl>

                    <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[var(--ink-faint)]">
                          Event payload
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEventJson}
                          className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copyJsonState === 'copied' ? (
                            <Check size={11} />
                          ) : (
                            <Copy size={11} />
                          )}
                          <span>
                            {copyJsonState === 'copied'
                              ? 'Copied JSON'
                              : copyJsonState === 'error'
                                ? 'Copy unavailable'
                                : 'Copy JSON'}
                          </span>
                        </button>
                      </div>
                      <pre className="overflow-x-auto rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] p-3 font-mono text-[11px] leading-[1.5] text-[var(--ink-muted)]">
                        {selectedPayloadJson}
                      </pre>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
