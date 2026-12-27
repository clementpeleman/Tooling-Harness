import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Ban,
  EyeOff,
  Lock,
  Search,
  Users,
} from 'lucide-react';
import type { UserRole } from '../App';
import { ToolIcon } from '../components/ToolIcon';
import { ToolTile } from '../components/ToolTile';
import { DirectionAwareTabs } from '../components/ui/direction-aware-tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { TextureButton } from '../components/ui/texture-button';
import {
  ARCHIVED_TOOLS,
  CATALOG_TOOLS,
  type CatalogTool,
  type ToolCategory,
} from '../data/tools';

export interface ToolCatalogViewProps {
  role?: UserRole;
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
  role = 'colleague',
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

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (role === 'colleague' && tab !== 'all') {
      setTab('all');
    }
  }, [role, tab]);

  const discoverableTools = useMemo(
    () => tools.filter((t) => t.visibility !== 'hidden'),
    [tools]
  );

  const tabBaseTools = useMemo(() => {
    if (forceEmpty) return [];
    if (role === 'colleague') return discoverableTools;
    if (tab === 'archived') return archivedTools;
    if (tab === 'mine') return tools.filter((t) => t.isMine);
    return discoverableTools;
  }, [role, tab, forceEmpty, tools, discoverableTools, archivedTools]);

  const filteredTools = useMemo(() => {
    return tabBaseTools
      .filter((t) => (category === 'All' ? true : t.category === category))
      .filter((t) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.owner.toLowerCase().includes(q) ||
          t.accessLabel.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );
  }, [tabBaseTools, query, category, sortOrder]);

  const isFiltered = Boolean(query.trim()) || category !== 'All';

  const cleanAccessGroup = (accessLabel: string) =>
    accessLabel.replace(' · SSO group', '').replace(' (requestable)', '');

  return (
    <div className="view-settle mx-auto w-full max-w-[1140px] px-5 sm:px-8 lg:px-12 pt-7 pb-16 flex flex-col gap-5">
      {/* Page Header — pure employee directory focus */}
      <div className="flex flex-col gap-1 max-w-[58ch]">
        <h1 className="text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
          {tab === 'archived' ? 'Archived tools' : 'Tool catalog'}
        </h1>
        <p className="text-[14px] leading-[1.45] text-[var(--ink-muted)]">
          {role === 'colleague'
            ? 'Internal tools shared by colleagues for daily work. Open any tool directly in your browser with company SSO.'
            : 'Shared internal tools available to colleagues. Draft intake and security scope live under Drafts and Governance.'}
        </p>
      </div>

      {/* Role-scoped operational attention line (hidden for regular Colleagues) */}
      {role !== 'colleague' && (hasPendingDraft || openSignalCount > 0) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[var(--border)] py-2.5 text-[13px]">
          {hasPendingDraft && onOpenDraftReview && (
            <button
              type="button"
              onClick={onOpenDraftReview}
              className="inline-flex items-center gap-2 text-left text-[var(--ink)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] shrink-0" />
              <span>
                <strong className="font-semibold">1 draft waiting:</strong>{' '}
                Measurement File Checker (
                <code className="font-mono text-[12px] whitespace-nowrap">draft-042</code>)
              </span>
            </button>
          )}

          {openSignalCount > 0 && onOpenSignals && (
            <button
              type="button"
              onClick={onOpenSignals}
              className="inline-flex items-center gap-2 text-left text-[var(--ink)] hover:text-[var(--signal)] transition-colors cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--signal)] shrink-0" />
              <span className="tabular-nums">
                <strong className="font-semibold">{openSignalCount} open signals</strong>
              </span>
            </button>
          )}

          {role === 'it_admin' && onOpenRegister && (
            <button
              type="button"
              onClick={onOpenRegister}
              className="sm:ml-auto text-[12px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Open IT register
            </button>
          )}
        </div>
      )}

      {/* Filter & View Bar */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex flex-1 items-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 h-9 focus-within:border-[var(--accent)]">
            <Search size={15} className="mr-2.5 shrink-0 text-[var(--ink-faint)]" />
            <input
              type="search"
              aria-label="Filter tools by name, task, team, or owner"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by tool, task, team, or contact…"
              className="w-full bg-transparent text-[13px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as 'All' | ToolCategory)}
            >
              <SelectTrigger
                aria-label="Filter by department"
                className="h-9 min-w-[164px] rounded-[8px] border-[var(--border-strong)] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--ink)] shadow-none cursor-pointer"
              >
                <SelectValue placeholder="All departments" />
              </SelectTrigger>
              <SelectContent position="popper" align="end">
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c} className="text-[13px] cursor-pointer">
                    {c === 'All' ? 'All departments' : c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'asc' ? 'desc' : 'asc'))}
              className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUpDown size={13} className="text-[var(--ink-faint)]" />
              <span>{sortOrder === 'asc' ? 'A–Z' : 'Z–A'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {role !== 'colleague' ? (
            <DirectionAwareTabs
              layoutId="catalog-view-tabs"
              value={tab}
              onChange={setTab}
              tabs={[
                { id: 'all', label: 'Discoverable', count: discoverableTools.length },
                { id: 'mine', label: 'My tools', count: tools.filter((t) => t.isMine).length },
                { id: 'archived', label: 'Archived', count: archivedTools.length },
              ]}
            />
          ) : (
            <span className="text-[12px] font-medium text-[var(--ink-muted)]">
              Available for your workspace
            </span>
          )}

          <span className="text-[12px] text-[var(--ink-faint)] tabular-nums">
            {isFiltered
              ? `${filteredTools.length} of ${tabBaseTools.length} tools`
              : `${filteredTools.length} ${filteredTools.length === 1 ? 'tool' : 'tools'}`}
          </span>
        </div>
      </div>

      {/* Colleague-Centric Tool Directory Table (no IT connector/storage clutter) */}
      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        {filteredTools.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <ToolTile size={40}>
              <Search size={18} />
            </ToolTile>
            <h2 className="mt-4 text-[15px] font-semibold text-[var(--ink)]">
              No tools match your filter
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)] max-w-[44ch]">
              Clear the search query or switch departments to see all shared tools.
            </p>
            {isFiltered && (
              <TextureButton
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Clear filters
              </TextureButton>
            )}
          </div>
        ) : (
          <>
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1.25fr)_minmax(0,1fr)_104px] items-center gap-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[12px] font-semibold text-[var(--ink-muted)]">
              <span>Tool &amp; purpose</span>
              <span>Teams with access</span>
              <span>Contact (Owner)</span>
              <span className="text-right">Access</span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {filteredTools.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onSelectTool?.(tool)}
                  className="group grid w-full grid-cols-1 lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1.25fr)_minmax(0,1fr)_104px] items-start lg:items-center gap-3 lg:gap-4 px-5 py-4 text-left hover:bg-[var(--bg-subtle)]/70 transition-colors cursor-pointer"
                >
                  {/* Column 1: Tool & purpose */}
                  <div className="flex items-start gap-3.5 min-w-0">
                    <ToolTile
                      size={36}
                      className="group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent-ink)]"
                    >
                      <ToolIcon kind={tool.icon} size={17} />
                    </ToolTile>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-[14px] font-semibold text-[var(--ink)] group-hover:text-[var(--accent-ink)] transition-colors">
                          {tool.name}
                        </span>
                        <span className="text-[12px] text-[var(--ink-faint)]">
                          {tool.category}
                        </span>
                        {tab === 'mine' && tool.visibility === 'hidden' && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-faint)]">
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

                  {/* Column 2: Teams with access */}
                  <div className="flex items-center gap-1.5 pl-[50px] lg:pl-0 text-[12px] text-[var(--ink-muted)] min-w-0">
                    <Users size={13} className="shrink-0 text-[var(--ink-faint)]" />
                    <span className="truncate">{cleanAccessGroup(tool.accessLabel)}</span>
                  </div>

                  {/* Column 3: Contact / Owner */}
                  <div className="flex items-center justify-between gap-3 pl-[50px] lg:pl-0 text-[13px] w-full min-w-0">
                    <div className="min-w-0">
                      <span className="font-medium text-[var(--ink)]">
                        {tool.ownerMissing && role === 'colleague'
                          ? tool.backupOwner
                          : tool.owner}
                      </span>
                      {tool.ownerMissing && role !== 'colleague' && (
                        <span className="block text-[11px] font-medium text-[var(--signal)]">
                          Handover pending
                        </span>
                      )}
                    </div>

                    <div className="lg:hidden shrink-0">
                      {tool.isDisabled ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                          <Ban size={10} />
                          <span>Unavailable</span>
                        </span>
                      ) : tool.requiresAccessRequest ? (
                        <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--ink-muted)]">
                          <Lock size={11} />
                          <span>Request</span>
                        </span>
                      ) : (
                        <span className="text-[12px] font-semibold text-[var(--accent-ink)]">
                          Open
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Column 4: Access action / state (lg+) */}
                  <div className="hidden lg:flex items-center justify-end">
                    {tool.isDisabled ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--signal-border)] bg-[var(--signal-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--signal)]">
                        <Ban size={10} />
                        <span>Unavailable</span>
                      </span>
                    ) : tool.requiresAccessRequest ? (
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                        <Lock size={11} />
                        <span>Request</span>
                      </span>
                    ) : (
                      <span className="text-[12px] font-semibold text-[var(--ink-muted)] group-hover:text-[var(--accent-ink)] transition-colors">
                        Open
                      </span>
                    )}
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
