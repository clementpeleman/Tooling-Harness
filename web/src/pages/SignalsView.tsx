import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { DirectionAwareTabs } from '../components/ui/direction-aware-tabs';
import { TextureButton } from '../components/ui/texture-button';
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
  const [lastChange, setLastChange] = useState<string | null>(null);

  const openSignals = signals.filter((s) => s.status === 'open');
  const resolvedSignals = signals.filter((s) => s.status === 'resolved');
  const visible = tab === 'open' ? openSignals : resolvedSignals;

  const renderSeverityMeta = (kind: PlatformSignal['kind']) => {
    switch (kind) {
      case 'missing_owner':
        return {
          icon: <UserX size={16} className="shrink-0 text-[var(--signal)]" />,
          badge: 'Action required · SCIM',
          badgeClass:
            'border-[var(--signal-border)] bg-[var(--signal-soft)] text-[var(--signal)]',
          rowTint: 'bg-[var(--signal-soft)]/25',
        };
      case 'user_problem':
        return {
          icon: <AlertCircle size={16} className="shrink-0 text-[var(--signal)]" />,
          badge: 'User problem',
          badgeClass:
            'border-[var(--signal-border)] bg-[var(--signal-soft)] text-[var(--signal)]',
          rowTint: '',
        };
      case 'gate_advisory':
        return {
          icon: <AlertTriangle size={16} className="shrink-0 text-[var(--warn)]" />,
          badge: 'Advisory',
          badgeClass:
            'border-[var(--warn-border)] bg-[var(--warn-soft)] text-[var(--warn)]',
          rowTint: '',
        };
    }
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-12 pt-7 pb-16 flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div className="flex flex-col gap-1 max-w-[58ch]">
          <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
            Signals
          </h1>
          <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
            Maintenance queue across shared tools: SCIM owner changes, colleague problem reports, and Gate advisories.
          </p>
        </div>

        <DirectionAwareTabs
          layoutId="signals-view-tabs"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'open', label: 'Open', count: openSignals.length, tone: 'signal' },
            { id: 'resolved', label: 'Resolved', count: resolvedSignals.length },
          ]}
        />
      </div>

      {/* Explicit state-change feedback when an action resolves a signal */}
      {lastChange && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--pass-border)] bg-[var(--pass-soft)]/70 px-4 py-2.5 text-[13px] text-[var(--ink)]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 size={14} className="shrink-0 text-[var(--pass)]" />
            <span>{lastChange}</span>
          </span>
          <button
            type="button"
            onClick={() => setLastChange(null)}
            className="text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Signals Queue */}
      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <CheckCircle2 size={24} className="text-[var(--pass)]" />
            <h2 className="mt-3 text-[15px] font-semibold text-[var(--ink)]">
              {tab === 'open' ? 'Zero open signals' : 'No resolved signals yet'}
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)] max-w-[46ch]">
              {tab === 'open'
                ? 'Every shared tool has an active owner in company SSO and no unresolved colleague reports.'
                : 'Resolved signals stay logged here for operational continuity.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {visible.map((sig) => {
              const meta = renderSeverityMeta(sig.kind);
              return (
                <div
                  key={sig.id}
                  className={`px-5 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${meta.rowTint}`}
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div className="mt-0.5">{meta.icon}</div>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold text-[var(--ink)]">
                          {sig.title}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                        >
                          {meta.badge}
                        </span>
                      </div>
                      <p className="text-[13px] leading-[1.5] text-[var(--ink-muted)] max-w-[66ch]">
                        {sig.detail}
                      </p>
                      <div className="text-[12px] text-[var(--ink-faint)]">
                        <span className="font-medium text-[var(--ink-muted)]">
                          {sig.toolName}
                        </span>
                        <span> · {sig.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pl-[30px] lg:pl-0 shrink-0">
                    {sig.status === 'open' && sig.kind === 'missing_owner' && (
                      <TextureButton
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          onHandoverOwner(sig.id, sig.toolId);
                          setLastChange(
                            `Backup owner assigned to ${sig.toolName}. Handover recorded in Audit log.`
                          );
                        }}
                      >
                        <UserCheck size={13} />
                        <span>Assign backup owner</span>
                      </TextureButton>
                    )}
                    {sig.status === 'open' && sig.kind !== 'missing_owner' && (
                      <TextureButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          onResolveSignal(sig.id);
                          setLastChange(`Marked "${sig.title}" resolved.`);
                        }}
                      >
                        <span>Mark resolved</span>
                      </TextureButton>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenTool(sig.toolId)}
                      className="rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Open tool
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
