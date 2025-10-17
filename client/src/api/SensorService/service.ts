import {apiFetch} from "@/api/api";
import {Sensor} from "@/types/main";

/**
 * Возвращает данные о датчиках, приведенных в {@link Sensor}.
 */
async function getAllSensors() {
    return await apiFetch<Sensor[]>("/Sensor");
}

export { getAllSensors };