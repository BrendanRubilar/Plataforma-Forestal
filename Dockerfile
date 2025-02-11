FROM postgres:latest

# Instalar PostGIS
RUN apt-get update && apt-get install -y postgis postgresql-17-postgis-3

# Copiar el script de inicialización
COPY init_postgis.sh /docker-entrypoint-initdb.d/