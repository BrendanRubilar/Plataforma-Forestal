// Rutas y metadatos compartidos por la demo estática.

export const BASE_URL = import.meta.env.BASE_URL;

/** Convierte una ruta de /public en una URL válida para GitHub Pages o local. */
export function assetUrl(path) {
  return `${BASE_URL}${String(path).replace(/^\/+/, "")}`;
}

/** Plantilla de tiles vectoriales estáticos generados desde los MBTiles. */
export function tileUrl(slug) {
  return `${BASE_URL}tiles/${slug}/{z}/{x}/{y}.pbf`;
}

export const REGIONS = [
  {
    name: "Araucanía",
    slug: "araucania",
    layer: "araucania2022",
    markerFile: "Araucania.json",
    center: [-38.7359, -72.5904],
  },
  {
    name: "Aysén",
    slug: "aysen",
    layer: "aysen2022",
    markerFile: "Aysen.json",
    center: [-45.5752, -72.0662],
  },
  {
    name: "Biobío",
    slug: "biobio",
    layer: "biobio2022",
    markerFile: "Biobio.json",
    center: [-36.8201, -73.0444],
  },
  {
    name: "Coquimbo",
    slug: "coquimbo",
    layer: "coquimbo2022",
    markerFile: "Coquimbo.json",
    center: [-29.95, -71.33],
  },
  {
    name: "Los Lagos",
    slug: "loslagos",
    layer: "loslagos2022",
    markerFile: "Loslagos.json",
    center: [-41.4717, -72.9361],
  },
  {
    name: "Los Ríos",
    slug: "losrios",
    layer: "losrios2022",
    markerFile: "Losrios.json",
    center: [-39.8196, -73.2452],
  },
  {
    name: "Maule",
    slug: "maule",
    layer: "maule2022",
    markerFile: "Maule.json",
    center: [-35.4267, -71.6554],
  },
  {
    name: "Metropolitana",
    slug: "metropolitana",
    layer: "metropolitana2022",
    markerFile: "Metropolitana.json",
    center: [-33.4489, -70.6693],
  },
  {
    name: "Ñuble",
    slug: "nuble",
    layer: "ñuble2022",
    markerFile: "Ñuble.json",
    center: [-36.7226, -72.24],
  },
  {
    name: "O'Higgins",
    slug: "ohiggins",
    layer: "ohiggins2022",
    markerFile: "Ohiggins.json",
    center: [-34.1654, -70.7399],
  },
  {
    name: "Valparaíso",
    slug: "valparaiso",
    layer: "valparaiso2022",
    markerFile: "Valparaiso.json",
    center: [-33.0458, -71.6197],
  },
];

export const REGION_BY_SLUG = Object.fromEntries(
  REGIONS.map((region) => [region.slug, region]),
);

export function regionFromTileUrl(url) {
  const match = String(url || "").match(/\/tiles\/([^/]+)\//);
  return match ? REGION_BY_SLUG[match[1]] : undefined;
}
