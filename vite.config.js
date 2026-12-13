import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NOTE: `base` must match your GitHub repository name when deploying to GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/Allu_Portfolio/',
})
