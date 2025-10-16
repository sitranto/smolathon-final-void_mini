# Подъем OSRM
## Получение open-source osrm
````
mkdir data
wget -O data/map.osm.pbf https://download.geofabrik.de/russia/central-fed-district-latest.osm.pbf
````

## Подготовка Docker
````
docker run -t -v $(pwd)/data:/data osrm/osrm-backend osrm-extract -p /opt/car.lua /data/map.osm.pbf
docker run -t -v $(pwd)/data:/data osrm/osrm-backend osrm-partition /data/map.osrm
docker run -t -v $(pwd)/data:/data osrm/osrm-backend osrm-customize /data/map.osrm
````

## Подъем контейнера
````
docker-compose up -d
````