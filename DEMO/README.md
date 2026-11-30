# Demo estática (GitHub Pages)

Esta carpeta contiene una copia autónoma del frontend (`frontend/front-web`) que
funciona sin backend. Está pensada para publicarse en GitHub Pages y mostrar
todas las funcionalidades con datos de ejemplo.

## Qué incluye

- El mismo diseño y componentes del frontend original (React + Vite).
- Backend simulado: se interceptan las llamadas a `http://localhost:8000` y se
  responden con datos guardados en `localStorage` (`src/demo/mockApi.js`).
- Capas vectoriales reales: los `.pbf` se extraen de los MBTiles de `../data` y
  se publican como archivos estáticos en `public/tiles/`.
- Marcadores por región copiados desde `frontend/front-web/public/*.json`.
- Sesión de demo automática: no es necesario iniciar sesión para navegar.
  Cualquier usuario y contraseña son aceptados en el formulario de ingreso.

## Desarrollo local

Requisitos: Node.js 22+ y Python 3.

```powershell
npm install
npm run dev
```

`predev` ejecuta `scripts/prepare_assets.py`, que extrae los tiles y los JSON de
marcadores antes de iniciar Vite (`http://localhost:5173`).

## Build y vista previa

```powershell
npm run build
npm run preview
```

`npm run build` genera `dist/`. Los tiles y marcadores se generan en
`public/tiles/` y `public/markers/`; esas carpetas están en `.gitignore` y el
workflow de GitHub las vuelve a generar al publicar.

## Publicación en GitHub Pages

El workflow `.github/workflows/deploy-demo.yml` publica únicamente esta demo en
`https://unidaddatascience.github.io/prototipo-plataforma-forestal/`.

1. Sube los cambios a la rama `main`.
2. En GitHub ve a **Settings > Pages > Build and deployment** y selecciona
   **GitHub Actions**.
3. El workflow se ejecuta al modificar `DEMO/**` o los datos de origen. También
   puedes lanzarlo manualmente con **Run workflow**.

Vite detecta el nombre del repositorio en GitHub Actions y ajusta automáticamente
la ruta base (`/prototipo-plataforma-forestal/`). En local la base es `/`.

## Datos de ejemplo

- Usuario demo (`demo`) con perfil de empresa.
- 3 consultas de terreno y 4 solicitudes de estudio en distintos estados.
- 6 estudios aceptados cerca de Concepción; al hacer clic en esos polígonos
  aparece **Detalles Técnicos**.
- Las nuevas solicitudes se guardan en el navegador actual y aparecen en el
  panel de administración (`#/admin`).

## Limitaciones

- No hay autenticación real ni persistencia en servidor: los datos viven en el
  `localStorage` del navegador. Para reiniciar la demo, borra los datos del sitio.
- Los mapas base (Esri/OpenStreetMap) y las capas Sentinel del detalle requieren
  conexión a Internet.
- Los MBTiles solo contienen el nivel de zoom 14, por lo que las capas
  vectoriales se muestran a ese zoom (el mapa inicia en Biobío, zoom 14). Al
  alejarse se muestran los marcadores agrupados.
