import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cấu hình Vite - công cụ build nhanh cho React
export default defineConfig({
  plugins: [react()],
})
