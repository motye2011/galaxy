import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages la app vive en /galaxy/, así que la base llega por variable
// de entorno desde el workflow. En local se queda en "/".
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: { host: true, port: 5178 },
  build: { target: 'es2020', chunkSizeWarningLimit: 1600 },
})
