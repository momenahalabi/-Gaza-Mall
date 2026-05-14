import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always'
  },
  image: {
    domains: ['images.unsplash.com', 'i.pravatar.cc'],
  }
});
