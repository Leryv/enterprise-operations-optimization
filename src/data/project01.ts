import type { CaseStudyData } from '../types/domain';

export const SIMULATION_DISCLAIMER =
  'Interactive client-side simulation using mock data (Redux state, no database). Not production data.';

export const REPORTED_QUALIFIER = 'reported; measurement details pending';

export const project01: CaseStudyData = {
  slug: 'enterprise-operations-optimization',
  number: '01',
  title: 'Enterprise Operations System Optimization',
  shortTitle: 'Case Study 01',
  summary:
    'Refactored slow queries and a manual background loop in an internal enterprise system, adding data-correction tools with audit trails.',
  status: 'production',
  statusConfirmed: false,
  contribution: 'team',
  contributionConfirmed: false,
  disclosure: 'sanitized-only',
  confidential: true,
  categories: ['Enterprise Applications', 'Backend & Database', 'Workflow Automation'],
  caseStudyStack: ['SQL', 'Backend Application Layer'],
  simulationStack: ['React', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Vite'],
  availabilityNote:
    'Internal enterprise system — sanitized case study with client-side interactive simulation',
  simulationDisclaimer: SIMULATION_DISCLAIMER,
  confidentialityNote:
    'This is an internal enterprise system. Names, schemas, endpoints, and operational records have been anonymized and generalized, and diagrams were redrawn for this portfolio. No production code or live backend is exposed.',
  reportedQualifier: REPORTED_QUALIFIER,
  overview: [
    'An internal operations system relied on slow database queries and a manually triggered background loop for recurring batch processing, while routine input errors required corrections without structured traceability.',
    'I refactored backend functions and queries, replaced the 300-record CMO background process with an on-demand endpoint, and built data-correction tooling paired with mandatory attribution and menu-level audit logging.',
    'Below, you can read the sanitized technical case study and directly test the core correction, creation, CMO trigger, and menu-level logging workflows inside a client-side Redux simulation.',
  ],
  businessContext:
    'Daily operational staff depend on the system to search records, create entries, and resolve data-entry mistakes. When key operations stall or edits lack accountability, teams lose time and operational trust.',
  problems: [
    'The periodic CMO process handled 300 records through a background loop that had to be activated manually and took ~30 minutes (reported; measurement details pending).',
    'Search and data-creation actions each responded in ~20 seconds (reported; measurement details pending), slowing down day-to-day UI workflows.',
    'Human input errors required manual data fixes without mandatory records of who changed a value, what changed, when it happened, and why.',
    'Operational monitoring needed a way to toggle logging per menu without shutting down or modifying core workflows.',
  ],
  myResponsibilities: [
    'Refactored database queries and backend functions to improve data retrieval and frontend responsiveness.',
    'Replaced the periodic CMO background process (300 records, manually activated loop, ~30 min) with an on-demand endpoint (~5–10 s, reported; measurement details pending).',
    'Reduced search feature response time from ~20 s to ~10 s (reported; measurement details pending).',
    'Reduced data-creation response time from ~20 s to ~10 s (reported; measurement details pending) while adding action logging.',
    'Built data-correction tools for human input errors with mandatory user identification and reason fields.',
    'Implemented menu-level logging with on/off monitoring controls to improve traceability and maintainability.',
  ],
  teamScopeNote: 'Other parts of the system were maintained by the wider team.',
  challenges: [
    'Replacing a long-running background loop without disrupting downstream operational expectations.',
    'Allowing authorized staff to fix erroneous records safely while blocking unattributed or unexplained edits.',
    'Adding audit logging around record creation and correction without re-introducing response-time bottlenecks.',
  ],
  solutionApproach: [
    'Profiled slow retrieval and creation paths and restructured the underlying queries and backend functions.',
    'Moved the 300-record CMO execution from a manually triggered background loop to a direct on-demand endpoint.',
    'Enforced server-side/application validation requiring both user identification and a correction reason before updating records.',
    'Added menu-level logging controls so administrators can toggle monitoring on or off per workflow menu.',
  ],
  decisions: [
    {
      id: 'dec-cmo-endpoint',
      decision: 'Replace the manual CMO background loop with an on-demand endpoint',
      context:
        'The periodic CMO process handled 300 records inside a loop that had to be activated manually and ran for ~30 minutes (reported; measurement details pending).',
      alternatives: [
        'Retain the background loop and adjust manual operating schedules',
        'Introduce a dedicated queue worker with scheduled retries',
      ],
      why: 'An on-demand endpoint removed manual loop activation and simplified execution over the 300-record workload using refactored queries.',
      tradeOff:
        'Synchronous execution couples request lifecycle to processing completion, so response timing and batch size need monitoring as volume grows.',
    },
    {
      id: 'dec-mandatory-reason',
      decision: 'Require mandatory user identification and reason fields on data corrections',
      context:
        'Staff needed to fix human input errors while preserving accountability over what changed and why.',
      alternatives: [
        'Allow direct inline edits with optional comments',
        'Restrict all fixes to manual database intervention by developers',
      ],
      why: 'Enforcing Changed By and Reason in the correction workflow empowers operations staff to resolve errors quickly while keeping complete audit records.',
      tradeOff:
        'Adds a small friction step during edits, which is intentional to preserve traceability.',
    },
    {
      id: 'dec-menu-logging',
      decision: 'Add menu-level logging with on/off monitoring controls',
      context:
        'Different operational menus have different traceability needs and runtime overhead considerations.',
      alternatives: [
        'Hard-code global logging with no runtime toggle',
        'Disable logging during normal operations and rely only on ad-hoc troubleshooting',
      ],
      why: 'Per-menu controls let teams keep audit capture active where needed and toggle monitoring cleanly for maintenance and diagnostics.',
      tradeOff:
        'When a menu toggle is switched off, edits in that menu are intentionally not recorded in the audit log; visibility into the toggle state must stay clear.',
    },
  ],
  highlights: [
    {
      title: 'Guarded Correction Validation',
      summary:
        'Every correction request checks for non-empty actor identification, a non-empty reason, and at least one modified field before mutating state and optionally writing a structured diff entry.',
      codeLabel: 'Illustrative, not production code',
      codeSnippet: `function applyCorrection(record, updates, changedBy, reason, loggingEnabled) {
  if (!changedBy.trim() || !reason.trim()) {
    throw new Error('Changed By and Reason are required.');
  }

  const diff = computeFieldDiff(record, updates);
  if (diff.length === 0) {
    throw new Error('At least one field must change.');
  }

  const updated = { ...record, ...updates, updatedBy: changedBy.trim() };

  if (loggingEnabled) {
    auditLog.prepend({ action: 'DATA_CORRECTION', recordId: record.id, changedBy, reason, diff });
  }

  return updated;
}`,
    },
  ],
  metrics: [
    {
      id: 'metric-cmo',
      label: 'CMO Process (300 records)',
      value: '~30 min → ~5–10 s',
      detail: 'Replaced manually activated background loop with an on-demand endpoint.',
      evidence: 'reported',
    },
    {
      id: 'metric-search',
      label: 'Search Feature Response Time',
      value: '~20 s → ~10 s',
      detail: 'Observed after refactoring slow retrieval queries and backend functions.',
      evidence: 'reported',
    },
    {
      id: 'metric-create',
      label: 'Data Creation Response Time',
      value: '~20 s → ~10 s',
      detail: 'Improved alongside adding structured action logging for newly created records.',
      evidence: 'reported',
    },
    {
      id: 'metric-audit',
      label: 'Correction Traceability',
      value: 'Who · When · What · Why',
      detail: 'Mandatory user identification and reason fields enforced on data corrections.',
      evidence: 'verified',
    },
  ],
  limitations: [
    'Reported timing figures (~30 min → ~5–10 s, ~20 s → ~10 s) do not yet include formal multi-run benchmark logs or environment specifications.',
    'Because this is a sanitized internal system, specific database engines, table schemas, and internal framework names are omitted until confirmed.',
    'The interactive workbench on this page uses deterministic mock data in Redux Toolkit rather than a live database.',
  ],
  whatILearned: [
    'How to break down slow retrieval and batch workflows before choosing an architectural change like moving a loop to an endpoint.',
    'Designing human-error correction tools that balance operational speed with strict accountability.',
    'Structuring menu-level audit logging so monitoring stays controllable and easy to maintain.',
    'Recording repeatable measurements early so optimization outcomes are verifiable.',
  ],
  diagrams: {
    beforeAfter: {
      id: 'diagram-cmo-before-after',
      title: 'Before vs. After — CMO 300-Record Processing',
      caption:
        'Comparison between the manually activated background loop (~30 min, reported) and the on-demand endpoint (~5–10 s, reported; measurement details pending). CMO is kept unexpanded.',
      steps: [
        'Before: Operator manually activates the background loop.',
        'Before: Background service iterates over 300 CMO records against the database (~30 min, reported).',
        'After: User triggers an on-demand request from the application.',
        'After: On-demand endpoint executes refactored queries against the database (~5–10 s, reported; measurement details pending).',
      ],
    },
    dataCorrection: {
      id: 'diagram-data-correction',
      title: 'Data Correction & Audit Trail Flow',
      caption:
        'Correction workflow ensuring every change carries user attribution, a mandatory reason, and field-level diff capture when logging is enabled.',
      steps: [
        'User selects an operational record to correct.',
        'User fills updated values along with mandatory Changed By and Reason fields.',
        'Validation gate rejects empty attribution, empty reason, or unchanged values.',
        'Record is updated in state.',
        'When Menu-Level Logging is On, an audit entry recording who, when, before-to-after diff, and why is written to the Audit Log viewer.',
      ],
    },
    menuLogging: {
      id: 'diagram-menu-logging',
      title: 'Menu-Level Logging Control',
      caption:
        'Runtime monitoring toggle allowing teams to enable or pause audit log capture per menu without interrupting core record updates.',
      steps: [
        'A menu action runs (Data Correction, Data Creation, or CMO Endpoint).',
        'The logging guard checks whether master logging and that specific menu channel are enabled.',
        'If On: append a structured audit entry to the monitoring log viewer.',
        'If Off: skip log write while completing the operational state update.',
      ],
    },
  },
  toc: [
    { id: 'overview', label: 'Overview' },
    { id: 'interactive-demo', label: 'Interactive Redux Demo' },
    { id: 'context-problem', label: 'Context & Problem' },
    { id: 'responsibilities', label: 'My Responsibilities' },
    { id: 'diagrams', label: 'Architecture Diagrams' },
    { id: 'decisions', label: 'Technical Decisions' },
    { id: 'metrics', label: 'Results & Metrics' },
    { id: 'highlights', label: 'Implementation & Lessons' },
  ],
};
