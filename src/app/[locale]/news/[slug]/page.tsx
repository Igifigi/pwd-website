import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { news } from "@/content/news";
import { getLocalized } from "@/types/i18n";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    news.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = news.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${getLocalized(post.title, locale as "pl" | "en")} — PWD Events` };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("news");
  const post = news.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const loc = locale as "pl" | "en";
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="mx-auto max-w-2xl px-4 py-20 sm:px-6 lg:px-8">
      <Link href="/news" className="text-sm font-semibold text-accent-600">
        ← {t("backToList")}
      </Link>
      {post.image && (
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-xl sm:h-96">
          <Image
            src={post.image}
            alt=""
            style={{ objectPosition: post.imagePosition }}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 672px) 100vw, 672px"
          />
        </div>
      )}
      <p className="mt-6 text-xs font-medium uppercase tracking-wide text-ink-500">
        {dateFormatter.format(new Date(post.date))}
      </p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-ink-900">
        {getLocalized(post.title, loc)}
      </h1>
      <div className="prose-content mt-8 space-y-4 text-ink-700">
        {getLocalized(post.body, loc).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
