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
    <div className="flex items-center gap-1 text-sm" role="group" aria-label="Language">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          disabled={isPending || l === locale}
          onClick={() => startTransition(() => setLocale(l))}
          className={`px-2 py-1 rounded ${
            l === locale
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
