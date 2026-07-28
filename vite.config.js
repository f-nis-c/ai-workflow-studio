import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/ai-workflow-studio', // Ensures assets load correctly on subpaths like falaknch.com/projects/ai-workflow-studio/
})
