import {apiFetch} from "@/api/api";
import {CompanionsData, SensorData} from "@/types/main";

async function getMostLoadedRoutes(from: string, to: string, topN: number) {
    return await apiFetch<SensorData[]>(`/SensorData/Routes?from=${from}&to=${to}&topN=${topN}`);
}

async function getAllCarsIds() {
    return await apiFetch<string[]>("/SensorData/Cars");
}

async function getAllCarCompanions(carId: string) {
    return await apiFetch<CompanionsData[]>(`/SensorData/Companions?carId=${encodeURIComponent(carId)}`);
}

export { getMostLoadedRoutes, getAllCarsIds, getAllCarCompanions };