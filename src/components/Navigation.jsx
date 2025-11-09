import { NavLink } from 'react-router-dom'
import { env } from '../utils/env'

export default function Navigation() {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      <ul className="nav-list">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')} end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/data" className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
            Financial Data
          </NavLink>
        </li>
        <li>
          <a href={`mailto:${env.contact.email}`} className="nav-link">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  )
}
