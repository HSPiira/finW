import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Loading from './components/Loading'
import './App.css'

// Lazy load page components
const LandingPage = lazy(() => import('./pages/LandingPage'))
const FinancialsPage = lazy(() => import('./pages/FinancialsPage'))

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route
            index
            element={
              <Suspense fallback={<Loading />}>
                <LandingPage />
              </Suspense>
            }
          />
          <Route
            path="financials"
            element={
              <Suspense fallback={<Loading />}>
                <FinancialsPage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}

export default App
