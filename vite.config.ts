/**
 * Vite config — plugins, path aliases, and vendor chunk splitting so
 * Three.js caches independently of app code.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@world': fileURLToPath(new URL('./World', import.meta.url)),
    },
  },
  build: {
    // three/webgpu is a single ~545 kB module, loaded only by the home page.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // The home scene runs on three/webgpu and the headshot on the WebGL
          // build, so neither page should pay for the other's renderer.
          if (!id.includes('/node_modules/three/build/')) return;
          if (id.includes('three.core')) return 'three-core';
          if (id.includes('three.module')) return 'three-webgl';
          return 'three-webgpu';
        },
      },
    },
  },
});
