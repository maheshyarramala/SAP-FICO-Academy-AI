/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AI_TUTOR_ENDPOINT?: string
  readonly VITE_YOUTUBE_API_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
