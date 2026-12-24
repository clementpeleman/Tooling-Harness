import React, { useEffect, useState } from 'react';
import {
  Archive,
  Bell,
  Box,
  ChevronDown,
  ClipboardList,
  FileText,
  LayoutGrid,
  Moon,
  RotateCcw,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { BrandMark } from './components/signature/BrandMark';
import { MeridianNavBar } from './components/signature/MeridianNavBar';
import {
  ARCHIVED_TOOLS,
  CATALOG_TOOLS,
  INITIAL_AUDIT_LOG,
  INITIAL_SIGNALS,
  INITIAL_SUGGESTIONS,
  MEASUREMENT_TOOL_TEMPLATE,
  type AuditLogEntry,
  type CatalogTool,
  type PlatformSignal,
  type ToolSuggestion,
} from './data/tools';
import { ComponentsView } from './pages/ComponentsView';
import { DraftReviewView } from './pages/DraftReviewView';
import { FoundationsView } from './pages/FoundationsView';
import { SignalsView } from './pages/SignalsView';
import { ToolCatalogView } from './pages/ToolCatalogView';
import { ToolPageView } from './pages/ToolPageView';
import { ToolRegisterView } from './pages/ToolRegisterView';

type NavPage =
  | 'foundations'
  | 'components'
  | 'catalog'
  | 'tool'
  | 'draft'
  | 'register'
  | 'signals'
  | 'archived'
  | 'empty';

const PAGE_LABELS: Record<NavPage, string> = {
  foundations: 'Foundations',
  components: 'Components',
  catalog: 'Tool catalog',
  tool: 'Tool page',
  draft: 'Draft version review',
  register: 'Tool register',
  signals: 'Signals',
  archived: 'Archived tools',
  empty: 'Empty state',
};

export const App: React.FC = () => {
  const [page, setPage] = useState<NavPage>('catalog');
  const [darkMode, setDarkMode] = useState(false);
  const [serifTitles, setSerifTitles] = useState(false);
  const [showDesignSystem, setShowDesignSystem] = useState(false);

  // Live prototype state across Draft -> IT Approval -> Catalog -> Tool page -> Signals -> Tool register
  const [tools, setTools] = useState<CatalogTool[]>(CATALOG_TOOLS);
  const [archivedTools, setArchivedTools] = useState<CatalogTool[]>(ARCHIVED_TOOLS);
  const [draftReleased, setDraftReleased] = useState(false);
  const [itRiskApproved, setItRiskApproved] = useState(false);
  const [selectedToolId, setSelectedToolId] = useState<string>(CATALOG_TOOLS[0].id);
  const [suggestions, setSuggestions] = useState<ToolSuggestion[]>(INITIAL_SUGGESTIONS);
  const [signals, setSignals] = useState<PlatformSignal[]>(INITIAL_SIGNALS);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOG);
  const [requestedAccessIds, setRequestedAccessIds] = useState<string[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const allTools = [...tools, ...archivedTools];
  const selectedTool = allTools.find((t) => t.id === selectedToolId) ?? tools[0];
  const openSignalCount = signals.filter((s) => s.status === 'open').length;

  const appendAudit = (actor: string, action: string, toolName: string, detail: string) => {
    setAuditLog((prev) => [
      {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: 'Just now',
        actor,
        action,
        toolName,
        detail,
      },
      ...prev,
    ]);
  };

  const handleOpenTool = (tool: CatalogTool) => {
    setSelectedToolId(tool.id);
    setPage('tool');
  };

  const handleOpenToolById = (toolId: string) => {
    setSelectedToolId(toolId);
    setPage('tool');
  };

  const handleApproveItRisk = () => {
    if (!itRiskApproved) {
      setItRiskApproved(true);
      appendAudit(
        'Koen Maes (IT Admin)',
        'Approved persistent /data storage',
        MEASUREMENT_TOOL_TEMPLATE.name,
        'One-time risk approval granted for SQLite /data volume (default-deny egress).'
      );
    }
  };

  const handleReleaseDraft = () => {
    if (!draftReleased) {
      setTools((prev) => [MEASUREMENT_TOOL_TEMPLATE, ...prev]);
      setDraftReleased(true);
      setSelectedToolId(MEASUREMENT_TOOL_TEMPLATE.id);
      appendAudit(
        'Anouk Vermeulen (Tool owner)',
        'Released v1.0',
        MEASUREMENT_TOOL_TEMPLATE.name,
        'Merged refs/drafts/draft-042 to main; pre-release /data snapshot saved.'
      );
    }
  };

  const handleAddSuggestion = ({
    toolId,
    kind,
    title,
    detail,
  }: {
    toolId: string;
    kind: 'suggestion' | 'problem';
    title: string;
    detail: string;
  }) => {
    const newSug: ToolSuggestion = {
      id: `sug-${Date.now()}`,
      toolId,
      kind,
      title,
      detail,
      author: 'Bram Peeters',
      createdAt: 'Just now',
      status: 'open',
    };
    setSuggestions((prev) => [newSug, ...prev]);

    if (kind === 'problem') {
      const targetTool = allTools.find((t) => t.id === toolId);
      const newSig: PlatformSignal = {
        id: `sig-${Date.now()}`,
        toolId,
        toolName: targetTool?.name ?? 'Shared tool',
        kind: 'user_problem',
        title: `Problem reported: ${title}`,
        detail,
        createdAt: 'Just now',
        status: 'open',
      };
      setSignals((prev) => [newSig, ...prev]);
    }
  };

  const handleArchiveTool = (toolId: string) => {
    const target = tools.find((t) => t.id === toolId);
    if (!target) return;
    setTools((prev) => prev.filter((t) => t.id !== toolId));
    setArchivedTools((prev) => [{ ...target, isArchived: true }, ...prev]);
    appendAudit(
      `${target.owner} (Tool owner)`,
      'Soft archived tool',
      target.name,
      'Hidden from active Tool catalog; existing user access preserved.'
    );
  };

  const handleToggleDisableTool = (toolId: string) => {
    const target = tools.find((t) => t.id === toolId);
    if (!target) return;
    const nextDisabled = !target.isDisabled;
    setTools((prev) =>
      prev.map((t) => (t.id === toolId ? { ...t, isDisabled: nextDisabled } : t))
    );
    appendAudit(
      'Koen Maes (IT Admin)',
      nextDisabled ? 'Disabled tool (kill-switch)' : 'Re-enabled tool',
      target.name,
      nextDisabled
        ? 'Blocked all access at the SSO edge proxy immediately.'
        : 'Restored SSO group access.'
    );
  };

  const handleRequestAccess = (toolId: string) => {
    const target = allTools.find((t) => t.id === toolId);
    if (!target || requestedAccessIds.includes(toolId)) return;
    setRequestedAccessIds((prev) => [...prev, toolId]);
    appendAudit(
      'Anouk Vermeulen',
      'Requested tool access',
      target.name,
      `Sent access request to ${target.owner} (backup: ${target.backupOwner}).`
    );
  };

  const handleResolveSignal = (signalId: string) => {
    setSignals((prev) =>
      prev.map((s) => (s.id === signalId ? { ...s, status: 'resolved' } : s))
    );
  };

  const handleHandoverOwner = (signalId: string, toolId: string) => {
    const target = tools.find((t) => t.id === toolId);
    setTools((prev) =>
      prev.map((t) =>
        t.id === toolId
          ? {
              ...t,
              owner: t.backupOwner,
              backupOwner: 'Finance team (pending)',
              ownerMissing: false,
            }
          : t
      )
    );
    handleResolveSignal(signalId);
    if (target) {
      appendAudit(
        target.backupOwner,
        'Accepted Tool owner handover',
        target.name,
        `Took over continuity after ${target.owner} left via SCIM.`
      );
    }
  };

  const handleResetDemo = () => {
    setTools(CATALOG_TOOLS);
    setArchivedTools(ARCHIVED_TOOLS);
    setDraftReleased(false);
    setItRiskApproved(false);
    setSelectedToolId(CATALOG_TOOLS[0].id);
    setSuggestions(INITIAL_SUGGESTIONS);
    setSignals(INITIAL_SIGNALS);
    setAuditLog(INITIAL_AUDIT_LOG);
    setRequestedAccessIds([]);
    setPage('draft');
  };

  const navItemClass = (active: boolean) =>
    `relative flex w-full items-center gap-[9px] rounded-[4px] py-[7px] pr-2 text-left text-[12px] leading-[1.45] transition-colors cursor-pointer ${
      active
        ? 'bg-[var(--bg-active)] pl-[11px] font-medium text-[var(--ink)]'
        : 'pl-[7px] font-normal text-[var(--ink-muted)] hover:bg-[var(--bg-active)]/60'
    }`;

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-canvas)] text-[var(--ink)]">
      {/* Workspace Sidebar (248px) */}
      <aside className="hidden md:flex w-[248px] shrink-0 flex-col justify-between border-r border-[var(--border)] bg-[var(--bg-sidebar)] px-3 py-4">
        <div className="flex flex-col gap-[18px]">
          {/* Workspace Switcher */}
          <div className="flex items-center gap-2.5 px-0.5">
            <BrandMark size={20} />
            <span className="text-[13px] font-medium text-[var(--ink)]">
              Meridian Ops
            </span>
            <ChevronDown size={12} className="text-[var(--ink-muted)]" />
          </div>

          {/* Sidebar Search */}
          <button
            type="button"
            onClick={() => setPage('catalog')}
            className="flex w-full items-center gap-2 rounded-[4px] border border-[var(--border)] bg-[var(--bg-canvas)] px-2 py-[7px] text-left text-[12px] text-[var(--ink-muted)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Search size={14} strokeWidth={1.75} />
            <span className="flex-1">Search</span>
            <span className="text-[11px] text-[var(--ink-faint)]">⌘K</span>
          </button>

          {/* WORKSPACE */}
          <div className="flex flex-col gap-[3px]">
            <span className="px-1 pb-0.5 text-[10px] uppercase tracking-[1px] text-[var(--ink-faint)]">
              WORKSPACE
            </span>
            <button
              type="button"
              onClick={() => setPage('catalog')}
              className={navItemClass(page === 'catalog')}
            >
              {page === 'catalog' && <MeridianNavBar />}
              <LayoutGrid size={15} strokeWidth={1.7} />
              <span>Tool catalog</span>
            </button>
            <button
              type="button"
              onClick={() => setPage('tool')}
              className={navItemClass(page === 'tool')}
            >
              {page === 'tool' && <MeridianNavBar />}
              <FileText size={15} strokeWidth={1.7} />
              <span>Tool page</span>
            </button>
            <button
              type="button"
              onClick={() => setPage('draft')}
              className={navItemClass(page === 'draft')}
            >
              {page === 'draft' && <MeridianNavBar />}
              <ShieldCheck size={15} strokeWidth={1.7} />
              <span className="flex-1">Draft version review</span>
              {!draftReleased && (
                <span className="text-[11px] font-medium text-[var(--accent)]">1</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setPage('signals')}
              className={navItemClass(page === 'signals')}
            >
              {page === 'signals' && <MeridianNavBar />}
              <Bell size={15} strokeWidth={1.7} />
              <span className="flex-1">Signals</span>
              {openSignalCount > 0 && (
                <span className="text-[11px] font-medium text-[var(--signal)]">
                  {openSignalCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setPage('register')}
              className={navItemClass(page === 'register')}
            >
              {page === 'register' && <MeridianNavBar />}
              <ClipboardList size={15} strokeWidth={1.7} />
              <span>Tool register</span>
            </button>
            <button
              type="button"
              onClick={() => setPage('archived')}
              className={navItemClass(page === 'archived')}
            >
              {page === 'archived' && <MeridianNavBar />}
              <Archive size={15} strokeWidth={1.7} />
              <span>Archived tools</span>
            </button>
          </div>

          {/* MY TOOLS */}
          <div className="flex flex-col gap-[3px]">
            <span className="px-1 pb-0.5 text-[10px] uppercase tracking-[1px] text-[var(--ink-faint)]">
              MY TOOLS
            </span>
            {tools
              .filter((t) => t.isMine)
              .map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleOpenTool(t)}
                  className={navItemClass(page === 'tool' && selectedTool?.id === t.id)}
                >
                  {page === 'tool' && selectedTool?.id === t.id && <MeridianNavBar />}
                  <FileText size={15} strokeWidth={1.7} className="shrink-0" />
                  <span className="truncate">{t.name}</span>
                </button>
              ))}
          </div>

          {/* Optional DESIGN SYSTEM section (hidden during interviews unless toggled) */}
          {showDesignSystem && (
            <div className="flex flex-col gap-[3px]">
              <span className="px-1 pb-0.5 text-[10px] uppercase tracking-[1px] text-[var(--ink-faint)]">
                DESIGN SYSTEM
              </span>
              <button
                type="button"
                onClick={() => setPage('foundations')}
                className={navItemClass(page === 'foundations')}
              >
                {page === 'foundations' && <MeridianNavBar />}
                <FileText size={15} strokeWidth={1.7} />
                <span>Foundations</span>
              </button>
              <button
                type="button"
                onClick={() => setPage('components')}
                className={navItemClass(page === 'components')}
              >
                {page === 'components' && <MeridianNavBar />}
                <Box size={15} strokeWidth={1.7} />
                <span>Components</span>
              </button>
              <button
                type="button"
                onClick={() => setPage('empty')}
                className={navItemClass(page === 'empty')}
              >
                {page === 'empty' && <MeridianNavBar />}
                <FileText size={15} strokeWidth={1.7} />
                <span>Empty state</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center gap-2 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--ink-faint)]">
          <button
            type="button"
            onClick={handleResetDemo}
            title="Reset demo state"
            className="inline-flex items-center gap-1 text-[11px] text-[var(--ink-faint)] hover:text-[var(--ink)] cursor-pointer"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
          <span className="flex-1" />
          <button
            type="button"
            onClick={() => setShowDesignSystem((v) => !v)}
            title="Toggle Design System reference pages"
            className={`text-[11px] cursor-pointer ${
              showDesignSystem
                ? 'font-medium text-[var(--accent)]'
                : 'text-[var(--ink-faint)] hover:text-[var(--ink)]'
            }`}
          >
            DS
          </button>
          <button
            type="button"
            onClick={() => setSerifTitles((v) => !v)}
            title="Toggle Sans / Serif headings"
            className="text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            T
          </button>
          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            title="Toggle Light / Dark mode"
            className="text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {darkMode ? <Moon size={14} /> : <Sun size={14} />}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Breadcrumb Bar (48px) */}
        <header className="flex h-[48px] shrink-0 items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-canvas)] px-6 text-[12px]">
          <button
            type="button"
            onClick={() => setPage('catalog')}
            className="text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            Workspace
          </button>
          <span className="text-[var(--ink-subtle)]">/</span>
          <span className="flex-1 truncate text-[var(--ink)]">
            {page === 'tool' && selectedTool ? selectedTool.name : PAGE_LABELS[page]}
          </span>

          <button
            type="button"
            onClick={() => setSerifTitles((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <span className={serifTitles ? 'font-heading-serif text-[13px]' : ''}>T</span>
            <span>{serifTitles ? 'Serif titles' : 'Sans titles'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {darkMode ? <Moon size={13} /> : <Sun size={13} />}
            <span>{darkMode ? 'Dark' : 'Light'}</span>
          </button>
        </header>

        {/* Active View */}
        <main className="flex-1 overflow-y-auto">
          {page === 'draft' ? (
            <DraftReviewView
              serifTitles={serifTitles}
              isReleased={draftReleased}
              itRiskApproved={itRiskApproved}
              onApproveItRisk={handleApproveItRisk}
              onRelease={handleReleaseDraft}
              onOpenCatalog={() => setPage('catalog')}
              onOpenReleasedTool={() => {
                setSelectedToolId(MEASUREMENT_TOOL_TEMPLATE.id);
                setPage('tool');
              }}
              onOpenRegister={() => setPage('register')}
            />
          ) : page === 'register' ? (
            <ToolRegisterView
              serifTitles={serifTitles}
              tools={tools}
              archivedTools={archivedTools}
              auditLog={auditLog}
              onSelectTool={handleOpenTool}
              onToggleDisableTool={handleToggleDisableTool}
            />
          ) : page === 'tool' && selectedTool ? (
            <ToolPageView
              tool={selectedTool}
              serifTitles={serifTitles}
              suggestions={suggestions.filter((s) => s.toolId === selectedTool.id)}
              onBack={() => setPage('catalog')}
              onAddSuggestion={handleAddSuggestion}
              onArchiveTool={handleArchiveTool}
              onToggleDisableTool={handleToggleDisableTool}
              onRequestAccess={handleRequestAccess}
              accessRequested={requestedAccessIds.includes(selectedTool.id)}
              onOpenSignals={() => setPage('signals')}
            />
          ) : page === 'signals' ? (
            <SignalsView
              serifTitles={serifTitles}
              signals={signals}
              onOpenTool={handleOpenToolById}
              onResolveSignal={handleResolveSignal}
              onHandoverOwner={handleHandoverOwner}
            />
          ) : page === 'foundations' ? (
            <FoundationsView serifTitles={serifTitles} darkMode={darkMode} />
          ) : page === 'components' ? (
            <ComponentsView serifTitles={serifTitles} />
          ) : page === 'archived' ? (
            <ToolCatalogView
              serifTitles={serifTitles}
              tools={tools}
              archivedTools={archivedTools}
              initialTab="archived"
              hasPendingDraft={!draftReleased}
              onSelectTool={handleOpenTool}
              onOpenDraftReview={() => setPage('draft')}
            />
          ) : page === 'empty' ? (
            <ToolCatalogView serifTitles={serifTitles} forceEmpty />
          ) : (
            <ToolCatalogView
              serifTitles={serifTitles}
              tools={tools}
              archivedTools={archivedTools}
              initialTab="all"
              hasPendingDraft={!draftReleased}
              onSelectTool={handleOpenTool}
              onOpenDraftReview={() => setPage('draft')}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
