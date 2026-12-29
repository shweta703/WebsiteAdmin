"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  History,
  KeyRound,
  Loader2,
  LogOut,
  RotateCcw,
  Save,
  X,
} from "lucide-react";
import { adminApi, ApiError, type HistoryItem, type SessionInfo } from "@/lib/adminApi";
import {
  contentPages,
  getDefaultContent,
  mergeWithDefaults,
  type ContentSnapshot,
} from "@/lib/contentRegistry";
import { EditorContext, ENUM_KEYS, FieldEditor, type EnumOption, type Json } from "@/components/admin/FieldEditor";
import { LiveImpactAdmin } from "@/components/admin/LiveImpactAdmin";
import { ContributorsAdmin } from "@/components/admin/ContributorsAdmin";

type Toast = { kind: "success" | "error"; message: string };

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50";
const primaryButton = `${buttonBase} bg-teal text-white hover:bg-deep`;
const secondaryButton = `${buttonBase} border border-slate-300 bg-white text-deep hover:bg-slate-50`;
const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-[15px] text-deep focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";

function errorText(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

/** Only sections that differ from the built-in content are saved, so later site updates still reach the rest. */
function changedSections(content: ContentSnapshot, defaults: ContentSnapshot) {
  const result: ContentSnapshot = {};
  for (const page of contentPages) {
    for (const section of page.sections) {
      const value = content[page.id][section.key];
      if (JSON.stringify(value) !== JSON.stringify(defaults[page.id][section.key])) {
        result[page.id] ??= {};
        result[page.id][section.key] = value;
      }
    }
  }
  return result;
}

function collectValues(value: unknown, key: string, into: Set<string | number>) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectValues(item, key, into));
  } else if (typeof value === "object" && value !== null) {
    for (const [k, v] of Object.entries(value)) {
      if (k === key && (typeof v === "string" || typeof v === "number")) into.add(v);
      else collectValues(v, key, into);
    }
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-deep/50 p-4 pt-16" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-lg rounded-2xl bg-white shadow-lift"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-heading text-lg font-bold text-deep">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function LoginScreen({ onLoggedIn, notice }: { onLoggedIn: (session: SessionInfo) => void; notice: string | null }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(notice);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onLoggedIn(await adminApi.login(username, password));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-mint via-cream to-butter p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lift">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="Maithree" className="mx-auto h-16 w-auto" />
        <h1 className="mt-4 text-center font-heading text-2xl font-bold text-deep">Admin login</h1>
        <p className="mt-1 text-center text-sm text-slate-500">Edit the content of the Maithree website.</p>
        {typeof window !== "undefined" && window.location.port === "3000" ? (
          <p className="mt-4 rounded-lg bg-butter px-3 py-2 text-sm text-deep">
            This preview cannot log in. Use{" "}
            <a className="font-semibold text-teal underline" href="http://127.0.0.1:8080/admin/">
              http://127.0.0.1:8080/admin/
            </a>
            .
          </p>
        ) : null}

        <div className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-username" className="block text-sm font-semibold text-deep">
              Username
            </label>
            <input
              id="admin-username"
              className={inputClass}
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-sm font-semibold text-deep">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              className={inputClass}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <button type="submit" disabled={busy} className={`${primaryButton} mt-6 w-full py-3`}>
          {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
          Log in
        </button>
      </form>
    </div>
  );
}

function PasswordForm({ onDone, onToast }: { onDone: (session: SessionInfo) => void; onToast: (toast: Toast) => void }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (next !== confirm) {
      setError("The two new passwords do not match.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const session = await adminApi.changePassword(current, next);
      onToast({ kind: "success", message: "Password changed." });
      onDone(session);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {(
        [
          ["Current password", current, setCurrent, "current-password"],
          ["New password (at least 10 characters)", next, setNext, "new-password"],
          ["New password again", confirm, setConfirm, "new-password"],
        ] as const
      ).map(([label, value, setValue, autoComplete]) => (
        <div key={label} className="space-y-1.5">
          <label className="block text-sm font-semibold text-deep">
            {label}
            <input
              type="password"
              className={`${inputClass} mt-1.5`}
              autoComplete={autoComplete}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              required
            />
          </label>
        </div>
      ))}
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <button type="submit" disabled={busy} className={`${primaryButton} w-full`}>
        {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <KeyRound aria-hidden="true" className="h-4 w-4" />}
        Change password
      </button>
    </form>
  );
}

function HistoryPanel({ onRestored, onToast }: { onRestored: () => void; onToast: (toast: Toast) => void }) {
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    adminApi
      .history()
      .then((data) => setItems(data.items))
      .catch((err) => {
        onToast({ kind: "error", message: errorText(err) });
        setItems([]);
      });
  }, [onToast]);

  async function restore(file: string) {
    if (!window.confirm("Replace the current website content with this earlier version?")) return;
    setBusy(file);
    try {
      await adminApi.restore(file);
      onToast({ kind: "success", message: "Earlier version restored. It is live now." });
      onRestored();
    } catch (err) {
      onToast({ kind: "error", message: errorText(err) });
    } finally {
      setBusy(null);
    }
  }

  async function resetAll() {
    if (!window.confirm("Remove every change made in the admin panel and go back to the original website content? The current version is kept in History.")) return;
    setBusy("reset");
    try {
      await adminApi.resetAll();
      onToast({ kind: "success", message: "The website is back to its original content." });
      onRestored();
    } catch (err) {
      onToast({ kind: "error", message: errorText(err) });
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">Each time you save, the version before it is kept here. Restoring makes that version live straight away.</p>
      {items === null ? (
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Loading…
        </p>
      ) : items.length === 0 ? (
        <p className="rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-500">No earlier versions yet.</p>
      ) : (
        <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200">
          {items.map((item) => (
            <li key={item.file} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="text-sm text-deep">{formatDate(item.savedAt)}</span>
              <button type="button" disabled={busy !== null} onClick={() => restore(item.file)} className={secondaryButton}>
                {busy === item.file ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <RotateCcw aria-hidden="true" className="h-4 w-4" />}
                Restore
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="border-t border-slate-200 pt-4">
        <button
          type="button"
          disabled={busy !== null}
          onClick={resetAll}
          className={`${buttonBase} w-full border border-red-200 bg-red-50 text-red-700 hover:bg-red-100`}
        >
          Reset the whole website to its original content
        </button>
      </div>
    </div>
  );
}

function SectionCard({
  label,
  value,
  defaultValue,
  savedValue,
  startOpen,
  onChange,
}: {
  label: string;
  value: unknown;
  defaultValue: unknown;
  savedValue: unknown;
  startOpen: boolean;
  onChange: (value: unknown) => void;
}) {
  const [open, setOpen] = useState(startOpen);
  const json = JSON.stringify(value);
  const unsaved = json !== JSON.stringify(savedValue);
  const edited = json !== JSON.stringify(defaultValue);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          {open ? (
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-teal" />
          ) : (
            <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-teal" />
          )}
          <span className="font-heading text-base font-bold text-deep md:text-lg">{label}</span>
          {unsaved ? <span className="rounded-full bg-sunshine/40 px-2 py-0.5 text-xs font-semibold text-gold-ink">Unsaved</span> : null}
          {!unsaved && edited ? <span className="rounded-full bg-mint px-2 py-0.5 text-xs font-semibold text-teal">Edited</span> : null}
        </button>
        {unsaved ? (
          <button type="button" onClick={() => onChange(JSON.parse(JSON.stringify(savedValue)))} className="text-xs font-semibold text-slate-500 hover:text-deep hover:underline">
            Undo unsaved changes
          </button>
        ) : null}
        {edited ? (
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Put "${label}" back to the original website content? Save afterwards to make it live.`)) {
                onChange(JSON.parse(JSON.stringify(defaultValue)));
              }
            }}
            className="text-xs font-semibold text-slate-500 hover:text-deep hover:underline"
          >
            Restore original
          </button>
        ) : null}
      </div>
      {open ? (
        <div className="border-t border-slate-100 p-4 md:p-5">
          <FieldEditor fieldKey={label} value={value as Json} onChange={onChange} bare />
        </div>
      ) : null}
    </section>
  );
}

export function AdminApp() {
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [bootError, setBootError] = useState<string | null>(null);
  const defaults = useMemo(() => getDefaultContent(), []);
  const [content, setContent] = useState<ContentSnapshot | null>(null);
  const [savedJson, setSavedJson] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [pageId, setPageId] = useState(contentPages[0].id);
  const [pendingPhotos, setPendingPhotos] = useState(0);
  const specialView = pageId === "live-queue" || pageId === "contributors";
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [modal, setModal] = useState<"history" | "password" | null>(null);

  const showToast = useCallback((next: Toast) => setToast(next), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), toast.kind === "error" ? 8000 : 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    adminApi
      .session()
      .then(setSession)
      .catch((err) => {
        setBootError(errorText(err));
        setSession({ authenticated: false, username: null, mustChangePassword: false });
      });
  }, []);

  const loadContent = useCallback(async () => {
    try {
      const data = await adminApi.loadContent();
      const merged = mergeWithDefaults(data.content);
      setContent(merged);
      setSavedJson(JSON.stringify(merged));
      setUpdatedAt(data.updatedAt);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setSession({ authenticated: false, username: null, mustChangePassword: false });
      }
      showToast({ kind: "error", message: errorText(err) });
    }
  }, [showToast]);

  useEffect(() => {
    if (session?.authenticated) loadContent();
  }, [session?.authenticated, loadContent]);

  const currentJson = useMemo(() => (content ? JSON.stringify(content) : ""), [content]);
  const dirty = content !== null && currentJson !== savedJson;
  const saved = useMemo(() => (savedJson ? (JSON.parse(savedJson) as ContentSnapshot) : null), [savedJson]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const page = contentPages.find((item) => item.id === pageId) ?? contentPages[0];

  useEffect(() => {
    if (!session?.authenticated) return;
    adminApi
      .livePhotos()
      .then((data) => setPendingPhotos(data.pending))
      .catch(() => setPendingPhotos(0));
  }, [session?.authenticated, pageId]);

  const editorContext = useMemo(
    () => ({
      upload: adminApi.upload,
      onError: (message: string) => showToast({ kind: "error", message }),
      enumOptions: (key: string): EnumOption[] | null => {
        if (!content || !ENUM_KEYS.has(key)) return null;
        if (key === "album") {
          const albums = content.gallery.galleryAlbums as { id: string; label: string }[];
          return albums.map((album) => ({ value: album.id, label: album.label }));
        }
        const values = new Set<string | number>();
        collectValues(defaults[page.id], key, values);
        collectValues(content[page.id], key, values);
        return [...values].map((value) => ({ value, label: String(value) }));
      },
    }),
    [content, defaults, page.id, showToast],
  );

  async function save() {
    if (!content) return;
    setSaving(true);
    try {
      const result = await adminApi.saveContent(changedSections(content, defaults));
      setSavedJson(currentJson);
      setUpdatedAt(result.updatedAt);
      showToast({ kind: "success", message: "Saved. The changes are live on the website now." });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        showToast({ kind: "error", message: "You were logged out. Your edits are still here: log in in another tab, then press Save again." });
      } else {
        showToast({ kind: "error", message: errorText(err) });
      }
    } finally {
      setSaving(false);
    }
  }

  function discard() {
    if (!window.confirm("Throw away all unsaved changes?")) return;
    setContent(JSON.parse(savedJson) as ContentSnapshot);
  }

  async function logout() {
    if (dirty && !window.confirm("You have unsaved changes. Log out anyway?")) return;
    try {
      setSession(await adminApi.logout());
    } catch {
      setSession({ authenticated: false, username: null, mustChangePassword: false });
    }
    setContent(null);
    setSavedJson("");
  }

  function updateSection(key: string, value: unknown) {
    setContent((previous) =>
      previous ? { ...previous, [page.id]: { ...previous[page.id], [key]: value } } : previous,
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <Loader2 aria-label="Loading" className="h-8 w-8 animate-spin text-teal" />
      </div>
    );
  }

  if (!session.authenticated) {
    return <LoginScreen onLoggedIn={setSession} notice={bootError} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-deep">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" className="h-10 w-auto" />
          <div className="mr-auto">
            <p className="font-heading text-lg font-bold leading-tight">Maithree Admin</p>
            <p className="text-xs text-slate-500">
              {dirty ? (
                <span className="font-semibold text-gold-ink">You have unsaved changes</span>
              ) : updatedAt ? (
                `All changes saved · last saved ${formatDate(updatedAt)}`
              ) : (
                "Showing the original website content"
              )}
            </p>
          </div>
          {specialView ? null : (
            <>
              <button type="button" onClick={discard} disabled={!dirty || saving} className={secondaryButton}>
                Discard
              </button>
              <button type="button" onClick={save} disabled={!dirty || saving} className={primaryButton}>
                {saving ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Save aria-hidden="true" className="h-4 w-4" />}
                Save &amp; publish
              </button>
            </>
          )}
          <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
            <button type="button" onClick={() => setModal("history")} className={`${secondaryButton} px-3`} title="History">
              <History aria-hidden="true" className="h-4 w-4" />
              <span className="hidden lg:inline">History</span>
            </button>
            <button type="button" onClick={() => setModal("password")} className={`${secondaryButton} px-3`} title="Change password">
              <KeyRound aria-hidden="true" className="h-4 w-4" />
              <span className="hidden lg:inline">Password</span>
            </button>
            <button type="button" onClick={logout} className={`${secondaryButton} px-3`} title="Log out">
              <LogOut aria-hidden="true" className="h-4 w-4" />
              <span className="hidden lg:inline">Log out</span>
            </button>
          </div>
        </div>
        {session.mustChangePassword ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-sunshine/40 bg-butter px-4 py-2 text-sm">
            <AlertTriangle aria-hidden="true" className="h-4 w-4 text-gold-ink" />
            <span>You are using the starting password. Please choose your own.</span>
            <button type="button" onClick={() => setModal("password")} className="font-semibold text-teal underline">
              Change password
            </button>
          </div>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row">
        <nav aria-label="Pages" className="md:sticky md:top-28 md:h-fit md:w-64 md:shrink-0">
          <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wide text-slate-500">Pages</p>
          <ul className="flex gap-1 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
            {contentPages.map((item) => {
              const pageDirty =
                content && saved ? JSON.stringify(content[item.id]) !== JSON.stringify(saved[item.id]) : false;
              const active = item.id === page.id;
              return (
                <li key={item.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setPageId(item.id);
                      window.scrollTo({ top: 0 });
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                      active ? "bg-teal text-white" : "text-deep hover:bg-white"
                    }`}
                  >
                    {item.label}
                    {pageDirty ? <span className="h-2 w-2 rounded-full bg-sunshine" aria-label="unsaved changes" /> : null}
                  </button>
                </li>
              );
            })}
            <li className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPageId("live-queue");
                  window.scrollTo({ top: 0 });
                }}
                aria-current={pageId === "live-queue" ? "page" : undefined}
                className={`flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                  pageId === "live-queue" ? "bg-teal text-white" : "text-deep hover:bg-white"
                }`}
              >
                Live Impact photos
                {pendingPhotos > 0 ? (
                  <span className={`rounded-full px-2 py-0.5 text-xs ${pageId === "live-queue" ? "bg-white/20" : "bg-sunshine text-deep"}`}>
                    {pendingPhotos}
                  </span>
                ) : null}
              </button>
            </li>
            <li className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPageId("contributors");
                  window.scrollTo({ top: 0 });
                }}
                aria-current={pageId === "contributors" ? "page" : undefined}
                className={`flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                  pageId === "contributors" ? "bg-teal text-white" : "text-deep hover:bg-white"
                }`}
              >
                Contributor logins
              </button>
            </li>
          </ul>
        </nav>

        <main className="min-w-0 flex-1 space-y-4">
          {pageId === "live-queue" ? (
            <>
              <h1 className="font-heading text-2xl font-bold">Live Impact photos</h1>
              <LiveImpactAdmin onToast={showToast} onPending={setPendingPhotos} />
            </>
          ) : pageId === "contributors" ? (
            <>
              <h1 className="font-heading text-2xl font-bold">Contributor logins</h1>
              <ContributorsAdmin onToast={showToast} />
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h1 className="font-heading text-2xl font-bold">{page.label}</h1>
                  <p className="text-sm text-slate-500">Open a section, make your changes, then press Save &amp; publish.</p>
                </div>
                <a href={page.path} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline">
                  View this page <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>

              {content && saved ? (
                <EditorContext.Provider value={editorContext}>
                  {page.sections.map((section, index) => (
                    <SectionCard
                      key={`${page.id}-${section.key}`}
                      label={section.label}
                      value={content[page.id][section.key]}
                      defaultValue={defaults[page.id][section.key]}
                      savedValue={saved[page.id][section.key]}
                      startOpen={index === 0}
                      onChange={(value) => updateSection(section.key, value)}
                    />
                  ))}
                </EditorContext.Provider>
              ) : (
                <p className="flex items-center gap-2 text-slate-500">
                  <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> Loading content…
                </p>
              )}
            </>
          )}
        </main>
      </div>

      {modal === "history" ? (
        <Modal title="History" onClose={() => setModal(null)}>
          <HistoryPanel
            onToast={showToast}
            onRestored={() => {
              setModal(null);
              loadContent();
            }}
          />
        </Modal>
      ) : null}
      {modal === "password" ? (
        <Modal title="Change password" onClose={() => setModal(null)}>
          <PasswordForm
            onToast={showToast}
            onDone={(next) => {
              setSession(next);
              setModal(null);
            }}
          />
        </Modal>
      ) : null}

      {toast ? (
        <div
          role="status"
          className={`fixed bottom-4 left-1/2 z-[60] flex max-w-[90vw] -translate-x-1/2 items-start gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lift ${
            toast.kind === "success" ? "bg-deep text-white" : "bg-red-600 text-white"
          }`}
        >
          {toast.kind === "success" ? (
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss" className="ml-2 opacity-70 hover:opacity-100">
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
