import { db } from "@/lib/db";
import { requireUser } from "@/lib/actions/auth";
import { getLocale, getDictionary } from "@/lib/i18n";
import DocumentForm from "@/components/DocumentForm";
import DocumentList from "@/components/DocumentList";

export default async function DocumentsPage() {
  const session = await requireUser();
  const locale = await getLocale();
  const dict = getDictionary(locale);

  const documents = await db.document.findMany({
    where: { userId: session.userId },
    orderBy: [{ expiresAt: "asc" }, { uploadedAt: "desc" }],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{dict.documents.title}</h1>
        <p className="mt-2 text-slate-600">{dict.documents.subtitle}</p>
      </div>

      <DocumentForm />

      <DocumentList
        documents={documents.map((d) => ({
          id: d.id,
          name: d.name,
          category: d.category,
          hasFile: Boolean(d.fileName),
          expiresAt: d.expiresAt ? d.expiresAt.toISOString() : null,
        }))}
      />
    </div>
  );
}
