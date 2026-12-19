import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // La barra de Astro vuelve a pedir las imágenes con cada cambio de la animación
  devToolbar: {enabled: false},
  site: 'https://samuelsalas.dev',
  integrations: [sitemap({
    // La foto de la portada en el sitemap ayuda a que Google Imágenes la asocie a "Samuel Salas"
    serialize(item) {
      if (item.url === 'https://samuelsalas.dev/') item.img = [{ url: 'https://samuelsalas.dev/samuel-salas.jpg', title: 'Samuel Salas', caption: 'Samuel Salas, ingeniero de software en Sevilla' }];
      return item;
    },
  })],
});
