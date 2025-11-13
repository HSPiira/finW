import { useEffect, useMemo, useState, ReactElement } from 'react'

const STORAGE_KEY = 'finw-theme-preference'
const THEME_SEQUENCE = ['light', 'dark', 'system'] as const

type Theme = typeof THEME_SEQUENCE[number]

const icons: Record<Theme, ReactElement> = {
  light: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 3.25v1.5M12 19.25v1.5M4.75 12h-1.5M20.75 12h-1.5M6.4 6.4l-1.06-1.06M18.66 18.66l-1.06-1.06M6.4 17.6l-1.06 1.06M18.66 5.34l-1.06 1.06" />
    </svg>
  ),
  dark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19.25 14.75A7.5 7.5 0 0 1 9.25 4.75a7.46 7.46 0 0 0-3.5 6.35 7.5 7.5 0 0 0 12.5 5.65Z" />
    </svg>
  ),
  system: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3.25" y="4.25" width="17.5" height="12.5" rx="1.5" />
      <path d="M9.25 19.75h5.5M12 16.75v3" />
    </svg>
  ),
}

const labels: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

const isBrowser = typeof window !== 'undefined'

function resolveTheme(theme: Theme): 'light' | 'dark' {
  if (!isBrowser) return 'light'
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return theme
}

function applyTheme(theme: Theme): void {
  if (!isBrowser) return
  const resolved = resolveTheme(theme)
  document.body.classList.toggle('theme-dark', resolved === 'dark')
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system')

  useEffect(() => {
    if (!isBrowser) return
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && THEME_SEQUENCE.includes(stored as Theme)) {
      setTheme(stored as Theme)
      applyTheme(stored as Theme)
    } else {
      setTheme('system')
      applyTheme('system')
    }
  }, [])

  useEffect(() => {
    if (!isBrowser) return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => {
      if (theme === 'system') {
        applyTheme('system')
      }
    }
    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [theme])

  useEffect(() => {
    if (!isBrowser) return
    window.localStorage.setItem(STORAGE_KEY, theme)
    applyTheme(theme)
  }, [theme])

  const label = labels[theme]
  const icon = useMemo(() => icons[theme], [theme])

  const handleToggle = () => {
    setTheme((prev) => {
      const index = THEME_SEQUENCE.indexOf(prev)
      const next = THEME_SEQUENCE[(index + 1) % THEME_SEQUENCE.length]
      return next ?? 'system'
    })
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggle}
      aria-label={`Toggle theme (current: ${label})`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="theme-toggle-label">{label}</span>
    </button>
  )
}
