"use client";

import { useEffect, useState } from "react";
import { errorMessage } from "@/lib/errors";
import { getAdminSubscribers, deleteSubscriberAction, type Subscriber } from "../../actions";

function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function downloadCsv(rows: Subscriber[]) {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const lines = [
    "email,phone,subscribed_at",
    ...rows.map((r) => [esc(r.email), esc(r.phone ?? ""), esc(r.created_at ?? "")].join(",")),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `thwara-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminSubscribersPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchSubscribers = () =>
    getAdminSubscribers()
      .then(({ data, error }) => {
        setSubscribers(data);
        setError(error);
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));

  const handleRefresh = () => {
    setLoading(true);
    fetchSubscribers();
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleDelete = async (sub: Subscriber) => {
    if (!confirm(`Remove ${sub.email} from the newsletter list?`)) return;
    setDeletingId(sub.id);
    try {
      await deleteSubscriberAction(sub.id);
      setSubscribers((prev) => prev.filter((s) => s.id !== sub.id));
    } catch (err) {
      alert("Failed to remove subscriber: " + errorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const q = query.trim().toLowerCase();
  const filtered = q
    ? subscribers.filter((s) => s.email.toLowerCase().includes(q) || (s.phone ?? "").includes(q))
    : subscribers;
  const withPhone = subscribers.filter((s) => s.phone).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-neutral-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-black tracking-tight">Newsletter Subscribers</h1>
          <p className="text-xs text-neutral-500">People who joined through the newsletter form on the home page</p>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={() => downloadCsv(filtered)}
            disabled={filtered.length === 0}
            className="px-3.5 py-1.5 bg-black hover:bg-(--color-brand-red) text-white text-xs font-bold rounded transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ⬇ Export CSV
          </button>
          <button
            onClick={handleRefresh}
            className="px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold rounded border border-neutral-300 transition-colors cursor-pointer"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Stats + search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex gap-2 text-xs font-bold">
          <span className="px-3.5 py-2 rounded-lg border-2 border-neutral-200 bg-white text-neutral-700">
            Total <span className="ml-1 text-black">{subscribers.length}</span>
          </span>
          <span className="px-3.5 py-2 rounded-lg border-2 border-neutral-200 bg-white text-neutral-700">
            With WhatsApp <span className="ml-1 text-black">{withPhone}</span>
          </span>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search email or phone…"
          className="sm:ml-auto w-full sm:w-72 border-2 border-neutral-200 rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:border-(--color-brand-green)"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="bg-white border-2 border-neutral-200 rounded-xl p-12 text-center text-xs font-bold text-neutral-400">
          Loading subscribers...
        </div>
      ) : error ? (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-sm text-red-800 font-medium">
          <strong>Couldn&apos;t load subscribers:</strong> {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-neutral-300 rounded-xl p-12 text-center flex flex-col items-center gap-2">
          <span className="text-4xl">📭</span>
          <span className="text-sm font-bold text-neutral-700">
            {q ? "No subscribers match your search." : "No subscribers yet."}
          </span>
          {!q && <p className="text-xs text-neutral-400">Sign-ups from the home page will appear here.</p>}
        </div>
      ) : (
        <div className="bg-white border-2 border-neutral-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-[10px] uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="text-left font-bold px-4 py-3">Email</th>
                  <th className="text-left font-bold px-4 py-3">WhatsApp</th>
                  <th className="text-left font-bold px-4 py-3 whitespace-nowrap">Subscribed</th>
                  <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filtered.map((sub) => (
                  <tr key={sub.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 break-all">
                      <a href={`mailto:${sub.email}`} className="text-black font-medium hover:text-(--color-brand-red) hover:underline">
                        {sub.email}
                      </a>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {sub.phone ? (
                        <a
                          href={`https://wa.me/${sub.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-(--color-brand-green) font-medium hover:underline"
                        >
                          {sub.phone}
                        </a>
                      ) : (
                        <span className="text-neutral-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-neutral-500 whitespace-nowrap">{formatDate(sub.created_at)}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDelete(sub)}
                        disabled={deletingId === sub.id}
                        className="text-xs px-2.5 py-1 rounded font-bold border border-neutral-300 text-neutral-700 hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-colors cursor-pointer disabled:opacity-40"
                      >
                        {deletingId === sub.id ? "Removing…" : "Remove"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
