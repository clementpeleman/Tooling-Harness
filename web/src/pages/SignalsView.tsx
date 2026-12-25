import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  UserCheck,
  UserX,
} from 'lucide-react';
import type { PlatformSignal } from '../data/tools';

export interface SignalsViewProps {
  signals: PlatformSignal[];
  onOpenTool: (toolId: string) => void;
  onResolveSignal: (signalId: string) => void;
  onHandoverOwner: (signalId: string, toolId: string) => void;
}

export const SignalsView: React.FC<SignalsViewProps> = ({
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
        return <UserX size={17} className="shrink-0 text-[var(--signal)]" />;
      case 'user_problem':
        return <AlertCircle size={17} className="shrink-0 text-[var(--signal)]" />;
      case 'gate_advisory':
        return <AlertTriangle size={17} className="shrink-0 text-[var(--warn)]" />;
    }
  };

  const kindLabel = (kind: PlatformSignal['kind']) => {
    switch (kind) {
      case 'missing_owner':
        return 'SCIM ownership';
      case 'user_problem':
        return 'User problem';
      case 'gate_advisory':
        return 'Gate check';
    }
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 max-w-[65ch]">
        <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
          Signals
        </h1>
        <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
          Maintenance attention across shared tools: user-reported problems, check advisories, and SCIM-deactivated owners.
        </p>
      </div>

      <div className="inline-flex self-start items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1">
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

      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <CheckCircle2 size={24} className="text-[var(--pass)]" />
            <h2 className="mt-3 text-[15px] font-semibold text-[var(--ink)]">
              {tab === 'open' ? 'All clear: zero open signals' : 'No resolved signals yet'}
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)] max-w-[46ch]">
              {tab === 'open'
                ? 'Every shared tool has an active owner in company SSO and no unresolved colleague reports.'
                : 'Resolved signals stay logged here for operational continuity.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {visible.map((sig) => (
              <div
                key={sig.id}
                className="px-5 py-4.5 flex flex-wrap items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="mt-0.5">{renderIcon(sig.kind)}</div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold text-[var(--ink)]">
                        {sig.title}
                      </span>
                      <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                        {sig.toolName}
                      </span>
                      <span className="text-[12px] text-[var(--ink-faint)]">
                        {kindLabel(sig.kind)} · {sig.createdAt}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--ink-muted)] max-w-[68ch]">
                      {sig.detail}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {sig.status === 'open' && sig.kind === 'missing_owner' && (
                    <button
                      type="button"
                      onClick={() => onHandoverOwner(sig.id, sig.toolId)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <UserCheck size={13} />
                      <span>Assign backup owner</span>
                    </button>
                  )}
                  {sig.status === 'open' && sig.kind !== 'missing_owner' && (
                    <button
                      type="button"
                      onClick={() => onResolveSignal(sig.id)}
                      className="rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] px-3 py-1.5 text-[12px] font-semibold text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Mark resolved
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenTool(sig.toolId)}
                    className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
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
