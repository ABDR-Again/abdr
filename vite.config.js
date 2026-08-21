import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'mpa',
  base: '/abdr/',
  input: {
    main: resolve(import.meta.dirname, 'index.html'),
    propertyTurkey: resolve(import.meta.dirname, 'case-studies/property-turkey.html'),
    stayInHomeCare: resolve(import.meta.dirname, 'case-studies/stay-in-home-care.html'),
    quiroEsplugues: resolve(import.meta.dirname, 'case-studies/quiro-esplugues.html')
  }
});
