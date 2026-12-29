"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, KeyRound, Loader2, LogOut } from "lucide-react";
import { ApiError } from "@/lib/adminApi";
import { capturePhotoPlace, formatPhotoLocation, formatPhotoWhen } from "@/lib/photoCapture";
import { userApi, type UserPhoto, type UserSession } from "@/lib/userApi";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] text-deep focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";
const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-semibold text-white hover:bg-deep disabled:opacity-50";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-deep hover:bg-slate-50 disabled:opacity-50";

function errorText(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function statusLabel(status: UserPhoto["status"]) {
  if (status === "approved") return "Approved and on the website";
  if (status === "rejected") return "Not approved";
  return "Waiting for admin approval";
}

export function UserApp() {
  const [session, setSession] = useState<UserSession | null>(null);
  const [bootError, setBootError] = useState<string | null>(null);
  const [photos, setPhotos] = useState<UserPhoto[]>([]);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const loadPhotos = useCallback(async () => {
    const data = await userApi.photos();
    setPhotos(data.items);
  }, []);

  useEffect(() => {
    userApi
      .session()
      .then(async (next) => {
        setSession(next);
        if (next.authenticated) await loadPhotos();
      })
      .catch((err) => {
        setBootError(errorText(err));
        setSession({ authenticated: false, username: null, mustChangePassword: false });
      });
  }, [loadPhotos]);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraOpen(false);
  }

  useEffect(() => () => stopCamera(), []);

  async function openCamera() {
    setError(null);
    setMessage(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser cannot open the camera. Use a phone or a computer with a camera.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
    } catch {
      setError("Allow camera access so a live photograph can be taken. Gallery photos cannot be sent.");
    }
  }

  useEffect(() => {
    if (!cameraOpen || !videoRef.current || !streamRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    void videoRef.current.play();
  }, [cameraOpen]);

  async function takeLivePhoto() {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      setError("The camera is not ready yet. Please try again.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setError("The photograph could not be captured.");
      return;
    }
    context.drawImage(video, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) {
      setError("The photograph could not be captured.");
      return;
    }
    const file = new File([blob], "live-photo.jpg", { type: "image/jpeg" });
    stopCamera();
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const place = await capturePhotoPlace();
      await userApi.submit({ file, caption, ...place });
      setCaption("");
      setMessage("Photos sent for approval.");
      await loadPhotos();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <Loader2 aria-label="Loading" className="h-8 w-8 animate-spin text-teal" />
      </div>
    );
  }

  if (!session.authenticated) {
    return <UserLogin notice={bootError} onLoggedIn={async (next) => {
      setSession(next);
      await loadPhotos();
    }} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-deep">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" className="h-10 w-auto" />
          <div className="mr-auto">
            <p className="font-heading text-lg font-bold">Live Impact photos</p>
            <p className="text-xs text-slate-500">Signed in as {session.username}</p>
          </div>
          <button
            type="button"
            className={secondaryButton}
            onClick={async () => {
              setSession(await userApi.logout());
              setPhotos([]);
            }}
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        {session.mustChangePassword ? (
          <PasswordCard
            onChanged={(next) => setSession(next)}
            onError={setError}
          />
        ) : null}

        <section className="rounded-2xl bg-white p-5 shadow-soft">
          <h1 className="font-heading text-2xl font-bold">Share a live photograph</h1>
          <p className="mt-2 text-sm text-slate-600">
            Take a live photograph with the camera. Gallery photos cannot be sent. The date, time and location are saved with it. It stays private until an admin approves it. Then it appears on the Live Impact page.
          </p>
          <label className="mt-4 block text-sm font-semibold">
            Caption (optional)
            <input
              className={`${inputClass} mt-1.5`}
              value={caption}
              maxLength={200}
              onChange={(event) => setCaption(event.target.value)}
              placeholder="What is happening in this photograph?"
            />
          </label>
          {cameraOpen ? (
            <div className="mt-4 space-y-3">
              <video ref={videoRef} className="aspect-video w-full rounded-xl bg-black object-cover" playsInline muted autoPlay />
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy} className={primaryButton} onClick={() => void takeLivePhoto()}>
                  {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Camera aria-hidden="true" className="h-4 w-4" />}
                  {busy ? "Sending photo for approval…" : "Take photo and send for approval"}
                </button>
                <button type="button" disabled={busy} className={secondaryButton} onClick={stopCamera}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4">
              <button type="button" disabled={busy} className={primaryButton} onClick={() => void openCamera()}>
                {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Camera aria-hidden="true" className="h-4 w-4" />}
                {busy ? "Sending photo for approval…" : "Open camera"}
              </button>
            </div>
          )}
          {message ? <p className="mt-3 rounded-lg bg-mint px-3 py-2 text-sm text-teal">{message}</p> : null}
          {error ? <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-soft">
          <h2 className="font-heading text-xl font-bold">Your photographs</h2>
          {photos.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">You have not sent any photographs yet.</p>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {photos.map((photo) => (
                <li key={photo.id} className="overflow-hidden rounded-xl border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.preview} alt="" className="aspect-video w-full object-cover" />
                  <div className="space-y-1 p-3">
                    <p className="text-sm font-semibold">{statusLabel(photo.status)}</p>
                    <p className="text-xs text-slate-500">{formatPhotoWhen(photo.capturedAt ?? photo.submittedAt)}</p>
                    <p className="text-xs text-slate-500">{formatPhotoLocation(photo.latitude, photo.longitude)}</p>
                    {photo.caption ? <p className="text-sm text-slate-600">{photo.caption}</p> : null}
                    {photo.status === "rejected" && photo.reason ? (
                      <p className="text-sm text-red-700">{photo.reason}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

function UserLogin({
  notice,
  onLoggedIn,
}: {
  notice: string | null;
  onLoggedIn: (session: UserSession) => void | Promise<void>;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(notice);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-mint via-cream to-butter p-4">
      <form
        className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lift"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError(null);
          try {
            await onLoggedIn(await userApi.login(username, password));
          } catch (err) {
            setError(errorText(err));
          } finally {
            setBusy(false);
          }
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="Maithree" className="mx-auto h-16 w-auto" />
        <h1 className="mt-4 text-center font-heading text-2xl font-bold">Contributor login</h1>
        <p className="mt-1 text-center text-sm text-slate-500">Share live photographs for admin approval.</p>
        {typeof window !== "undefined" && window.location.port === "3000" ? (
          <p className="mt-4 rounded-lg bg-butter px-3 py-2 text-sm text-deep">
            This preview cannot log in. Use{" "}
            <a className="font-semibold text-teal underline" href="http://127.0.0.1:8080/user/">
              http://127.0.0.1:8080/user/
            </a>
            .
          </p>
        ) : null}
        <label className="mt-6 block text-sm font-semibold">
          Username
          <input className={`${inputClass} mt-1.5`} autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input
            type="password"
            className={`${inputClass} mt-1.5`}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error ? <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
        <button type="submit" disabled={busy} className={`${primaryButton} mt-6 w-full py-3`}>
          {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
          Log in
        </button>
      </form>
    </div>
  );
}

function PasswordCard({
  onChanged,
  onError,
}: {
  onChanged: (session: UserSession) => void;
  onError: (message: string) => void;
}) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <form
      className="rounded-2xl border border-sunshine/50 bg-butter p-5"
      onSubmit={async (event) => {
        event.preventDefault();
        setBusy(true);
        try {
          onChanged(await userApi.changePassword(current, next));
        } catch (err) {
          onError(err instanceof ApiError ? err.message : errorText(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="flex items-center gap-2 text-sm font-semibold">
        <KeyRound aria-hidden="true" className="h-4 w-4" />
        Please choose your own password
      </p>
      <input
        type="password"
        className={`${inputClass} mt-3`}
        placeholder="Current password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
        required
      />
      <input
        type="password"
        className={`${inputClass} mt-2`}
        placeholder="New password (at least 10 characters)"
        value={next}
        onChange={(e) => setNext(e.target.value)}
        required
      />
      <button type="submit" disabled={busy} className={`${primaryButton} mt-3`}>
        Change password
      </button>
    </form>
  );
}
