// Backend simulado para la demo estática.
// Intercepta las llamadas que el frontend hace a http://localhost:8000 y las
// resuelve con datos guardados en localStorage, sin depender de FastAPI/PostGIS.

import { assetUrl, regionFromTileUrl, REGION_BY_SLUG, tileUrl } from "./paths";

const DB_KEY = "forest-demo-db-v1";
const TOKEN_KEY = "token";
const DEMO_TOKEN = "demo-token";

const PLANTATION_SPECIES = {
  "11028B": "Pinus radiata",
  "12087B": "Eucalyptus globulus",
  "11036B": "Eucalyptus globulus",
  "13303B": "Eucalyptus globulus",
  "12524B": "Eucalyptus globulus",
  "12944B": "Eucalyptus globulus",
  "12943B": "Eucalyptus globulus",
  "13350B": "Eucalyptus globulus",
  "5381V": "Eucalyptus globulus",
};

function polygonAround(longitude, latitude, width = 0.006, height = 0.004) {
  return {
    type: "Feature",
    properties: { source: "demo" },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [longitude - width, latitude - height],
          [longitude + width, latitude - height],
          [longitude + width, latitude + height],
          [longitude - width, latitude + height],
          [longitude - width, latitude - height],
        ],
      ],
    },
  };
}

const DEFAULT_DB = {
  user: {
    id: 1,
    username: "demo",
    email: "demo@foresttrading.cl",
    public_mail: "contacto@foresttrading.cl",
    company_name: "Forest Trading SpA",
    company_description:
      "Empresa de ejemplo para mostrar el funcionamiento de la plataforma.",
    company_url: "https://foresttrading.cl",
  },
  nextIds: {
    polygon: 4,
    study: 5,
    accepted: 7,
  },
  polygonSubmissions: [
    {
      id: 1,
      user_id: 1,
      polygon: JSON.stringify(polygonAround(-73.05, -36.83)),
      submitted_at: "2026-11-18T14:20:00.000Z",
    },
    {
      id: 2,
      user_id: 1,
      polygon: JSON.stringify(polygonAround(-71.62, -33.045, 0.009, 0.006)),
      submitted_at: "2026-11-21T10:05:00.000Z",
    },
    {
      id: 3,
      user_id: 1,
      polygon: JSON.stringify(polygonAround(-71.66, -35.43, 0.008, 0.005)),
      submitted_at: "2026-11-24T09:40:00.000Z",
    },
  ],
  studyRequests: [
    {
      id: 1,
      user_id: 1,
      layer_id: "12944B",
      region: "biobio",
      x_coord: -73.0400384992752,
      y_coord: -36.9793892348059,
      estado: "En espera",
      submitted_at: "2026-11-22T12:00:00.000Z",
    },
    {
      id: 2,
      user_id: 1,
      layer_id: "12943B",
      region: "biobio",
      x_coord: -73.03765013311393,
      y_coord: -36.98752055083577,
      estado: "Preparando estudio",
      submitted_at: "2026-11-23T15:30:00.000Z",
    },
    {
      id: 3,
      user_id: 1,
      layer_id: "13350B",
      region: "biobio",
      x_coord: -73.04022688084494,
      y_coord: -37.009002030411835,
      estado: "Realizando estudio",
      submitted_at: "2026-11-25T11:15:00.000Z",
    },
    {
      id: 4,
      user_id: 1,
      layer_id: "1588V",
      region: "valparaiso",
      x_coord: -71.82037111662461,
      y_coord: -33.906270410001326,
      estado: "En espera",
      submitted_at: "2026-11-26T08:10:00.000Z",
    },
  ],
  acceptedStudies: [
    {
      id: 1,
      user_id: 1,
      layer_id: "11028B",
      region: "biobio",
      x_coord: -73.05062231584378,
      y_coord: -36.8375648410224,
      submitted_at: "2026-11-10T12:00:00.000Z",
      professional_encargado: "Ing. María Soto",
      fecha_realizacion_estudio: "2026-11-20",
    },
    {
      id: 2,
      user_id: 1,
      layer_id: "12087B",
      region: "biobio",
      x_coord: -73.04965154394392,
      y_coord: -36.842754507905376,
      submitted_at: "2026-11-11T09:30:00.000Z",
      professional_encargado: "Ing. Felipe Rojas",
      fecha_realizacion_estudio: "2026-11-22",
    },
    {
      id: 3,
      user_id: 1,
      layer_id: "11036B",
      region: "biobio",
      x_coord: -73.04666482676791,
      y_coord: -36.857839466676126,
      submitted_at: "2026-11-12T16:45:00.000Z",
      professional_encargado: "Ing. María Soto",
      fecha_realizacion_estudio: "2026-11-24",
    },
    {
      id: 4,
      user_id: 1,
      layer_id: "13303B",
      region: "biobio",
      x_coord: -73.04401262930288,
      y_coord: -36.8440688927783,
      submitted_at: "2026-11-13T10:20:00.000Z",
      professional_encargado: "Ing. Camila Fuentes",
      fecha_realizacion_estudio: "2026-11-25",
    },
    {
      id: 5,
      user_id: 1,
      layer_id: "12524B",
      region: "biobio",
      x_coord: -73.04011988425344,
      y_coord: -36.87304693601941,
      submitted_at: "2026-11-14T13:10:00.000Z",
      professional_encargado: "Ing. Felipe Rojas",
      fecha_realizacion_estudio: "2026-11-26",
    },
    {
      id: 6,
      user_id: 1,
      layer_id: "5381V",
      region: "valparaiso",
      x_coord: -71.82766665868527,
      y_coord: -33.909101304043226,
      submitted_at: "2026-11-15T11:00:00.000Z",
      professional_encargado: "Ing. Camila Fuentes",
      fecha_realizacion_estudio: "2026-11-27",
    },
  ],
};

let memoryDb = null;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadDb() {
  if (memoryDb) return memoryDb;

  try {
    const stored = JSON.parse(localStorage.getItem(DB_KEY) || "null");
    if (stored && typeof stored === "object") {
      memoryDb = {
        ...clone(DEFAULT_DB),
        ...stored,
        user: { ...DEFAULT_DB.user, ...(stored.user || {}) },
        nextIds: { ...DEFAULT_DB.nextIds, ...(stored.nextIds || {}) },
        polygonSubmissions: Array.isArray(stored.polygonSubmissions)
          ? stored.polygonSubmissions
          : clone(DEFAULT_DB.polygonSubmissions),
        studyRequests: Array.isArray(stored.studyRequests)
          ? stored.studyRequests
          : clone(DEFAULT_DB.studyRequests),
        acceptedStudies: Array.isArray(stored.acceptedStudies)
          ? stored.acceptedStudies
          : clone(DEFAULT_DB.acceptedStudies),
      };
      return memoryDb;
    }
  } catch {
    // localStorage puede no estar disponible; se usa memoria.
  }

  memoryDb = clone(DEFAULT_DB);
  saveDb(memoryDb);
  return memoryDb;
}

function saveDb(db) {
  memoryDb = db;
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    // La demo sigue funcionando en memoria.
  }
}

function nextId(db, key) {
  const id = db.nextIds[key];
  db.nextIds[key] = id + 1;
  return id;
}

function withTileUrl(item) {
  const region = REGION_BY_SLUG[item.region];
  return {
    ...item,
    url: region ? tileUrl(region.slug) : item.url,
  };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function notFound(detail = "No encontrado") {
  return json({ detail }, 404);
}

async function readBody(init) {
  if (!init || !init.body) return {};
  if (typeof init.body === "string") {
    try {
      return JSON.parse(init.body);
    } catch {
      return {};
    }
  }
  return {};
}

function pathMatches(path, pattern) {
  return path.match(pattern);
}

function buildUserRequests(db) {
  return [
    ...db.polygonSubmissions.map((submission) => ({
      id: submission.id,
      user_id: submission.user_id,
      title: "Consulta terreno",
      request_type: "polygon",
    })),
    ...db.studyRequests.map((study) => ({
      id: study.id,
      user_id: study.user_id,
      title: "Consulta estudio",
      request_type: "study",
    })),
  ];
}

async function handleRequest(url, init = {}) {
  const method = (init.method || "GET").toUpperCase();
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const db = loadDb();
  const body = await readBody(init);

  // Autenticación y usuarios -------------------------------------------------
  if (method === "POST" && path === "/login") {
    return json({ access_token: DEMO_TOKEN, token_type: "bearer" });
  }

  if (method === "POST" && path === "/users") {
    db.user = {
      ...db.user,
      username: body.username || db.user.username,
      email: body.email || db.user.email,
    };
    saveDb(db);
    return json({
      id: db.user.id,
      username: db.user.username,
      email: db.user.email,
    });
  }

  if (method === "GET" && path === "/users/me") {
    return json(db.user);
  }

  if (method === "PUT" && path === "/users/me") {
    db.user = { ...db.user, ...body };
    saveDb(db);
    return json(db.user);
  }

  if (method === "POST" && path === "/recover-password") {
    return json({
      message:
        "En la demo no se envían correos reales. Usa cualquier usuario y contraseña para ingresar.",
    });
  }

  // Plantaciones -------------------------------------------------------------
  let match = pathMatches(path, /^\/plantaciones\/([^/]+)$/);
  if (method === "GET" && match) {
    const id = decodeURIComponent(match[1]);
    return json({
      id,
      especie: PLANTATION_SPECIES[id] || "Eucalyptus globulus",
    });
  }

  // Terrenos dibujados -------------------------------------------------------
  if (method === "POST" && path === "/submit_polygon") {
    const submitted_at = new Date().toISOString();
    const submission = {
      id: nextId(db, "polygon"),
      user_id: db.user.id,
      polygon: body.polygon || "{}",
      submitted_at,
    };
    db.polygonSubmissions.unshift(submission);
    saveDb(db);
    return json({ id: submission.id, submitted_at });
  }

  if (method === "GET" && path === "/polygon_submissions") {
    return json(db.polygonSubmissions);
  }

  match = pathMatches(path, /^\/polygon_submissions\/(\d+)$/);
  if (method === "GET" && match) {
    const submission = db.polygonSubmissions.find(
      (item) => item.id === Number(match[1]),
    );
    return submission ? json(submission) : notFound("Consulta de terreno no encontrada");
  }

  // Solicitudes de estudio ---------------------------------------------------
  if (method === "POST" && path === "/submit_layer_study_request") {
    const region = regionFromTileUrl(body.url)?.slug;
    const study = {
      id: nextId(db, "study"),
      user_id: db.user.id,
      layer_id: String(body.layer_id ?? ""),
      region,
      url: body.url,
      x_coord: Number(body.x_coord ?? 0),
      y_coord: Number(body.y_coord ?? 0),
      estado: "En espera",
      submitted_at: new Date().toISOString(),
    };
    db.studyRequests.unshift(study);
    saveDb(db);
    return json(withTileUrl(study));
  }

  match = pathMatches(path, /^\/layer_study_request\/by_layer\/([^/]+)$/);
  if (method === "GET" && match) {
    const layerId = decodeURIComponent(match[1]);
    const study = db.studyRequests.find(
      (item) => String(item.layer_id) === layerId,
    );
    return study ? json(withTileUrl(study)) : notFound("Solicitud de estudio no encontrada");
  }

  match = pathMatches(path, /^\/layer_study_request\/(\d+)$/);
  if (method === "GET" && match) {
    const study = db.studyRequests.find(
      (item) => item.id === Number(match[1]),
    );
    return study ? json(withTileUrl(study)) : notFound("Solicitud de estudio no encontrada");
  }

  if (method === "GET" && path === "/layer_study_requests") {
    return json(db.studyRequests.map(withTileUrl));
  }

  if (method === "GET" && path === "/user_requests") {
    return json(buildUserRequests(db));
  }

  match = pathMatches(path, /^\/study_request_exists\/([^/]+)$/);
  if (method === "GET" && match) {
    const layerId = decodeURIComponent(match[1]);
    return json({
      exists: db.studyRequests.some(
        (item) => String(item.layer_id) === layerId,
      ),
    });
  }

  match = pathMatches(path, /^\/study_done\/([^/]+)$/);
  if (method === "GET" && match) {
    const layerId = decodeURIComponent(match[1]);
    return json({
      done: db.acceptedStudies.some(
        (item) => String(item.layer_id) === layerId,
      ),
    });
  }

  match = pathMatches(path, /^\/update_layer_study_request\/(\d+)$/);
  if (method === "PUT" && match) {
    const study = db.studyRequests.find(
      (item) => item.id === Number(match[1]),
    );
    if (!study) return notFound("Solicitud de estudio no encontrada");
    study.estado = body.estado || study.estado;
    saveDb(db);
    return json(withTileUrl(study));
  }

  match = pathMatches(path, /^\/accept_layer_study_request\/(\d+)$/);
  if (method === "PUT" && match) {
    const index = db.studyRequests.findIndex(
      (item) => item.id === Number(match[1]),
    );
    if (index === -1) return notFound("Solicitud de estudio no encontrada");

    const study = db.studyRequests[index];
    const accepted = {
      ...study,
      id: nextId(db, "accepted"),
      professional_encargado: body.professional_encargado || "Profesional demo",
      fecha_realizacion_estudio: body.fecha_realizacion_estudio || "",
    };
    db.studyRequests.splice(index, 1);
    db.acceptedStudies.unshift(accepted);
    saveDb(db);
    return json(withTileUrl(accepted));
  }

  match = pathMatches(
    path,
    /^\/accepted_layer_study_request\/by_layer\/([^/]+)$/,
  );
  if (method === "GET" && match) {
    const layerId = decodeURIComponent(match[1]);
    const accepted = db.acceptedStudies.find(
      (item) => String(item.layer_id) === layerId,
    );
    return accepted
      ? json(withTileUrl(accepted))
      : notFound("Estudio aceptado no encontrado");
  }

  return notFound(`Endpoint de demo no implementado: ${method} ${path}`);
}

/** Instala el backend simulado. Las demás peticiones pasan al fetch real. */
export function installMockApi() {
  if (window.__FOREST_DEMO_API__) return;
  window.__FOREST_DEMO_API__ = true;

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const rawUrl =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.href
          : input.url;

    try {
      const url = new URL(rawUrl, window.location.origin);
      if (url.hostname === "localhost" && url.port === "8000") {
        return handleRequest(url, init);
      }

      // En servidores estáticos con fallback SPA (por ejemplo `vite preview`),
      // un tile inexistente devuelve index.html con status 200. Eso rompe el
      // parser vectorial, así que lo convertimos en un 404 vacío.
      if (/\.pbf$/i.test(url.pathname)) {
        const response = await realFetch(input, init);
        const contentType = response.headers.get("content-type") || "";
        if (response.ok && contentType.includes("text/html")) {
          return new Response(new Uint8Array(0), {
            status: 404,
            headers: { "Content-Type": "application/octet-stream" },
          });
        }
        return response;
      }
    } catch {
      // Si la URL no se puede interpretar, se deja pasar al fetch real.
    }

    return realFetch(input, init);
  };
}

/** Deja una sesión de demo lista para que el mapa sea accesible al abrir la página. */
export function ensureDemoSession() {
  try {
    if (!localStorage.getItem(TOKEN_KEY)) {
      localStorage.setItem(TOKEN_KEY, DEMO_TOKEN);
    }
  } catch {
    // Sin localStorage la demo sigue siendo navegable.
  }
}

/** Permite que el enlace de descarga de archivos de ejemplo funcione sin backend. */
export const demoAsset = assetUrl;
