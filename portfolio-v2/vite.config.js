import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    base: process.env.VERCEL ? '/' : process.env.GITHUB_ACTIONS === 'true' ? '/portfolio-ygor/' : '/',
    plugins: [react()],
});
