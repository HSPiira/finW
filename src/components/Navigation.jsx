import { NavLink } from 'react-router-dom'
import { env } from '../utils/env'

export default function Navigation() {
  return (
    <nav className="nav" aria-label="Primary navigation">
      <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
        Home
      </NavLink>
      <NavLink to="/financials" className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>
        Financial Overview
      </NavLink>
      <a href={`mailto:${env.contact.email}`} className="nav-link">
        Contact
      </a>
    </nav>
  )
}
