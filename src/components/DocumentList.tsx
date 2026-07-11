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
      <p className="text-gray-500 text-sm bg-white border border-gray-200 rounded-xl p-6 text-center">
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
            className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap items-center gap-3"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium">{doc.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {dict.documents.categories[doc.category] ?? doc.category}
              </p>
            </div>

            {expires && daysLeft !== null ? (
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  daysLeft < 0
                    ? "bg-red-100 text-red-700"
                    : daysLeft <= 60
                      ? "bg-amber-100 text-amber-800"
                      : "bg-green-100 text-green-700"
                }`}
              >
                {daysLeft < 0
                  ? `${dict.documents.expired} — ${expires.toLocaleDateString(dateLocale)}`
                  : `${dict.documents.expiresIn} ${daysLeft} ${dict.common.days} (${expires.toLocaleDateString(dateLocale)})`}
              </span>
            ) : (
              <span className="text-xs text-gray-400">{dict.documents.noExpiry}</span>
            )}

            <div className="flex items-center gap-2">
              {doc.hasFile && (
                <a
                  href={`/documents/${doc.id}/download`}
                  className="text-sm text-blue-700 hover:underline"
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
                className="text-sm text-red-600 hover:underline disabled:opacity-50"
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
