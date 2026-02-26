import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-public-selective',
      apply: 'build',
      closeBundle() {
        const publicDir = 'public';
        const outDir = 'dist';

        const copyRecursive = (src: string, dest: string) => {
          const entries = readdirSync(src, { withFileTypes: true });

          for (const entry of entries) {
            const srcPath = join(src, entry.name);
            const destPath = join(dest, entry.name);

            if (entry.name.includes('Logo copy')) {
              continue;
            }

            try {
              if (entry.isDirectory()) {
                copyRecursive(srcPath, destPath);
              } else {
                copyFileSync(srcPath, destPath);
              }
            } catch (err) {
              console.warn(`Warning: Could not copy ${srcPath}`);
            }
          }
        };
      }
    }
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    copyPublicDir: false,
  }
});
