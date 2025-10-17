import {apiFetch} from "@/api/api";
import {CompanionsData, CompareData, SensorData} from "@/types/main";

/**
 * Возвращает определенное кол-во самых загруженных маршрутов кластера, за определенный период времени.
 * @param from - начало временного интервала.
 * @param to - конец временного интервала.
 * @param topN - кол-во запрашиваемых маршрутов.
 */
async function getMostLoadedRoutes(from: string, to: string, topN: number) {
    return await apiFetch<SensorData[]>(`/SensorData/Routes?from=${from}&to=${to}&topN=${topN}`);
}

/**
 * Возвращает все идентификаторы автомобилей, участвовавших в движении.
 */
async function getAllCarsIds() {
    return await apiFetch<string[]>("/SensorData/Cars");
}

/**
 * Возвращает все данные об автомобилях, следоваваших по маршруту, совпадающему с {@link carId}.
 * @param carId - идентификатор автомобиля.
 * @param countNodeMin - nullable. Минимальное число совпадающих узлов с {@link carId}.
 * @param durationMin - nullable. Минимально совместное время движения с {@link carID} в минутах.
 */
async function getAllCarCompanions(carId: string, countNodeMin?: number, durationMin?: number) {
    if (countNodeMin && durationMin) {
        return await apiFetch<CompanionsData[]>(
            `/SensorData/Companions?carId=${encodeURIComponent(carId)}&CountNodeMin=${countNodeMin}&durationMin=${durationMin}`
        );
    }
    return await apiFetch<CompanionsData[]>(`/SensorData/Companions?carId=${encodeURIComponent(carId)}`)
}

/**
 * Возвращает статистику загруженности за два различных указанных интервала движения.
 * @param first - объект со стартовым и конечным временем первого интервала.
 * @param second - объект со стартовым и конечным временем второго интервала.
 */
async function getCompareData(first: { from: string, to: string }, second: { from: string, to: string }) {
    return await apiFetch<CompareData[]>("/SensorData/Compare", {
        method: "POST",
        body: JSON.stringify({ first, second })
    });
}

export { getMostLoadedRoutes, getAllCarsIds, getAllCarCompanions, getCompareData };