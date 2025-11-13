export interface SignalMetric {
  label: string
  value: string
  detail: string
}

export const signalMetrics: SignalMetric[] = [
  { label: 'Integrated Sources', value: '85+', detail: 'Central banks, regulators, trade bureaus, and fintech APIs across 27 African markets.' },
  { label: 'Normalized Datasets', value: '12 TB', detail: 'Macroeconomics, FX, trade corridors, digital payments, mobility, climate, and alternative data.' },
  { label: 'Latency SLA', value: '< 10 min', detail: 'Streaming ingestion with incremental harmonization and anomaly detection.' },
  { label: 'Subnet Contributors', value: '350+', detail: 'Validators, data miners, and auditors rewarded in TAO on the Fintegrate Bittensor subnet.' },
]

export interface Pillar {
  title: string
  points: string[]
}

export const pillars: Pillar[] = [
  {
    title: 'Data Pipeline Layer',
    points: [
      'Connectors for public registries, bureaus, and regulatory feeds.',
      'Licensed partnerships for private fintech, telecom, and logistics data.',
      'ETL automations for schema alignment, deduplication, and metadata enforcement.',
    ],
  },
  {
    title: 'Storage & Access',
    points: [
      'Hybrid PostgreSQL + DuckDB warehouse optimized for temporal analytics.',
      'Unified REST + GraphQL API Gateway with consumption metering.',
      'Granular entitlement, audit logging, and usage-based billing hooks.',
    ],
  },
  {
    title: 'Analytics & Visualization',
    points: [
      'Sector dashboards for macro trends, FX exposure, trade lanes, ESG, and more.',
      'Dynamic cohorting, alerting, and AI-assisted narrative briefings.',
      'Self-service exports into BI tooling, research workflows, or embedded apps.',
    ],
  },
]

export interface Architecture {
  name: string
  description: string
  tags: string[]
}

export const architecture: Architecture[] = [
  {
    name: 'Collection',
    description: 'Streaming connectors and scrapers normalize public, private, and alt data into canonical events.',
    tags: ['Central Bank APIs', 'Custom Scrapers', 'Webhook Intake'],
  },
  {
    name: 'Processing',
    description: 'ETL graph orchestrates cleaning, enrichment, deduping, and reference data joins across markets.',
    tags: ['dbt', 'Temporal Jobs', 'Quality Gates'],
  },
  {
    name: 'Serving',
    description: 'Unified access via API gateway, analytics workspaces, and partners marketplace with SLA-backed contracts.',
    tags: ['REST', 'GraphQL', 'Streaming Feeds'],
  },
  {
    name: 'Decentralized Layer',
    description: 'Fintegrate Bittensor subnet incentivizes contribution, validation, and scoring of datasets on-chain.',
    tags: ['TAO Rewards', 'Reputation', 'Provenance'],
  },
]

export interface RoadmapPhase {
  phase: string
  title: string
  items: string[]
}

export const roadmap: RoadmapPhase[] = [
  {
    phase: 'Phase 1 · Q1–Q2',
    title: 'Subscription Intelligence Platform',
    items: [
      'Launch API tiers with metered usage and enterprise SLAs.',
      'Release macroeconomic, trade, and payments dashboards.',
      'Offer white-glove data onboarding for financial institutions.',
    ],
  },
  {
    phase: 'Phase 2 · Q3–Q4',
    title: 'Tokenized Data Economy',
    items: [
      'Activate Bittensor subnet for contributor incentives.',
      'Enable staking for data validators and anomaly hunters.',
      'Record dataset provenance on-chain with immutable scoring.',
    ],
  },
  {
    phase: 'Phase 3 · 2026',
    title: 'Developer Marketplace',
    items: [
      'Open marketplace for third-party analytics models and bespoke datasets.',
      'Revenue sharing for community-built insights and automation scripts.',
      'Support AI agents that transact data using programmable TAO flows.',
    ],
  },
]

export type ColumnType = 'Rank' | 'Company' | 'String' | 'Period' | 'Money' | 'Integer'
export type ColumnAlign = 'left' | 'center' | 'right'

export interface LeaderboardColumn {
  key: string
  label: string
  type: ColumnType
  align?: ColumnAlign
}

export const leaderboardColumns: LeaderboardColumn[] = [
  { key: 'rank', label: '#', type: 'Rank', align: 'center' },
  { key: 'company', label: 'Company', type: 'Company' },
  { key: 'country', label: 'Country', type: 'String' },
  { key: 'reporting_period', label: 'Period', type: 'Period' },
  { key: 'revenue', label: 'Revenue', type: 'Money' },
  { key: 'net_profit', label: 'Net Profit', type: 'Money' },
  { key: 'cash_flow', label: 'Cash Flow', type: 'Money' },
  { key: 'employee_count', label: 'Team', type: 'Integer', align: 'right' },
]

export const currencySymbolMap: Record<string, string> = {
  // USD
  USD: '$',
  Dollar: '$',

  // EUR
  EUR: '€',
  Euro: '€',

  // GBP
  GBP: '£',
  'GBP£': '£',

  // JPY
  JPY: '¥',
  Yen: '¥',

  // CNY
  CNY: '¥',
  'Yuan Renminbi': '¥',

  // KES
  KES: 'KES',

  // AZN
  Manat: '₼',

  // CZK
  Koruna: 'Kč',

  // UAH
  Hryvnia: '₴',

  // HNL
  Lempira: 'L',

  // ZAR
  ZAR: 'R',
  Rand: 'R',

  // PHP (Philippine Peso)
  PHP: '₱',

  // COP (Colombian Peso - uses $)
  COP: '$',

  // MXN (Mexican Peso - uses $)
  MXN: '$',

  // ARS (Argentine Peso)
  Peso: '$',

  // IDR
  IDR: 'Rp',
  Rupiah: 'Rp',

  // KRW
  KRW: '₩',
  Won: '₩',

  // IRR/YER
  Rial: '﷼',

  // BRL
  BRL: 'R$',
  Real: 'R$',

  // NOK
  NOK: 'kr',
  Krone: 'kr',

  // KZT
  Tenge: '₸',

  // ANG
  Guilder: 'ƒ',

  // PEN
  Sol: 'S/',

  // PLN
  PLN: 'zł',
  Zloty: 'zł',

  // Franc (generic)
  Franc: 'Fr',

  // CHF
  CHF: 'Fr',

  // XOF (West African CFA)
  XOF: 'Fr',
}
