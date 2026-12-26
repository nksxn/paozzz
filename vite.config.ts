import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: loadEnv(mode, process.cwd()).VITE_BASE_PATH || '/',
  plugins: [react(), tailwind()],
  build: { copyPublicDir: !isSsrBuild },
  test: { environment: 'jsdom', setupFiles: ['./tests/setup.ts'] },
}))
