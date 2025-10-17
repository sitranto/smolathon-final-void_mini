import {apiFetch} from "@/api/api";
import {CompanionsData, CompareData, SensorData} from "@/types/main";

async function getMostLoadedRoutes(from: string, to: string, topN: number) {
    return await apiFetch<SensorData[]>(`/SensorData/Routes?from=${from}&to=${to}&topN=${topN}`);
}

async function getAllCarsIds() {
    return await apiFetch<string[]>("/SensorData/Cars");
}

async function getAllCarCompanions(carId: string) {
    return await apiFetch<CompanionsData[]>(`/SensorData/Companions?carId=${encodeURIComponent(carId)}`);
}

async function getCompareData(first: { from: string, to: string }, second: { from: string, to: string }) {
    return await apiFetch<CompareData[]>("/SensorData/Compare", {
        method: "POST",
        body: JSON.stringify({ first, second })
    });
}

export { getMostLoadedRoutes, getAllCarsIds, getAllCarCompanions, getCompareData };