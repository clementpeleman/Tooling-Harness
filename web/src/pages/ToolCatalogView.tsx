import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Ban,
  ChevronDown,
  Database,
  EyeOff,
  GlobeLock,
  Lock,
  Plus,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { ToolIcon } from '../components/ToolIcon';
import { ToolTile } from '../components/ToolTile';
import {
  ARCHIVED_TOOLS,
  CATALOG_TOOLS,
  type CatalogTool,
  type ToolCategory,
} from '../data/tools';

export interface ToolCatalogViewProps {
  tools?: CatalogTool[];
  archivedTools?: CatalogTool[];
  initialTab?: 'all' | 'mine' | 'archived';
  forceEmpty?: boolean;
  hasPendingDraft?: boolean;
  openSignalCount?: number;
  onSelectTool?: (tool: CatalogTool) => void;
  onOpenDraftReview?: () => void;
  onOpenRegister?: () => void;
  onOpenSignals?: () => void;
}

const CATEGORIES: Array<'All' | ToolCategory> = [
  'All',
  'Operations',
  'Legal',
  'People',
  'Finance',
  'Sales',
];

export const ToolCatalogView: React.FC<ToolCatalogViewProps> = ({
  tools = CATALOG_TOOLS,
  archivedTools = ARCHIVED_TOOLS,
  initialTab = 'all',
  forceEmpty = false,
  hasPendingDraft = false,
  openSignalCount = 0,
  onSelectTool,
  onOpenDraftReview,
  onOpenRegister,
  onOpenSignals,
}) => {
  const [tab, setTab] = useState<'all' | 'mine' | 'archived'>(initialTab);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ToolCategory>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showNewNote, setShowNewNote] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const discoverableTools = useMemo(
    () => tools.filter((t) => t.visibility !== 'hidden'),
    [tools]
  );

  const isolatedCount = useMemo(
    () => tools.filter((t) => t.egressSummary.toLowerCase().startsWith('isolated')).length,
    [tools]
  );
  const proxyCount = Math.max(0, tools.length - isolatedCount);

  const filteredTools = useMemo(() => {
    if (forceEmpty) return [];
    const base =
      tab === 'archived'
        ? archivedTools
        : tab === 'mine'
          ? tools.filter((t) => t.isMine)
          : discoverableTools;

    return base
      .filter((t) => (category === 'All' ? true : t.category === category))
      .filter((t) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.owner.toLowerCase().includes(q) ||
          t.egressSummary.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
  }, [tab, query, category, sortOrder, forceEmpty, tools, discoverableTools, archivedTools]);

  return (
    <div className="view-settle mx-auto w-full max-w-[1100px] px-5 sm:px-9 lg:px-12 pt-8 pb-14 flex flex-col gap-6">
      {/* Page Title & Primary Action */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-[65ch]">
          <h1 className="text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink)]">
            {tab === 'archived' ? 'Archived tools' : 'Tool catalog'}
          </h1>
          <p className="text-[14px] leading-[1.5] text-[var(--ink-muted)]">
            Governed internal web tools behind company SSO. Built in any coding agent, checked by the Gate, and released deliberately by humans.
          </p>
        </div>

        <button
          id="new-tool-cta"
          type="button"
          onClick={() => setShowNewNote((v) => !v)}
          className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus size={15} strokeWidth={2.2} />
          <span>New tool</span>
        </button>
      </div>

      {showNewNote && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-[13px] text-[var(--ink)]">
          <span>
            Push a Draft version from Claude Code, Cursor, or Git via{' '}
            <code className="font-mono text-[12px] font-medium">th mcp</code> to run the automated Gate.
          </span>
          {hasPendingDraft && onOpenDraftReview && (
            <button
              type="button"
              onClick={onOpenDraftReview}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-ink)] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>Review waiting Draft (draft-042)</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      )}

      {/* Signature Move: Interactive Governance Posture Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)] overflow-hidden">
        <button
          type="button"
          onClick={onOpenDraftReview}
          className="flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        >
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[var(--ink-muted)]">
              Draft clearance queue
            </div>
            <div className="mt-0.5 truncate text-[14px] font-semibold text-[var(--ink)]">
              {hasPendingDraft ? 'Measurement File Checker' : 'All drafts cleared'}
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
              hasPendingDraft
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                : 'border-[var(--pass-border)] bg-[var(--pass-soft)] text-[var(--pass)]'
            }`}
          >
            {hasPendingDraft ? 'draft-042' : '0 waiting'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenRegister}
          className="flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        >
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[var(--ink-muted)]">
              Network &amp; secretless posture
            </div>
            <div className="mt-0.5 text-[14px] font-semibold text-[var(--ink)] tabular-nums">
              {proxyCount} proxy · {isolatedCount} isolated
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--pass)]">
            0 .env keys
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSignals}
          className="flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
        >
          <div className="min-w-0">
            <div className="text-[12px] font-medium text-[var(--ink-muted)]">
              Continuity &amp; Signals
            </div>
            <div className="mt-0.5 truncate text-[14px] font-semibold text-[var(--ink)]">
              {openSignalCount > 0 ? 'SCIM owner & user reports' : 'Every tool healthy'}
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
              openSignalCount > 0
                ? 'border-[var(--signal-border)] bg-[var(--signal-soft)] text-[var(--signal)]'
                : 'border-[var(--pass-border)] bg-[var(--pass-soft)] text-[var(--pass)]'
            }`}
          >
            {openSignalCount} open
          </span>
        </button>
      </div>

      {/* Search, View Tabs & Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex flex-1 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 focus-within:border-[var(--accent)]">
            <Search size={16} className="mr-2.5 shrink-0 text-[var(--ink-faint)]" />
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Search tools, owners, or connectors"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, owners, or connectors..."
              className="w-full bg-transparent text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
            />
            <kbd className="hidden sm:inline-block shrink-0 rounded-[4px] border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-faint)]">
              ⌘K
            </kbd>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative inline-flex items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5">
              <select
                aria-label="Filter by department category"
                value={category}
                onChange={(e) => setCategory(e.target.value as 'All' | ToolCategory)}
                className="appearance-none bg-transparent pr-5 text-[13px] font-medium text-[var(--ink)] focus:outline-none cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All departments' : c}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2.5 text-[var(--ink-faint)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'asc' ? 'desc' : 'asc'))}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{sortOrder === 'asc' ? 'A to Z' : 'Z to A'}</span>
              <ChevronDown
                size={14}
                className={`text-[var(--ink-faint)] transition-transform ${
                  sortOrder === 'desc' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-surface)] p-1">
            {(
              [
                ['all', 'Discoverable', discoverableTools.length],
                ['mine', 'My tools', tools.filter((t) => t.isMine).length],
                ['archived', 'Archived', archivedTools.length],
              ] as const
            ).map(([id, label, count]) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 rounded-[6px] px-3 py-1.5 text-[12px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[var(--bg-active)] font-semibold text-[var(--ink)]'
                      : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-[11px] text-[var(--ink-faint)] tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-[12px] text-[var(--ink-faint)] tabular-nums">
            Showing {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
          </span>
        </div>
      </div>

      {/* Aligned Tool Directory Table */}
      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        {filteredTools.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <ToolTile tone="blue" size={42}>
              <Search size={19} />
            </ToolTile>
            <h2 className="mt-4 text-[15px] font-semibold text-[var(--ink)]">
              No tools match your current filter
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)] max-w-[44ch]">
              Clear the search query or switch departments to browse shared company tools.
            </p>
            {(query || category !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-[12px] font-semibold text-[var(--ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="hidden lg:grid lg:grid-cols-[2.2fr_1.45fr_1fr_116px] items-center gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
              <span>Tool &amp; purpose</span>
              <span>Connector &amp; storage scope</span>
              <span>Tool owner</span>
              <span className="text-right">Version</span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {filteredTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onSelectTool?.(tool)}
                  className="group grid w-full grid-cols-1 lg:grid-cols-[2.2fr_1.45fr_1fr_116px] items-start lg:items-center gap-3 lg:gap-4 px-5 py-4 text-left hover:bg-[var(--bg-subtle)]/75 transition-colors cursor-pointer"
                >
                  {/* Column 1: Tool identity */}
                  <div className="flex items-start gap-3.5 min-w-0">
                    <ToolTile tone={tool.tone} size={38}>
                      <ToolIcon kind={tool.icon} size={18} />
                    </ToolTile>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-semibold text-[var(--ink)] group-hover:text-[var(--accent-ink)] transition-colors">
                          {tool.name}
                        </span>
                        <span className="rounded-[6px] bg-[var(--bg-badge)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                          {tool.category}
                        </span>
                        {tool.isDisabled && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                            <Ban size={10} />
                            <span>Disabled</span>
                          </span>
                        )}
                        {!tool.isDisabled && tool.requiresAccessRequest && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                            <Lock size={10} />
                            <span>Request access</span>
                          </span>
                        )}
                        {tab === 'mine' && tool.visibility === 'hidden' && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                            <EyeOff size={10} />
                            <span>Hidden</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[13px] leading-[1.45] text-[var(--ink-muted)]">
                        {tool.description}
                      </p>
                    </div>
                  </div>

                  {/* Column 2: Scope badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pl-[52px] lg:pl-0">
                    <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                      <GlobeLock size={11} className="shrink-0 text-[var(--ink-faint)]" />
                      <span>{tool.egressSummary}</span>
                    </span>
                    {tool.persistentStorage && (
                      <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                        <Database size={11} className="shrink-0 text-[var(--ink-faint)]" />
                        <span>/data</span>
                      </span>
                    )}
                  </div>

                  {/* Column 3: Owner (paired with version + chevron below lg) */}
                  <div className="flex items-center justify-between gap-3 pl-[52px] lg:pl-0 text-[13px] w-full">
                    <div>
                      <span
                        className={
                          tool.ownerMissing
                            ? 'font-semibold text-[var(--signal)]'
                            : 'font-medium text-[var(--ink)]'
                        }
                      >
                        {tool.owner}
                      </span>
                      {tool.ownerMissing && (
                        <span className="block text-[11px] text-[var(--signal)]">
                          SCIM inactive
                        </span>
                      )}
                    </div>

                    <div className="flex lg:hidden items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--pass)]">
                        <ShieldCheck size={11} />
                        <span>{tool.version}</span>
                      </span>
                      <ArrowRight
                        size={15}
                        className="shrink-0 text-[var(--ink-faint)] group-hover:text-[var(--accent-ink)]"
                      />
                    </div>
                  </div>

                  {/* Column 4: Gate + Version + Arrow (lg+) */}
                  <div className="hidden lg:flex items-center justify-end gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--pass-border)] bg-[var(--pass-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--pass)]">
                      <ShieldCheck size={11} />
                      <span>{tool.version}</span>
                    </span>
                    <ArrowRight
                      size={15}
                      className="shrink-0 text-[var(--ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-ink)]"
                    />
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
