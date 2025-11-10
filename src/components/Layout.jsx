import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import qqIcon from '../assets/qq-icon.svg'
import Navigation from './Navigation'
import RightColumn from './RightColumn'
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

        <aside className="page-column page-column--sidebar">
          <RightColumn />
        </aside>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href={`mailto:${env.contact.email}`} className="footer-link">Contact</a>
            <span className="footer-divider">·</span>
            <a href="https://trustmrr.com/" target="_blank" rel="noreferrer" className="footer-link">TrustMRR</a>
          </div>
          <p className="footer-copyright">© {new Date().getFullYear()} Fintegrate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
