import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 1. Plugins array
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
        //
      },
    }),
  ],
  // 2. Base property belongs here (TOP LEVEL)
  base: "/NanaPortfolio/", 
})