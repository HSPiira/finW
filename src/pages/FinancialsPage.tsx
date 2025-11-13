import { useEffect, useMemo, useState, useCallback } from 'react'
import { leaderboardColumns, type LeaderboardColumn } from '../data/constants'
import { parseNumericValue, formatFinancialMetric, formatPeriod } from '../utils/formatters'
import { env } from '../utils/env'

interface FinancialRecord {
  id?: string
  company_id?: string
  company_name?: string
  sector?: string
  country?: string
  reporting_period?: string
  revenue?: unknown
  net_profit?: unknown
  cash_flow?: unknown
  employee_count?: unknown
  currency?: string
  [key: string]: unknown
}

export default function FinancialsPage() {
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>([])
  const [isLoadingRecords, setIsLoadingRecords] = useState(true)
  const [recordsError, setRecordsError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = env.pagination.defaultPageSize

  useEffect(() => {
    let isMounted = true

    const loadMockData = async () => {
      try {
        setIsLoadingRecords(true)
        setRecordsError(null)

        const response = await fetch(env.api.dataSource)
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
    return [...financialRecords]
      .filter((record): record is FinancialRecord => record !== null && typeof record === 'object')
      .sort((a, b) => {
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

  const goToPage = useCallback(
    (page: number) => {
      setCurrentPage((prev) => {
        const next = Math.min(Math.max(page, 1), totalPages)
        return next === prev ? prev : next
      })
    },
    [totalPages]
  )

  const renderCell = useCallback((column: LeaderboardColumn, record: FinancialRecord, index: number) => {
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
        return String(record[column.key] ?? '—')
    }
  }, [])

  return (
    <section className="financials" id="financial-schema">
      <h2 className="financials-title">Verified Corporate Financial Insights</h2>
      <p className="financials-description">
        This report presents a consolidated view of the financial performance of various companies, highlighting key indicators such as revenue, expenses, profit margins, and growth trends. The information aims to provide stakeholders with a clear understanding of each company's financial health, operational efficiency, and overall market position. By analyzing this data, readers can identify performance patterns, compare results across industries, and make informed strategic or investment decisions based on verified financial insights.
      </p>
      <div className="schema-table-wrapper">
        <table className="schema-table" aria-label="Financial records by revenue">
          <thead>
            <tr>
              {leaderboardColumns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`schema-head schema-head-${column.key} ${column.align ? `schema-head-${column.align}` : ''}`}
                  aria-sort={column.key === 'revenue' ? 'descending' : undefined}
                >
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
                <td className="schema-table-status schema-table-error" colSpan={leaderboardColumns.length} role="alert">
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
                        ]
                          .filter(Boolean)
                          .join(' ')}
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

      {!isLoadingRecords && visibleRecords.length > 0 && (
        <div className="schema-pagination" role="navigation" aria-label="Leaderboard pagination">
          <button type="button" className="pagination-button" onClick={() => goToPage(1)} disabled={currentPage === 1} aria-label="Go to first page">
            « First
          </button>
          <button type="button" className="pagination-button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Go to previous page">
            ‹ Prev
          </button>
          <span className="pagination-status" aria-live="polite" aria-atomic="true">
            Page {currentPage} of {totalPages}
          </span>
          <button type="button" className="pagination-button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Go to next page">
            Next ›
          </button>
          <button type="button" className="pagination-button" onClick={() => goToPage(totalPages)} disabled={currentPage === totalPages} aria-label="Go to last page">
            Last »
          </button>
        </div>
      )}
    </section>
  )
}
