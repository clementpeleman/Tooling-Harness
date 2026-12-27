import type { TileTone } from '../components/ToolTile';

export type ToolCategory = 'Operations' | 'Legal' | 'People' | 'Finance' | 'Sales';
export type ToolIconKind = 'folder' | 'shield' | 'check' | 'calc' | 'doc' | 'activity';
export type DataClassification =
  | 'No personal data'
  | 'Personal data (GDPR)'
  | 'AI + Confidential';

export interface CatalogTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  tone: TileTone;
  icon: ToolIconKind;
  owner: string;
  backupOwner: string;
  ownerMissing?: boolean;
  version: string;
  gateSummary: string;
  accessLabel: string;
  egressSummary: string;
  persistentStorage: boolean;
  dataClassification: DataClassification;
  visibility: 'discoverable' | 'hidden';
  requiresAccessRequest?: boolean;
  isMine: boolean;
  isArchived?: boolean;
  isDisabled?: boolean;
}

export interface ToolSuggestion {
  id: string;
  toolId: string;
  kind: 'suggestion' | 'problem';
  title: string;
  detail: string;
  author: string;
  createdAt: string;
  status: 'open' | 'resolved';
}

export interface PlatformSignal {
  id: string;
  toolId: string;
  toolName: string;
  kind: 'user_problem' | 'missing_owner' | 'gate_advisory';
  title: string;
  detail: string;
  createdAt: string;
  status: 'open' | 'resolved';
}

export type AuditCategory = 'release' | 'approval' | 'access' | 'lifecycle';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  toolName: string;
  detail: string;
  category: AuditCategory;
  metadata?: Record<string, string>;
}

export const MEASUREMENT_TOOL_TEMPLATE: CatalogTool = {
  id: 'measurement-file-demo',
  name: 'Measurement File Checker',
  description:
    'Inspect lab CSV files (temperature, air pressure, humidity), apply thresholds, and flag out-of-range readings.',
  category: 'Operations',
  tone: 'blue',
  icon: 'activity',
  owner: 'Anouk Vermeulen',
  backupOwner: 'Sander Peeters',
  version: 'v1.0',
  gateSummary: '4/4 Gate checks passed',
  accessLabel: 'Quality Lab & Field Ops · SSO group',
  egressSummary: 'Isolated (no outbound internet)',
  persistentStorage: true,
  dataClassification: 'No personal data',
  visibility: 'discoverable',
  isMine: true,
};

export const CATALOG_TOOLS: CatalogTool[] = [
  {
    id: 'invoice-pdf-batch-renamer',
    name: 'Invoice PDF Batch Renamer',
    description: 'Rename invoice PDFs in one batch, with a consistent naming format.',
    category: 'Operations',
    tone: 'sage',
    icon: 'folder',
    owner: 'Niels Vermeer',
    backupOwner: 'Anouk Vermeulen',
    version: 'v1.4',
    gateSummary: '4/4 Gate checks passed',
    accessLabel: 'Operations & Finance · SSO group',
    egressSummary: 'Proxy: Exact Online (RO)',
    persistentStorage: false,
    dataClassification: 'No personal data',
    visibility: 'discoverable',
    isMine: true,
  },
  {
    id: 'nda-clause-checker',
    name: 'NDA Clause Checker',
    description: 'Review NDA clauses and spot the terms that need a closer look.',
    category: 'Legal',
    tone: 'sand',
    icon: 'shield',
    owner: 'Lotte Bakker',
    backupOwner: 'Mila Janssens',
    version: 'v2.1',
    gateSummary: '4/4 checks · 1 advisory',
    accessLabel: 'Legal & Sales · SSO group',
    egressSummary: 'Proxy: EU Claude Gateway',
    persistentStorage: false,
    dataClassification: 'AI + Confidential',
    visibility: 'discoverable',
    isMine: true,
  },
  {
    id: 'new-hire-checklist-generator',
    name: 'New Hire Checklist Generator',
    description: 'Turn the details of a new starter into a clear onboarding checklist.',
    category: 'People',
    tone: 'mint',
    icon: 'check',
    owner: 'Sanne de Vries',
    backupOwner: 'Lotte Bakker',
    version: 'v1.2',
    gateSummary: '4/4 Gate checks passed',
    accessLabel: 'People & Team Leads · SSO group',
    egressSummary: 'Proxy: AFAS Profit (RO)',
    persistentStorage: true,
    dataClassification: 'Personal data (GDPR)',
    visibility: 'hidden',
    isMine: true,
  },
  {
    id: 'quarterly-budget-splitter',
    name: 'Quarterly Budget Splitter',
    description: 'Break a quarterly budget into allocations your team can work with.',
    category: 'Finance',
    tone: 'blue',
    icon: 'calc',
    owner: 'Bram Peeters',
    backupOwner: 'Niels Vermeer',
    ownerMissing: true,
    version: 'v1.8',
    gateSummary: '4/4 Gate checks passed',
    accessLabel: 'Finance · SSO group (requestable)',
    egressSummary: 'Isolated (no outbound internet)',
    persistentStorage: true,
    dataClassification: 'No personal data',
    visibility: 'discoverable',
    requiresAccessRequest: true,
    isMine: false,
  },
  {
    id: 'renewal-quote-calculator',
    name: 'Renewal Quote Calculator',
    description: 'Prepare a renewal quote with the numbers in one place.',
    category: 'Sales',
    tone: 'lavender',
    icon: 'doc',
    owner: 'Mila Janssens',
    backupOwner: 'Sanne de Vries',
    version: 'v1.5',
    gateSummary: '4/4 Gate checks passed',
    accessLabel: 'Sales · SSO group',
    egressSummary: 'Proxy: Teamleader (RO)',
    persistentStorage: false,
    dataClassification: 'No personal data',
    visibility: 'discoverable',
    isMine: true,
  },
];

export const ARCHIVED_TOOLS: CatalogTool[] = [
  {
    id: 'legacy-csv-exporter',
    name: 'Legacy CRM CSV Formatter',
    description: 'Convert old CRM exports into clean UTF-8 tables before migration.',
    category: 'Operations',
    tone: 'sage',
    icon: 'folder',
    owner: 'Niels Vermeer',
    backupOwner: 'Anouk Vermeulen',
    version: 'v0.9',
    gateSummary: '4/4 Gate checks passed',
    accessLabel: 'Operations · Existing users only',
    egressSummary: 'Isolated (no outbound internet)',
    persistentStorage: false,
    dataClassification: 'No personal data',
    visibility: 'discoverable',
    isMine: false,
    isArchived: true,
  },
];

export const INITIAL_SUGGESTIONS: ToolSuggestion[] = [
  {
    id: 'sug-1',
    toolId: 'measurement-file-demo',
    kind: 'suggestion',
    title: 'Separate chart per measurement',
    detail:
      'Air pressure (~1000 hPa) flattens temperature (~20 °C) and humidity into straight lines on one axis.',
    author: 'Bram Peeters',
    createdAt: '2 days ago',
    status: 'open',
  },
  {
    id: 'sug-2',
    toolId: 'invoice-pdf-batch-renamer',
    kind: 'problem',
    title: 'Multi-page supplier invoices skip the invoice date',
    detail:
      'When the invoice date appears on page 2, the output filename falls back to "unknown-date".',
    author: 'Mila Janssens',
    createdAt: 'Yesterday',
    status: 'open',
  },
  {
    id: 'sug-3',
    toolId: 'nda-clause-checker',
    kind: 'suggestion',
    title: 'Flag non-compete clauses longer than 12 months',
    detail: 'Would save Legal a manual pass on standard supplier NDAs.',
    author: 'Sanne de Vries',
    createdAt: '4 days ago',
    status: 'open',
  },
];

export const INITIAL_SIGNALS: PlatformSignal[] = [
  {
    id: 'sig-1',
    toolId: 'quarterly-budget-splitter',
    toolName: 'Quarterly Budget Splitter',
    kind: 'missing_owner',
    title: 'Tool owner left organization (SCIM)',
    detail:
      'Bram Peeters was deactivated in Entra ID. Backup owner Niels Vermeer can take over continuity without interrupting users.',
    createdAt: 'Today',
    status: 'open',
  },
  {
    id: 'sig-2',
    toolId: 'invoice-pdf-batch-renamer',
    toolName: 'Invoice PDF Batch Renamer',
    kind: 'user_problem',
    title: 'Problem reported by colleague',
    detail:
      'Mila Janssens reported that multi-page supplier invoices skip the invoice date when renaming.',
    createdAt: 'Yesterday',
    status: 'open',
  },
  {
    id: 'sig-3',
    toolId: 'nda-clause-checker',
    toolName: 'NDA Clause Checker',
    kind: 'gate_advisory',
    title: 'Low-severity dependency advisory',
    detail:
      'Offline OSV scan flagged 1 non-blocking advisory in a PDF helper package. Safe to update in next Draft version.',
    createdAt: '3 days ago',
    status: 'open',
  },
];

export const INITIAL_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'aud-1',
    timestamp: 'Today · 09:14',
    actor: 'Entra ID SCIM sync',
    action: 'Owner deactivated',
    toolName: 'Quarterly Budget Splitter',
    detail: 'Marked Bram Peeters inactive and notified backup owner Niels Vermeer.',
    category: 'access',
    metadata: {
      source: 'scim_directory_sync',
      previous_owner: 'Bram Peeters',
      backup_owner: 'Niels Vermeer',
      tool_status: 'running_uninterrupted',
    },
  },
  {
    id: 'aud-2',
    timestamp: '2 days ago · 16:40',
    actor: 'Koen Maes (IT Admin)',
    action: 'Approved secretless connector',
    toolName: 'NDA Clause Checker',
    detail: 'Granted EU Claude Gateway scope (no raw API key exposed to container).',
    category: 'approval',
    metadata: {
      scope: 'proxy:eu-claude-gateway',
      egress_policy: 'default-deny',
      credential_mode: 'secretless_proxy',
    },
  },
  {
    id: 'aud-3',
    timestamp: '2 days ago · 16:48',
    actor: 'Lotte Bakker (Tool owner)',
    action: 'Released v2.1',
    toolName: 'NDA Clause Checker',
    detail: 'Merged refs/drafts/draft-039 to main after 4/4 Gate checks passed.',
    category: 'release',
    metadata: {
      git_ref: 'refs/drafts/draft-039 -> main',
      gate_result: '4/4 passed (1 advisory)',
      snapshot_id: 'snap-nda-v2.0',
    },
  },
  {
    id: 'aud-4',
    timestamp: '5 days ago · 11:20',
    actor: 'Niels Vermeer (Tool owner)',
    action: 'Released v1.4',
    toolName: 'Invoice PDF Batch Renamer',
    detail: 'Pre-release snapshot saved; Exact Online proxy kept strictly read-only.',
    category: 'release',
    metadata: {
      git_ref: 'refs/drafts/draft-034 -> main',
      connector_scope: 'exact-online:read-only',
      snapshot_id: 'snap-inv-v1.3',
    },
  },
];
