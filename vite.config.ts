
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A proxy local para evitar CORS ao chamar a API pública do Portal de Loterias CAIXA.
// Durante `npm run dev`, requisições a /api/quina/* serão redirecionadas para
// https://servicebus2.caixa.gov.br/portaldeloterias/api/quina/*
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api/quina': {
        target: 'https://servicebus2.caixa.gov.br',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/quina/, '/portaldeloterias/api/quina'),
        headers: {
          'Referer': 'https://loterias.caixa.gov.br/',
          'Origin': 'https://loterias.caixa.gov.br'
        }
      }
    }
  },
  build: { outDir: 'dist' }
})
