const APP_URL = import.meta.env.VITE_APP_URL;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ApiErrorResponse = {
  error?: string;
};

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${APP_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error: ApiErrorResponse = await response.json().catch(() => ({}));

    throw new ApiError(error.error || "Something went wrong", response.status);
  }

  return response.json() as Promise<T>;
}
