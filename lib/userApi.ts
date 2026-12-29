/** Client for contributor login and Live Impact photo submissions. */

import { ApiError } from "@/lib/adminApi";

export type UserSession = {
  authenticated: boolean;
  username: string | null;
  mustChangePassword: boolean;
};

export type PhotoCapture = {
  capturedAt: string | null;
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
};

export type UserPhoto = PhotoCapture & {
  id: string;
  caption: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
  submittedAt: string | null;
  preview: string;
};

export type LivePhoto = {
  id: string;
  src: string;
  width: number | null;
  height: number | null;
  caption: string;
  alt: string;
  approvedAt: string | null;
  capturedAt: string | null;
};

export type PhotoUpload = {
  file: File;
  caption: string;
  capturedAt: string;
  latitude: number;
  longitude: number;
  accuracy: number | null;
};

const NO_PHP_MESSAGE =
  "Login needs the PHP copy of the site. Open http://127.0.0.1:8080/user/ instead of localhost:3000. Port 3000 is the design preview and cannot log anyone in.";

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

export const userApi = {
  session: () => request<UserSession>("user-session.php"),
  login: (username: string, password: string) => post<UserSession>("user-login.php", { username, password }),
  logout: () => post<UserSession>("user-logout.php", {}),
  changePassword: (currentPassword: string, newPassword: string) =>
    post<UserSession>("user-password.php", { currentPassword, newPassword }),
  photos: () => request<{ items: UserPhoto[] }>("user-photos.php"),
  submit: (upload: PhotoUpload) => {
    const body = new FormData();
    body.append("file", upload.file);
    body.append("caption", upload.caption);
    body.append("capturedAt", upload.capturedAt);
    body.append("latitude", String(upload.latitude));
    body.append("longitude", String(upload.longitude));
    if (upload.accuracy !== null) body.append("accuracy", String(upload.accuracy));
    return request<{ id: string }>("user-photos.php", { method: "POST", body });
  },
};

export const liveImpactApi = {
  approved: () => request<{ items: LivePhoto[] }>("live-impact.php"),
};
