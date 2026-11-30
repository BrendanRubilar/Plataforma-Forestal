FROM postgres:17

RUN apt-get update && apt-get install -y postgis postgresql-17-postgis-3

COPY init_postgis.sh /docker-entrypoint-initdb.d/