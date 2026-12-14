import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // La barra de Astro vuelve a pedir las imágenes con cada cambio de la animación
  devToolbar: {enabled: false},
  site: 'https://samuelsalas.dev',
  integrations: [sitemap()],
});
