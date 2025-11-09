import { NavLink } from 'react-router-dom'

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
          <a href="mailto:hello@fintegrate.africa" className="nav-link">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  )
}
