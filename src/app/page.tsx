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
    <div className="py-8">
      <section className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">
          {dict.landing.heroTitle}
        </h1>
        <p className="mt-4 text-lg text-gray-600">{dict.landing.heroSubtitle}</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
          >
            {dict.landing.ctaStart}
          </Link>
          <Link
            href="/auth/signin"
            className="text-blue-700 font-medium hover:underline"
          >
            {dict.landing.ctaSignIn}
          </Link>
        </div>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white border border-gray-200 rounded-xl p-6"
          >
            <div className="text-3xl">{f.icon}</div>
            <h2 className="mt-3 font-semibold text-lg">{f.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
