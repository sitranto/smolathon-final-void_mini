export interface Sensor {
    id: string;
    latitude: number;
    longitude: number;
    speedLimit: number;
}

export interface SensorData {
    nodes: string[],
    vehicleCount: number,
    avgSpeed: number,
    avgTimeMin: number,
    vehiclesPerHour: number,
}

export interface CompanionsData {
    targetCarId: string;
    companionCarId: string;
    matchedNodesCount: number;
    startTime: Date;
    endTime: Date;
    duration: number;
    matchedSensorIds: string[];
}

export interface CompareData {
    sensorFrom: string;
    sensorTo: string;
    first: {
        carsCount: number;
        averageSpeed: number;
    };
    second: {
        carsCount: number;
        averageSpeed: number;
    };
}