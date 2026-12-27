import React, { useEffect, useState } from 'react';
import {
  Bell,
  Box,
  ClipboardList,
  FileText,
  GitPullRequestDraft,
  LayoutGrid,
  Menu,
  Moon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sun,
  UserCircle2,
  X,
} from 'lucide-react';
import { BrandMark } from './components/signature/BrandMark';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from './components/ui/command';
import { DirectionAwareTabs } from './components/ui/direction-aware-tabs';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import {
  ARCHIVED_TOOLS,
  CATALOG_TOOLS,
  INITIAL_AUDIT_LOG,
  INITIAL_SIGNALS,
  INITIAL_SUGGESTIONS,
  MEASUREMENT_TOOL_TEMPLATE,
  type AuditCategory,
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

export type UserRole = 'colleague' | 'maker' | 'it_admin';

type NavPage =
  | 'foundations'
  | 'components'
  | 'catalog'
  | 'tool'
  | 'draft'
  | 'register'
  | 'signals'
  | 'empty';

const ROLE_IDENTITIES: Record<UserRole, { name: string; label: string }> = {
  colleague: { name: 'Sander Peeters', label: 'Colleague' },
  maker: { name: 'Anouk Vermeulen', label: 'Maker' },
  it_admin: { name: 'Koen Maes', label: 'IT Admin' },
};

export const App: React.FC = () => {
  const [page, setPage] = useState<NavPage>('catalog');
  const [role, setRole] = useState<UserRole>('it_admin');
  const [darkMode, setDarkMode] = useState(false);
  const [showDesignSystem, setShowDesignSystem] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    if (
      nextRole === 'colleague' &&
      (page === 'draft' || page === 'signals' || page === 'register')
    ) {
      setPage('catalog');
    } else if (nextRole === 'maker' && page === 'register') {
      setPage('catalog');
    }
  };

  const allTools = [...tools, ...archivedTools];
  const discoverableTools = tools.filter((t) => t.visibility !== 'hidden');
  const selectedTool = allTools.find((t) => t.id === selectedToolId) ?? tools[0];
  const openSignalCount = signals.filter((s) => s.status === 'open').length;
  const currentIdentity = ROLE_IDENTITIES[role];

  const navigateTo = (target: NavPage) => {
    setPage(target);
    setMobileNavOpen(false);
  };

  const appendAudit = (
    actor: string,
    action: string,
    toolName: string,
    detail: string,
    category: AuditCategory,
    metadata?: Record<string, string>
  ) => {
    setAuditLog((prev) => [
      {
        id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: 'Just now',
        actor,
        action,
        toolName,
        detail,
        category,
        metadata,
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
        'One-time risk approval granted for SQLite /data volume (default-deny egress).',
        'approval',
        {
          scope: 'storage:/data (sqlite)',
          egress_policy: 'default-deny',
          approval_mode: 'one-time',
        }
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
        'Merged refs/drafts/draft-042 to main; pre-release /data snapshot saved.',
        'release',
        {
          git_ref: 'refs/drafts/draft-042 -> main',
          gate_result: '4/4 passed',
          snapshot_id: 'snap-mfc-v1.0',
        }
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
      author: `${currentIdentity.name}`,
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
      'Hidden from active Tool catalog; existing user access preserved.',
      'lifecycle',
      {
        visibility: 'archived',
        existing_access: 'preserved',
      }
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
        : 'Restored SSO group access.',
      'lifecycle',
      {
        sso_edge_proxy: nextDisabled ? 'blocked' : 'allowed',
        tool_version: target.version,
      }
    );
  };

  const handleRollbackTool = (
    toolId: string,
    targetVersion: string,
    snapshotId: string,
    reason: string
  ) => {
    const target = tools.find((t) => t.id === toolId);
    if (!target) return;
    const previousVersion = target.version;
    setTools((prev) =>
      prev.map((t) => (t.id === toolId ? { ...t, version: targetVersion } : t))
    );
    appendAudit(
      `${target.owner} (Tool owner)`,
      `Rolled back to ${targetVersion}`,
      target.name,
      reason.trim()
        ? `Reverted from ${previousVersion} (${snapshotId}). Reason: ${reason.trim()}`
        : `Reverted from ${previousVersion} and restored ${snapshotId}.`,
      'release',
      {
        from_version: previousVersion,
        to_version: targetVersion,
        snapshot_id: snapshotId,
        data_restore: target.persistentStorage ? 'pre-release /data snapshot' : 'stateless code only',
      }
    );
  };

  const handleRequestAccess = (toolId: string) => {
    const target = allTools.find((t) => t.id === toolId);
    if (!target || requestedAccessIds.includes(toolId)) return;
    setRequestedAccessIds((prev) => [...prev, toolId]);
    appendAudit(
      currentIdentity.name,
      'Requested tool access',
      target.name,
      `Sent access request to ${target.owner} (backup: ${target.backupOwner}).`,
      'access',
      {
        requested_group: target.accessLabel,
        approver: target.owner,
      }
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
        `Took over continuity after ${target.owner} left via SCIM.`,
        'access',
        {
          previous_owner: target.owner,
          new_owner: target.backupOwner,
          trigger: 'scim_deactivation',
        }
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
    if (role === 'colleague') setRole('it_admin');
    navigateTo('draft');
  };

  const spineItemClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-[8px] border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
      active
        ? 'border-[var(--spine-border)] bg-[var(--spine-active)] font-semibold text-[var(--spine-ink)]'
        : 'border-transparent font-medium text-[var(--spine-muted)] hover:bg-[var(--spine-surface)] hover:text-[var(--spine-ink)]'
    }`;

  const shortcutTools =
    role === 'colleague'
      ? discoverableTools.filter((t) => !t.requiresAccessRequest).slice(0, 3)
      : tools.filter((t) => t.isMine);

  const renderNavigationLinks = () => (
    <>
      {/* Section 1: Workspace (discovering & releasing tools) */}
      <div className="flex flex-col gap-1">
        <div className="px-3 pb-1 text-[11px] font-semibold text-[var(--spine-faint)]">
          Workspace
        </div>
        <button
          type="button"
          onClick={() => navigateTo('catalog')}
          className={spineItemClass(page === 'catalog')}
        >
          <LayoutGrid size={15} className="shrink-0" />
          <span className="flex-1 truncate">Tool catalog</span>
          <span className="rounded-full bg-[var(--spine-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--spine-muted)] tabular-nums">
            {discoverableTools.length}
          </span>
        </button>

        {role !== 'colleague' && (
          <button
            type="button"
            onClick={() => navigateTo('draft')}
            className={spineItemClass(page === 'draft')}
          >
            <GitPullRequestDraft size={15} className="shrink-0" />
            <span className="flex-1 truncate">Drafts</span>
            {!draftReleased && (
              <span className="rounded-full bg-[var(--spine-badge-accent-bg)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--spine-badge-accent-ink)] tabular-nums">
                1
              </span>
            )}
          </button>
        )}
      </div>

      {/* Section 2: Governance (Signals for Makers & IT; Register for IT Admin) */}
      {role !== 'colleague' && (
        <div className="mt-5 border-t border-[var(--spine-border)] pt-4 flex flex-col gap-1">
          <div className="px-3 pb-1 text-[11px] font-semibold text-[var(--spine-faint)]">
            {role === 'it_admin' ? 'Governance' : 'Continuity'}
          </div>

          <button
            type="button"
            onClick={() => navigateTo('signals')}
            className={spineItemClass(page === 'signals')}
          >
            <Bell size={15} className="shrink-0" />
            <span className="flex-1 truncate">Signals</span>
            {openSignalCount > 0 && (
              <span className="rounded-full bg-[var(--spine-badge-signal-bg)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--spine-badge-signal-ink)] tabular-nums">
                {openSignalCount}
              </span>
            )}
          </button>

          {role === 'it_admin' && (
            <button
              type="button"
              onClick={() => navigateTo('register')}
              className={spineItemClass(page === 'register')}
            >
              <ClipboardList size={15} className="shrink-0" />
              <span className="flex-1 truncate">Tool register</span>
            </button>
          )}
        </div>
      )}

      {/* Section 3: Direct tool shortcuts */}
      <div className="mt-5 border-t border-[var(--spine-border)] pt-4 flex flex-col gap-1">
        <div className="px-3 pb-1 text-[11px] font-semibold text-[var(--spine-faint)]">
          {role === 'colleague' ? 'Pinned tools' : 'My tools'}
        </div>
        {shortcutTools.map((t) => {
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
          <div className="px-3 pb-1 text-[11px] font-semibold text-[var(--spine-faint)]">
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

  const renderBreadcrumb = () => {
    if (page === 'tool' && selectedTool) {
      return (
        <>
          <button
            type="button"
            onClick={() => navigateTo('catalog')}
            className="font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
          >
            Tool catalog
          </button>
          <span className="text-[var(--ink-faint)]">/</span>
          <span className="truncate font-semibold text-[var(--ink)]">
            {selectedTool.name}
          </span>
        </>
      );
    }

    const section =
      page === 'signals' || page === 'register'
        ? role === 'it_admin'
          ? 'Governance'
          : 'Continuity'
        : 'Workspace';

    const leaf =
      page === 'draft'
        ? 'Drafts'
        : page === 'signals'
          ? 'Signals'
          : page === 'register'
            ? 'Tool register'
            : page === 'foundations'
              ? 'Foundations'
              : page === 'components'
                ? 'Components'
                : 'Tool catalog';

    return (
      <>
        <span className="font-medium text-[var(--ink-muted)] whitespace-nowrap">
          {section}
        </span>
        <span className="text-[var(--ink-faint)]">/</span>
        <span className="truncate font-semibold text-[var(--ink)]">{leaf}</span>
      </>
    );
  };

  const searchableTools = role === 'colleague' ? discoverableTools : allTools;

  return (
    <div className="flex min-h-[100dvh] w-full flex-col md:flex-row bg-[var(--bg-canvas)] text-[var(--ink)]">
      {/* Mobile Midnight-Cobalt Top Bar */}
      <header className="sticky top-0 z-30 flex md:hidden items-center justify-between border-b border-[var(--spine-border)] bg-[var(--spine-bg)] px-4 py-3 text-[var(--spine-ink)]">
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
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--spine-border)] bg-[var(--spine-surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--spine-ink)] cursor-pointer whitespace-nowrap"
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
          <div className="mb-4 flex flex-col gap-1.5 border-b border-[var(--spine-border)] pb-4">
            <span className="text-[11px] font-semibold text-[var(--spine-faint)]">
              Viewing as ({currentIdentity.name})
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[8px] bg-[var(--spine-surface)] p-1 text-[12px]">
              {(['colleague', 'maker', 'it_admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleChange(r)}
                  className={`rounded-[6px] py-1.5 text-center font-medium cursor-pointer ${
                    role === r
                      ? 'bg-[var(--spine-active)] font-semibold text-[var(--spine-ink)]'
                      : 'text-[var(--spine-muted)]'
                  }`}
                >
                  {ROLE_IDENTITIES[r].label}
                </button>
              ))}
            </div>
          </div>

          {renderNavigationLinks()}
          <div className="mt-4 flex items-center justify-between border-t border-[var(--spine-border)] pt-3 text-[12px] text-[var(--spine-muted)]">
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 hover:text-[var(--spine-ink)] cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset prototype</span>
            </button>
            <span>Entra ID SSO</span>
          </div>
        </nav>
      )}

      {/* Desktop Midnight-Cobalt Navigation Spine */}
      <aside className="hidden md:flex md:sticky md:top-0 md:h-[100dvh] w-[252px] shrink-0 flex-col justify-between border-r border-[var(--spine-border)] bg-[var(--spine-bg)] px-3.5 py-5 text-[var(--spine-ink)] overflow-y-auto">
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
                Meridian Ops · EU
              </div>
            </div>
          </button>

          {renderNavigationLinks()}
        </div>

        {/* Spine Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--spine-border)] pt-3.5 px-1 text-[12px] text-[var(--spine-muted)]">
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] text-[var(--spine-faint)] hover:bg-[var(--spine-surface)] hover:text-[var(--spine-ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal size={13} />
                <span>Prototype</span>
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" side="top" className="w-60 p-2">
              <div className="px-2 py-1.5 text-[11px] font-semibold text-[var(--ink-faint)]">
                Prototype controls
              </div>
              <button
                type="button"
                onClick={handleResetDemo}
                className="flex w-full items-center gap-2 rounded-[6px] px-2 py-2 text-left text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <RotateCcw size={14} className="text-[var(--ink-faint)]" />
                <span>Reset demo state</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDesignSystem((v) => !v)}
                className="flex w-full items-center justify-between gap-2 rounded-[6px] px-2 py-2 text-left text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Box size={14} className="text-[var(--ink-faint)]" />
                  <span>Design tokens nav</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                  {showDesignSystem ? 'On' : 'Off'}
                </span>
              </button>
            </PopoverContent>
          </Popover>

          <button
            type="button"
            onClick={() => setDarkMode((v) => !v)}
            aria-label={darkMode ? 'Switch to light surface' : 'Switch to dark surface'}
            title={darkMode ? 'Switch to light surface' : 'Switch to dark surface'}
            className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-[12px] text-[var(--spine-muted)] hover:bg-[var(--spine-surface)] hover:text-[var(--spine-ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {darkMode ? <Moon size={13} /> : <Sun size={13} />}
            <span>{darkMode ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </aside>

      {/* Operational Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Context Bar with Persona / Role Switcher */}
        <header className="sticky top-0 z-20 hidden md:flex h-[54px] shrink-0 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--bg-surface)]/95 backdrop-blur-xs px-8 lg:px-12 text-[13px]">
          <div className="flex items-center gap-2 min-w-0">
            {renderBreadcrumb()}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] px-2.5 py-1.5 text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Search size={13} className="text-[var(--ink-faint)]" />
              <span>Find tool</span>
              <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-faint)]">
                ⌘K
              </kbd>
            </button>

            <span className="h-4 w-[1px] bg-[var(--border)]" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <span className="hidden xl:inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)] whitespace-nowrap">
                <UserCircle2 size={14} className="text-[var(--ink-faint)]" />
                <span>{currentIdentity.name}</span>
              </span>
              <DirectionAwareTabs
                layoutId="topbar-role-switcher"
                value={role}
                onChange={handleRoleChange}
                tabs={[
                  { id: 'colleague', label: 'Colleague' },
                  { id: 'maker', label: 'Maker' },
                  { id: 'it_admin', label: 'IT Admin' },
                ]}
              />
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0">
          {page === 'draft' ? (
            <DraftReviewView
              role={role}
              onSwitchRole={handleRoleChange}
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
              role={role}
              onSwitchRole={handleRoleChange}
              tool={selectedTool}
              suggestions={suggestions.filter((s) => s.toolId === selectedTool.id)}
              onBack={() => navigateTo('catalog')}
              onAddSuggestion={handleAddSuggestion}
              onArchiveTool={handleArchiveTool}
              onToggleDisableTool={handleToggleDisableTool}
              onRollbackTool={handleRollbackTool}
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
          ) : page === 'empty' ? (
            <ToolCatalogView role={role} forceEmpty />
          ) : (
            <ToolCatalogView
              role={role}
              tools={tools}
              archivedTools={archivedTools}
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

      {/* Global Command Palette (⌘K) */}
      <CommandDialog
        open={commandOpen}
        onOpenChange={setCommandOpen}
        title="Find tool or view"
        description="Search internal tools or switch workspace sections."
      >
        <CommandInput placeholder="Find tool, owner, or section…" />
        <CommandList>
          <CommandEmpty>No matching tools or views.</CommandEmpty>
          <CommandGroup heading="Sections">
            <CommandItem
              onSelect={() => {
                navigateTo('catalog');
                setCommandOpen(false);
              }}
            >
              <LayoutGrid size={14} />
              <span>Tool catalog</span>
            </CommandItem>
            {role !== 'colleague' && (
              <>
                <CommandItem
                  onSelect={() => {
                    navigateTo('draft');
                    setCommandOpen(false);
                  }}
                >
                  <GitPullRequestDraft size={14} />
                  <span>Drafts</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    navigateTo('signals');
                    setCommandOpen(false);
                  }}
                >
                  <Bell size={14} />
                  <span>Signals ({openSignalCount} open)</span>
                </CommandItem>
              </>
            )}
            {role === 'it_admin' && (
              <CommandItem
                onSelect={() => {
                  navigateTo('register');
                  setCommandOpen(false);
                }}
              >
                <ClipboardList size={14} />
                <span>Tool register &amp; Audit log</span>
              </CommandItem>
            )}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Tools">
            {searchableTools.map((tool) => (
              <CommandItem
                key={tool.id}
                value={`${tool.name} ${tool.category} ${tool.owner}`}
                onSelect={() => {
                  handleOpenTool(tool);
                  setCommandOpen(false);
                }}
              >
                <FileText size={14} />
                <span className="flex-1 truncate">{tool.name}</span>
                <span className="text-[11px] text-[var(--ink-faint)]">
                  {tool.category}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  );
};

export default App;
