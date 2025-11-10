const dataPoints = [5, 8, 6, 12, 14, 11, 15, 18, 16, 22, 20, 26]

export default function Sparkline() {
  const max = Math.max(...dataPoints)
  const min = Math.min(...dataPoints)
  const chartWidth = 200
  const chartHeight = 48
  const points = dataPoints
    .map((point, index) => {
      const x = (index / (dataPoints.length - 1)) * chartWidth
      const y = chartHeight - ((point - min) / (max - min)) * chartHeight
      return `${x},${y}`
    })
    .join(' ')

  return (
    <section className="sidebar-card sidebar-card--sparkline" aria-label="Earnings trajectory">
      <header>
        <h3>Revenue Trajectory</h3>
        <span>YoY +26%</span>
      </header>
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sparklineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(30, 205, 50, 0.52)" />
            <stop offset="100%" stopColor="rgba(30, 205, 50, 0.06)" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke="rgba(30,205,50,0.85)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon
          points={`${points} ${chartWidth},${chartHeight} 0,${chartHeight}`}
          fill="url(#sparklineGradient)"
          opacity="0.35"
        />
      </svg>
    </section>
  )
}
