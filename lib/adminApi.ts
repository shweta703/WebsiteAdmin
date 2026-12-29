/** Client for the PHP admin API in public/api. */

export type AdminLivePhoto = {
  id: string;
  src: string | null;
  width: number | null;
  height: number | null;
  caption: string;
  alt?: string;
  approvedAt: string | null;
  username: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
  submittedAt: string | null;
  capturedAt: string | null;
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  preview: string;
};

export type Contributor = {
  id: string;
  username: string;
  initial: boolean;
};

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
  "Login needs the PHP copy of the site. Open http://127.0.0.1:8080/admin/ instead of localhost:3000. Port 3000 is the design preview and cannot log anyone in.";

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
  livePhotos: () => request<{ items: AdminLivePhoto[]; pending: number }>("admin-live-impact.php"),
  savePhotoCaption: (id: string, caption: string) =>
    post<object>("admin-live-impact.php", { action: "caption", id, caption }),
  approvePhoto: (id: string, caption: string) =>
    post<object>("admin-live-impact.php", { action: "approve", id, caption }),
  rejectPhoto: (id: string, reason: string) =>
    post<object>("admin-live-impact.php", { action: "reject", id, reason }),
  unpublishPhoto: (id: string) => post<object>("admin-live-impact.php", { action: "unpublish", id }),
  contributors: () => request<{ users: Contributor[] }>("admin-users.php"),
  createContributor: (username: string, password: string) =>
    post<{ users: Contributor[] }>("admin-users.php", { action: "create", username, password }),
  resetContributor: (id: string, password: string) =>
    post<{ users: Contributor[] }>("admin-users.php", { action: "reset", id, password }),
  deleteContributor: (id: string) => post<{ users: Contributor[] }>("admin-users.php", { action: "delete", id }),
};
