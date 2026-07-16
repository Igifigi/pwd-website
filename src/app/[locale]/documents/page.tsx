import { ExternalLink } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DocumentItem } from "@/components/sections/document-item";
import { documents } from "@/content/documents";
import { company } from "@/content/company";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "documents" });
  return { title: `${t("title")} — PWD Events` };
}

const services = (t: Awaited<ReturnType<typeof getTranslations<"documents">>>) => [
  {
    title: t("nextCloudTitle"),
    desc: t("nextCloudDesc"),
    button: t("nextCloudButton"),
    href: company.nextCloudUrl,
  },
  {
    title: t("eBoardTitle"),
    desc: t("eBoardDesc"),
    button: t("eBoardButton"),
    href: company.eBoardUrl,
  },
  {
    title: t("authentikTitle"),
    desc: t("authentikDesc"),
    button: t("authentikButton"),
    href: company.authentikUrl,
  },
];

export default async function DocumentsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("documents");

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
        {t("title")}
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-ink-900">
        {t("intro")}
      </h1>

      {documents.length > 0 && (
        <div className="mt-10 space-y-3">
          {documents.map((doc) => (
            <DocumentItem key={doc.id} doc={doc} />
          ))}
        </div>
      )}

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {services(t).map((svc) => (
          <div key={svc.href} className="rounded-lg border border-ink-200 bg-ink-50 p-6">
            <h2 className="text-base font-semibold text-ink-900">{svc.title}</h2>
            <p className="mt-2 text-sm text-ink-700">{svc.desc}</p>
            <a
              href={svc.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary", className: "mt-4" })}
            >
              {svc.button}
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
