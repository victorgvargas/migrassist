"use client";

import { useActionState, useEffect, useRef } from "react";
import { addDocument, type DocumentState } from "@/lib/actions/documents";
import { useI18n } from "@/components/I18nProvider";

const CATEGORIES = ["passport", "ar_card", "nif", "niss", "receipt", "other"];

const initialState: DocumentState = {};

export default function DocumentForm() {
  const { dict } = useI18n();
  const [state, formAction, isPending] = useActionState(addDocument, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="bg-white border border-gray-200 rounded-xl p-5 space-y-4"
    >
      <h2 className="font-semibold text-lg">{dict.documents.add}</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="doc-name" className="block text-sm font-bold text-gray-700 mb-1">
            {dict.documents.name}
          </label>
          <input
            id="doc-name"
            name="name"
            type="text"
            required
            placeholder={dict.documents.namePlaceholder}
            className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="doc-category" className="block text-sm font-bold text-gray-700 mb-1">
            {dict.documents.category}
          </label>
          <select
            id="doc-category"
            name="category"
            className="border rounded w-full py-2 px-3 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {dict.documents.categories[c]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="doc-expires" className="block text-sm font-bold text-gray-700 mb-1">
            {dict.documents.expiresAt}{" "}
            <span className="font-normal text-gray-400">({dict.common.optional})</span>
          </label>
          <input
            id="doc-expires"
            name="expiresAt"
            type="date"
            className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label htmlFor="doc-file" className="block text-sm font-bold text-gray-700 mb-1">
            {dict.documents.file}{" "}
            <span className="font-normal text-gray-400">({dict.common.optional})</span>
          </label>
          <input
            id="doc-file"
            name="file"
            type="file"
            accept="application/pdf,image/*"
            className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700"
          />
          <p className="text-xs text-gray-500 mt-1">{dict.documents.fileHint}</p>
        </div>
      </div>

      {state.error && (
        <p className="text-sm text-red-600" role="alert">
          {dict.documents.errors[state.error] ?? state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-2 px-4 rounded-lg"
      >
        {isPending ? dict.documents.uploading : dict.documents.upload}
      </button>
    </form>
  );
}
