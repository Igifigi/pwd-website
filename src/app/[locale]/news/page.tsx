import { getTranslations, setRequestLocale } from "next-intl/server";
import { NewsCard } from "@/components/sections/news-card";
import { news } from "@/content/news";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return { title: `${t("title")} — PWD Events` };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("news");

  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
        {t("title")}
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-ink-900">
        {t("intro")}
      </h1>

      {news.length === 0 ? (
        <p className="mt-12 text-ink-700">{t("empty")}</p>
      ) : (
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {news.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
