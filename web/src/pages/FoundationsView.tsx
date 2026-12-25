import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { BrandMark } from '../components/signature/BrandMark';

interface TokenItem {
  label: string;
  cssVar: string;
  lightHex: string;
  darkHex: string;
}

const COLOR_TOKENS: TokenItem[] = [
  { label: 'Cobalt Spine', cssVar: '--spine-bg', lightHex: '#0C1526', darkHex: '#070D18' },
  { label: 'Spine Active', cssVar: '--spine-active', lightHex: '#1B2D4F', darkHex: '#172542' },
  { label: 'Canvas', cssVar: '--bg-canvas', lightHex: '#F4F7FB', darkHex: '#0C1322' },
  { label: 'Surface', cssVar: '--bg-surface', lightHex: '#FFFFFF', darkHex: '#121B2E' },
  { label: 'Border', cssVar: '--border', lightHex: '#D8E1EF', darkHex: '#233252' },
  { label: 'Primary Ink', cssVar: '--ink', lightHex: '#0F172A', darkHex: '#EEF3FC' },
  { label: 'Muted Ink', cssVar: '--ink-muted', lightHex: '#42526B', darkHex: '#B4C3DE' },
  { label: 'Cobalt Accent', cssVar: '--accent', lightHex: '#1D4ED8', darkHex: '#2563EB' },
  { label: 'Gate Pass', cssVar: '--pass', lightHex: '#0F766E', darkHex: '#2DD4BF' },
  { label: 'Signal', cssVar: '--signal', lightHex: '#B9380C', darkHex: '#FB923C' },
];

export const FoundationsView: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const [copiedVar, setCopiedVar] = useState<string | null>(null);

  const handleCopy = (hex: string, key: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedVar(key);
    setTimeout(() => setCopiedVar(null), 1100);
  };

  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 max-w-[65ch]">
        <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
          Cobalt Spine foundations
        </h1>
        <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
          Midnight-cobalt navigation spine paired with a bright operational surface, self-hosted Public Sans and JetBrains Mono, and semantic governance state tokens.
        </p>
      </div>

      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandMark size={32} variant="surface" />
          <div>
            <h2 className="text-[15px] font-semibold text-[var(--ink)]">
              Tooling Harness mark &amp; typography
            </h2>
            <p className="text-[13px] text-[var(--ink-muted)]">
              Public Sans (UI &amp; headings) + JetBrains Mono (git refs, versions, files, tabular metrics).
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-[12px] font-medium text-[var(--ink-muted)] tabular-nums">
          12px panels · 8px controls
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {COLOR_TOKENS.map((t) => {
          const hex = darkMode ? t.darkHex : t.lightHex;
          const isCopied = copiedVar === t.cssVar;
          return (
            <button
              key={t.cssVar}
              type="button"
              onClick={() => handleCopy(hex, t.cssVar)}
              className="flex items-center gap-2.5 rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-left hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <span
                className="h-8 w-8 shrink-0 rounded-[8px] border border-black/10"
                style={{ backgroundColor: hex }}
              />
              <div className="min-w-0">
                <div className="truncate text-[12px] font-semibold text-[var(--ink)]">
                  {t.label}
                </div>
                <div className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  {isCopied ? (
                    <>
                      <Check size={11} className="text-[var(--accent-ink)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>{hex}</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
