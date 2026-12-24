/** Client for the PHP admin API in public/api. */

export type SessionInfo = {
  authenticated: boolean;
  username: string | null;
  mustChangePassword: boolean;
};

export type UploadResult = {
  url: string;
  width: number | null;
  height: number | null;
  type: string;
};

export type HistoryItem = {
  file: string;
  savedAt: string;
  bytes: number;
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

const NO_PHP_MESSAGE =
  "The admin server did not answer. The admin panel runs on PHP, which Hostinger provides. It cannot log in while the site is running with `npm run dev`.";

let csrfToken = "";

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (csrfToken) headers.set("X-CSRF-Token", csrfToken);
  if (typeof init.body === "string") headers.set("Content-Type", "application/json");

  let response: Response;
  try {
    response = await fetch(`/api/${path}`, {
      ...init,
      headers,
      credentials: "same-origin",
      cache: "no-store",
    });
  } catch {
    throw new ApiError("Could not reach the server. Check your internet connection.", 0);
  }

  let data: Record<string, unknown>;
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    throw new ApiError(NO_PHP_MESSAGE, response.status);
  }

  if (typeof data.csrf === "string") csrfToken = data.csrf;
  if (!response.ok || data.ok === false) {
    throw new ApiError(typeof data.error === "string" ? data.error : "Something went wrong.", response.status);
  }
  return data as T;
}

function post<T>(path: string, body: unknown) {
  return request<T>(path, { method: "POST", body: JSON.stringify(body) });
}

export const adminApi = {
  session: () => request<SessionInfo>("session.php"),
  login: (username: string, password: string) => post<SessionInfo>("login.php", { username, password }),
  logout: () => post<SessionInfo>("logout.php", {}),
  changePassword: (currentPassword: string, newPassword: string) =>
    post<SessionInfo>("password.php", { currentPassword, newPassword }),
  loadContent: () => request<{ content: unknown; updatedAt: string | null }>("content.php"),
  saveContent: (content: unknown) => post<{ updatedAt: string }>("content.php", { content }),
  history: () => request<{ items: HistoryItem[] }>("history.php"),
  restore: (file: string) => post<object>("history.php", { action: "restore", file }),
  resetAll: () => post<object>("history.php", { action: "reset" }),
  upload: (file: File) => {
    const body = new FormData();
    body.append("file", file);
    return request<UploadResult>("upload.php", { method: "POST", body });
  },
};
