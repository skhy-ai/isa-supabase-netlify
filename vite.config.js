import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import obfuscatorPlugin from 'vite-plugin-javascript-obfuscator';
import fs from 'fs-extra';
import path from 'path';

const staticAppFolders = [
  'api-key-manager',
  'birthday-card-generator',
  'calendar',
  'calculator',
  'community',
  'currency-converter',
  'financial-service',
  'galactic-simulator',
  'grocery',
  'home-diagnostics',
  'investment-board',
  'kanban-board',
  'life-board',
  'markdown-editor',
  'music',
  'notebook',
  'openfang',
  'patent-researcher',
  'pomodoro-timer',
  'p2p-calling',
  'pqc-education',
  'portfolio-manager',
  'python-IDE',
  'send-money',
  'social-feed',
  'spreadsheet-app',
  'stock-screener',
  'timer',
  'todo-list',
  'vpn',
  'yoga',
];

function copyStaticApps() {
  return {
    name: 'copy-static-apps',
    closeBundle: async () => {
      const srcDir = path.resolve(__dirname);
      const outDir = path.resolve(__dirname, 'dist');
      
      for (const folder of staticAppFolders) {
        const srcPath = path.join(srcDir, folder);
        const destPath = path.join(outDir, folder);
        if (fs.existsSync(srcPath)) {
          await fs.copy(srcPath, destPath);
          console.log(`Copied ${folder} to dist/`);
        }
      }
    }
  };
}

export default defineConfig({
  root: 'src',
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  plugins: [
    react(),
    copyStaticApps(),
    obfuscatorPlugin({
      include: ['src/**/*.js', 'src/**/*.jsx'],
      exclude: [/node_modules/],
      apply: 'build',
      debugger: false,
      options: {
        compact: true,
        controlFlowFlattening: true,
      }
    }),
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  }
});