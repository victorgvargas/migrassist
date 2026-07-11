"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/I18nProvider";

export type ResourceItem = {
  id: string;
  name: string;
  category: string;
  city: string;
  description: string;
  free: boolean;
  website?: string;
  languages?: string[];
};

export default function ResourceExplorer({ items }: { items: ResourceItem[] }) {
  const { dict } = useI18n();
  const [category, setCategory] = useState("all");
  const [city, setCity] = useState("all");

  const cities = useMemo(
    () => Array.from(new Set(items.map((r) => r.city))).sort(),
    [items]
  );
  const categories = useMemo(
    () => Array.from(new Set(items.map((r) => r.category))),
    [items]
  );

  const filtered = items.filter(
    (r) =>
      (category === "all" || r.category === category) &&
      (city === "all" || r.city === city || r.city === "Nacional")
  );

  const selectClass =
    "rounded-xl border border-slate-300 bg-white py-2 px-3.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectClass}
          aria-label={dict.resources.allCategories}
        >
          <option value="all">{dict.resources.allCategories}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {dict.resources.categories[c] ?? c}
            </option>
          ))}
        </select>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={selectClass}
          aria-label={dict.resources.allCities}
        >
          <option value="all">{dict.resources.allCities}</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-slate-500 text-sm">{dict.resources.noResults}</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {filtered.map((r) => (
            <li
              key={r.id}
              className="bg-white border border-slate-200/70 rounded-2xl p-5 flex flex-col shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-slate-900">{r.name}</h3>
                {r.free && (
                  <span className="text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                    {dict.resources.free}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {dict.resources.categories[r.category] ?? r.category} · {r.city}
              </p>
              <p className="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">
                {r.description}
              </p>
              <div className="mt-3 flex items-center justify-between">
                {r.languages && (
                  <span className="text-xs text-slate-400 uppercase tracking-wide">
                    {r.languages.join(" · ")}
                  </span>
                )}
                {r.website && (
                  <a
                    href={r.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    {dict.resources.website} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
