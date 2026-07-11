"use client";

import { useTransition } from "react";
import { setLocale } from "@/lib/actions/locale";
import { locales, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/components/I18nProvider";

const labels: Record<Locale, string> = { pt: "PT", en: "EN" };

export default function LanguageSwitcher() {
  const { locale } = useI18n();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      className="flex items-center gap-0.5 rounded-full bg-slate-100 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language"
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          disabled={isPending || l === locale}
          onClick={() => startTransition(() => setLocale(l))}
          className={`px-2.5 py-1 rounded-full transition-colors ${
            l === locale
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
