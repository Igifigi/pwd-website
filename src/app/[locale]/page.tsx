import Image from "next/image";
import { PackageCheck, Trophy, Wrench, Code2, GraduationCap, Cpu, Users } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { TrustedByMarquee } from "@/components/sections/trusted-by-marquee";
import { QuickInquiryForm } from "@/components/sections/quick-inquiry-form";
import { NewsCard } from "@/components/sections/news-card";
import { Link } from "@/i18n/navigation";
import { news } from "@/content/news";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tCommon = await getTranslations("common");

  const pillars = [
    { icon: PackageCheck, title: t("pillars.rentalTitle"), text: t("pillars.rentalText") },
    { icon: Trophy, title: t("pillars.orgTitle"), text: t("pillars.orgText") },
    { icon: Wrench, title: t("pillars.setupTitle"), text: t("pillars.setupText") },
  ];

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pt-20 pb-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-center text-3xl font-semibold text-ink-900">
          {t("pillars.title")}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-lg border border-ink-200 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent-100 text-accent-600">
                <pillar.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink-900">{pillar.title}</h3>
              <p className="mt-2 text-sm text-ink-700">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

        {/* !!!UNCOMMENT ONCE THE LOGOS ARE AVAILABLE!!! */}
      {/* <TrustedByMarquee /> */}
        {/* !!!UNCOMMENT ONCE THE LOGOS ARE AVAILABLE!!! */}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-ink-900">
            {t("useCases.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-700">{t("useCases.subtitle")}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Code2, title: t("useCases.contest.title"), text: t("useCases.contest.text") },
            { icon: GraduationCap, title: t("useCases.exam.title"), text: t("useCases.exam.text") },
            { icon: Users, title: t("useCases.hackathon.title"), text: t("useCases.hackathon.text") },
            { icon: Cpu, title: t("useCases.training.title"), text: t("useCases.training.text") },
          ].map((uc) => (
            <div key={uc.title} className="rounded-lg border border-ink-200 bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent-100 text-accent-600">
                <uc.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink-900">{uc.title}</h3>
              <p className="mt-2 text-sm text-ink-700">{uc.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-14">
        <Image
          src="/photos/20260613-181156-R6E_3170.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_65%]"
        />
        {/* <div className="absolute inset-0 bg-[#1E4B8F]/75" /> */}
        <div className="absolute inset-0 bg-[#000000]/80" />
        <div className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-white">
              {t("quickInquiry.title")}
            </h2>
            <p className="mt-3 text-white/80">
              {t("quickInquiry.subtitle")}
            </p>
          </div>
          <div className="mt-8 rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <QuickInquiryForm />
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-semibold text-ink-900">
              {t("newsTeaser.title")}
            </h2>
            <Link href="/news" className="text-sm font-semibold text-accent-600">
              {tCommon("readMore")} →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {news.slice(0, 2).map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
