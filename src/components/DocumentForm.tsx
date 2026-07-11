"use client";

import { useActionState, useEffect, useRef } from "react";
import { addDocument, type DocumentState } from "@/lib/actions/documents";
import { useI18n } from "@/components/I18nProvider";

const CATEGORIES = ["passport", "ar_card", "nif", "niss", "receipt", "other"];

const initialState: DocumentState = {};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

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
      className="bg-white border border-slate-200/70 rounded-2xl p-6 space-y-4 shadow-sm"
    >
      <h2 className="font-semibold text-lg tracking-tight">{dict.documents.add}</h2>

      <p className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl p-3">
        <span aria-hidden="true">🔒</span>
        <span>{dict.documents.disclaimer}</span>
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="doc-name" className="block text-sm font-medium text-slate-700 mb-1.5">
            {dict.documents.name}
          </label>
          <input
            id="doc-name"
            name="name"
            type="text"
            required
            placeholder={dict.documents.namePlaceholder}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="doc-category" className="block text-sm font-medium text-slate-700 mb-1.5">
            {dict.documents.category}
          </label>
          <select id="doc-category" name="category" className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {dict.documents.categories[c]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="doc-expires" className="block text-sm font-medium text-slate-700 mb-1.5">
            {dict.documents.expiresAt}{" "}
            <span className="font-normal text-slate-400">({dict.common.optional})</span>
          </label>
          <input id="doc-expires" name="expiresAt" type="date" className={inputClass} />
        </div>

        <div>
          <label htmlFor="doc-file" className="block text-sm font-medium text-slate-700 mb-1.5">
            {dict.documents.file}{" "}
            <span className="font-normal text-slate-400">({dict.common.optional})</span>
          </label>
          <input
            id="doc-file"
            name="file"
            type="file"
            accept="application/pdf,image/*"
            className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-600 file:font-medium"
          />
          <p className="text-xs text-slate-500 mt-1.5">{dict.documents.fileHint}</p>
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
        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 px-5 rounded-xl shadow-sm transition-colors"
      >
        {isPending ? dict.documents.uploading : dict.documents.upload}
      </button>
    </form>
  );
}
