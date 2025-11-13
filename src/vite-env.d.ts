/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string
  readonly VITE_APP_VERSION?: string
  readonly VITE_APP_ENV?: string
  readonly MODE: string
  readonly VITE_API_BASE_URL?: string
  readonly VITE_DATA_SOURCE?: string
  readonly VITE_ENABLE_ANALYTICS?: string
  readonly VITE_ENABLE_PERFORMANCE_MONITORING?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_DEFAULT_PAGE_SIZE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.svg' {
  const content: string
  export default content
}

declare module '*.png' {
  const content: string
  export default content
}

declare module '*.jpg' {
  const content: string
  export default content
}

declare module '*.jpeg' {
  const content: string
  export default content
}
