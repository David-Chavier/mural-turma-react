import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Quando a variável BASE_URL estiver definida (ex: no GitHub Actions durante o build),
// o Vite usa esse valor como base para os assets.
// Localmente (npm run dev), fica '/' e tudo funciona normalmente.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_URL || '/',
})
