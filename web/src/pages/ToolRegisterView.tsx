import React, { useState } from 'react';
import {
  Ban,
  CheckCircle2,
  ClipboardList,
  Database,
  Download,
  EyeOff,
  GlobeLock,
  RotateCcw,
} from 'lucide-react';
import { ChamferTile } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';
import type { AuditLogEntry, CatalogTool } from '../data/tools';

export interface ToolRegisterViewProps {
  serifTitles: boolean;
  tools: CatalogTool[];
  archivedTools: CatalogTool[];
  auditLog: AuditLogEntry[];
  onSelectTool: (tool: CatalogTool) => void;
  onToggleDisableTool: (toolId: string) => void;
}

export const ToolRegisterView: React.FC<ToolRegisterViewProps> = ({
  serifTitles,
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
    link.download = 'meridian-ops-tool-register.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-14 flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-col gap-2.5">
        <p className="text-[12px] leading-[1.45] text-[var(--ink-muted)]">
          Workspace <span className="mx-1 text-[var(--ink-subtle)]">/</span> Tool register
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ChamferTile tone="sage" size={36} cut={8} radius={5}>
              <ClipboardList size={19} strokeWidth={1.75} />
            </ChamferTile>
            <h1
              className={`text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
                serifTitles ? 'font-heading-serif' : ''
              }`}
            >
              Tool register
            </h1>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3 py-2 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
          >
            <Download size={14} />
            <span>Export CSV (NIS2 / AI Act)</span>
          </button>
        </div>

        <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
          Automatically maintained inventory of internal tools, owners, external connectors, persistent storage, and release audit history.
        </p>
      </div>

      {/* Posture summary strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3.5 flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.6px] text-[var(--ink-faint)]">
            Runtime &amp; Sovereignty
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)]">
            EU-sovereign microVMs
          </span>
          <span className="text-[12px] text-[var(--ink-muted)]">
            Centrally patched base images · Outside US CLOUD Act
          </span>
        </div>

        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3.5 flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.6px] text-[var(--ink-faint)]">
            Network &amp; Secrets
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)]">
            {isolatedCount} isolated · {proxyCount} secretless proxy
          </span>
          <span className="text-[12px] text-[var(--ink-muted)]">
            Default-deny egress · Zero plaintext .env keys
          </span>
        </div>

        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-3.5 flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.6px] text-[var(--ink-faint)]">
            Access &amp; Continuity
          </span>
          <span className="text-[14px] font-semibold text-[var(--ink)]">
            100% behind Company SSO
          </span>
          <span className="text-[12px] text-[var(--ink-muted)]">
            Named Tool owner + backup · Instant kill-switch
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1">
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
            className={`inline-flex items-center gap-2 rounded-[4px] px-3 py-[7px] text-[12px] leading-[1.45] transition-colors cursor-pointer ${
              tab === id
                ? 'bg-[var(--bg-active)] font-medium text-[var(--ink)]'
                : 'text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar)]'
            }`}
          >
            <span>{label}</span>
            <span className="text-[11px] font-normal text-[var(--ink-muted)]">{count}</span>
          </button>
        ))}
      </div>

      {tab === 'register' ? (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2.5 pb-2">
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
                REGISTERED TOOLS
              </span>
              <span className="text-[11px] text-[var(--ink-muted)]">
                {allTools.length} tools
              </span>
            </div>
            <span className="text-[11px] text-[var(--ink-faint)]">
              Updated automatically on every Gate scan and Release
            </span>
          </div>
          <SectionAnchorRule accentWidth={64} />

          <div className="divide-y divide-[var(--border)]">
            {allTools.map((t) => (
              <div
                key={t.id}
                className="py-4 flex flex-wrap items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTool(t)}
                      className="text-[14px] font-medium text-[var(--ink)] hover:text-[var(--accent)] hover:underline cursor-pointer text-left"
                    >
                      {t.name}
                    </button>
                    <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                      {t.version}
                    </span>

                    {t.isDisabled ? (
                      <span className="rounded-[4px] bg-[var(--signal)]/15 px-2 py-0.5 text-[11px] font-medium text-[var(--signal)]">
                        Disabled (kill-switch)
                      </span>
                    ) : t.isArchived ? (
                      <span className="rounded-[4px] bg-[var(--tile-sand-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tile-sand-ink)]">
                        Archived
                      </span>
                    ) : (
                      <span className="rounded-[4px] bg-[var(--tile-sage-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--tile-sage-ink)]">
                        Active
                      </span>
                    )}

                    {t.visibility === 'hidden' && (
                      <span className="inline-flex items-center gap-1 rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                        <EyeOff size={11} />
                        <span>Hidden from general catalog</span>
                      </span>
                    )}

                    <span
                      className={`rounded-[4px] px-2 py-0.5 text-[11px] ${
                        t.dataClassification === 'No personal data'
                          ? 'bg-[var(--bg-badge)] text-[var(--ink-muted)]'
                          : 'bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                      }`}
                    >
                      {t.dataClassification}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[12px] text-[var(--ink-muted)]">
                    <span>
                      Owner:{' '}
                      <strong className="font-medium text-[var(--ink)]">{t.owner}</strong>
                      {t.ownerMissing && (
                        <span className="ml-1 text-[var(--signal)] font-medium">
                          (inactive)
                        </span>
                      )}{' '}
                      <span className="text-[var(--ink-faint)]">
                        (backup: {t.backupOwner})
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GlobeLock size={12} className="text-[var(--ink-faint)]" />
                      <span>{t.egressSummary}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Database size={12} className="text-[var(--ink-faint)]" />
                      <span>
                        {t.persistentStorage
                          ? 'Persistent /data (SQLite · snapshotted)'
                          : 'Stateless'}
                      </span>
                    </span>
                  </div>
                </div>

                {/* IT Kill-switch (Disable vs Re-enable) */}
                {!t.isArchived && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleDisableTool(t.id)}
                      className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                        t.isDisabled
                          ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink)] hover:border-[var(--accent)]'
                          : 'border-[var(--border)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:border-[var(--signal)] hover:text-[var(--signal)]'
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
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2.5 pb-2">
            <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
              IMMUTABLE AUDIT LOG
            </span>
            <span className="text-[11px] text-[var(--ink-faint)]">
              Releases, IT approvals, and offboarding events
            </span>
          </div>
          <SectionAnchorRule accentWidth={64} />

          <div className="divide-y divide-[var(--border)]">
            {auditLog.map((entry) => (
              <div
                key={entry.id}
                className="py-3.5 flex flex-wrap items-baseline justify-between gap-3 text-[12px]"
              >
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CheckCircle2 size={13} className="shrink-0 text-[var(--ink-faint)]" />
                    <span className="font-medium text-[var(--ink)]">{entry.action}</span>
                    <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                      {entry.toolName}
                    </span>
                    <span className="text-[var(--ink-muted)]">by {entry.actor}</span>
                  </div>
                  <p className="pl-[21px] text-[12px] text-[var(--ink-muted)]">
                    {entry.detail}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-faint)] shrink-0">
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
