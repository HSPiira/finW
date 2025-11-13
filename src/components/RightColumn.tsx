import Sparkline from './Sparkline'

interface Insight {
  title: string
  items: string[]
}

const insights: Insight[] = [
  {
    title: 'Data Coverage',
    items: ['27 markets across EMEA', '135K+ company filings', '15 data providers']
  },
  {
    title: 'Realtime Signals',
    items: ['Median update lag: 12m', 'Anomaly detection: enabled', 'Latency SLA: < 10m']
  },
  {
    title: 'Next Actions',
    items: ['Export custom cohort', 'Subscribe to daily brief', 'Invite reviewer']
  }
]

const toProperCase = (value: string): string =>
  value
    .toLowerCase()
    .replace(/([\p{L}\p{M}*]+)/gu, (word) => word.charAt(0).toUpperCase() + word.slice(1))

export default function RightColumn() {
  return (
    <aside className="sidebar">
      <Sparkline />
      {insights.map((card) => {
        const displayTitle = toProperCase(card.title)
        const slug = displayTitle.replace(/\s+/g, '-').toLowerCase()

        return (
          <section key={card.title} className="sidebar-card" aria-labelledby={slug}>
            <h3 id={slug}>{displayTitle}</h3>
            <ul>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )
      })}
    </aside>
  )
}
