"use client";

import { useTransition } from "react";
import { deleteDocument } from "@/lib/actions/documents";
import { useI18n } from "@/components/I18nProvider";

export type DocumentItem = {
  id: string;
  name: string;
  category: string;
  hasFile: boolean;
  expiresAt: string | null; // ISO date
};

export default function DocumentList({ documents }: { documents: DocumentItem[] }) {
  const { dict, locale } = useI18n();
  const [isPending, startTransition] = useTransition();

  if (documents.length === 0) {
    return (
      <p className="text-slate-500 text-sm bg-white border border-slate-200/70 rounded-2xl p-8 text-center shadow-sm">
        {dict.documents.empty}
      </p>
    );
  }

  const dateLocale = locale === "pt" ? "pt-PT" : "en-GB";

  return (
    <ul className="space-y-3">
      {documents.map((doc) => {
        const expires = doc.expiresAt ? new Date(doc.expiresAt) : null;
        const daysLeft = expires
          ? Math.ceil((expires.getTime() - Date.now()) / (24 * 60 * 60 * 1000))
          : null;

        return (
          <li
            key={doc.id}
            className="bg-white border border-slate-200/70 rounded-2xl p-4 flex flex-wrap items-center gap-3 shadow-sm"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900">{doc.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {dict.documents.categories[doc.category] ?? doc.category}
              </p>
            </div>

            {expires && daysLeft !== null ? (
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  daysLeft < 0
                    ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                    : daysLeft <= 60
                      ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                      : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                }`}
              >
                {daysLeft < 0
                  ? `${dict.documents.expired} — ${expires.toLocaleDateString(dateLocale)}`
                  : `${dict.documents.expiresIn} ${daysLeft} ${dict.common.days} (${expires.toLocaleDateString(dateLocale)})`}
              </span>
            ) : (
              <span className="text-xs text-slate-400">{dict.documents.noExpiry}</span>
            )}

            <div className="flex items-center gap-3">
              {doc.hasFile && (
                <a
                  href={`/documents/${doc.id}/download`}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  {dict.documents.download}
                </a>
              )}
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  if (confirm(dict.documents.confirmDelete)) {
                    startTransition(() => deleteDocument(doc.id));
                  }
                }}
                className="text-sm font-medium text-red-500 hover:text-red-600 disabled:opacity-50"
              >
                {dict.common.delete}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
