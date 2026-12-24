import React, { useMemo, useRef, useEffect, useState } from 'react';
import {
  ArrowRight,
  Ban,
  ChevronDown,
  EyeOff,
  LayoutGrid,
  Lock,
  Plus,
  Search,
} from 'lucide-react';
import { ChamferTile } from '../components/signature/ChamferTile';
import { SectionAnchorRule } from '../components/signature/SectionAnchorRule';
import { ToolIcon } from '../components/ToolIcon';
import {
  ARCHIVED_TOOLS,
  CATALOG_TOOLS,
  type CatalogTool,
  type ToolCategory,
} from '../data/tools';

export interface ToolCatalogViewProps {
  serifTitles: boolean;
  tools?: CatalogTool[];
  archivedTools?: CatalogTool[];
  initialTab?: 'all' | 'mine' | 'archived';
  forceEmpty?: boolean;
  hasPendingDraft?: boolean;
  onSelectTool?: (tool: CatalogTool) => void;
  onOpenDraftReview?: () => void;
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
  serifTitles,
  tools = CATALOG_TOOLS,
  archivedTools = ARCHIVED_TOOLS,
  initialTab = 'all',
  forceEmpty = false,
  hasPendingDraft = false,
  onSelectTool,
  onOpenDraftReview,
}) => {
  const [tab, setTab] = useState<'all' | 'mine' | 'archived'>(initialTab);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ToolCategory>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showNewToast, setShowNewToast] = useState(false);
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
          t.category.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
  }, [tab, query, category, sortOrder, forceEmpty, tools, discoverableTools, archivedTools]);

  const sectionLabel =
    tab === 'archived'
      ? 'ARCHIVED'
      : tab === 'mine'
        ? 'MY TOOLS'
        : 'ALL TOOLS';

  return (
    <div className="mx-auto w-full max-w-[1032px] px-6 sm:px-12 lg:px-16 pt-[54px] pb-10 flex flex-col gap-7">
      {/* Introduction */}
      <div className="flex flex-col gap-2.5">
        <p className="text-[12px] leading-[1.45] text-[var(--ink-muted)]">
          Workspace <span className="mx-1 text-[var(--ink-subtle)]">/</span> Tools
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ChamferTile tone="blue" size={36} cut={8} radius={5}>
              <LayoutGrid size={19} strokeWidth={1.75} />
            </ChamferTile>
            <h1
              className={`text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)] ${
                serifTitles ? 'font-heading-serif' : ''
              }`}
            >
              Tool catalog
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowNewToast(true);
              setTimeout(() => setShowNewToast(false), 2400);
            }}
            className="inline-flex items-center gap-[7px] rounded-[5px] bg-[var(--accent)] hover:bg-[var(--accent-hover)] px-3 py-[9px] text-[12px] font-medium text-white transition-colors cursor-pointer"
          >
            <Plus size={15} strokeWidth={2} />
            <span>New tool</span>
          </button>
        </div>

        <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
          Small tools for everyday work. Find what you need and get back to it.
        </p>

        {showNewToast && (
          <div className="mt-1 inline-flex flex-wrap items-center gap-2 self-start rounded-[5px] border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12px] text-[var(--ink-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>Push a Draft version via CLI/MCP (<span className="font-mono text-[11px]">th mcp</span>) to run the Gate.</span>
            {hasPendingDraft && onOpenDraftReview && (
              <button
                type="button"
                onClick={onOpenDraftReview}
                className="font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                Review waiting Draft →
              </button>
            )}
          </div>
        )}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2.5 rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-3 transition-colors focus-within:border-[var(--accent)]">
          <Search size={17} strokeWidth={1.75} className="shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools by name or description…"
            className="w-full bg-transparent text-[13px] leading-[1.45] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <kbd className="shrink-0 font-sans text-[11px] text-[var(--ink-faint)]">
            ⌘ K
          </kbd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* View tabs */}
          <div className="flex items-center gap-1">
            {(
              [
                ['all', 'All tools', discoverableTools.length],
                ['mine', 'My tools', null],
                ['archived', 'Archived', archivedTools.length],
              ] as const
            ).map(([id, label, count]) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-2 rounded-[4px] px-3 py-[7px] text-[12px] leading-[1.45] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-active)] font-medium text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--bg-sidebar)]'
                  }`}
                >
                  <span>{label}</span>
                  {count !== null && (
                    <span className="text-[11px] font-normal text-[var(--ink-muted)]">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Category & Sort selects */}
          <div className="flex items-center gap-2.5">
            <label className="relative inline-flex items-center rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] px-3 py-[8px] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--border-strong)] cursor-pointer">
              <ChevronDown size={14} className="mr-1.5 text-[var(--ink-muted)] pointer-events-none" />
              <select
                aria-label="Filter by category"
                value={category}
                onChange={(e) => setCategory(e.target.value as 'All' | ToolCategory)}
                className="appearance-none bg-transparent pr-1 text-[12px] font-medium text-[var(--ink)] focus:outline-none cursor-pointer"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All categories' : c}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'asc' ? 'desc' : 'asc'))}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--bg-canvas)] px-3 py-[8px] text-[12px] font-medium text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <ChevronDown
                size={14}
                className={`text-[var(--ink-muted)] transition-transform ${
                  sortOrder === 'desc' ? 'rotate-180' : ''
                }`}
              />
              <span>{sortOrder === 'asc' ? 'Name A–Z' : 'Name Z–A'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tool Listing */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2.5 pb-2">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-medium uppercase tracking-[1px] text-[var(--ink-muted)]">
              {sectionLabel}
            </span>
            <span className="text-[11px] text-[var(--ink-muted)]">
              {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
            </span>
          </div>
          <span className="text-[11px] text-[var(--ink-faint)]">
            Browse your workspace
          </span>
        </div>

        {/* Signature 45° section anchor rule */}
        <SectionAnchorRule accentWidth={64} />

        {filteredTools.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <ChamferTile tone="blue" size={40} cut={9}>
              <Search size={18} strokeWidth={1.7} />
            </ChamferTile>
            <p className="mt-4 text-[14px] font-medium text-[var(--ink)]">
              No tools match this view
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              Try clearing your search or switching category filters.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {filteredTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onSelectTool?.(tool)}
                className="group flex w-full items-center gap-[18px] py-[22px] text-left transition-colors hover:bg-[var(--bg-sidebar)]/50 px-2 -mx-2 rounded-[5px] cursor-pointer"
              >
                <ChamferTile tone={tool.tone} size={40} cut={9} radius={5}>
                  <ToolIcon kind={tool.icon} />
                </ChamferTile>

                <div className="min-w-0 flex-1 flex flex-col gap-[3px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate text-[14px] font-medium leading-[1.45] text-[var(--ink)]">
                      {tool.name}
                    </span>
                    {tool.isDisabled && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[var(--signal)]/15 px-1.5 py-0.5 text-[10px] font-medium text-[var(--signal)]">
                        <Ban size={10} />
                        <span>Disabled</span>
                      </span>
                    )}
                    {!tool.isDisabled && tool.requiresAccessRequest && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[var(--bg-badge)] px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
                        <Lock size={10} />
                        <span>Request access</span>
                      </span>
                    )}
                    {tab === 'mine' && tool.visibility === 'hidden' && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[var(--bg-badge)] px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
                        <EyeOff size={10} />
                        <span>Hidden</span>
                      </span>
                    )}
                  </div>
                  <span className="truncate text-[12px] leading-[1.45] text-[var(--ink-muted)]">
                    {tool.description}
                  </span>
                </div>

                <span className="hidden sm:inline-flex h-[26px] w-[90px] shrink-0 items-center justify-center rounded-[4px] bg-[var(--bg-badge)] text-[11px] text-[var(--ink-muted)]">
                  {tool.category}
                </span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="shrink-0 text-[var(--ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                />
              </button>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-4 text-[11px] text-[var(--ink-faint)]">
          <span>
            Showing {filteredTools.length === tools.length ? 'all ' : ''}
            {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'}
          </span>
          <span>A quieter way to get things done.</span>
        </div>
      </div>
    </div>
  );
};
