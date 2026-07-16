import { ExternalLink, FileText } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import type { DocumentEntry } from "@/types/content";
import { getLocalized } from "@/types/i18n";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export async function DocumentItem({ doc }: { doc: DocumentEntry }) {
  const locale = (await getLocale()) as "pl" | "en";
  const t = await getTranslations("common");
  const title = getLocalized(doc.title, locale);

  if (doc.href) {
    return (
      <div className="flex items-center gap-4 rounded-lg border border-ink-200 bg-white p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-700">
          <FileText className="h-5 w-5" aria-hidden />
        </span>
        <span className="flex-1 text-sm font-medium text-ink-900">{title}</span>
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "secondary", size: "sm" })}
        >
          {t("open")}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 rounded-lg border border-ink-200 bg-ink-100 p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-700">
        <FileText className="h-5 w-5" aria-hidden />
      </span>
      <span className="flex-1 text-sm font-medium text-ink-900">{title}</span>
      <Badge variant="neutral">{t("comingSoon")}</Badge>
    </div>
  );
}
