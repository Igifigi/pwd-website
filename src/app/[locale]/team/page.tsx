import { getTranslations, setRequestLocale } from "next-intl/server";
import { TeamMemberRow } from "@/components/sections/team-member-row";
import { team } from "@/content/team";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "team" });
  return { title: `${t("title")} — PWD Events` };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("team");

  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
        {t("title")}
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-ink-900">
        {t("intro")}
      </h1>

      <div className="mt-8 divide-y divide-ink-200">
        {team.map((member, index) => (
          <TeamMemberRow key={member.id} member={member} index={index} />
        ))}
      </div>
    </div>
  );
}
