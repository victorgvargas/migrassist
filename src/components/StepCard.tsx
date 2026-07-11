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
        className={`text-xs font-medium px-2 py-1 rounded-full ${
          daysLeft < 0
            ? "bg-red-100 text-red-700"
            : daysLeft <= 14
              ? "bg-amber-100 text-amber-800"
              : "bg-gray-100 text-gray-600"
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
      className={`bg-white border rounded-xl p-5 flex gap-4 ${
        completed ? "border-green-200 opacity-75" : "border-gray-200"
      }`}
    >
      <div
        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
          completed ? "bg-green-600 text-white" : "bg-blue-100 text-blue-700"
        }`}
      >
        {completed ? "✓" : index}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={`font-semibold ${completed ? "line-through text-gray-500" : ""}`}
          >
            {step.title}
          </h3>
          {deadlineBadge}
        </div>
        <p className="mt-1 text-sm text-gray-600">{step.description}</p>

        {(step.documents.length > 0 || step.link) && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            {step.documents.length > 0 && (
              <>
                <span className="text-gray-500">
                  {dict.dashboard.documentsNeeded}:
                </span>
                {step.documents.map((d) => (
                  <span
                    key={d}
                    className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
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
                className="text-blue-700 hover:underline ml-auto"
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
        className={`self-start shrink-0 text-sm font-medium px-3 py-2 rounded-lg border disabled:opacity-50 ${
          completed
            ? "border-gray-300 text-gray-600 hover:bg-gray-50"
            : "border-blue-600 text-blue-700 hover:bg-blue-50"
        }`}
      >
        {completed ? dict.dashboard.markUndone : dict.dashboard.markDone}
      </button>
    </li>
  );
}
