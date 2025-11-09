import { useEffect, useMemo, useState } from 'react'
import { NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'

import './App.css'
import qqIcon from './assets/qq-icon.svg'

const signalMetrics = [
  { label: 'Integrated Sources', value: '85+', detail: 'Central banks, regulators, trade bureaus, and fintech APIs across 27 African markets.' },
  { label: 'Normalized Datasets', value: '12 TB', detail: 'Macroeconomics, FX, trade corridors, digital payments, mobility, climate, and alternative data.' },
  { label: 'Latency SLA', value: '< 10 min', detail: 'Streaming ingestion with incremental harmonization and anomaly detection.' },
  { label: 'Subnet Contributors', value: '350+', detail: 'Validators, data miners, and auditors rewarded in TAO on the Fintegrate Bittensor subnet.' },
]

const pillars = [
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

const architecture = [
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

const roadmap = [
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

const leaderboardColumns = [
  { key: 'rank', label: '#', type: 'Rank', align: 'center' },
  { key: 'company', label: 'Company', type: 'Company' },
  { key: 'country', label: 'Country', type: 'String', align: 'left' },
  { key: 'reporting_period', label: 'Period', type: 'Period' },
  { key: 'revenue', label: 'Revenue', type: 'Money', align: 'right' },
  { key: 'net_profit', label: 'Net Profit', type: 'Money', align: 'right' },
  { key: 'cash_flow', label: 'Cash Flow', type: 'Money', align: 'right' },
  { key: 'employee_count', label: 'Team', type: 'Integer', align: 'right' },
]

const currencySymbolMap = {
  USD: '$',
  Dollar: '$',
  EUR: '€',
  Euro: '€',
  GBP: '£',
  'GBP£': '£',
  Yen: '¥',
  JPY: '¥',
  'Yuan Renminbi': '¥',
  CNY: '¥',
  KES: 'KES',
  Manat: '₼',
  Koruna: 'Kč',
  Hryvnia: '₴',
  Lempira: 'L',
  'South Africa': 'R',
  ZAR: 'R',
  Peso: '₱',
  COP: '₱',
  MXN: '₱',
  Rupiah: 'Rp',
  IDR: 'Rp',
  Won: '₩',
  KRW: '₩',
  Rial: '﷼',
  Real: 'R$',
  BRL: 'R$',
  Krone: 'kr',
  NOK: 'kr',
  'Yuan Renmimbi': '¥',
  Tenge: '₸',
  Guilder: 'ƒ',
  Sol: 'S/',
  PLN: 'zł',
  Zloty: 'zł',
}

const parseNumericValue = (value) => {
  if (typeof value === 'number') {
    return value
  }

  if (typeof value === 'string') {
    const cleaned = value.replace(/[^0-9.-]+/g, '')
    const parsed = Number(cleaned)
    return Number.isNaN(parsed) ? null : parsed
  }

  return null
}

const resolveCurrencySymbol = (record, rawValue) => {
  if (record.currency && currencySymbolMap[record.currency]) {
    return currencySymbolMap[record.currency]
  }

  if (typeof rawValue === 'string') {
    const extracted = rawValue.trim().match(/^[^\d-.,]+/)
    if (extracted && extracted[0]) {
      return extracted[0]
    }
  }

  return '$'
}

const formatFinancialMetric = (value, record) => {
  const numericValue = parseNumericValue(value)

  if (numericValue === null) {
    return value ?? '—'
  }

  const symbol = resolveCurrencySymbol(record, value)
  return `${symbol}${numericValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

const formatPeriod = (value) => {
  if (typeof value !== 'string') {
    return value ?? '—'
  }

  const isoMatch = value.match(/^(\d{4})-(\d{2})$/)
  if (isoMatch) {
    const [, year, month] = isoMatch
    const formatted = new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
    return formatted
  }

  return value
}

function Layout() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="page">
      <div className="page-grid">
        <aside className="page-column page-column--logo">
          <NavLink to="/" className="page-brand-link" aria-label="Fintegrate financials home">
            <img src={qqIcon} alt="" aria-hidden="true" className="brand-icon" />
            <span className="sr-only">Fintegrate</span>
          </NavLink>
        </aside>

        <main className="page-column page-column--main main-content">
          <Outlet />
        </main>

        <aside className="page-column page-column--sidebar" />
      </div>

      <footer className="footer" id="contact">
        <div>
          <h2>Ready to integrate African economic intelligence?</h2>
          <p>Request enterprise pricing, contributor onboarding, or investor briefing materials.</p>
        </div>
        <div className="footer-actions">
          <a href="mailto:hello@fintegrate.africa" className="cta-secondary">
            Email the team
          </a>
          <a href="https://trustmrr.com/" target="_blank" rel="noreferrer" className="cta-link">
            Inspired by TrustMRR
          </a>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} Fintegrate · Secure · Compliant · Decentralized</p>
      </footer>
    </div>
  )
}

function LandingPage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-pill">Verified African Economic Intelligence</p>
          <h1>A trust-grade data engine bridging traditional finance and decentralized value exchange.</h1>
          <p className="hero-subtitle">
            Fintegrate aggregates and monetizes African macro, trade, and alternative datasets with instant APIs, live dashboards, and a TAO-incentivized Bittensor layer for verified contributions.
          </p>
          <div className="hero-actions">
            <button className="cta-primary">Book a Demo</button>
            <button className="cta-secondary">Download Overview</button>
          </div>
        </div>
        <div className="hero-card">
          <h2>Why Fintegrate</h2>
          <ul>
            <li>One integration for 27 African markets.</li>
            <li>Machine-audited quality, compliance, and lineage.</li>
            <li>Subnet incentives unlock previously inaccessible datasets.</li>
          </ul>
          <div className="hero-card-footer">
            <span className="hero-card-label">Powered by</span>
            <span className="hero-card-stack">FastAPI · Next.js · Bittensor</span>
          </div>
        </div>
      </section>

      <section className="metrics" id="platform">
        <div className="section-head">
          <h2>Platform Signal Board</h2>
          <p>Live metrics from ingestion, quality, and decentralized participation — refreshed every 15 minutes.</p>
        </div>
        <div className="metrics-grid">
          {signalMetrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <span className="metric-value">{metric.value}</span>
              <h3>{metric.label}</h3>
              <p>{metric.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pillars">
        <div className="section-head">
          <h2>Full-Stack Data Commercialization</h2>
          <p>Structured like a revenue leaderboard, architected for compliance and monetization scale.</p>
        </div>
        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="pillar-card">
              <h3>{pillar.title}</h3>
              <ul>
                {pillar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="architecture" id="architecture">
        <div className="section-head">
          <h2>Reference Architecture</h2>
          <p>Composable blocks inspired by TrustMRR&apos;s data transparency for verifiable financial datasets.</p>
        </div>
        <div className="architecture-table">
          <div className="architecture-header">
            <span>Layer</span>
            <span>Description</span>
            <span>Key Capabilities</span>
          </div>
          {architecture.map((item) => (
            <div key={item.name} className="architecture-row">
              <div className="architecture-name">{item.name}</div>
              <div className="architecture-description">{item.description}</div>
              <div className="architecture-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="roadmap" id="roadmap">
        <div className="section-head">
          <h2>Monetization Roadmap</h2>
          <p>Aligning data utility with incentive design — from subscriptions to decentralized marketplaces.</p>
        </div>
        <div className="roadmap-grid">
          {roadmap.map((stage) => (
            <div key={stage.phase} className="roadmap-card">
              <span className="roadmap-phase">{stage.phase}</span>
              <h3>{stage.title}</h3>
              <ul>
                {stage.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function FinancialsPage() {
  const [financialRecords, setFinancialRecords] = useState([])
  const [isLoadingRecords, setIsLoadingRecords] = useState(true)
  const [recordsError, setRecordsError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  useEffect(() => {
    let isMounted = true

    const loadMockData = async () => {
      try {
        setIsLoadingRecords(true)
        setRecordsError(null)

        const response = await fetch('/MOCK_DATA.json')
        if (!response.ok) {
          throw new Error(`Failed to load mock data (status ${response.status})`)
        }

        const data = await response.json()
        if (isMounted) {
          setFinancialRecords(Array.isArray(data) ? data : [])
        }
      } catch (error) {
        if (isMounted) {
          setRecordsError(error instanceof Error ? error.message : 'Unable to load mock data')
          setFinancialRecords([])
        }
      } finally {
        if (isMounted) {
          setIsLoadingRecords(false)
          setCurrentPage(1)
        }
      }
    }

    loadMockData()

    return () => {
      isMounted = false
    }
  }, [])

  const sortedRecords = useMemo(() => {
    if (!Array.isArray(financialRecords)) {
      return []
    }
    return [...financialRecords].sort((a, b) => {
      const valueA = parseNumericValue(a?.revenue)
      const valueB = parseNumericValue(b?.revenue)
      if (valueA === null && valueB === null) return 0
      if (valueA === null) return 1
      if (valueB === null) return -1
      return valueB - valueA
    })
  }, [financialRecords])

  const totalPages = Math.max(1, Math.ceil(sortedRecords.length / pageSize))
  const visibleRecords = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return sortedRecords.slice(start, start + pageSize)
  }, [sortedRecords, currentPage, pageSize])

  const goToPage = (page) => {
    setCurrentPage((prev) => {
      const next = Math.min(Math.max(page, 1), totalPages)
      return next === prev ? prev : next
    })
  }

  const renderCell = (column, record, index) => {
    switch (column.key) {
      case 'rank':
        return <span className="schema-rank">{index + 1}</span>

      case 'company': {
        const companyName = record.company_name ?? '—'
        const industry = record.sector ?? 'Sector N/A'
        return (
          <div className="schema-company">
            <span className="schema-company-name" title={companyName}>
              {companyName}
            </span>
            <span className="schema-company-meta" title={industry}>
              {industry}
            </span>
          </div>
        )
      }

      case 'country':
        return record.country ?? '—'

      case 'reporting_period':
        return formatPeriod(record.reporting_period)

      case 'revenue':
      case 'net_profit':
      case 'cash_flow':
        return <span className="schema-metric">{formatFinancialMetric(record[column.key], record)}</span>

      case 'employee_count': {
        const value = record.employee_count
        const numeric = parseNumericValue(value)
        return numeric === null ? '—' : numeric.toLocaleString('en-US')
      }

      default:
        return record[column.key] ?? '—'
    }
  }

  return (
    <section className="financials" id="financial-schema">
      <h2 className="financials-title">Verified Corporate Financial Insights</h2>
      <p className="financials-description">
        This report presents a consolidated view of the financial performance of various companies, highlighting key indicators such as revenue, expenses, profit margins, and growth trends. The information aims to provide stakeholders with a clear understanding of each company’s financial health, operational efficiency, and overall market position. By analyzing this data, readers can identify performance patterns, compare results across industries, and make informed strategic or investment decisions based on verified financial insights.
      </p>
      <div className="schema-table-wrapper">
        <table className="schema-table">
          <thead>
            <tr>
              {leaderboardColumns.map((column) => (
                <th key={column.key} className={`schema-head schema-head-${column.key} ${column.align ? `schema-head-${column.align}` : ''}`}>
                  <span>{column.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoadingRecords && (
              <tr className="schema-table-status-row">
                <td className="schema-table-status" colSpan={leaderboardColumns.length}>
                  Loading financial mock data…
                </td>
              </tr>
            )}

            {recordsError && !isLoadingRecords && (
              <tr className="schema-table-status-row">
                <td className="schema-table-status schema-table-error" colSpan={leaderboardColumns.length}>
                  {recordsError}
                </td>
              </tr>
            )}

            {!recordsError && !isLoadingRecords && visibleRecords.length === 0 && (
              <tr className="schema-table-status-row">
                <td className="schema-table-status" colSpan={leaderboardColumns.length}>
                  No records available.
                </td>
              </tr>
            )}

            {!recordsError &&
              !isLoadingRecords &&
              visibleRecords.map((record, index) => {
                const globalIndex = (currentPage - 1) * pageSize + index
                return (
                  <tr key={record.id ?? `${record.company_id}-${record.reporting_period}-${globalIndex}`}>
                    {leaderboardColumns.map((column) => (
                      <td
                        key={column.key}
                        className={[
                          column.align ? `schema-cell-${column.align}` : '',
                          column.type === 'Money' ? 'schema-cell-number' : '',
                          column.type === 'Rank' ? 'schema-cell-rank' : '',
                          column.type === 'Company' ? 'schema-cell-company' : '',
                          column.key === 'country' ? 'schema-cell-country' : '',
                        ].join(' ')}
                      >
                        {renderCell(column, record, globalIndex)}
                      </td>
                    ))}
                  </tr>
                )
              })}
          </tbody>
        </table>
      </div>

      <div className="schema-pagination" role="navigation" aria-label="Leaderboard pagination">
        <button type="button" className="pagination-button" onClick={() => goToPage(1)} disabled={currentPage === 1}>
          « First
        </button>
        <button type="button" className="pagination-button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
          ‹ Prev
        </button>
        <span className="pagination-status">
          Page {currentPage} of {totalPages}
        </span>
        <button type="button" className="pagination-button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
          Next ›
        </button>
        <button type="button" className="pagination-button" onClick={() => goToPage(totalPages)} disabled={currentPage === totalPages}>
          Last »
        </button>
      </div>
    </section>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<FinancialsPage />} />
        <Route path="financials" element={<FinancialsPage />} />
        <Route path="home" element={<LandingPage />} />
      </Route>
    </Routes>
  )
}

export default App
