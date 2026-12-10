import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' para o build abrir de qualquer pasta ou hospedagem estática
export default defineConfig({ plugins: [react(), tailwindcss()], base: './' })
