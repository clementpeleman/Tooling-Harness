import React from 'react';
import { Calculator, ClipboardCheck, FileText, Folder, LayoutGrid, Plus, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../components/signature/BrandMark';
import { ChamferTile } from '../components/signature/ChamferTile';
import { MeridianNavBar } from '../components/signature/MeridianNavBar';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';

export const ComponentsView: React.FC<{ serifTitles: boolean }> = ({ serifTitles }) => {
  return (
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-12 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-medium uppercase tracking-[1.2px] text-[var(--accent)]">
          SIGNATURE PRIMITIVES
        </span>
        <h1
          className={`text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
            serifTitles ? 'font-heading-serif' : ''
          }`}
        >
          Components
        </h1>
        <p className="text-[13px] text-[var(--ink-muted)]">
          Herbruikbare Variant A-componenten naast rustige standaard UI-controls.
        </p>
      </div>

      <SectionAnchorRule accentWidth={88} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-faint)]">
            CHAMFER TOOL TILES (40×40)
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <ChamferTile tone="blue" size={40}><LayoutGrid size={20} strokeWidth={1.7} /></ChamferTile>
            <ChamferTile tone="sage" size={40}><Folder size={20} strokeWidth={1.7} /></ChamferTile>
            <ChamferTile tone="sand" size={40}><ShieldCheck size={20} strokeWidth={1.7} /></ChamferTile>
            <ChamferTile tone="mint" size={40}><ClipboardCheck size={20} strokeWidth={1.7} /></ChamferTile>
            <ChamferTile tone="lavender" size={40}><FileText size={20} strokeWidth={1.7} /></ChamferTile>
            <ChamferTile tone="blue" size={40}><Calculator size={20} strokeWidth={1.7} /></ChamferTile>
          </div>
          <p className="text-[12px] text-[var(--ink-muted)]">
            Elke tegel draagt een strakke 45°-snede rechtsboven met een 1.25px toon-op-toon randlijn.
          </p>
        </div>

        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-col gap-4">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-faint)]">
            NAVIGATION &amp; STANDARD CONTROLS
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex w-44 items-center gap-2 rounded-[4px] bg-[var(--bg-active)] py-[7px] pl-3 pr-2.5 text-[12px] font-medium text-[var(--ink)]">
              <MeridianNavBar />
              <LayoutGrid size={14} />
              <span>Active nav item</span>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-[5px] bg-[var(--accent)] px-3 py-[8px] text-[12px] font-medium text-white"
            >
              <Plus size={14} />
              <span>Primary CTA</span>
            </button>
            <span className="inline-flex h-[26px] items-center rounded-[4px] bg-[var(--bg-badge)] px-3 text-[11px] text-[var(--ink-muted)]">
              Category badge
            </span>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <BrandMark size={24} />
            <span className="text-[12px] text-[var(--ink-muted)]">
              Exportable SVGs staan klaar in <code className="font-mono text-[11px] text-[var(--ink)]">public/assets/</code>.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
