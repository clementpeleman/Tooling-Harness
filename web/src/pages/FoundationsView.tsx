import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { BrandMark } from '../components/signature/BrandMark';
import { ChamferTile, type ChamferTone } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';

interface TokenItem {
  label: string;
  cssVar: string;
  lightHex: string;
  darkHex: string;
}

const COLOR_TOKENS: TokenItem[] = [
  { label: 'Canvas', cssVar: '--bg-canvas', lightHex: '#FCFCFD', darkHex: '#111317' },
  { label: 'Sidebar', cssVar: '--bg-sidebar', lightHex: '#F4F5F7', darkHex: '#17191F' },
  { label: 'Surface', cssVar: '--bg-surface', lightHex: '#FFFFFF', darkHex: '#1A1D24' },
  { label: 'Active Pill', cssVar: '--bg-active', lightHex: '#E9ECF1', darkHex: '#232730' },
  { label: 'Border', cssVar: '--border', lightHex: '#E4E7EC', darkHex: '#272B35' },
  { label: 'Ink', cssVar: '--ink', lightHex: '#14171F', darkHex: '#F2F4F8' },
  { label: 'Muted Ink', cssVar: '--ink-muted', lightHex: '#5A6270', darkHex: '#9098A8' },
  { label: 'Accent', cssVar: '--accent', lightHex: '#2563EB', darkHex: '#4F8FF0' },
  { label: 'Signal', cssVar: '--signal', lightHex: '#C25E28', darkHex: '#E08B55' },
];

const SAMPLE_TONES: ChamferTone[] = ['sage', 'sand', 'mint', 'blue', 'lavender'];

export const FoundationsView: React.FC<{
  serifTitles: boolean;
  darkMode: boolean;
}> = ({ serifTitles, darkMode }) => {
  const [copiedVar, setCopiedVar] = useState<string | null>(null);

  const handleCopy = (hex: string, key: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedVar(key);
    setTimeout(() => setCopiedVar(null), 1100);
  };

  return (
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-12 flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-medium uppercase tracking-[1.2px] text-[var(--accent)]">
            VARIANT A · CRISP ALABASTER
          </span>
          <h1
            className={`text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
              serifTitles ? 'font-heading-serif' : ''
            }`}
          >
            De Index-snede — 45° afschuining + parallelle richtlijn
          </h1>
        </div>

        <span className="rounded-[4px] bg-[var(--bg-active)] px-3 py-1.5 text-[11px] text-[var(--ink-muted)]">
          Naam-onafhankelijk motief · max. 3 plekken in UI
        </span>
      </div>

      <SectionAnchorRule accentWidth={128} accentColor="var(--ink)" />

      {/* 3-Column Brand Signature Showcase (mirrors Figma 16:2) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Col 1: Mark & Wordmark */}
        <section className="flex flex-col gap-5 rounded-[6px] border border-[var(--border)] bg-[var(--bg-sidebar)] p-6">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-faint)]">
            01 · BEELDMERK &amp; WOORDMERK
          </span>

          <div className="flex items-center gap-4">
            <BrandMark size={52} />
            <BrandMark size={30} />
            <BrandMark size={16} />
            <div className="rounded-[5px] bg-[#14171F] px-3 py-2.5">
              <BrandMark size={26} variant="light" />
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] p-4">
            <div className="flex items-center gap-2.5">
              <BrandMark size={22} />
              <span className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Meridian Ops
              </span>
            </div>
            <p className="text-[11px] leading-[1.45] text-[var(--ink-muted)]">
              Geen letter &lsquo;M&rsquo; nodig — werkt even sterk met elke toekomstige merknaam.
            </p>
          </div>

          <p className="text-[12px] leading-[1.45] text-[var(--ink-muted)]">
            De hoeksnede en de meridiaan-verspringing delen exact dezelfde 45°-geometrie.
          </p>
        </section>

        {/* Col 2: Product Touchpoints */}
        <section className="flex flex-col gap-4 rounded-[6px] border border-[var(--border)] bg-[var(--bg-sidebar)] p-6">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-faint)]">
            02 · TERUGKOMEND IN PRODUCT (3 PLEKKEN)
          </span>

          <div className="flex items-center gap-2.5">
            {SAMPLE_TONES.map((tone) => (
              <ChamferTile key={tone} tone={tone} size={36} cut={8} />
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-[12px] font-medium text-[var(--ink)]">1. Merkicoon</h3>
              <p className="text-[11px] leading-[1.45] text-[var(--ink-muted)]">
                Vervangt het standaard M-blokje linksboven.
              </p>
            </div>
            <div>
              <h3 className="text-[12px] font-medium text-[var(--ink)]">
                2. Actieve nav &amp; sectiekop
              </h3>
              <p className="text-[11px] leading-[1.45] text-[var(--ink-muted)]">
                2.5px afgeschuinde lijn bij actief item + 45°-anker onder ALL TOOLS.
              </p>
            </div>
            <div>
              <h3 className="text-[12px] font-medium text-[var(--ink)]">
                3. Alleen de tool-tegels
              </h3>
              <p className="text-[11px] leading-[1.45] text-[var(--ink-muted)]">
                45°-hoeksnede met fijne randlijn. Inputs, buttons en filters blijven rustig standaard.
              </p>
            </div>
          </div>
        </section>

        {/* Col 3: Brand Extension (Dark Slide Preview) */}
        <section className="flex flex-col gap-3.5 rounded-[6px] border border-[var(--border)] bg-[var(--bg-sidebar)] p-6">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-faint)]">
            03 · IN BRANDING (SLIDE / SITE / SOCIAL)
          </span>

          <div className="relative h-[206px] w-full overflow-hidden">
            <svg
              viewBox="0 0 338 212"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 6 0 H 294 L 338 44 V 206 Q 338 212 332 212 H 6 Q 0 212 0 206 V 6 Q 0 0 6 0 Z"
                fill="#14171F"
              />
              <path d="M 294 0.5 L 337.5 44" stroke="#4F8FF0" strokeWidth="1.6" />
              <path
                d="M 24 0 V 62 L 42 80 V 212"
                stroke="#FCFCFD"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <path
                d="M 24 148 H 314"
                stroke="#FCFCFD"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 flex h-full flex-col justify-between p-5 pl-10">
              <BrandMark size={20} variant="light" />
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[1.1px] text-[#9AA2B1]">
                  SMALL TOOLS FOR EVERYDAY WORK
                </p>
                <p className="mt-1.5 text-[19px] font-semibold leading-[1.2] text-[#FCFCFD]">
                  A quieter way to
                  <br />
                  get things done.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-[9px] uppercase tracking-[0.9px] text-[#858E9E]">
                  MERIDIAN OPS · TOOLING HARNESS
                </span>
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path
                    d="M 3 0 H 21 L 28 7 V 25 Q 28 28 25 28 H 3 Q 0 28 0 25 V 3 Q 0 0 3 0 Z"
                    fill="#2563EB"
                  />
                  <path d="M 21 0.6 L 27.4 7" stroke="#82B4F8" strokeWidth="1.3" />
                </svg>
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-[1.45] text-[var(--ink-muted)]">
            De 45°-snede kadert slides, visuals en productkaarten direct herkenbaar in.
          </p>
        </section>
      </div>

      {/* Color Tokens Grid */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
            COLOR TOKENS · {darkMode ? 'GRAPHITE DARK' : 'CRISP ALABASTER'}
          </span>
          <span className="text-[11px] text-[var(--ink-faint)]">
            Klik om hex-waarde te kopiëren
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {COLOR_TOKENS.map((t) => {
            const hex = darkMode ? t.darkHex : t.lightHex;
            const isCopied = copiedVar === t.cssVar;
            return (
              <button
                key={t.cssVar}
                type="button"
                onClick={() => handleCopy(hex, t.cssVar)}
                className="flex items-center gap-2.5 rounded-[5px] border border-[var(--border)] bg-[var(--bg-surface)] p-2.5 text-left hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <span
                  className="h-7 w-7 shrink-0 rounded-[4px] border border-black/10"
                  style={{ backgroundColor: hex }}
                />
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-medium text-[var(--ink)]">
                    {t.label}
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    {isCopied ? (
                      <>
                        <Check size={11} className="text-[var(--accent)]" />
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
    </div>
  );
};
