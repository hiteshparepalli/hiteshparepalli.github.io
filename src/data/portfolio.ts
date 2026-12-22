export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface EcosystemStep {
  id: string;
  step: string;
  title: string;
  system: 'Aegis Platform' | 'AegisFramework' | 'OpenAPI Contract';
  shortDesc: string;
  detail: string;
  endpointOrClass: string;
  payloadTitle: string;
  payload: string;
  interviewerNote: string;
}

export interface CapabilityItem {
  title: string;
  badge: string;
  description: string;
  points: string[];
}

export interface TradeOffItem {
  id: string;
  title: string;
  tag: string;
  problem: string;
  decision: string;
  outcome: string;
}

export interface CodeTab {
  id: string;
  label: string;
  filename: string;
  summary: string;
  code: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  location: string;
  role: string;
  domain: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface LeadershipPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  highlightMetric: string;
}

export interface AcceleratorItem {
  title: string;
  impact: string;
  companyContext: string;
  description: string;
  stack: string[];
}

export interface TelemetryGroup {
  title: string;
  subtitle: string;
  points: string[];
}

export interface DoraMetric {
  name: string;
  dimension: 'Speed' | 'Stability';
  description: string;
}

export interface LeaderUsage {
  role: string;
  focus: string;
}

export const PROFILE = {
  name: 'Pavan Hitesh Parepalli',
  monogram: 'PH',
  headline: 'Lead QA Automation Architect & AI Forward Deployed Engineer',
  location: 'Singapore (SGT)',
  email: 'hitesh0766@gmail.com',
  githubUrl: 'https://github.com/hiteshparepalli',
  githubHandle: 'hiteshparepalli',
  summary:
    'Over 13 years leading enterprise QA automation, end-to-end testing activities, and cross-country onshore–offshore teams across Banking, FinTech, and Telecom — building reliable release governance and high-coverage quality gates.',
  subSummary:
    'Beyond strategy and delivery leadership, I operate as a hands-on AI Forward Deployed Engineer designing enterprise solutions that make testing effortless: reusable frameworks like AegisFramework, AI-assisted platforms like Aegis, custom emulators, synthetic data generators, and zero-code tools.',
  education: {
    degree: 'Bachelor of Technology (B.Tech) — Electronics & Communication Engineering',
    institution: 'Jawaharlal Nehru Technological University (JNTU)',
    location: 'Guntur, India',
    year: 'May 2011',
  },
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    value: '13+ yrs',
    label: 'QA & Delivery Leadership',
    detail: 'DBS Bank, Wells Fargo & Verizon — cross-country onshore/offshore squads',
  },
  {
    value: '98%',
    label: 'Automation Coverage',
    detail: 'Critical ISO 20022 payment flows & Salesforce CRM regression suites',
  },
  {
    value: '8h → 1.5h',
    label: 'Regression Acceleration',
    detail: 'Achieved via custom Spring Boot emulators & stub services',
  },
  {
    value: '50% faster',
    label: 'UAT Turnaround',
    detail: 'Business-readable BDD acceptance suites & synthetic data pipelines enabling faster release sign-offs',
  },
];

export const TESTING_LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    id: 'testing-activities',
    title: 'End-to-End Testing Activities',
    subtitle: 'Full STLC & Quality Governance',
    description:
      'Hands-on ownership from requirement analysis and release test strategy through functional, integration, UAT, performance, and production sign-off.',
    points: [
      'Release Test Strategy, Risk-Based Scoping, Traceability Matrices & Defect Removal Efficiency (DRE) tracking',
      'UI, REST/SOAP API, Database, IBM MQ & AWS S3 functional and regression validation',
      'Load, Stress & Spike performance testing with JMeter — zero message loss under peak TPS',
      'Automated shift-left CI/CD quality gates integrated with Jenkins, SonarQube, Jira & Zephyr',
    ],
    highlightMetric: '0 High-Severity Prod Defects on Migrations',
  },
  {
    id: 'cross-country-teams',
    title: 'Cross-Country Team Management',
    subtitle: 'Onshore–Offshore & Multi-Vendor Leadership',
    description:
      'Leading, scaling, and mentoring distributed QA and SDET engineering teams across Singapore and India under tight enterprise release cadences.',
    points: [
      'Managed and mentored onshore–offshore teams of 5–10+ engineers (including 10-engineer Wells Fargo pod)',
      'Owned test estimation, capacity & resource planning, hiring support, and multi-vendor delivery governance',
      'Served as Agile Scrum Master facilitating sprint planning, backlog refinement, standups & retrospectives',
      'Standardized reusable frameworks and coding practices so distributed squads ship consistently',
    ],
    highlightMetric: '10+ Engineers Led Across Borders',
  },
  {
    id: 'user-collaboration',
    title: 'User & Stakeholder Collaboration',
    subtitle: 'Business, Compliance & War-Room Alignment',
    description:
      'Bridging technical teams and end users — translating complex banking and compliance rules into readable BDD suites, self-service tools, and clear sign-off evidence.',
    points: [
      'Embedded in flagship Payment Screening replatforming war-rooms aligning engineering, product & compliance',
      'Partnered with Business Analysts & end users to pioneer automated UAT workflows and expedite sign-offs',
      'Built "Zero-Code" & LLM-assisted authoring portals empowering manual testers and non-technical users',
      'Delivered executive quality dashboards turning raw test runs into actionable release-readiness decisions',
    ],
    highlightMetric: '50% Faster UAT Sign-Off Cycles',
  },
];

export const ENTERPRISE_ACCELERATORS: AcceleratorItem[] = [
  {
    title: 'Custom Spring Boot Test Emulators & Stubs',
    impact: '8h → 1.5h Regression',
    companyContext: 'DBS Bank — Payment Screening',
    description:
      'Simulated upstream and downstream banking interfaces to remove SIT environment bottlenecks and stabilize continuous regression runs.',
    stack: ['Java', 'Spring Boot', 'REST/SOAP', 'Microservices'],
  },
  {
    title: 'Dynamic Payment Test Data Generator',
    impact: '1,000,000+ MX/MT Records',
    companyContext: 'DBS Bank — Sanctions & Volume QA',
    description:
      'Synthesized realistic ISO 20022 (MX) and SWIFT (MT) messages at scale for robust volume, stress, and watchlist filtering validation.',
    stack: ['ISO 20022', 'SWIFT MT', 'Synthetic Data', 'JMeter', 'IBM MQ'],
  },
  {
    title: 'Back-Testing Volume Comparison Engine',
    impact: 'Legacy vs. New Parity',
    companyContext: 'DBS Bank — Replatforming War-Room',
    description:
      'Co-designed side-by-side comparison analytics allowing engineering and compliance teams to verify accuracy and throughput at scale.',
    stack: ['Angular', 'Spring Boot', 'Python', 'Volume Analytics', 'Data Integrity', 'Compliance QA'],
  },
  {
    title: 'Internal Automation CLI (Gemini CLI)',
    impact: 'Code Gen & Self-Healing',
    companyContext: 'DBS Bank — AI Developer Tooling',
    description:
      'Engineered an AI CLI enabling teams to generate automation code, diagnose/fix failures automatically, and migrate Selenium to Playwright (Java).',
    stack: ['Gemini CLI', 'GenAI', 'Playwright Java', 'Migration'],
  },
  {
    title: 'IBM MQ Push Utility',
    impact: 'Direct Queue Injection',
    companyContext: 'DBS Bank — Sanctions & Messaging QA',
    description:
      'Built a dedicated utility for direct MX/MT message queue injection and end-to-end validation of sanctions screening and watchlist matching engines.',
    stack: ['IBM MQ', 'ISO 20022 MX', 'SWIFT MT', 'Java'],
  },
  {
    title: '"Zero-Code" Web App & Automation Framework',
    impact: '85%+ Regression Coverage',
    companyContext: 'Verizon — Legacy Modernization',
    description:
      'Empowered manual testers and business analysts to author and execute automated regression suites without writing code, cutting verification time by 60%.',
    stack: ['Web Portal', 'Selenium BDD', 'UFT Migration', 'Jenkins'],
  },
];

export const SRE_UNIFIED_QUALITY_APP = {
  title: 'SRE Unified Quality App',
  impact: 'Centralized STLC & SDLC Telemetry',
  companyContext: 'DBS Bank — Hyderabad & Singapore',
  description:
    'A centralized full-stack telemetry platform giving engineering, QA, and leadership unified visibility across applications, platforms, and departments — spanning current-year and past-year release health, agile delivery hygiene, repository unit coverage, and DORA performance.',
  stack: ['Spring Boot', 'Angular', 'Jira', 'Jenkins', 'SonarQube', 'I Champ', 'DORA'],
  groups: [
    {
      title: 'Centralized Telemetry (Current & Past Year)',
      subtitle: 'Application Level · Grouped by Platform / Department',
      points: [
        'Stories Released, Test & Automation Coverage, Defects Found, and Impacted User Stories',
        'Orphan User Stories without Test Cases across both SIT and UAT phases',
        'Production / Product Defects tracked alongside Manual & Automation Regression results',
        'Roll-up views at Application level, grouped cleanly by Platform or Department',
      ],
    },
    {
      title: 'Application Quality & Release Trends',
      subtitle: 'Release-over-Release Diagnostics',
      points: [
        'Application-level DRE (Defect Removal Efficiency) tracking',
        'Trend Chart: User Stories vs. Test Cases and Defect Count for every release',
        'Regression Trend comparing execution stability across each release cycle',
      ],
    },
    {
      title: 'Agile, STLC, SDLC & DORA Metrics',
      subtitle: 'Sprint Hygiene & Engineering Performance',
      points: [
        'Agile Trend Charts: Issues pulled over to the next sprint & Team Velocity',
        'Requirement Defects (story changes after sprint start) & un-groomed (No Grooming) stories',
        'Repository-wise Unit Coverage breakdown across services',
        'DevOps Research and Assessment (DORA) metrics & historical trends',
      ],
    },
  ] as TelemetryGroup[],
  impactStory:
    'Built by unifying Jira, Jenkins, SonarQube, and I Champ data feeds into one automated Spring Boot + Angular telemetry platform — eliminating manual spreadsheet reporting and turning every release cycle into measurable evidence. By flagging orphan stories in SIT/UAT early, tracking manual vs. automated regression gaps, and monitoring DRE before sign-off, teams systematically drove automation coverage toward 98% while significantly reducing production defects.',
  leaderUsage: [
    {
      role: 'Engineering & QA Managers',
      focus:
        'Benchmark DRE, production defect leakage, and repo-wise unit coverage across applications to spot systemic quality debt and direct automation investment where risk is highest.',
    },
    {
      role: 'Platform Leads',
      focus:
        'View Department/Platform roll-ups comparing release trends, regression stability, and DORA health to improve application resilience, deployment confidence, and engineering standards.',
    },
    {
      role: 'Delivery Leads & Scrum Masters',
      focus:
        'Use sprint carryover, late requirement defects, un-groomed (No Grooming) story counts, and team velocity trends to coach squads, protect sprint scope, and improve team performance.',
    },
  ] as LeaderUsage[],
  doraSummary:
    'Tracks all four DevOps Research and Assessment (DORA) metrics over time so teams can balance delivery speed with production stability — accelerating releases without trading away quality.',
  doraMetrics: [
    {
      name: 'Deployment Frequency',
      dimension: 'Speed',
      description:
        'Measures how often releases reach production, helping teams favor smaller, lower-risk deployments over large batched releases.',
    },
    {
      name: 'Lead Time for Changes',
      dimension: 'Speed',
      description:
        'Tracks elapsed time from code commit to production, exposing CI/CD, review, and testing bottlenecks slowing delivery.',
    },
    {
      name: 'Change Failure Rate',
      dimension: 'Stability',
      description:
        'Monitors the percentage of deployments causing incidents or rollbacks, ensuring higher velocity does not increase production defects.',
    },
    {
      name: 'Failed Deployment Recovery Time',
      dimension: 'Stability',
      description:
        'Measures how quickly teams restore service after a failed deployment, quantifying rollback readiness and operational resilience.',
    },
  ] as DoraMetric[],
};

export const ECOSYSTEM_STEPS: EcosystemStep[] = [
  {
    id: 'rta',
    step: '01',
    title: 'RTA: Release Test Approach',
    system: 'Aegis Platform',
    shortDesc: 'Past similar stories/defects + AI release test guidance',
    detail:
      'Helps testers plan testing for any User Story, Bug, or issue in the planned Fix Version by surfacing past similar stories and defects that were previously developed and tested — so the team knows prior changes and amendments before testing starts. That historical context plus the current story/bug details are fed to the AI (LLM) using fixed prompts to produce actionable release test guidance covering Change Background, Positive, Negative, and Edge Case high-level scenarios.',
    endpointOrClass: 'RtaService + SimilaritySearchService (pg_trgm) + Fixed LLM Prompts',
    payloadTitle: 'RTA Prompt Inputs & AI Output',
    payload: `// Inputs fed to AI (LLM) with fixed RTA prompt:
//   1. Current User Story / Bug details (planned Fix Version)
//   2. Past similar stories & defects developed and tested
//      (prior changes & amendments ranked via pg_trgm)

// Structured Release Test Approach output:
//   • Background of the change (if any)
//   • Positive high-level scenarios
//   • Negative high-level scenarios
//   • Edge Case high-level scenarios`,
    interviewerNote:
      'Grounding the LLM in past similar stories and defects prevents generic test advice and highlights historical regressions or amendments specific to the feature area.',
  },
  {
    id: 'design',
    step: '02',
    title: 'Design BDD Scenarios',
    system: 'Aegis Platform',
    shortDesc: 'Approved RTA + BDD prompt → accurate scenarios',
    detail:
      'Helps testers prepare accurate BDD scenarios for every issue whose RTA is planned. The AI (LLM) is fed the BDD authoring prompt together with the current requirement and the planned, approved RTA from Stage 01. Once created, testers can immediately execute them manually by adding them to the Execution module, or create Test tickets directly in Jira or In-House Work Items.',
    endpointOrClass: 'POST /api/v1/projects/{id}/test-design/commit-drafts',
    payloadTitle: 'Generated BDD Scenario Contract',
    payload: `// Inputs: BDD Prompt + Requirement + Planned & Approved RTA
@DSP-42
Feature: Watchlist Screening Status Validation

  @DSP-42 @SIT
  Scenario: Flagged ISO 20022 payment routes to manual review
    Given a valid MX payment payload triggers a watchlist hit
    When the screening engine evaluates the transaction
    Then status is recorded as "PENDING_REVIEW"

// Next step: Add to Execution Module (Manual) OR Create Test in Jira / In-House`,
    interviewerNote:
      'Chaining the approved RTA directly into BDD generation keeps scenarios anchored to approved scope, and human review prevents noisy tickets from flooding Jira.',
  },
  {
    id: 'automation',
    step: '03',
    title: 'Automation',
    system: 'AegisFramework',
    shortDesc: 'External Playwright framework built to ease automation',
    detail:
      'Sits directly between BDD Scenario Design and Test Execution. Currently powered by the external AegisFramework built on Playwright to simplify end-to-end UI, REST API, SQL database, and AWS S3 automation — giving teams a fluent Java DSL, zero Cucumber hook boilerplate, and reusable cross-layer steps (covered in detail in the AegisFramework section below).',
    endpointOrClass: 'aegis-core (Playwright · Cucumber 7 · JUnit 5 · HttpClient 5)',
    payloadTitle: 'Zero-Hook Automation Wiring',
    payload: `@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features")
@ConfigurationParameter(
  key = Constants.PLUGIN_PROPERTY_NAME,
  value = "pretty, "
        + "com.aegis.report.AegisExecutionPublisherPlugin, "
        + "com.aegis.report.AegisExtentCucumberPlugin"
)
public class TestRunner {}`,
    interviewerNote:
      'Decoupling automation into a standalone reusable library keeps the execution layer clean — teams can run AegisFramework in CI or locally without tying scripts to the UI app.',
  },
  {
    id: 'execute',
    step: '04',
    title: 'Execute: Manual & Automation',
    system: 'OpenAPI Contract',
    shortDesc: 'Live token-posted runs, Jira sync & last-5 history',
    detail:
      'Executes designed scenarios either manually directly in Aegis (storing results and syncing back to Jira if needed) or automatically via external frameworks like AegisFramework connecting with a dedicated Execution Token to post live results. Once finished, testers can create tests back into Jira / In-House as needed. Every test result displays its history from the last five executions so teams immediately see when a failure started or if it fails every release.',
    endpointOrClass: 'Manual Execution + /api/v1/external/** (Bearer aegis_tok_...)',
    payloadTitle: 'Live External Result + Last-5 History',
    payload: `// Manual: Record directly in Aegis & sync back to Jira
// Automation: Connect via dedicated Bearer aegis_tok_********

POST /api/v1/external/test/finish
{
  "testId": 105,
  "status": "FAILED",
  "exception": "AssertionFailedError: Expected <CLOSED> but was <OPEN>"
}

// Result View shows Last 5 Executions per Test Case:
// [PASS] [PASS] [FAIL] [FAIL] [FAIL]  → Regression started 3 runs ago`,
    interviewerNote:
      'Pairing live token-scoped ingestion with a last-5 execution history turns raw pass/fail counts into instant triage signal — spotting flaky tests and release-over-release regressions at a glance.',
  },
];

export const AEGIS_PLATFORM_CAPABILITIES: CapabilityItem[] = [
  {
    title: 'Admin Console & Pluggable Integrations',
    badge: 'Multi-Connection',
    description:
      'Four dedicated admin screens for managing LLM providers, optional issue trackers, RBAC users, and versioned prompt templates.',
    points: [
      'Multi-connection LLM (API or CLI) & optional Jira adapter (IssueTrackerAdapter)',
      'Live Test Connection verification with latency & Primary/Secondary priority',
      'Configurable IN_HOUSE vs EXTERNAL_TRACKER sources & ticket key patterns (DSP-TC-001)',
      'Versioned GPT Prompt Manager (WORK_ITEM_ENHANCE, ISSUE_TEST_APPROACH, RTA_STRATEGY)',
    ],
  },
  {
    title: 'Release Test Approach (RTA)',
    badge: 'pg_trgm + AI',
    description:
      'Structured release test planning linking requirements, historical defect intelligence, and rich-text strategy authoring.',
    points: [
      'Fix Version scope loader supporting both in-house items and external Jira sync',
      'Top-10 Summary NLP Similarity Search surfacing past similar stories & defects',
      'Fixed LLM prompts generating Change Background, Positive, Negative & Edge Case scenarios',
      'Tiptap rich-text editor & new-tab Issue Details drill-down with mandatory Story/Bug checks',
    ],
  },
  {
    title: 'Two-Tab BDD Test Design',
    badge: 'Human-in-the-Loop',
    description:
      'End-to-end repository and drill-down workflow turning release scope into clean, traceable Gherkin scenarios.',
    points: [
      'Feeds BDD prompt + requirement + planned & approved RTA into scenario generation',
      'Release → Issues → Test Cases drill-down with Parent Key filtering & @<PARENT_KEY> tags',
      'Save to Test Design Only, add to Execution (Manual), or publish to Work Items / Jira',
      'Source-aware 3-choice bulk deletion & one-click Create Execution handoff',
    ],
  },
  {
    title: 'Unified Execution Hub & Retries',
    badge: 'Manual + Framework',
    description:
      'Central command center combining manual QA runs and live automated execution streams from CI or external frameworks.',
    points: [
      'Separates MANUAL vs FRAMEWORK runs (locks manual execution on framework runs)',
      'Automatic retry grouping (Run 1, Run 2) with expandable BDD steps & stack traces',
      'Last-5 execution trend lookup across prior runs per test case',
      'Execution-to-tracker and manual-from-failed remediation workflows',
    ],
  },
  {
    title: 'Developer Experience & API Specs',
    badge: 'OpenAPI 3.0.3',
    description:
      'Self-service integration assets baked directly into the platform for external automation teams and CI engineers.',
    points: [
      'Built-in interactive HTML API Playbook for testing live token workflows',
      'Downloadable OpenAPI 3.0.3 specification (aegis-external-execution-openapi.json)',
      'Multi-language integration samples for AegisFramework, Playwright, JUnit & CI',
      'Stateless CORS configuration scoped specifically to /api/v1/external/**',
    ],
  },
];

export const AEGIS_PLATFORM_TRADEOFFS: TradeOffItem[] = [
  {
    id: 'auth',
    title: 'Dual Authentication Boundary: JWT + Scoped Execution Tokens',
    tag: 'Security',
    problem:
      'Human users need interactive role-based UI sessions (ADMIN, LEAD, USER), while CI runners and test frameworks need headless, non-interactive ingestion without broad account credentials.',
    decision:
      'Separated interactive JWT RBAC from a dedicated ExecutionTokenAuthenticationFilter guarding /api/v1/external/**. Tokens are SHA-256 hashed at rest and bound immutably to (project_id, user_id).',
    outcome:
      'Automation pipelines cannot spoof another project or user, tokens can be revoked individually, and last_used_at provides clear audit visibility.',
  },
  {
    id: 'crypto',
    title: 'AES-256-GCM Credential Encryption at Rest',
    tag: 'Data Protection',
    problem:
      'Admins configure multiple external LLM API keys and Jira tokens inside the platform database.',
    decision:
      'Implemented AesGcmCryptoService to encrypt all third-party credentials at rest with masked UI responses (••••1234) so plaintext secrets never leave the backend after entry.',
    outcome:
      'Zero credential leakage through REST responses or accidental database dumps while keeping multi-connection administration self-service.',
  },
  {
    id: 'parity',
    title: 'Zero-Config Local Dev Parity vs. Production Postgres',
    tag: 'DX & Architecture',
    problem:
      'Full-stack platforms with AI and Jira integrations often frustrate reviewers and developers during local setup.',
    decision:
      'Built a zero-config H2 dev profile with built-in sandbox AI/Jira adapters alongside common + PostgreSQL-specific Flyway migrations (V1–V5, including pg_trgm indexes on Neon).',
    outcome:
      'Local startup takes two commands with zero external dependencies, while production keeps strict relational migration safety and trigram NLP search.',
  },
  {
    id: 'cloud',
    title: 'Single-Container Docker & 512 MB JVM Tuning',
    tag: 'Cloud Ops & Cost',
    problem:
      'Running separate frontend, backend, and database services inflates cloud costs for portfolio and pilot deployments.',
    decision:
      'Authored a 3-stage Dockerfile embedding the compiled React 19 bundle into the Spring Boot 3.5 fat JAR, tuned the JVM for 512 MB RAM (-Xms128m -Xmx280m -XX:+UseSerialGC), paired it with Neon Serverless Postgres, and automated SGT resume/suspend windows via GitHub Actions.',
    outcome:
      'Clean single-artifact deployment on Render free tier with predictable memory footprint and automated off-hours cost control.',
  },
  {
    id: 'retries',
    title: 'Logical Test vs. Individual Attempt Data Modeling',
    tag: 'Data Modeling',
    problem:
      'Flaky test retries inflate failure counts when every run is logged as a flat row, distorting release readiness metrics.',
    decision:
      'Normalized into execution_tests (logical test item grouped by execution_id + test_summary) and execution_test_runs (Run 1, Run 2, ...).',
    outcome:
      'Summary bars count each unique scenario once using its latest attempt status, while preserving full stack traces and timestamps for every historical retry.',
  },
];

export const AEGIS_ROADMAP = [
  { id: '3.7', title: 'Test Automation Generation', status: 'Planned (MVP-3+)' },
  { id: '3.9', title: 'Release Overview & Smart Coverage', status: 'Planned (MVP-3+)' },
  { id: '3.10', title: 'Release Sign-Off Governance', status: 'Planned (MVP-3+)' },
  { id: '3.11', title: 'CLI / IDE Integration', status: 'Planned (MVP-3+)' },
];

export const FRAMEWORK_PILLARS: CapabilityItem[] = [
  {
    title: 'Zero Cucumber Hooks for Consumers',
    badge: 'ConcurrentEventListener',
    description:
      'Consumer repositories write zero @Before/@After boilerplate. One listener registration in the JUnit 5 Suite Runner orchestrates the entire lifecycle.',
    points: [
      'Automatic browser startup, teardown & trace attachment on failure',
      'Thread-local context cleanup guaranteeing leak-free parallel execution',
      'Per-step ExtentReports 5 logging & screenshot hooks out of the box',
    ],
  },
  {
    title: 'Fluent 4-Layer Screenplay-Inspired DSL',
    badge: 'UI · API · DB · S3',
    description:
      'Consistent, self-documenting Java verbs unify cross-layer end-to-end journeys inside a single Maven dependency (com.aegis:aegis-core).',
    points: [
      'UI: Locate, Click, Type, Select, Mouse, Keyboard, Wait, Get, Verify, Alerts',
      'API: AegisGET, AegisPOST, AegisPUT, AegisDELETE, AegisPATCH, AegisResponse',
      'Data: Use.db(...) with HikariCP pooling & Use.s3(...) via AWS SDK v2',
    ],
  },
  {
    title: 'Thread-Safe Session & Global Store',
    badge: 'Aegis Store',
    description:
      'Explicitly separates per-test isolated state from suite-wide shared state while preserving original Java object types.',
    points: [
      'Aegis.setSession(key).value(obj) — isolated per scenario/thread, destroyed after test',
      'Aegis.setGlobal(key).value(obj) — ConcurrentHashMap shared safely across threads',
      'Zero state bleed during parallel Cucumber execution',
    ],
  },
  {
    title: 'Hard/Soft Ensure & Visual Diagnostics',
    badge: 'Quality Signal',
    description:
      'Combines readable assertions with instant visual context so diagnosing failures takes seconds rather than log spelunking.',
    points: [
      'Ensure hard & soft assertions backed by SoftAssertionCollector',
      'ElementHighlighter highlights the active target element in light red',
      'Optional Locate screenshots captured automatically at verification points',
    ],
  },
  {
    title: 'Enterprise Reporter & Payload Extraction',
    badge: 'ExtentReports 5',
    description:
      'Public Reporter facade keeps HTML reports fast, lightweight, and easy for BAs, QAs, and developers to inspect.',
    points: [
      'Standalone pure .json / .xml / .txt files (EXTERNAL_LINK pill bar or INLINE_EMBED)',
      'Automatic sensitive header masking (Authorization, tokens, API keys)',
      'Maven Failsafe retry report replacement for accurate rerun evidence',
    ],
  },
  {
    title: 'Closed-Loop Aegis Execution Publisher',
    badge: 'OpenAPI Adapter',
    description:
      'Streams live execution telemetry straight to Aegis Platform over its 5 OpenAPI endpoints with full retry & tag awareness.',
    points: [
      'Controlled via framework.properties, env vars (${VAR}), or runtime -D flags',
      'Publishes scenario summary, BDD steps, @story:/@ref: tags & stack traces',
      'Ordered before Extent listener so soft failures propagate prior to cleanup',
    ],
  },
];

export const FRAMEWORK_CODE_TABS: CodeTab[] = [
  {
    id: 'ui',
    label: 'UI DSL (Playwright)',
    filename: 'OrderPortalSteps.java',
    summary:
      'Lazy, named Locate elements produce readable report steps automatically, paired with fluent action wrappers and visual highlighting.',
    code: `Locate userField = Locate.the("Username Input").withId("username");
Locate passField = Locate.the("Password Input").withId("password");
Locate priority  = Locate.the("Priority Select").withCss("#priority");
Locate submitBtn = Locate.the("Submit Order Button").withXpath("//button[@type='submit']");

Browser.open("portalApp");
Type.into(userField).withValue("alice");
Type.into(passField).secret("secret-pass");
Select.option("EXPRESS").from(priority);
Click.on(submitBtn).ifPresent(Duration.ofSeconds(5));

Ensure.that(Locate.the("Confirmation Banner").withCss(".banner"))
      .containsText("Order ORD-1001 submitted");`,
  },
  {
    id: 'api',
    label: 'API DSL (HttpClient 5)',
    filename: 'OrderApiSteps.java',
    summary:
      'Branded Aegis* verbs run on Apache HttpClient 5 for SSL/proxy/multipart control, JSONPath extraction, schema checks, and SLA assertions.',
    code: `AegisResponse auth = AegisPOST.to("authService")
    .endpoint("/oauth/token")
    .send(Map.of("clientId", "demo", "clientSecret", "\${API_SECRET}"));

String token = auth.assertStatus(200).extract("$.access_token");
Aegis.setSession("bearerToken").value(token);

AegisResponse created = AegisPOST.to("orderService")
    .endpoint("/orders")
    .authBearer(Aegis.sessionVariable("bearerToken"))
    .queryParam("dryRun", "false")
    .send(Map.of("customer", "bob", "item", "LAPTOP"));

created.assertStatus(201)
       .assertResponseTimeUnder(Duration.ofMillis(500));`,
  },
  {
    id: 'store',
    label: 'Store & Multi-Layer',
    filename: 'CrossLayerJourney.java',
    summary:
      'Combine API token chaining, pooled JDBC verification (HikariCP), AWS S3 artifacts, and thread-safe session/global state cleanly.',
    code: `// Isolated per test thread — cleared automatically on completion
Aegis.setSession("currentUser").value("carol");

// Shared safely across parallel threads via ConcurrentHashMap
Aegis.setGlobal("suiteBanner").value("AEGIS-ENTERPRISE");

// Pooled multi-DB query resolved from environments.json
List<Map<String, Object>> rows = Use.db("ordersDb")
    .query("SELECT id, item, status FROM orders WHERE customer = ?")
    .param("bob")
    .asList();

// Public Reporter facade with standalone JSON/XML attachments
Reporter.log("Verified persisted order rows", true);
Reporter.logJson("Order Query Snapshot", rows);`,
  },
  {
    id: 'runner',
    label: 'Zero-Hook Runner',
    filename: 'TestRunner.java & framework.properties',
    summary:
      'Consumers add two ConcurrentEventListeners once. Publisher runs before Extent so soft-assertion failures report accurately before teardown.',
    code: `@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features")
@ConfigurationParameter(
    key = Constants.PLUGIN_PROPERTY_NAME,
    value = "pretty, "
          + "com.aegis.report.AegisExecutionPublisherPlugin, "
          + "com.aegis.report.AegisExtentCucumberPlugin"
)
public class TestRunner {}

# framework.properties (or pass as -D runtime flags in CI)
aegis.publish.enabled=true
aegis.publish.url=\${AEGIS_BASE_URL}
aegis.publish.token=\${AEGIS_PUBLISH_TOKEN}
aegis.publish.cycle=SIT
aegis.publish.failOnError=false`,
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: 'Jan 2023 – Present',
    company: 'DBS Bank',
    location: 'Singapore',
    role: 'AI Solutions & QA Lead (Forward Deployed Engineering) · Automated QA Specialist',
    domain: 'Payment Screening · ISO 20022 MX / SWIFT MT · GenAI Tooling',
    highlights: [
      'Embedded in a high-intensity war-room for DBS Bank’s flagship Payment Screening replatforming initiative, owning end-to-end delivery across feature design, implementation, automation, and rapid defect resolution.',
      'Architected a full-stack enterprise GenAI Quality Engineering platform (Java Spring Boot, Angular) automating requirement analysis, scenario drafting, test creation, execution, and reporting — reaching 98% coverage across critical payment flows and cutting authoring time by 40%.',
      'Engineered an internal Automation CLI integrating Gemini CLI to generate test code, diagnose and self-heal failures, and automate Selenium-to-Playwright (Java) codebase migration.',
      'Co-designed a Back-Testing volume comparison engine enabling side-by-side accuracy and throughput validation across legacy and replatformed screening engines.',
      'Built custom high-throughput Spring Boot test emulators and stub services, eliminating SIT blockers and reducing regression execution time from 8 hours to 1.5 hours.',
      'Pioneered automated UAT workflows (50% faster turnaround), built a dynamic synthetic Test Data Generator synthesizing 1,000,000+ ISO 20022 MX/MT records, and led JMeter load/stress/spike validation achieving zero message loss under peak TPS.',
    ],
    tags: ['Forward Deployed AI', 'Gemini CLI', 'Spring Boot', 'Angular', 'ISO 20022 MX/MT', 'Playwright', 'JMeter', 'Jenkins'],
  },
  {
    period: 'Dec 2021 – Aug 2022',
    company: 'Wells Fargo',
    location: 'Hyderabad, India',
    role: 'Assistant Vice President (AVP) – Test & Delivery Lead',
    domain: 'Commercial Banking · Wholesale Account Opening · Salesforce CRM',
    highlights: [
      'Led end-to-end quality engineering for the mission-critical Wholesale Account Opening platform during its Angular-to-React migration, delivering with zero high-severity production defects.',
      'Built and mentored a high-performing offshore team of 10 engineers, driving estimation, multi-vendor governance, and Agile Scrum Master execution across distributed squads.',
      'Architected a scalable Salesforce CRM automation framework using WebdriverIO with TypeScript, elevating automated UI regression pass rates to 98%.',
      'Integrated Rest Assured API and UI regression suites into Jenkins CI/CD pipelines for shift-left defect prevention and automated commercial banking UAT sign-offs.',
    ],
    tags: ['Leadership (10 Engineers)', 'WebdriverIO', 'TypeScript', 'Rest Assured', 'Salesforce CRM', 'React', 'Scrum Master'],
  },
  {
    period: 'Feb 2018 – Dec 2021',
    company: 'DBS Bank',
    location: 'Hyderabad, India',
    role: 'Senior Associate – Full-Stack QA & Automation Lead',
    domain: 'Sanctions & Watchlist Filtering · SRE Quality Engineering',
    highlights: [
      'Architected and shipped an enterprise SRE Unified Quality Web Application (Java Spring Boot + Angular, used across Hyderabad and Singapore teams) integrating Jira, Jenkins, SonarQube, and I Champ to track Defect Removal Efficiency (DRE), release trends, coverage, unit tests, DORA metrics, and squad velocity.',
      'Developed an IBM MQ Push Utility for MX/MT messages alongside a high-volume synthetic data generator producing over 1,000,000 records for resilience and load validation.',
      'Standardized enterprise BDD automation frameworks (Java, Selenium, Cucumber), cutting manual regression cycles from days to hours, and resolved DB connection bottlenecks via JMeter profiling.',
    ],
    tags: ['Spring Boot', 'Angular', 'IBM MQ', 'SRE Quality Metrics', 'DORA', 'Cucumber BDD', 'SonarQube', 'JMeter'],
  },
  {
    period: 'Aug 2015 – Feb 2018',
    company: 'Verizon',
    location: 'Hyderabad, India',
    role: 'Specialist – Automation Engineering',
    domain: 'Telecom · Legacy Modernization · Zero-Code Automation',
    highlights: [
      'Led legacy modernization migrating HP UFT/QTP scripts to Selenium Cucumber BDD, expanding automated regression coverage to 85%+.',
      'Designed and deployed a full-stack "Zero-Code" web application and integrated automation framework empowering manual testers and business analysts to execute automated suites without coding.',
      'Embedded automated sanity/health-check gates into Jenkins pipelines (60% faster release verification) and executed JMeter concurrency benchmarks under heavy subscriber load.',
    ],
    tags: ['Zero-Code Platform', 'Selenium BDD', 'UFT Migration', 'Jenkins CI/CD', 'JMeter'],
  },
  {
    period: 'Jun 2013 – Aug 2015',
    company: 'Xeno Soft Technologies',
    location: 'Hyderabad, India',
    role: 'Test Engineer',
    domain: 'Billing & Invoice Processing Systems',
    highlights: [
      'Promoted from Manual Tester to Automation Specialist within 6 months after designing and deploying a custom TestNG Data-Driven Framework with Selenium WebDriver.',
      'Automated the XT Bills billing system and delivered the Cinemark Invoice Processing POC, migrating 100% of critical manual regression cases to automated suites.',
    ],
    tags: ['TestNG', 'Selenium WebDriver', 'Data-Driven Framework', 'Traceability'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Test Automation & Performance',
    description: 'Reusable frameworks spanning UI, API, DB, cloud storage & load.',
    items: [
      'AegisFramework',
      'Playwright (Java)',
      'Cucumber 7 BDD',
      'JUnit 5 & Failsafe',
      'Apache HttpClient 5',
      'Selenium WebDriver',
      'WebdriverIO',
      'Rest Assured',
      'ExtentReports 5',
      'JMeter (Load / Stress / Spike)',
    ],
  },
  {
    title: 'QA Leadership & Delivery Governance',
    description: 'Cross-country team management, user alignment & release quality.',
    items: [
      'Onshore–Offshore Teams (5–10+)',
      'Multi-Vendor Governance',
      'Agile / Scrum Master',
      'Test Strategy & RTA',
      'Automated UAT & Sign-Off',
      'Defect Removal Efficiency (DRE)',
      'DORA Metrics (Speed & Stability)',
      'Estimation & Resource Planning',
      'Shift-Left CI/CD Quality Gates',
    ],
  },
  {
    title: 'AI, LLMs & Agentic Tooling',
    description: 'Practical AI integrated directly into developer and QA workflows.',
    items: [
      'Generative AI SDLC Platforms',
      'Gemini CLI Integration',
      'Prompt Versioning & Routing',
      'Automated Code Generation',
      'Self-Healing Failure Diagnosis',
      'Selenium → Playwright Migration',
      'NLP Similarity Search (pg_trgm)',
    ],
  },
  {
    title: 'Full-Stack Platform Engineering',
    description: 'Building internal engineering portals, APIs, and custom emulators.',
    items: [
      'Java 21',
      'Spring Boot 3.5',
      'Spring Security (JWT & RBAC)',
      'Python',
      'React 19',
      'Angular',
      'TypeScript',
      'REST / OpenAPI 3.0.3',
      'Custom Emulators & Stubs',
    ],
  },
  {
    title: 'Banking & FinTech Messaging',
    description: 'Deep domain specialization across regulated financial platforms.',
    items: [
      'ISO 20022 (MX)',
      'SWIFT (MT)',
      'IBM MQ',
      'Payment & Transaction Screening',
      'Sanctions & Watchlist Filtering',
      'Wholesale Account Opening',
      'Salesforce CRM',
    ],
  },
  {
    title: 'Cloud, Data, Security & DevOps',
    description: 'Production readiness, cost optimization, and secure delivery pipelines.',
    items: [
      'Docker (Multi-Stage)',
      'GitHub Actions',
      'Jenkins (Pipeline as Code)',
      'Render & Neon Postgres',
      'PostgreSQL 16 & Flyway',
      'Oracle & MS SQL Server',
      'AWS S3 (SDK v2)',
      'AES-256-GCM & SHA-256 Auth',
      'SonarQube, Jira & Zephyr',
    ],
  },
];
