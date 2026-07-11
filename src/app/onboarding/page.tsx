import { db } from "@/lib/db";
import { requireUser } from "@/lib/actions/auth";
import { getLocale, getDictionary } from "@/lib/i18n";
import OnboardingForm from "@/components/OnboardingForm";

export default async function OnboardingPage() {
  const session = await requireUser();
  const [profile, locale] = await Promise.all([
    db.profile.findUnique({ where: { userId: session.userId } }),
    getLocale(),
  ]);
  const dict = getDictionary(locale);

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{dict.onboarding.title}</h1>
        <p className="mt-2 text-slate-600">{dict.onboarding.subtitle}</p>
      </div>
      <OnboardingForm
        initial={
          profile
            ? {
                nationality: profile.nationality,
                journey: profile.journey,
                status: profile.status,
                city: profile.city,
                keyDate: profile.keyDate
                  ? profile.keyDate.toISOString().slice(0, 10)
                  : null,
              }
            : undefined
        }
      />
    </div>
  );
}
