import Image from "next/image";
import { getLocale } from "next-intl/server";
import type { TeamMember } from "@/types/content";
import { getLocalized } from "@/types/i18n";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const AVATAR_COLORS = [
  "bg-[color-mix(in_srgb,var(--color-gear-p)_18%,white)] text-[var(--color-gear-p)]",
  "bg-accent-100 text-accent-600",
  "bg-[color-mix(in_srgb,var(--color-gear-w)_18%,white)] text-[var(--color-gear-w)]",
];

export async function TeamMemberRow({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const locale = (await getLocale()) as "pl" | "en";
  const align = index % 2 === 0 ? "left" : "right";
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <section className="grid items-center gap-8 py-10 md:grid-cols-2">
      <div
        className={cn(
          "flex justify-center",
          align === "left" ? "md:order-1" : "md:order-2"
        )}
      >
        {member.photo ? (
          <div className="relative h-40 w-40 overflow-hidden rounded-full">
            <Image
              src={member.photo}
              alt={member.name}
              fill
              sizes="160px"
              className="object-cover object-[center_20%]"
            />
          </div>
        ) : (
          <div
            className={cn(
              "flex h-40 w-40 items-center justify-center rounded-full text-4xl font-semibold",
              avatarColor
            )}
            aria-hidden
          >
            {member.initials}
          </div>
        )}
      </div>
      <div
        className={cn(
          align === "left" ? "md:order-2" : "md:order-1 md:text-right"
        )}
      >
        {member.slug ? (
          <Link href={`/${member.slug}`} className="group/name">
            <h3 className="text-lg font-semibold text-ink-900 group-hover/name:text-accent-600">
              {member.name}
            </h3>
          </Link>
        ) : (
          <h3 className="text-lg font-semibold text-ink-900">{member.name}</h3>
        )}
        {member.role ? (
          <p className="mt-1 text-sm font-medium text-accent-600">
            {getLocalized(member.role, locale)}
          </p>
        ) : null}
        <p className="mt-3 text-sm text-ink-700">
          {getLocalized(member.bio, locale)}
        </p>
      </div>
    </section>
  );
}
