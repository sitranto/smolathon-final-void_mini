# Бэкенд
### Описание
Бэкенд представляет собой отдельный докер-контейнер со своей базой данных.
Этот модуль отвечает за обработку информации о ситуации на дорогах.
### Деплой
Для деплоя бэкенда можно использовать файл docker compose:
```
docker compose up
```
Можно настроить CORS origins через переменную окружения `CorsPolicyOrigins` и ключ JWT через переменную окружения `Secret`

## Диаграмма базы данных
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

## Data Flow Diagram
```mermaid
flowchart TD
    A[Фронтенд] --> B[API]
    B --> C[SensorController]
    B --> D[SensorDataController]
    
    C --> E[SensorService]
    D --> F[SensorDataParser]
    D --> G[SensorDataService]
    D --> H[CompanionService]
    
    E --> I[RepositoryLayer]
    F --> I
    G --> I
    H --> I
    
    I --> J[(База данных)]
```