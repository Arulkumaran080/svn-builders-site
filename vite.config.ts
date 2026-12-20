import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative asset paths, so the same build works at a domain root, at
  // https://<user>.github.io/<repo>/ (GitHub Pages), and in any fork — no edits needed.
  base: './',
  plugins: [react(), tailwindcss()],
  // Allow access through a Tailscale Funnel / Serve hostname (*.ts.net) for remote testing
  server: { allowedHosts: ['.ts.net'] },
  preview: { allowedHosts: ['.ts.net'] },
})
