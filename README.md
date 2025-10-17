# Хакатон Финал Решение
Решение модуля размещено на домене [map.void-inc.ru](https://map.void-inc.ru)\
Домен OSRM - [osrm.void-inc.ru](https://osrm.void-inc.ru)\
Домен API - [api.map.void-inc.ru](https://api.map.void-inc.ru)\
Презентация - [figma](https://www.figma.com/slides/3Q35dUOh0RN0lCT36OGX9J/%D0%A8%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD-%D0%BF%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D0%B8-%D1%83%D1%87%D0%B0%D1%81%D1%82%D0%BD%D0%B8%D0%BA%D0%B0_%D0%A1%D0%BC%D0%BE%D0%BB%D0%B0%D1%82%D0%BE%D0%BD?node-id=1-743&t=cZriztTdCusANzO4-1)
## Документация
* [OSRM](osrm/README.md)
* [Фронтенд](client/README.md)
* [Бэкенд](TrafficProcessingApi/README.md)
## Описание решения
Решение представляет из себя отдельный подмодуль основного серсвиса [ЦОДД](https://void-inc.ru), содержащий в себе open-source карту maplibre-gl,
ui элементами для управления модулем и отображения статистических данных. Для построения маршрутов на карте используется self-gosted ресурс OSRM,
содержащий в себя open-source маршруты Центрального Округа России.
