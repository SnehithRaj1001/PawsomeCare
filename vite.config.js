import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        open: true,
        proxy: {
            '/login': 'http://localhost:3000',
            '/signup': 'http://localhost:3000',
            '/dashboard': 'http://localhost:3000',
            '/add-pet': 'http://localhost:3000'
        }
    }
})
