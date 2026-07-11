import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getLocale, getDictionary } from "@/lib/i18n";

export default async function Home() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const locale = await getLocale();
  const dict = getDictionary(locale);

  const features = [
    {
      title: dict.landing.featureRoadmapTitle,
      text: dict.landing.featureRoadmapText,
      icon: "🗺️",
    },
    {
      title: dict.landing.featureDocsTitle,
      text: dict.landing.featureDocsText,
      icon: "📄",
    },
    {
      title: dict.landing.featureResourcesTitle,
      text: dict.landing.featureResourcesText,
      icon: "📍",
    },
  ];

  return (
    <div className="py-12">
      <section className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance">
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
            {dict.landing.heroTitle}
          </span>
        </h1>
        <p className="mt-5 text-lg text-slate-600">{dict.landing.heroSubtitle}</p>
        <div className="mt-9 flex items-center justify-center gap-5">
          <Link
            href="/auth/signup"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-7 py-3 rounded-full shadow-lg shadow-indigo-600/20 transition-colors"
          >
            {dict.landing.ctaStart}
          </Link>
          <Link
            href="/auth/signin"
            className="text-slate-700 font-medium hover:text-indigo-600 transition-colors"
          >
            {dict.landing.ctaSignIn}
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-5 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-2xl">
              {f.icon}
            </div>
            <h2 className="mt-4 font-semibold text-lg text-slate-900">{f.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
