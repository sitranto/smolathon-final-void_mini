import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {jwtDecode} from "jwt-decode";

/**
 * Объединяет строки css стилей.
 * @param inputs - массив строк стилей, требующих объединения.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Конвертирует обычную строку с датой в строку LocaleDateString дд.мм.гггг.
 * @param dateString - входная строка требующая преобразования.
 */
export function formatDate(dateString: string) {
  if (dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

/**
 * Расшифровывает тело JWT токена, возвращает JSON по формату схемы.
 * @param token - строка с JWT токеном.
 */
export function getClaims(token: string): string {
  const decoded = jwtDecode<{"http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string}>(token);
  return decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
}

// Функция генерации трека для ТС (последовательность детекторов)
export function generateVehicleTrack(vehicleId: string, startTime: Date) {
    const baseDetectors = [1, 2, 3, 7, 10];
    const track = [];
    let currentTime = new Date(startTime);

    for (let i = 0; i < baseDetectors.length; i++) {
        track.push({
            detectorId: baseDetectors[i],
            timestamp: new Date(currentTime),
            speed: 30 + Math.random() * 30 // скорость 30-60 км/ч
        });
        currentTime = new Date(currentTime.getTime() + (2 + Math.random() * 3) * 60000); // 2-5 мин между детекторами
    }

    return track;
}