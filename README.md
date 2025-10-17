# Хакатон Финал Решение
Решение модуля размещено на домене [map.void-inc.ru](https://map.void-inc.ru)\
Домен OSRM - [osrm.void-inc.ru](https://osrm.void-inc.ru)\
Домен API - [api.map.void-inc.ru](https://api.map.void-inc.ru)
## Документация
* [OSRM](osrm/README.md)
* [Фронтенд](client/README.md)
* [Бэкенд](TrafficProcessingApi/README.md)
## Описание решения
Решение представляет из себя отдельный подмодуль основного серсвиса [ЦОДД](https://void-inc.ru), содержащий в себе open-source карту maplibre-gl,
ui элементами для управления модулем и отображения статистических данных. Для построения маршрутов на карте используется self-gosted ресурс OSRM,
содержащий в себя open-source маршруты Центрального Округа России.
