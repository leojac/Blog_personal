# Datos al grano — blog personal

Blog sobre análisis de datos (Excel, Python, SQL, machine learning), hecho con **Astro + TypeScript**
siguiendo `ESTANDAR_ASTRO.md`. Contenido de ejemplo mockeado, bilingüe (ES/EN), tema claro/oscuro.

## Requisitos

- Node 22.23.5 y npm >=10.8.2 (`nvm install 22.23.5 && nvm use`; ver `.nvmrc`). Comprueba con `node -v` y `npm -v` antes de instalar.

## Primeros pasos

```bash
git init            # necesario para que Husky instale los hooks
npm install         # genera package-lock.json: súbelo a Git
npm run format      # una sola vez: normaliza el formato de los archivos iniciales
npm run verify      # lint + estilos + formato + tipos + pruebas + build + presupuesto
npm run dev         # http://localhost:4322 (DEV_PORT)
```

## Scripts

| Script                       | Qué hace                                                           |
| ---------------------------- | ------------------------------------------------------------------ |
| `dev` / `build` / `preview`  | Servidor local, build (con `astro check`) y vista previa           |
| `check`                      | ESLint + Stylelint + Prettier (solo revisa) + `astro check`        |
| `test` / `test:coverage`     | Vitest, con umbrales de cobertura                                  |
| `perf:budget` / `perf:check` | Presupuesto de bundle sobre `dist/` (`perf:check` construye antes) |
| `verify`                     | Lo mismo que corre CI. No modifica archivos                        |
| `lint:fix` / `format`        | Corrigen archivos                                                  |

## Cómo agregar un artículo

1. Crea `src/content/articles/es/<slug>.md` y `src/content/articles/en/<slug>.md` (mismo slug en ambos
   idiomas: así el botón de idioma lleva a la traducción).
2. Frontmatter obligatorio: `title`, `description` (20–220 caracteres), `date`, `category`
   (`excel`, `python`, `machine-learning` o `sql`); opcionales: `tags`, `draft: true`.
3. Un error de frontmatter hace fallar el build, no producción.

Para una categoría nueva: agrégala en `src/data/categories.ts` y su icono en
`src/components/CategoryIcon.astro` y un color `--cat-<id>` y `.chip-<id>` en `src/styles/global.css`.

## Personalizar

- Nombre, autor y GitHub: `src/data/site.ts`.
- Textos de la interfaz (ES/EN): `src/data/ui.ts`.
- Colores y tipografía: variables en `src/styles/global.css`. Las fuentes son las del sistema; si quieres
  una propia, autoalójala en `public/fonts/` con `font-display: swap`.

## Estructura

```text
src/
  components/  UI reutilizable (.astro)       layouts/  plantilla de página
  pages/       rutas: /, /{lang}/, /{lang}/articles/{slug}/, /health, 404
  content/     artículos en Markdown por idioma
  data/        contenido tipado (sitio, categorías, textos) con pruebas
  shared/      lógica pura (base path, filtros, tema, formatos) con pruebas
  styles/      CSS global
```

Dependencias permitidas: `pages → layouts → components → data → shared`. ESLint lo hace cumplir.

## Base path

Funciona en `/` y bajo un subpath: `BASE_HREF=/mi-blog/ npm run build`. Todo link y asset pasa por
`withBase()` / `localizedPath()`. Pruebas mínimas: `/health/`, `/es/`, `/en/` y `/mi-blog/health/`.

## Variables de entorno

Ver `.env.example`. Son solo de build y **no contienen secretos**.

| Variable    | Uso                                                             |
| ----------- | --------------------------------------------------------------- |
| `BASE_HREF` | Subpath de publicación (`/` por defecto)                        |
| `SITE_URL`  | URL pública: activa `canonical`, `hreflang` absolutos y sitemap |

## Despliegue

Puertos (se cambian en `.env`, ver `.env.example`): `DEV_PORT=4322` para `npm run dev`/`preview` y
`APP_PORT=8082` para el contenedor de `docker-compose.prod.yml`. Son los asignados a este proyecto en la
tabla de puertos de los estándares, así que puede correr a la vez que los demás.

Con Docker (multi-stage, imagen final solo con `dist/` sobre Nginx):

```bash
docker build --build-arg BASE_HREF=/mi-blog/ -t blog-personal:1.0.0 .
docker run --rm -p 8082:80 blog-personal:1.0.0   # http://localhost:8082/mi-blog/health/
```

`docker compose -f docker-compose.prod.yml up --build` hace lo mismo para probar en local, en
`http://localhost:8082` (o el `APP_PORT` de tu `.env`). El `BASE_HREF` del build y el de la ruta
publicada deben coincidir. En GitHub Pages, Netlify o Cloudflare Pages Docker no es necesario: `verify`
sigue aplicando en CI.

## Notas

- Sin JavaScript por defecto: solo el cambio de tema y el filtro de la portada cargan un script pequeño
  que importa su lógica desde `src/shared/`.
- Las miniaturas y portadas son degradados con iconos Lucide (no hay imágenes que optimizar). Si añades
  imágenes, ponlas en `src/assets/` y úsalas con `<Image />`.
- El filtro de la portada necesita JavaScript; sin él se ve la lista completa.

## Dependencias

`package.json` reemplaza `css-what` y `css-select` dentro de `svgo` (los trae Astro) porque las versiones
que pide tienen avisos de seguridad. Se quita cuando `svgo` las actualice: borra `overrides`, corre
`npm install` y comprueba que `npm audit` siga en 0. El lockfile se genera con Node 22 y su npm 10.
