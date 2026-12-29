"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { adminApi, type Contributor } from "@/lib/adminApi";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-3 py-2 text-sm font-semibold text-white hover:bg-deep disabled:opacity-50";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-deep hover:bg-slate-50 disabled:opacity-50";
const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-deep focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/30";

function errorText(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function ContributorsAdmin({
  onToast,
}: {
  onToast: (toast: { kind: "success" | "error"; message: string }) => void;
}) {
  const [users, setUsers] = useState<Contributor[] | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await adminApi.contributors();
      setUsers(data.users);
    } catch (err) {
      onToast({ kind: "error", message: errorText(err) });
      setUsers([]);
    }
  }, [onToast]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-500">
        Contributors log in at <span className="font-semibold">/user/</span> and send photographs for approval. They cannot change website text.
      </p>

      <form
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          try {
            const data = await adminApi.createContributor(username, password);
            setUsers(data.users);
            setUsername("");
            setPassword("");
            onToast({ kind: "success", message: "Contributor login created." });
          } catch (err) {
            onToast({ kind: "error", message: errorText(err) });
          } finally {
            setBusy(false);
          }
        }}
      >
        <h2 className="font-heading text-lg font-bold">Add a contributor</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            Username
            <input className={`${inputClass} mt-1`} value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>
          <label className="text-sm font-semibold">
            Starting password
            <input
              type="password"
              className={`${inputClass} mt-1`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={10}
              required
            />
          </label>
        </div>
        <button type="submit" disabled={busy} className={`${primaryButton} mt-4`}>
          {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
          Create login
        </button>
      </form>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
        <h2 className="font-heading text-lg font-bold">Current contributors</h2>
        {users === null ? (
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Loading…
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {users.map((user) => (
              <li key={user.id} className="flex flex-wrap items-center gap-2 py-3">
                <div className="mr-auto">
                  <p className="font-semibold">{user.username}</p>
                  {user.initial ? <p className="text-xs text-gold-ink">Still using a starting password</p> : null}
                </div>
                <button
                  type="button"
                  className={secondaryButton}
                  onClick={async () => {
                    const next = window.prompt(`New password for ${user.username} (at least 10 characters)`);
                    if (!next) return;
                    try {
                      const data = await adminApi.resetContributor(user.id, next);
                      setUsers(data.users);
                      onToast({ kind: "success", message: "Password reset." });
                    } catch (err) {
                      onToast({ kind: "error", message: errorText(err) });
                    }
                  }}
                >
                  Reset password
                </button>
                <button
                  type="button"
                  className={secondaryButton}
                  onClick={async () => {
                    if (!window.confirm(`Remove the login for ${user.username}?`)) return;
                    try {
                      const data = await adminApi.deleteContributor(user.id);
                      setUsers(data.users);
                      onToast({ kind: "success", message: "Contributor removed." });
                    } catch (err) {
                      onToast({ kind: "error", message: errorText(err) });
                    }
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
