"use client";

import { useTransition } from "react";
import { toggleStep } from "@/lib/actions/profile";
import { useI18n } from "@/components/I18nProvider";

type Props = {
  index: number;
  journey: string;
  step: {
    id: string;
    title: string;
    description: string;
    documents: string[];
    link?: string;
    deadline: string | null; // ISO date
  };
  completed: boolean;
};

export default function StepCard({ index, journey, step, completed }: Props) {
  const { dict, locale } = useI18n();
  const [isPending, startTransition] = useTransition();

  const deadline = step.deadline ? new Date(step.deadline) : null;
  const daysLeft = deadline
    ? Math.ceil((deadline.getTime() - Date.now()) / (24 * 60 * 60 * 1000))
    : null;

  const deadlineBadge =
    deadline && daysLeft !== null ? (
      <span
        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
          daysLeft < 0
            ? "bg-red-50 text-red-700 ring-1 ring-red-200"
            : daysLeft <= 14
              ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
              : "bg-slate-100 text-slate-600"
        }`}
      >
        {dict.dashboard.deadline}:{" "}
        {deadline.toLocaleDateString(locale === "pt" ? "pt-PT" : "en-GB")}
        {" · "}
        {daysLeft < 0
          ? dict.dashboard.deadlinePassed
          : daysLeft === 0
            ? dict.dashboard.dueToday
            : `${daysLeft} ${dict.dashboard.daysLeft}`}
      </span>
    ) : null;

  return (
    <li
      className={`bg-white border rounded-2xl p-5 flex gap-4 shadow-sm transition-opacity ${
        completed ? "border-emerald-200 opacity-70" : "border-slate-200/70"
      }`}
    >
      <div
        className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
          completed
            ? "bg-emerald-500 text-white"
            : "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100"
        }`}
      >
        {completed ? "✓" : index}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={`font-semibold ${completed ? "line-through text-slate-400" : "text-slate-900"}`}
          >
            {step.title}
          </h3>
          {deadlineBadge}
        </div>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.description}</p>

        {(step.documents.length > 0 || step.link) && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {step.documents.length > 0 && (
              <>
                <span className="text-slate-500">
                  {dict.dashboard.documentsNeeded}:
                </span>
                {step.documents.map((d) => (
                  <span
                    key={d}
                    className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full"
                  >
                    {dict.documents.categories[d] ?? d}
                  </span>
                ))}
              </>
            )}
            {step.link && (
              <a
                href={step.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 hover:text-indigo-500 ml-auto"
              >
                {dict.dashboard.officialLink} ↗
              </a>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => toggleStep(step.id, journey))}
        className={`self-start shrink-0 text-sm font-semibold px-3.5 py-2 rounded-xl border transition-colors disabled:opacity-50 ${
          completed
            ? "border-slate-200 text-slate-600 hover:bg-slate-50"
            : "border-indigo-200 bg-indigo-50/50 text-indigo-600 hover:bg-indigo-50"
        }`}
      >
        {completed ? dict.dashboard.markUndone : dict.dashboard.markDone}
      </button>
    </li>
  );
}
