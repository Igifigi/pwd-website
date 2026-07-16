import Image from "next/image";
import { BookOpen, Target, Trophy } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TeamMemberRow } from "@/components/sections/team-member-row";
import { team } from "@/content/team";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: `${t("title")} — PWD Events` };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tTeam = await getTranslations("team");

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
        {t("title")}
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-ink-900">
        {t("intro")}
      </h1>

      <div className="relative mt-10 h-72 w-full overflow-hidden rounded-xl sm:h-96">
        <Image
          src="/photos/zespol1.jpg"
          alt="Nasz zespol"
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {[
          { icon: BookOpen, title: t("historyTitle"), text: t("historyText") },
          { icon: Target,   title: t("missionTitle"), text: t("missionText") },
          { icon: Trophy,   title: t("whyTitle"),     text: t("whyText") },
        ].map((card) => (
          <div key={card.title} className="rounded-lg border border-ink-200 bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent-100 text-accent-600">
              <card.icon className="h-5 w-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-base font-semibold text-ink-900">{card.title}</h2>
            <p className="mt-2 text-sm text-ink-700">{card.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6">
        <div className="relative h-48 overflow-hidden rounded-xl sm:h-64">
          <Image
            src="/photos/kamizelka.jpg"
            alt="Kamizelka PWD Events"
            fill
            sizes="(max-width: 640px) 50vw, 448px"
            className="object-cover object-center"
          />
        </div>
        <div className="relative h-48 overflow-hidden rounded-xl sm:h-64">
          <Image
            src="/photos/cutdown1.jpg"
            alt="Monitor z odliczaniem"
            fill
            sizes="(max-width: 640px) 50vw, 448px"
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="mt-20 border-t border-ink-200 pt-16">
        <h2 className="font-display text-3xl font-semibold text-ink-900">
          {tTeam("title")}
        </h2>
        <p className="mt-3 text-ink-700">{tTeam("intro")}</p>
        <div className="mt-8 divide-y divide-ink-200">
          {team.map((member, index) => (
            <TeamMemberRow key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
