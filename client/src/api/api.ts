import constants from "@/lib/constants.json";

/**
 * Метод запроса данных с API, основанный на {@link fetch}.
 * @param path - путь эндпоинта, начинающийся с '/'.
 * @param options - аргументы запроса, в {@link RequestInit} формате.
 * @param contentType - тип запроса по контенту.
 */
async function apiFetch<T>(
    path: string,
    options: RequestInit = {},
    contentType: 'application/json' | 'multipart/form-data' = 'application/json'
): Promise<T> {
    const url = `${constants.APIUrl}${path}`;
    const token = localStorage.getItem("token");

    const res = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": contentType,
            ...(token && { Authorization: `Bearer ${token}`}),
            ...(options.headers || {}),
        }
    });

    if (!res.ok) {
        let errorMessage = `Ошибка API: ${res.status}`;
        try {
            const errorData = await res.json();
            if (errorData?.message) errorMessage = errorData.message;
        } catch {
            throw new Error("Не удалось получить ответ от сервера");
        }
        throw new Error(errorMessage);
    }

    return await res.json();
}

export { apiFetch };