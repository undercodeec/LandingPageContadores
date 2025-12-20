/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Variables de entorno públicas (prefijo VITE_)
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
