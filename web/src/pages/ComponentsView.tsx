import React from 'react';
import {
  Activity,
  Calculator,
  ClipboardCheck,
  FileText,
  Folder,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { ToolTile } from '../components/ToolTile';

export const ComponentsView: React.FC = () => {
  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 max-w-[65ch]">
        <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
          System components
        </h1>
        <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
          Tinted tool tiles, cobalt action buttons, and high-contrast semantic status pills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
          <h2 className="text-[15px] font-semibold text-[var(--ink)]">Tool icon tiles</h2>
          <div className="flex flex-wrap items-center gap-3">
            <ToolTile tone="blue"><Activity size={19} /></ToolTile>
            <ToolTile tone="sage"><Folder size={19} /></ToolTile>
            <ToolTile tone="sand"><ShieldCheck size={19} /></ToolTile>
            <ToolTile tone="mint"><ClipboardCheck size={19} /></ToolTile>
            <ToolTile tone="lavender"><FileText size={19} /></ToolTile>
            <ToolTile tone="blue"><Calculator size={19} /></ToolTile>
          </div>
          <p className="text-[13px] text-[var(--ink-muted)]">
            10px rounded department tiles with subtle 1px hue-matched borders.
          </p>
        </div>

        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
          <h2 className="text-[15px] font-semibold text-[var(--ink)]">
            Controls &amp; governance pills
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] px-3.5 py-2 text-[13px] font-semibold text-white"
            >
              <Plus size={14} />
              <span>Primary action</span>
            </button>
            <span className="rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--pass)]">
              4/4 passed
            </span>
            <span className="rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--signal)]">
              3 open
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
