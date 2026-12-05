
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    root: resolve(rootDir, 'frontend'),
    base: '/Wormhole-LKWQ6N/',

    server: {
        fs: {
            allow: [rootDir]
        }
    },

    build: {
        outDir: resolve(rootDir, 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: resolve(rootDir, 'frontend/telaDeBatalha.html')
        }
    }
});
