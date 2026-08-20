import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        propertyTurkey: resolve(__dirname, 'case-studies/property-turkey.html'),
        stayInHomeCare: resolve(__dirname, 'case-studies/stay-in-home-care.html'),
        quiroEsplugues: resolve(__dirname, 'case-studies/quiro-esplugues.html')
      }
    },
    target: 'esnext'
  }
});
