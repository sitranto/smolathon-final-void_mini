import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Объединяет строки css стилей.
 * @param inputs - массив строк стилей, требующих объединения.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}