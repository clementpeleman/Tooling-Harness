import React, { useEffect, useState } from 'react';
import {
  Archive,
  Bell,
  Box,
  ClipboardList,
  FileText,
  LayoutGrid,
  Menu,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { BrandMark } from './components/signature/BrandMark';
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
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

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

  const navigateTo = (target: NavPage) => {
    setPage(target);
    setMobileNavOpen(false);
  };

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
    navigateTo('tool');
  };

  const handleOpenToolById = (toolId: string) => {
    setSelectedToolId(toolId);
    navigateTo('tool');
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
    navigateTo('draft');
  };

  const spineItemClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-[8px] border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
      active
        ? 'border-[var(--spine-border)] bg-[var(--spine-active)] font-semibold text-[var(--spine-ink)]'
        : 'border-transparent font-medium text-[var(--spine-muted)] hover:bg-[var(--spine-surface)] hover:text-[var(--spine-ink)]'
    }`;

  const renderNavigationLinks = () => (
    <>
      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => navigateTo('catalog')}
          className={spineItemClass(page === 'catalog')}
        >
          <LayoutGrid size={15} className="shrink-0" />
          <span className="flex-1 truncate">Tool catalog</span>
          <span className="rounded-full bg-[var(--spine-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--spine-muted)] tabular-nums">
            {tools.filter((t) => t.visibility !== 'hidden').length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('draft')}
          className={spineItemClass(page === 'draft')}
        >
          <ShieldCheck size={15} className="shrink-0" />
          <span className="flex-1 truncate">Draft review</span>
          {!draftReleased && (
            <span className="rounded-full bg-[#2563EB] px-2 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
              1
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigateTo('tool')}
          className={spineItemClass(page === 'tool')}
        >
          <FileText size={15} className="shrink-0" />
          <span className="flex-1 truncate">Tool page</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('signals')}
          className={spineItemClass(page === 'signals')}
        >
          <Bell size={15} className="shrink-0" />
          <span className="flex-1 truncate">Signals</span>
          {openSignalCount > 0 && (
            <span className="rounded-full bg-[#9A3412] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FFEDD5] tabular-nums">
              {openSignalCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => navigateTo('register')}
          className={spineItemClass(page === 'register')}
        >
          <ClipboardList size={15} className="shrink-0" />
          <span className="flex-1 truncate">Tool register</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('archived')}
          className={spineItemClass(page === 'archived')}
        >
          <Archive size={15} className="shrink-0" />
          <span className="flex-1 truncate">Archived tools</span>
        </button>
      </div>

      <div className="mt-4 border-t border-[var(--spine-border)] pt-4 flex flex-col gap-1">
        <div className="px-3 pb-1 text-[12px] font-semibold text-[var(--spine-faint)]">
          My tools
        </div>
        {tools
          .filter((t) => t.isMine)
          .map((t) => {
            const isSelected = page === 'tool' && selectedTool?.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleOpenTool(t)}
                className={spineItemClass(isSelected)}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    isSelected ? 'bg-[var(--spine-dot)]' : 'bg-[var(--spine-faint)]'
                  }`}
                />
                <span className="truncate">{t.name}</span>
              </button>
            );
          })}
      </div>

      {showDesignSystem && (
        <div className="mt-4 border-t border-[var(--spine-border)] pt-4 flex flex-col gap-1">
          <div className="px-3 pb-1 text-[12px] font-semibold text-[var(--spine-faint)]">
            Design tokens
          </div>
          <button
            type="button"
            onClick={() => navigateTo('foundations')}
            className={spineItemClass(page === 'foundations')}
          >
            <FileText size={15} />
            <span>Foundations</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('components')}
            className={spineItemClass(page === 'components')}
          >
            <Box size={15} />
            <span>Components</span>
          </button>
        </div>
      )}
    </>
  );

  return (
    <div className="flex min-h-[100dvh] w-full flex-col md:flex-row bg-[var(--bg-canvas)] text-[var(--ink)]">
      {/* Mobile Midnight-Cobalt Top Bar */}
      <header className="flex md:hidden items-center justify-between border-b border-[var(--spine-border)] bg-[var(--spine-bg)] px-4 py-3 text-[var(--spine-ink)]">
        <button
          type="button"
          onClick={() => navigateTo('catalog')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <BrandMark size={22} variant="spine" />
          <span className="text-[14px] font-bold tracking-[-0.01em]">
            Tooling Harness
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            aria-label="Toggle color theme"
            className="rounded-[8px] border border-[var(--spine-border)] bg-[var(--spine-surface)] p-2 text-[var(--spine-muted)] hover:text-[var(--spine-ink)] cursor-pointer"
          >
            {darkMode ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--spine-border)] bg-[var(--spine-surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--spine-ink)] cursor-pointer"
          >
            {mobileNavOpen ? <X size={15} /> : <Menu size={15} />}
            <span>Menu</span>
          </button>
        </div>
      </header>

      {mobileNavOpen && (
        <nav
          aria-label="Mobile workspace navigation"
          className="flex md:hidden flex-col border-b border-[var(--spine-border)] bg-[var(--spine-bg)] px-4 py-4 text-[var(--spine-ink)]"
        >
          {renderNavigationLinks()}
          <div className="mt-4 flex items-center justify-between border-t border-[var(--spine-border)] pt-3 text-[12px] text-[var(--spine-muted)]">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 hover:text-[var(--spine-ink)] cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset demo</span>
            </button>
            <span>EU-Sovereign SaaS · SSO</span>
          </div>
        </nav>
      )}

      {/* Desktop Midnight-Cobalt Navigation Spine (256px) */}
      <aside className="hidden md:flex w-[256px] shrink-0 flex-col justify-between border-r border-[var(--spine-border)] bg-[var(--spine-bg)] px-3.5 py-5 text-[var(--spine-ink)]">
        <div className="flex flex-col">
          <button
            type="button"
            onClick={() => navigateTo('catalog')}
            className="mb-5 flex items-center gap-2.5 px-2 text-left cursor-pointer"
          >
            <BrandMark size={24} variant="spine" />
            <div className="min-w-0">
              <div className="truncate text-[15px] font-bold tracking-[-0.015em] text-[var(--spine-ink)]">
                Tooling Harness
              </div>
              <div className="truncate text-[11px] text-[var(--spine-faint)]">
                EU-Sovereign Workspace
              </div>
            </div>
          </button>

          {renderNavigationLinks()}
        </div>

        {/* Spine Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--spine-border)] pt-3.5 px-1 text-[12px] text-[var(--spine-muted)]">
          <button
            type="button"
            onClick={handleResetDemo}
            title="Reset demo state"
            className="inline-flex items-center gap-1.5 text-[12px] text-[var(--spine-muted)] hover:text-[var(--spine-ink)] cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowDesignSystem((v) => !v)}
              title="Toggle design tokens reference"
              className={`rounded-[6px] px-1.5 py-0.5 text-[11px] font-semibold cursor-pointer ${
                showDesignSystem
                  ? 'bg-[var(--spine-active)] text-[var(--spine-ink)]'
                  : 'text-[var(--spine-faint)] hover:text-[var(--spine-ink)]'
              }`}
            >
              Tokens
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label="Toggle color theme"
              title="Toggle Light / Dark mode"
              className="rounded-[6px] p-1 text-[var(--spine-muted)] hover:text-[var(--spine-ink)] cursor-pointer"
            >
              {darkMode ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>
        </div>
      </aside>

      {/* Operational Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Context Bar */}
        <header className="hidden md:flex h-[52px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-surface)] px-8 lg:px-12 text-[13px]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => navigateTo('catalog')}
              className="font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Workspace
            </button>
            <span className="text-[var(--ink-faint)]">/</span>
            <span className="truncate font-semibold text-[var(--ink)]">
              {page === 'tool' && selectedTool ? selectedTool.name : PAGE_LABELS[page]}
            </span>
          </div>

          <div className="flex items-center gap-4 text-[12px] text-[var(--ink-muted)]">
            <span>Entra ID SSO active</span>
            <span className="h-3.5 w-[1px] bg-[var(--border)]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              {darkMode ? <Moon size={13} /> : <Sun size={13} />}
              <span>{darkMode ? 'Dark surface' : 'Light surface'}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {page === 'draft' ? (
            <DraftReviewView
              isReleased={draftReleased}
              itRiskApproved={itRiskApproved}
              onApproveItRisk={handleApproveItRisk}
              onRelease={handleReleaseDraft}
              onOpenCatalog={() => navigateTo('catalog')}
              onOpenReleasedTool={() => {
                setSelectedToolId(MEASUREMENT_TOOL_TEMPLATE.id);
                navigateTo('tool');
              }}
              onOpenRegister={() => navigateTo('register')}
            />
          ) : page === 'register' ? (
            <ToolRegisterView
              tools={tools}
              archivedTools={archivedTools}
              auditLog={auditLog}
              onSelectTool={handleOpenTool}
              onToggleDisableTool={handleToggleDisableTool}
            />
          ) : page === 'tool' && selectedTool ? (
            <ToolPageView
              tool={selectedTool}
              suggestions={suggestions.filter((s) => s.toolId === selectedTool.id)}
              onBack={() => navigateTo('catalog')}
              onAddSuggestion={handleAddSuggestion}
              onArchiveTool={handleArchiveTool}
              onToggleDisableTool={handleToggleDisableTool}
              onRequestAccess={handleRequestAccess}
              accessRequested={requestedAccessIds.includes(selectedTool.id)}
              onOpenSignals={() => navigateTo('signals')}
            />
          ) : page === 'signals' ? (
            <SignalsView
              signals={signals}
              onOpenTool={handleOpenToolById}
              onResolveSignal={handleResolveSignal}
              onHandoverOwner={handleHandoverOwner}
            />
          ) : page === 'foundations' ? (
            <FoundationsView darkMode={darkMode} />
          ) : page === 'components' ? (
            <ComponentsView />
          ) : page === 'archived' ? (
            <ToolCatalogView
              tools={tools}
              archivedTools={archivedTools}
              initialTab="archived"
              hasPendingDraft={!draftReleased}
              openSignalCount={openSignalCount}
              onSelectTool={handleOpenTool}
              onOpenDraftReview={() => navigateTo('draft')}
              onOpenRegister={() => navigateTo('register')}
              onOpenSignals={() => navigateTo('signals')}
            />
          ) : page === 'empty' ? (
            <ToolCatalogView forceEmpty />
          ) : (
            <ToolCatalogView
              tools={tools}
              archivedTools={archivedTools}
              initialTab="all"
              hasPendingDraft={!draftReleased}
              openSignalCount={openSignalCount}
              onSelectTool={handleOpenTool}
              onOpenDraftReview={() => navigateTo('draft')}
              onOpenRegister={() => navigateTo('register')}
              onOpenSignals={() => navigateTo('signals')}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
