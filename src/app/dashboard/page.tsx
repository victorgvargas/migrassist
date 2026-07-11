import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/actions/auth";
import { getLocale, getDictionary } from "@/lib/i18n";
import { generateRoadmap } from "@/lib/roadmaps/journeys";
import StepCard from "@/components/StepCard";

const EXPIRY_WARNING_DAYS = 60;

export default async function DashboardPage() {
  const session = await requireUser();
  const locale = await getLocale();
  const dict = getDictionary(locale);

  const [user, profile] = await Promise.all([
    db.user.findUnique({ where: { id: session.userId } }),
    db.profile.findUnique({ where: { userId: session.userId } }),
  ]);

  if (!profile) redirect("/onboarding");

  const roadmap = generateRoadmap(profile, locale);
  if (!roadmap) redirect("/onboarding");

  const [tasks, expiringDocs] = await Promise.all([
    db.userTask.findMany({ where: { userId: session.userId } }),
    db.document.findMany({
      where: {
        userId: session.userId,
        expiresAt: {
          lte: new Date(Date.now() + EXPIRY_WARNING_DAYS * 24 * 60 * 60 * 1000),
        },
      },
      orderBy: { expiresAt: "asc" },
    }),
  ]);

  const completedIds = new Set(
    tasks.filter((t) => t.completed).map((t) => t.stepId)
  );
  const doneCount = roadmap.steps.filter((s) => completedIds.has(s.id)).length;
  const progressPct = Math.round((doneCount / roadmap.steps.length) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-slate-500">
            {dict.dashboard.greeting}, {user?.username ?? session.email}
          </p>
          <h1 className="text-3xl font-bold mt-1 tracking-tight">{roadmap.journeyName}</h1>
        </div>
        <Link
          href="/onboarding"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          {dict.dashboard.editProfile}
        </Link>
      </div>

      <div className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{dict.dashboard.progress}</span>
          <span className="text-slate-500">
            {doneCount}/{roadmap.steps.length} {dict.dashboard.stepsCompleted}
          </span>
        </div>
        <div className="mt-2.5 h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {expiringDocs.length > 0 && (
        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-5">
          <h2 className="font-semibold text-amber-900">
            ⚠️ {dict.dashboard.expiringDocsTitle}
          </h2>
          <ul className="mt-2 space-y-1 text-sm text-amber-800">
            {expiringDocs.map((d) => (
              <li key={d.id}>
                {d.name} —{" "}
                {d.expiresAt!.toLocaleDateString(
                  locale === "pt" ? "pt-PT" : "en-GB"
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/documents"
            className="inline-block mt-3 text-sm text-amber-900 font-medium underline"
          >
            {dict.dashboard.viewDocuments}
          </Link>
        </div>
      )}

      <ol className="space-y-4">
        {roadmap.steps.map((step, i) => (
          <StepCard
            key={step.id}
            index={i + 1}
            journey={profile.journey}
            step={{
              ...step,
              deadline: step.deadline ? step.deadline.toISOString() : null,
            }}
            completed={completedIds.has(step.id)}
          />
        ))}
      </ol>
    </div>
  );
}
