import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.TURNSTILE_SITE_KEY': JSON.stringify(
        env.TURNSTILE_SITE_KEY || process.env.TURNSTILE_SITE_KEY
      ),
      'import.meta.env.API_URL': JSON.stringify(
        env.API_URL || process.env.API_URL
      ),
      'import.meta.env.SOCKET_URL': JSON.stringify(
        env.SOCKET_URL || process.env.SOCKET_URL
      ),
    },
  }
})
