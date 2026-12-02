import Image from "next/image";
import { getLocale } from "next-intl/server";
import type { NewsPost } from "@/types/content";
import { getLocalized } from "@/types/i18n";
import { Link } from "@/i18n/navigation";

export async function NewsCard({ post }: { post: NewsPost }) {
  const locale = (await getLocale()) as "pl" | "en";
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="group overflow-hidden rounded-lg border border-ink-200 bg-white transition-shadow hover:shadow-md">
      <Link href={`/news/${post.slug}`} className="block">
        {post.image && (
          <div className="relative h-48 w-full">
            <Image
              src={post.image}
              alt=""
              style={{ objectPosition: post.imagePosition }}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
        )}
        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
            {dateFormatter.format(new Date(post.date))}
          </p>
          <h3 className="font-display mt-2 text-xl font-semibold text-ink-900">
            {getLocalized(post.title, locale)}
          </h3>
          <p className="mt-3 text-sm text-ink-700">
            {getLocalized(post.excerpt, locale)}
          </p>
        </div>
      </Link>
    </article>
  );
}
