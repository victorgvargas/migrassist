import { getLocale, getDictionary } from "@/lib/i18n";
import { resources } from "@/lib/resources/data";
import ResourceExplorer from "@/components/ResourceExplorer";

export default async function ResourcesPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{dict.resources.title}</h1>
        <p className="mt-2 text-slate-600">{dict.resources.subtitle}</p>
      </div>

      <ResourceExplorer
        items={resources.map((r) => ({
          id: r.id,
          name: r.name,
          category: r.category,
          city: r.city,
          description: r.description[locale],
          free: r.free,
          website: r.website,
          languages: r.languages,
        }))}
      />
    </div>
  );
}
