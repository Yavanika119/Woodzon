import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import fs from 'fs'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Use basicSsl for immediate HTTPS (self-signed)
    // For trusted certificates, install mkcert and generate certs
    basicSsl()
  ],
  server: {
    https: true,
    port: 3002,
    open: true,
    host: 'localhost'
  }
})

