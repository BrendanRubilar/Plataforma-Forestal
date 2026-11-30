# Plataforma de Información Forestal

Sistema de Información Geográfica (SIG) web orientado a la visualización, consulta y gestión de información de predios forestales en Chile. Integra datos forestales del [Instituto Forestal (INFOR)](https://www.infor.cl/), herramientas de análisis geoespacial e imágenes satelitales para facilitar la consulta de información territorial y la gestión de estudios técnicos en terreno.

**[🌐 Explorar demo online](https://brendanrubilar.github.io/Plataforma-Forestal/)**

La demo permite explorar las principales funcionalidades de la plataforma directamente desde el navegador, sin necesidad de instalar dependencias ni levantar servicios backend.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1730e363-252e-4506-bfd1-e7dcf441b212" />



## Características principales

### 🗺️ Visualización geoespacial
- Mapa interactivo desarrollado con Leaflet.
- Alternancia entre mapas base de Esri y OpenStreetMap.
- Visualización de predios forestales distribuidos a lo largo de Chile.
- Consulta de información asociada a cada predio: superficie, identificación y especies arbóreas y arbustivas registradas.
- Visualización de geometrías y capas vectoriales mediante tiles PBF.

### 🛰️ Análisis satelital
- Integración de imágenes satelitales Sentinel-2.
- Visualización de información geográfica mediante capas satelitales.
- Análisis de vegetación mediante NDVI (*Normalized Difference Vegetation Index*).
- Representación cromática del índice para facilitar la interpretación del vigor y la distribución de la vegetación.

### 🌳 Gestión de predios
- Creación de nuevos predios mediante herramientas de dibujo de geometrías (*shapes*) directamente sobre el mapa.
- Registro de información asociada a los nuevos predios.
- Envío de solicitudes para revisión y validación por parte de administradores.
- Consulta de características y antecedentes de predios existentes.

### 📋 Gestión de estudios en terreno
- Generación de solicitudes de estudios asociados a predios.
- Revisión y administración de solicitudes desde el panel administrativo.
- Asignación de profesionales responsables.
- Programación de fechas para la realización de estudios.
- Seguimiento del estado de las solicitudes desde la plataforma del cliente.

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a9298b40-cc16-4d62-a01b-eef7bf50bc10" />



## Procesamiento de datos geoespaciales

Una parte importante del desarrollo consistió en preparar y transformar información geográfica para su utilización dentro de la plataforma.

El flujo de procesamiento contempló:

1. **Shapefiles a GeoJSON:** utilización de QGIS para transformar información vectorial y preparar los datos geográficos. También se calcularon coordenadas mediante la tabla de atributos para generar marcadores y facilitar su visualización en el mapa.
2. **GeoJSON a MBTiles:** utilización de Tippecanoe para generar tiles vectoriales a partir de los archivos GeoJSON.
3. **Publicación de tiles:** utilización de Tileserver GL para servir los MBTiles y permitir su consumo desde el frontend mediante Leaflet y VectorGrid.

Este proceso permitió preparar y visualizar grandes conjuntos de información forestal mediante capas vectoriales optimizadas.

## Tecnologías

### Backend
| Tecnología | Uso |
|---|---|
| Python + FastAPI | Desarrollo de API REST |
| Uvicorn | Servidor ASGI |
| SQLAlchemy | ORM y acceso a base de datos |
| Pydantic | Validación de datos |
| PostgreSQL + PostGIS | Base de datos relacional y geoespacial |
| python-jose + JWT | Autenticación y gestión de tokens |
| Passlib + bcrypt | Hash de contraseñas |
| Pandas | Procesamiento de datos CSV |

### Frontend
| Tecnología | Uso |
|---|---|
| React 19 | Desarrollo de interfaz |
| Vite | Herramienta de desarrollo y construcción |
| React Router v7 | Navegación de la aplicación |
| Bootstrap 5 | Componentes y estilos |
| Leaflet + React-Leaflet | Mapas interactivos |
| Leaflet.VectorGrid | Visualización de tiles vectoriales |
| Chart.js | Visualización de datos estadísticos |
| Axios | Comunicación HTTP con el backend |
| Mapbox GL | Integración de capas adicionales |
| PapaParse | Procesamiento de archivos CSV |
| react-select | Componentes de selección |

### DevOps e infraestructura
| Tecnología | Uso |
|---|---|
| Docker | Containerización |
| Docker Compose | Orquestación de servicios |
| GitHub Actions | Automatización de workflows |
| GitHub Pages | Publicación de la demo estática |
| Tileserver GL | Servidor de tiles vectoriales |

### Datos geoespaciales
| Tecnología / Formato | Uso |
|---|---|
| Shapefile | Datos geográficos de origen |
| QGIS | Transformación y preparación de información geográfica |
| GeoJSON | Intercambio de información geoespacial |
| Tippecanoe | Generación de tiles vectoriales |
| MBTiles | Almacenamiento de tiles vectoriales |
| PBF | Distribución de tiles vectoriales |
| PostGIS | Consultas y almacenamiento de geometrías |

## Arquitectura general

La plataforma integra una arquitectura web que conecta la interfaz de usuario con servicios backend y una base de datos geoespacial.

```text
Frontend (React + Vite)
       |
       | Axios / HTTP
       v
Backend (FastAPI)
       |
       | SQLAlchemy
       v
PostgreSQL + PostGIS

Frontend (React + Leaflet)
       |
       ├── Mapas base (Esri / OpenStreetMap)
       |
       ├── Tiles vectoriales (PBF)
       |       └── Tileserver GL (MBTiles)
       |
       ├── Capas satelitales (Sentinel-2)
       |
       └── Gráficos (Chart.js)

Despliegue:
       ├── Docker Compose (plataforma completa)
       └── GitHub Actions + GitHub Pages (demo)
```

## Ejecución local

La plataforma puede ejecutarse localmente mediante Docker Compose, que construye e inicia los servicios definidos en el proyecto.

**Requisitos:**
- Docker Desktop (Windows) o Docker Engine (Linux).
- Docker Compose.

Clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_REPOSITORIO>
```

Construye e inicia los servicios:

```bash
docker compose up --build
```

Para detener los servicios:

```bash
docker compose down
```

Consulta `docker-compose.yml` y los archivos de configuración del proyecto para conocer los puertos, variables de entorno y servicios disponibles.

## Demo online

La versión publicada en GitHub Pages corresponde a una implementación estática del frontend, preparada para explorar las principales funcionalidades sin depender de los servicios backend.

Incluye:
- Datos forestales y solicitudes de ejemplo.
- API simulada con persistencia local mediante `localStorage`.
- Capas vectoriales y marcadores preparados como archivos estáticos.
- Inicio de sesión automático para facilitar la navegación.

**[Abrir plataforma demo](https://brendanrubilar.github.io/Plataforma-Forestal/)**

Para conocer los detalles de implementación, ejecución y publicación de esta versión, consulta el [README de la demo](DEMO/README.md).

## Contexto del desarrollo

Proyecto desarrollado durante mi práctica profesional como Ingeniero Civil Informático en el [Centro de Datos e Inteligencia Artificial (CDIA)](https://cdia.cl/), participando en el desarrollo Full Stack de una plataforma orientada a la gestión y visualización de información forestal.

Mi trabajo contempló el desarrollo de funcionalidades frontend y backend, integración de servicios, manejo de información geoespacial y preparación de datos vectoriales para su visualización en mapas interactivos.

El desarrollo también involucró el aprendizaje y aplicación de herramientas especializadas en sistemas de información geográfica, trabajando junto a profesionales del área forestal para comprender, transformar y procesar los datos utilizados por la plataforma.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más información.
