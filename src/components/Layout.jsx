import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import qqIcon from '../assets/qq-icon.svg'
import Navigation from './Navigation'
import { env } from '../utils/env'

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.search, location.hash])

  return (
    <div className="page">
      <div className="page-grid">
        <aside className="page-column page-column--logo">
          <NavLink to="/" className="page-brand-link" aria-label="Fintegrate home">
            <img src={qqIcon} alt="Fintegrate" className="brand-icon" />
          </NavLink>
          <Navigation />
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
          <a href={`mailto:${env.contact.email}`} className="cta-secondary">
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
