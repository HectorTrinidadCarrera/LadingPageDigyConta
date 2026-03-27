import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    site: 'https://contabicloud.com',
    integrations: [
        react(),
        sitemap(),
    ],
    vite: {
        plugins: [tailwindcss()],
        build: {
            // Aumentar el límite de chunk para reducir advertencias de build
            chunkSizeWarningLimit: 600,
            rollupOptions: {
                output: {
                    // Separar vendor (framer-motion, react) del código de la app
                    manualChunks(id) {
                        if (id.includes('node_modules/framer-motion')) {
                            return 'framer-motion';
                        }
                        if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
                            return 'react-vendor';
                        }
                        if (id.includes('node_modules/lenis')) {
                            return 'lenis';
                        }
                    },
                },
            },
        },
    },
});
