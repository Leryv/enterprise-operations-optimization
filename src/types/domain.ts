export type Evidence = 'verified' | 'reported' | 'unknown';

export type ProjectStatus =
  | 'production'
  | 'independent'
  | 'prototype'
  | 'in-progress'
  | 'archived';

export type Contribution = 'individual' | 'team' | 'contributor';

export type Disclosure =
  | 'public'
  | 'sanitized-only'
  | 'needs-approval'
  | 'do-not-publish';

export type LinkKind = 'web' | 'email' | 'whatsapp' | 'internal';

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'instagram' | 'github';
  kind: LinkKind;
  label: string;
  value: string;
  href: string;
  external: boolean;
  valueVerified: boolean;
  publicationConsent: boolean;
}

export interface Profile {
  name: string;
  targetRole: string;
  positioningMain: string;
  positioningSupporting: string;
  education: string;
  experienceNote: string;
  showGithub: boolean;
  channels: ContactChannel[];
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  evidence: Evidence;
}

export interface DecisionRecordItem {
  id: string;
  decision: string;
  context: string;
  alternatives: string[];
  why: string;
  tradeOff: string;
}

export interface DiagramMeta {
  id: string;
  title: string;
  caption: string;
  steps: string[];
}

export interface ImplementationHighlight {
  title: string;
  summary: string;
  codeLabel?: string;
  codeSnippet?: string;
}

export interface CaseStudyData {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ProjectStatus;
  statusConfirmed: boolean;
  contribution: Contribution;
  contributionConfirmed: boolean;
  disclosure: Disclosure;
  confidential: boolean;
  categories: string[];
  caseStudyStack: string[];
  simulationStack: string[];
  availabilityNote: string;
  simulationDisclaimer: string;
  confidentialityNote: string;
  reportedQualifier: string;
  overview: string[];
  businessContext: string;
  problems: string[];
  myResponsibilities: string[];
  teamScopeNote: string;
  challenges: string[];
  solutionApproach: string[];
  decisions: DecisionRecordItem[];
  highlights: ImplementationHighlight[];
  metrics: MetricItem[];
  limitations: string[];
  whatILearned: string[];
  diagrams: Record<'beforeAfter' | 'dataCorrection' | 'menuLogging', DiagramMeta>;
  toc: Array<{ id: string; label: string }>;
}

export type RecordProcessingState = 'Pending' | 'Verified' | 'Adjusted';

export interface OperationalRecord {
  id: string;
  batchCode: string;
  facilityZone: string;
  recordType: string;
  quantity: number;
  processingState: RecordProcessingState;
  referenceNote: string;
  updatedAt: string;
  updatedBy: string;
}

export type MenuLoggingKey = 'correction' | 'creation' | 'cmo';

export type AuditActionType = 'DATA_CORRECTION' | 'DATA_CREATION' | 'CMO_PROCESS';

export interface FieldChange {
  field: string;
  before: string;
  after: string;
}

export interface AuditLogEntry {
  id: string;
  action: AuditActionType;
  menu: MenuLoggingKey;
  recordId: string;
  actor: string;
  reason: string;
  timestamp: string;
  changes: FieldChange[];
}

export type CmoRunMode = 'none' | 'legacy-loop' | 'on-demand-endpoint';

export interface CmoBatchState {
  batchLabel: string;
  totalRecords: number;
  pendingRecords: number;
  lastRunMode: CmoRunMode;
  lastProcessedCount: number;
  lastReportedDurationLabel: string;
  lastTriggeredBy: string | null;
  lastRunAt: string | null;
}
