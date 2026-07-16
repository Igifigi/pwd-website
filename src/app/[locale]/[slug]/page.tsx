import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail, Phone } from "lucide-react";
import { SocialIcon } from "@/components/icons/social-icons";
import { team } from "@/content/team";
import { company } from "@/content/company";
import { getLocalized } from "@/types/i18n";
import { Link } from "@/i18n/navigation";
import { LogoFull } from "@/components/brand/logo";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    team
      .filter((m) => m.slug)
      .map((m) => ({ locale, slug: m.slug! }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const member = team.find((m) => m.slug === slug);
  if (!member) return {};
  return {
    title: `${member.name} — PWD Events`,
    description: member.role
      ? getLocalized(member.role, locale as "pl" | "en")
      : undefined,
  };
}

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const loc = locale as "pl" | "en";
  const member = team.find((m) => m.slug === slug);
  if (!member) notFound();

  const email = member.email ?? company.email;

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">

      {/* Zdjęcie + imię + rola */}
      <div className="flex flex-col items-center text-center">
        {member.photo ? (
          <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-xl ring-1 ring-ink-200">
            <Image
              src={member.photo}
              alt={member.name}
              fill
              sizes="144px"
              className="object-cover object-[center_20%]"
              priority
            />
          </div>
        ) : (
          <div className="flex h-36 w-36 items-center justify-center rounded-full bg-accent-100 text-4xl font-semibold text-accent-600 shadow-xl">
            {member.initials}
          </div>
        )}

        <h1 className="font-display mt-5 text-2xl font-semibold text-ink-900">
          {member.name}
        </h1>
        {member.role ? (
          <p className="mt-1 text-sm font-medium text-accent-600">
            {getLocalized(member.role, loc)}
          </p>
        ) : null}
        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-400">
          PWD Events
        </p>
      </div>

      {/* Bio */}
      <p className="mt-6 text-center text-sm leading-relaxed text-ink-700">
        {getLocalized(member.bio, loc)}
      </p>

      {/* Przyciski kontaktowe */}
      <div className="mt-8 flex flex-col gap-3">
        <a
          href={`mailto:${email}`}
          className="flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-4 py-3 text-sm font-semibold text-white hover:bg-accent-700"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {email}
        </a>
        {member.phone && (
          <a
            href={`tel:${member.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-2 rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900 hover:bg-ink-50"
          >
            <Phone className="h-4 w-4 text-ink-500" aria-hidden />
            {member.phone}
          </a>
        )}
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900 hover:bg-ink-50"
          >
            <SocialIcon id="linkedin" className="h-4 w-4 text-[#0077B5]" />
            LinkedIn
          </a>
        )}
      </div>

      {/* Galeria zdjęć */}
      {member.gallery && member.gallery.length > 0 && (
        <div className="mt-10">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-ink-400">
            {loc === "pl" ? "Nasze zawody" : "Our competitions"}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {member.gallery.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stopka z logo */}
      <div className="mt-12 flex flex-col items-center gap-3 border-t border-ink-200 pt-8">
        <Link href="/">
          <LogoFull variant="color" className="h-7" />
        </Link>
        <p className="text-center text-xs text-ink-400">
          {loc === "pl"
            ? "Wynajem sprzętu na zawody informatyczne"
            : "Equipment rental for IT competitions"}
        </p>
      </div>

    </div>
  );
}
