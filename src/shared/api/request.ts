export class ApiError extends Error {

    readonly status: number;

    constructor( status: number) {
        super(`Ошибка API: ${status}`);
        this.status = status;
    }
}

export async function request<T>(
    url: string,
    options?: RequestInit,
): Promise<T> {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new ApiError(response.status);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}

