import { Link } from 'react-router-dom'
import { signalMetrics, pillars, architecture, roadmap } from '../data/constants'

export default function LandingPage() {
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
            <Link to="/financials" className="cta-secondary">
              Financials Overview
            </Link>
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
        <div className="metrics-table-wrapper">
          <table className="metrics-table">
            <tbody>
              <tr>
                <td className="metric-cell">
                  <div className="metric-content">
                    <span className="metric-value">{signalMetrics[0]?.value}</span>
                    <h3 className="metric-label">{signalMetrics[0]?.label}</h3>
                    <p className="metric-detail">{signalMetrics[0]?.detail}</p>
                  </div>
                </td>
                <td className="metric-cell">
                  <div className="metric-content">
                    <span className="metric-value">{signalMetrics[1]?.value}</span>
                    <h3 className="metric-label">{signalMetrics[1]?.label}</h3>
                    <p className="metric-detail">{signalMetrics[1]?.detail}</p>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="metric-cell">
                  <div className="metric-content">
                    <span className="metric-value">{signalMetrics[2]?.value}</span>
                    <h3 className="metric-label">{signalMetrics[2]?.label}</h3>
                    <p className="metric-detail">{signalMetrics[2]?.detail}</p>
                  </div>
                </td>
                <td className="metric-cell">
                  <div className="metric-content">
                    <span className="metric-value">{signalMetrics[3]?.value}</span>
                    <h3 className="metric-label">{signalMetrics[3]?.label}</h3>
                    <p className="metric-detail">{signalMetrics[3]?.detail}</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="pillars">
        <div className="section-head">
          <h2>Full-Stack Data Commercialization</h2>
          <p>Structured like a revenue leaderboard, architected for compliance and monetization scale.</p>
        </div>
        <div className="pillars-table-wrapper">
          <table className="pillars-table">
            <tbody>
              <tr>
                {pillars.map((pillar) => (
                  <td key={pillar.title} className="pillar-cell">
                    <div className="pillar-content">
                      <h3 className="pillar-title">{pillar.title}</h3>
                      <ul className="pillar-list">
                        {pillar.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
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

        <div className="pillars-table-wrapper roadmap-table-wrapper">
          <table className="pillars-table roadmap-table">
            <tbody>
              <tr>
                {roadmap.map((stage) => (
                  <td key={stage.phase} className="pillar-cell roadmap-cell">
                    <div className="pillar-content roadmap-content">
                      <span className="roadmap-phase">{stage.phase}</span>
                      <h3 className="pillar-title roadmap-title">{stage.title}</h3>
                      <ul className="pillar-list roadmap-list">
                        {stage.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
