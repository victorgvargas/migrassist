"use client";

import { useActionState, useState } from "react";
import { saveProfile, type ProfileState } from "@/lib/actions/profile";
import { useI18n } from "@/components/I18nProvider";

const JOURNEYS = ["ar_renewal", "work", "study", "family_reunification"];
const STATUSES = ["in_portugal", "abroad"];

type Props = {
  initial?: {
    nationality: string;
    journey: string;
    status: string;
    city: string | null;
    keyDate: string | null; // yyyy-mm-dd
  };
};

const initialState: ProfileState = {};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white py-2.5 px-3.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent";

export default function OnboardingForm({ initial }: Props) {
  const { dict } = useI18n();
  const [state, formAction, isPending] = useActionState(saveProfile, initialState);
  const [journey, setJourney] = useState(initial?.journey ?? "ar_renewal");

  return (
    <form
      action={formAction}
      className="bg-white border border-slate-200/70 rounded-2xl p-7 max-w-xl mx-auto space-y-6 shadow-sm"
    >
      <div>
        <label htmlFor="nationality" className="block text-sm font-medium text-slate-700 mb-1.5">
          {dict.onboarding.nationality}
        </label>
        <input
          id="nationality"
          name="nationality"
          type="text"
          required
          defaultValue={initial?.nationality}
          placeholder={dict.onboarding.nationalityPlaceholder}
          className={inputClass}
        />
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-slate-700 mb-2">
          {dict.onboarding.journey}
        </legend>
        <div className="space-y-2">
          {JOURNEYS.map((j) => (
            <label
              key={j}
              className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition-colors ${
                journey === j
                  ? "border-indigo-500 bg-indigo-50/60 ring-1 ring-indigo-500"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="journey"
                value={j}
                checked={journey === j}
                onChange={() => setJourney(j)}
                className="accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-800">
                {dict.onboarding.journeys[j]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="block text-sm font-medium text-slate-700 mb-2">
          {dict.onboarding.status}
        </legend>
        <div className="flex gap-3">
          {STATUSES.map((s) => (
            <label
              key={s}
              className="flex items-center gap-2 border border-slate-200 rounded-xl px-4 py-2.5 cursor-pointer transition-colors hover:border-slate-300 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50/60 has-[:checked]:ring-1 has-[:checked]:ring-indigo-500"
            >
              <input
                type="radio"
                name="status"
                value={s}
                required
                defaultChecked={
                  initial ? initial.status === s : s === "in_portugal"
                }
                className="accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-800">
                {dict.onboarding.statuses[s]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-1.5">
          {dict.onboarding.city}{" "}
          <span className="font-normal text-slate-400">({dict.common.optional})</span>
        </label>
        <input
          id="city"
          name="city"
          type="text"
          defaultValue={initial?.city ?? ""}
          placeholder={dict.onboarding.cityPlaceholder}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="keyDate" className="block text-sm font-medium text-slate-700 mb-1.5">
          {dict.onboarding.keyDate}{" "}
          <span className="font-normal text-slate-400">({dict.common.optional})</span>
        </label>
        <input
          id="keyDate"
          name="keyDate"
          type="date"
          defaultValue={initial?.keyDate ?? ""}
          className={inputClass}
        />
        <p className="text-xs text-slate-500 mt-1.5">
          {dict.onboarding.keyDateHints[journey]}
        </p>
      </div>

      {state.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-3 px-4 rounded-xl shadow-sm transition-colors"
      >
        {isPending ? dict.common.loading : dict.onboarding.submit}
      </button>
    </form>
  );
}
