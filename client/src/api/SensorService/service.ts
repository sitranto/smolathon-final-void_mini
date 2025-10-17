import {apiFetch} from "@/api/api";
import {Sensor} from "@/types/main";

async function getAllSensors() {
    return await apiFetch<Sensor[]>("/Sensor");
}

export { getAllSensors };