import { build, loadEnv } from 'vite'

// Keep Cloudflare's client build plugins out of this Node-only build.
await build({
  configFile: false,
  base: loadEnv('production', process.cwd()).VITE_BASE_PATH || '/',
  build: {
    ssr: 'src/prerender.tsx',
    outDir: '.audit/ssr',
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: 'prerender.js' } },
  },
})

await import('../.audit/ssr/prerender.js')
