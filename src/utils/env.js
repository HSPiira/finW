/**
 * Environment configuration helper
 * Provides type-safe access to Vite environment variables
 */

export const env = {
  app: {
    name: import.meta.env.VITE_APP_NAME || 'Fintegrate',
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    env: import.meta.env.VITE_APP_ENV || import.meta.env.MODE || 'development',
  },
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || '/',
    dataSource: import.meta.env.VITE_DATA_SOURCE || '/MOCK_DATA.json',
  },
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    performanceMonitoring: import.meta.env.VITE_ENABLE_PERFORMANCE_MONITORING === 'true',
  },
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@fintegrate.africa',
  },
  pagination: {
    defaultPageSize: parseInt(import.meta.env.VITE_DEFAULT_PAGE_SIZE || '10', 10),
  },
}

/**
 * Check if running in development mode
 */
export const isDev = env.app.env === 'development'

/**
 * Check if running in production mode
 */
export const isProd = env.app.env === 'production'

/**
 * Get full API URL by combining base URL and endpoint
 * @param {string} endpoint - API endpoint path
 * @returns {string} Full URL
 */
export function getApiUrl(endpoint) {
  const base = env.api.baseUrl.endsWith('/') ? env.api.baseUrl.slice(0, -1) : env.api.baseUrl
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  return `${base}${path}`
}
