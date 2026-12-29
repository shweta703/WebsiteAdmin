"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Loader2, Save, X } from "lucide-react";
import { adminApi, type AdminLivePhoto } from "@/lib/adminApi";
import { formatPhotoLocation, formatPhotoWhen } from "@/lib/photoCapture";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-50";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-deep hover:bg-slate-50 disabled:opacity-50";
const dangerButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50";
const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-deep focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";

function errorText(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

function CaptureDetails({ item }: { item: AdminLivePhoto }) {
  const location = formatPhotoLocation(item.latitude, item.longitude);
  const mapHref =
    item.latitude != null && item.longitude != null
      ? `https://www.google.com/maps?q=${item.latitude},${item.longitude}`
      : null;

  return (
    <div className="mt-3 space-y-1 text-sm text-slate-500">
      <p>Sent by {item.username}</p>
      <p>Taken {formatPhotoWhen(item.capturedAt ?? item.submittedAt)}</p>
      <p>
        Location:{" "}
        {mapHref ? (
          <a className="font-semibold text-teal underline" href={mapHref} target="_blank" rel="noreferrer">
            {location}
          </a>
        ) : (
          location
        )}
      </p>
    </div>
  );
}

export function LiveImpactAdmin({
  onToast,
  onPending,
}: {
  onToast: (toast: { kind: "success" | "error"; message: string }) => void;
  onPending: (count: number) => void;
}) {
  const [items, setItems] = useState<AdminLivePhoto[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [captions, setCaptions] = useState<Record<string, string>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    try {
      const data = await adminApi.livePhotos();
      setItems(data.items);
      onPending(data.pending);
    } catch (err) {
      onToast({ kind: "error", message: errorText(err) });
      setItems([]);
    }
  }, [onPending, onToast]);

  useEffect(() => {
    load();
  }, [load]);

  async function run(id: string, work: () => Promise<unknown>, success: string) {
    setBusy(id);
    try {
      await work();
      onToast({ kind: "success", message: success });
      await load();
    } catch (err) {
      onToast({ kind: "error", message: errorText(err) });
    } finally {
      setBusy(null);
    }
  }

  const pending = items?.filter((item) => item.status === "pending") ?? [];
  const approved = items?.filter((item) => item.status === "approved") ?? [];
  const rejected = items?.filter((item) => item.status === "rejected") ?? [];

  function captionValue(item: AdminLivePhoto) {
    return captions[item.id] ?? item.caption;
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Photographs sent by contributors wait here. Edit the caption, then approve the photograph to publish it on the Live Impact page.{" "}
        <a className="font-semibold text-teal underline" href="/live-impact/" target="_blank" rel="noreferrer">
          View Live Impact page
        </a>
      </p>
      {items === null ? (
        <p className="flex items-center gap-2 text-slate-500">
          <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> Loading photographs…
        </p>
      ) : (
        <>
          <PhotoGroup title={`Waiting for approval (${pending.length})`} empty="No photographs are waiting.">
            {pending.map((item) => (
              <li key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.preview} alt="" className="aspect-video w-full rounded-xl object-cover" />
                <CaptureDetails item={item} />
                <label className="mt-3 block text-sm font-semibold">
                  Edit caption before publishing
                  <input
                    className={`${inputClass} mt-1`}
                    value={captionValue(item)}
                    maxLength={200}
                    onChange={(event) => setCaptions((state) => ({ ...state, [item.id]: event.target.value }))}
                    placeholder="Write the caption that should appear on Live Impact"
                  />
                </label>
                <label className="mt-2 block text-sm font-semibold">
                  Reason if you reject
                  <input
                    className={`${inputClass} mt-1`}
                    value={reasons[item.id] ?? ""}
                    onChange={(event) => setReasons((state) => ({ ...state, [item.id]: event.target.value }))}
                    placeholder="Optional"
                  />
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={secondaryButton}
                    onClick={() =>
                      run(item.id, () => adminApi.savePhotoCaption(item.id, captionValue(item)), "Caption saved.")
                    }
                  >
                    {busy === item.id ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Save aria-hidden="true" className="h-4 w-4" />}
                    Save caption
                  </button>
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={primaryButton}
                    onClick={() =>
                      run(item.id, () => adminApi.approvePhoto(item.id, captionValue(item)), "Photograph approved and published.")
                    }
                  >
                    {busy === item.id ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Check aria-hidden="true" className="h-4 w-4" />}
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={dangerButton}
                    onClick={() =>
                      run(item.id, () => adminApi.rejectPhoto(item.id, reasons[item.id] || "Not approved"), "Photograph rejected.")
                    }
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                    Reject
                  </button>
                </div>
              </li>
            ))}
          </PhotoGroup>

          <PhotoGroup title={`On the website (${approved.length})`} empty="No approved photographs yet.">
            {approved.map((item) => (
              <li key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src ?? item.preview} alt="" className="aspect-video w-full rounded-xl object-cover" />
                <CaptureDetails item={item} />
                <label className="mt-3 block text-sm font-semibold">
                  Caption on Live Impact
                  <input
                    className={`${inputClass} mt-1`}
                    value={captionValue(item)}
                    maxLength={200}
                    onChange={(event) => setCaptions((state) => ({ ...state, [item.id]: event.target.value }))}
                  />
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={secondaryButton}
                    onClick={() =>
                      run(item.id, () => adminApi.savePhotoCaption(item.id, captionValue(item)), "Caption updated on Live Impact.")
                    }
                  >
                    Save caption
                  </button>
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={dangerButton}
                    onClick={() => {
                      if (!window.confirm("Remove this photograph from the website?")) return;
                      run(item.id, () => adminApi.unpublishPhoto(item.id), "Photograph removed from the website.");
                    }}
                  >
                    Remove from website
                  </button>
                </div>
              </li>
            ))}
          </PhotoGroup>

          {rejected.length ? (
            <PhotoGroup title={`Rejected (${rejected.length})`} empty="">
              {rejected.map((item) => (
                <li key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <CaptureDetails item={item} />
                  <p className="mt-2 text-sm text-slate-500">{item.reason || "Not approved"}</p>
                  <label className="mt-3 block text-sm font-semibold">
                    Edit caption before publishing
                    <input
                      className={`${inputClass} mt-1`}
                      value={captionValue(item)}
                      maxLength={200}
                      onChange={(event) => setCaptions((state) => ({ ...state, [item.id]: event.target.value }))}
                    />
                  </label>
                  <button
                    type="button"
                    disabled={busy !== null}
                    className={`${primaryButton} mt-3`}
                    onClick={() => run(item.id, () => adminApi.approvePhoto(item.id, captionValue(item)), "Photograph approved and published.")}
                  >
                    Approve after all
                  </button>
                </li>
              ))}
            </PhotoGroup>
          ) : null}
        </>
      )}
    </div>
  );
}

function PhotoGroup({ title, empty, children }: { title: string; empty: string; children: React.ReactNode }) {
  const list = Array.isArray(children) ? children : [children];
  const hasItems = list.some(Boolean) && list.length > 0 && !(list.length === 1 && list[0] == null);
  return (
    <section>
      <h2 className="mb-3 font-heading text-lg font-bold">{title}</h2>
      {hasItems ? <ul className="grid gap-4 md:grid-cols-2">{children}</ul> : <p className="rounded-xl bg-white px-4 py-5 text-sm text-slate-500">{empty}</p>}
    </section>
  );
}
