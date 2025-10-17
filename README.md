# Деплой
### Бэкенд
Для деплоя бэкенда можно использовать файл docker compose:
```
docker compose up
```
Можно настроить CORS origins через переменную окружения `CorsPolicyOrigins` и ключ JWT через переменную окружения `Secret`

# Диаграмма базы данных
```mermaid
erDiagram
    Segment {
        Guid Id PK
        string FirstId FK
        string SecondId FK
    }

    Sensor {
        string Id PK
        decimal Latitude
        decimal Longitude
        int SpeedLimit
        int Stripes
    }

    SensorData {
        Guid Id PK
        DateTime Time
        string CarId
        decimal Speed
        string SensorId FK
    }

    Segment ||--|| Sensor : "First"
    Segment ||--|| Sensor : "Second"
    SensorData }o--|| Sensor : "belongs to"
```
