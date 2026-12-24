import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { ChamferTile } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';
import type { PlatformSignal } from '../data/tools';

export interface SignalsViewProps {
  serifTitles: boolean;
  signals: PlatformSignal[];
  onOpenTool: (toolId: string) => void;
  onResolveSignal: (signalId: string) => void;
  onHandoverOwner: (signalId: string, toolId: string) => void;
}

export const SignalsView: React.FC<SignalsViewProps> = ({
  serifTitles,
  signals,
  onOpenTool,
  onResolveSignal,
  onHandoverOwner,
}) => {
  const [tab, setTab] = useState<'open' | 'resolved'>('open');

  const openSignals = signals.filter((s) => s.status === 'open');
  const resolvedSignals = signals.filter((s) => s.status === 'resolved');
  const visible = tab === 'open' ? openSignals : resolvedSignals;

  const renderIcon = (kind: PlatformSignal['kind']) => {
    switch (kind) {
      case 'missing_owner':
        return <UserX size={16} className="shrink-0 text-[var(--signal)]" />;
      case 'user_problem':
        return <AlertCircle size={16} className="shrink-0 text-[var(--signal)]" />;
      case 'gate_advisory':
        return <AlertTriangle size={16} className="shrink-0 text-[var(--tile-sand-ink)]" />;
    }
  };

  const kindLabel = (kind: PlatformSignal['kind']) => {
    switch (kind) {
      case 'missing_owner':
        return 'Ownership';
      case 'user_problem':
        return 'User problem';
      case 'gate_advisory':
        return 'Gate check';
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-14 flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-col gap-2.5">
        <p className="text-[12px] leading-[1.45] text-[var(--ink-muted)]">
          Workspace <span className="mx-1 text-[var(--ink-subtle)]">/</span> Signals
        </p>

        <div className="flex items-center gap-3">
          <ChamferTile tone="sand" size={36} cut={8} radius={5}>
            <Bell size={19} strokeWidth={1.75} />
          </ChamferTile>
          <h1
            className={`text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
              serifTitles ? 'font-heading-serif' : ''
            }`}
          >
            Signals
          </h1>
        </div>

        <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
          Maintenance attention across shared tools—user-reported problems, check warnings, and missing owners.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1">
        {(
          [
            ['open', 'Open', openSignals.length],
            ['resolved', 'Resolved', resolvedSignals.length],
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

      {/* Signals list */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2.5 pb-2">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
              {tab === 'open' ? 'OPEN SIGNALS' : 'RESOLVED SIGNALS'}
            </span>
            <span className="text-[11px] text-[var(--ink-muted)]">
              {visible.length} {visible.length === 1 ? 'signal' : 'signals'}
            </span>
          </div>
          <span className="text-[11px] text-[var(--ink-faint)]">
            Keeps shared tools healthy without a tool graveyard
          </span>
        </div>
        <SectionAnchorRule accentWidth={64} />

        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <CheckCircle2 size={22} className="text-[var(--tile-sage-ink)]" />
            <p className="mt-3 text-[14px] font-medium text-[var(--ink)]">
              {tab === 'open' ? 'All clear — no open signals' : 'No resolved signals yet'}
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              {tab === 'open'
                ? 'Every shared tool has an active owner and no unresolved user problems.'
                : 'Resolved signals appear here for continuity.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {visible.map((sig) => (
              <div
                key={sig.id}
                className="py-5 flex flex-wrap items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="mt-0.5">{renderIcon(sig.kind)}</div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-medium text-[var(--ink)]">
                        {sig.title}
                      </span>
                      <span className="rounded-[4px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]">
                        {sig.toolName}
                      </span>
                      <span className="text-[11px] text-[var(--ink-faint)]">
                        · {kindLabel(sig.kind)} · {sig.createdAt}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--ink-muted)]">{sig.detail}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {sig.status === 'open' && sig.kind === 'missing_owner' && (
                    <button
                      type="button"
                      onClick={() => onHandoverOwner(sig.id, sig.toolId)}
                      className="inline-flex items-center gap-1.5 rounded-[5px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-3 py-1.5 text-[12px] font-medium text-white transition-colors cursor-pointer"
                    >
                      <UserCheck size={13} />
                      <span>Assign backup owner</span>
                    </button>
                  )}
                  {sig.status === 'open' && sig.kind !== 'missing_owner' && (
                    <button
                      type="button"
                      onClick={() => onResolveSignal(sig.id)}
                      className="rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      Mark resolved
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenTool(sig.toolId)}
                    className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] px-3 py-1.5 text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                  >
                    <span>Open tool</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
