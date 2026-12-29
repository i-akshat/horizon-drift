import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function copyStaticDirs(dirs: string[]): Plugin {
  let outDir = 'dist';
  let rootDir = process.cwd();
  return {
    name: 'hd-copy-static-dirs',
    configResolved(cfg) {
      outDir = cfg.build.outDir;
      rootDir = cfg.root;
    },
    closeBundle() {
      const targetRoot = path.resolve(rootDir, outDir);
      for (const dir of dirs) {
        const src = path.resolve(rootDir, dir);
        const dest = path.resolve(targetRoot, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      }
    }
  };
}

const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8')) as { version: string };

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version)
  },
  plugins: [react(), copyStaticDirs(['js', 'css', 'assets', 'sounds'])],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three';
          if (id.includes('node_modules/gsap/')) return 'gsap';
          if (id.includes('node_modules/@react-three/') || id.includes('node_modules/react')) return 'r3f-react';
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
