import React, { useState } from 'react';
import {
  Ban,
  CheckCircle2,
  Database,
  Download,
  EyeOff,
  GlobeLock,
  RotateCcw,
} from 'lucide-react';
import type { AuditLogEntry, CatalogTool } from '../data/tools';

export interface ToolRegisterViewProps {
  tools: CatalogTool[];
  archivedTools: CatalogTool[];
  auditLog: AuditLogEntry[];
  onSelectTool: (tool: CatalogTool) => void;
  onToggleDisableTool: (toolId: string) => void;
}

export const ToolRegisterView: React.FC<ToolRegisterViewProps> = ({
  tools,
  archivedTools,
  auditLog,
  onSelectTool,
  onToggleDisableTool,
}) => {
  const [tab, setTab] = useState<'register' | 'audit'>('register');

  const allTools = [...tools, ...archivedTools];
  const isolatedCount = allTools.filter((t) =>
    t.egressSummary.toLowerCase().startsWith('isolated')
  ).length;
  const proxyCount = allTools.length - isolatedCount;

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
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-[65ch]">
          <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
            Tool register
          </h1>
          <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
            Automatically maintained inventory of internal tools, owners, external connectors, persistent storage, and release audit history.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-4 py-2.5 text-[13px] font-semibold text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download size={14} />
          <span>Export CSV (NIS2 / AI Act)</span>
        </button>
      </div>

      {/* Connected Posture Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)] overflow-hidden">
        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="text-[12px] font-medium text-[var(--ink-muted)]">
            Runtime &amp; legal sovereignty
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)]">
            EU-sovereign microVMs
          </span>
          <span className="text-[12px] text-[var(--ink-faint)]">
            Centrally patched base images · Outside US CLOUD Act
          </span>
        </div>

        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="text-[12px] font-medium text-[var(--ink-muted)]">
            Network &amp; credentials
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)] tabular-nums">
            {isolatedCount} isolated · {proxyCount} secretless proxy
          </span>
          <span className="text-[12px] text-[var(--ink-faint)]">
            Default-deny egress · Zero plaintext .env keys
          </span>
        </div>

        <div className="px-4 py-3.5 flex flex-col gap-0.5">
          <span className="text-[12px] font-medium text-[var(--ink-muted)]">
            Access &amp; emergency control
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)]">
            100% behind Company SSO
          </span>
          <span className="text-[12px] text-[var(--ink-faint)]">
            Named Tool owner + backup · Instant kill-switch
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex self-start items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1">
        {(
          [
            ['register', 'Tool inventory', allTools.length],
            ['audit', 'Audit log', auditLog.length],
          ] as const
        ).map(([id, label, count]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-[6px] px-3 py-1.5 text-[12px] transition-colors cursor-pointer whitespace-nowrap ${
              tab === id
                ? 'bg-[var(--bg-active)] font-semibold text-[var(--ink)]'
                : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <span>{label}</span>
            <span className="font-mono text-[11px] text-[var(--ink-faint)] tabular-nums">
              {count}
            </span>
          </button>
        ))}
      </div>

      {tab === 'register' ? (
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="hidden lg:grid lg:grid-cols-[1.8fr_1.45fr_1.15fr_120px] items-center gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
            <span>Tool &amp; classification</span>
            <span>Network &amp; storage scope</span>
            <span>Tool owner &amp; backup</span>
            <span className="text-right">Emergency control</span>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {allTools.map((t) => (
              <div
                key={t.id}
                className="px-5 py-4 grid grid-cols-1 lg:grid-cols-[1.8fr_1.45fr_1.15fr_120px] items-start lg:items-center gap-3 lg:gap-4"
              >
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTool(t)}
                      className="text-[14px] font-semibold text-[var(--ink)] hover:text-[var(--accent-ink)] hover:underline cursor-pointer text-left"
                    >
                      {t.name}
                    </button>
                    <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                      {t.version}
                    </span>

                    {t.isDisabled ? (
                      <span className="rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                        Disabled
                      </span>
                    ) : t.isArchived ? (
                      <span className="rounded-full border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--warn)]">
                        Archived
                      </span>
                    ) : (
                      <span className="rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--pass)]">
                        Active
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        t.dataClassification === 'No personal data'
                          ? 'border-[var(--border)] bg-[var(--bg-badge)] text-[var(--ink-muted)]'
                          : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] font-semibold'
                      }`}
                    >
                      {t.dataClassification}
                    </span>
                    {t.visibility === 'hidden' && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                        <EyeOff size={11} />
                        <span>Hidden</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1 text-[12px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <GlobeLock size={12} className="shrink-0 text-[var(--ink-faint)]" />
                    <span>{t.egressSummary}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Database size={12} className="shrink-0 text-[var(--ink-faint)]" />
                    <span>
                      {t.persistentStorage ? (
                        <>
                          Persistent <code className="font-mono text-[11px]">/data</code> + snapshot
                        </>
                      ) : (
                        'Stateless'
                      )}
                    </span>
                  </span>
                </div>

                <div className="text-[12px] text-[var(--ink-muted)]">
                  <div>
                    <strong className="font-semibold text-[var(--ink)]">{t.owner}</strong>
                    {t.ownerMissing && (
                      <span className="ml-1 font-semibold text-[var(--signal)]">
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
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="divide-y divide-[var(--border)]">
            {auditLog.map((entry) => (
              <div
                key={entry.id}
                className="px-5 py-3.5 flex flex-wrap items-baseline justify-between gap-3 text-[13px]"
              >
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-[var(--pass)]" />
                    <span className="font-semibold text-[var(--ink)]">{entry.action}</span>
                    <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      {entry.toolName}
                    </span>
                    <span className="text-[12px] text-[var(--ink-muted)]">
                      by {entry.actor}
                    </span>
                  </div>
                  <p className="pl-[22px] text-[12px] text-[var(--ink-muted)]">
                    {entry.detail}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-faint)] shrink-0 tabular-nums">
                  {entry.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
