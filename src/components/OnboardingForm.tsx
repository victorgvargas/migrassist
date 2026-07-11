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

export default function OnboardingForm({ initial }: Props) {
  const { dict } = useI18n();
  const [state, formAction, isPending] = useActionState(saveProfile, initialState);
  const [journey, setJourney] = useState(initial?.journey ?? "ar_renewal");

  return (
    <form
      action={formAction}
      className="bg-white border border-gray-200 rounded-xl p-6 max-w-xl mx-auto space-y-6"
    >
      <div>
        <label htmlFor="nationality" className="block text-sm font-bold text-gray-700 mb-2">
          {dict.onboarding.nationality}
        </label>
        <input
          id="nationality"
          name="nationality"
          type="text"
          required
          defaultValue={initial?.nationality}
          placeholder={dict.onboarding.nationalityPlaceholder}
          className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <fieldset>
        <legend className="block text-sm font-bold text-gray-700 mb-2">
          {dict.onboarding.journey}
        </legend>
        <div className="space-y-2">
          {JOURNEYS.map((j) => (
            <label
              key={j}
              className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer ${
                journey === j ? "border-blue-600 bg-blue-50" : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="journey"
                value={j}
                checked={journey === j}
                onChange={() => setJourney(j)}
              />
              <span className="text-sm">{dict.onboarding.journeys[j]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="block text-sm font-bold text-gray-700 mb-2">
          {dict.onboarding.status}
        </legend>
        <div className="flex gap-3">
          {STATUSES.map((s) => (
            <label
              key={s}
              className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 cursor-pointer has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50"
            >
              <input
                type="radio"
                name="status"
                value={s}
                required
                defaultChecked={
                  initial ? initial.status === s : s === "in_portugal"
                }
              />
              <span className="text-sm">{dict.onboarding.statuses[s]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="city" className="block text-sm font-bold text-gray-700 mb-2">
          {dict.onboarding.city}{" "}
          <span className="font-normal text-gray-400">({dict.common.optional})</span>
        </label>
        <input
          id="city"
          name="city"
          type="text"
          defaultValue={initial?.city ?? ""}
          placeholder={dict.onboarding.cityPlaceholder}
          className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="keyDate" className="block text-sm font-bold text-gray-700 mb-2">
          {dict.onboarding.keyDate}{" "}
          <span className="font-normal text-gray-400">({dict.common.optional})</span>
        </label>
        <input
          id="keyDate"
          name="keyDate"
          type="date"
          defaultValue={initial?.keyDate ?? ""}
          className="border rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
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
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg"
      >
        {isPending ? dict.common.loading : dict.onboarding.submit}
      </button>
    </form>
  );
}
