# samuelsalas.dev

Home mínima en Astro (estática) para empezar a indexar el dominio. Plan completo en el proyecto: `plan-web.md`.

## Antes de subir

- `src/pages/index.astro`: confirma la URL de LinkedIn (`linkedin`) y el texto.

## Subir

```bash
git init && git add . && git commit -m "Home mínima"
gh repo create samuelsalas-dev --private --source=. --push
```

Cloudflare → Workers & Pages → Create → Pages → Connect to Git → `samuelsalas-dev`
- Framework preset: **Astro**
- Build command: `npm run build`
- Output: `dist`

Después, en el proyecto de Pages → Custom domains → `samuelsalas.dev` (y `www` con redirección a la raíz).

## Después del deploy

1. Email Routing: `info@samuelsalas.dev` → tu correo.
2. Search Console: propiedad de dominio (TXT en DNS) → enviar `https://samuelsalas.dev/sitemap-index.xml`.
3. Bing Webmaster: importar desde Search Console.
4. LinkedIn → Información de contacto → sitio web.

## Incluye

- JSON-LD `Person` (con `alternateName` y `sameAs`) + `ProfessionalService` + `WebSite`.
- `robots.txt` con bots de búsqueda e IA permitidos.
- Sitemap automático (`@astrojs/sitemap`), canonical, Open Graph, modo oscuro.
