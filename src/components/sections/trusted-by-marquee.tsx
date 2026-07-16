import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { trustedBy } from "@/content/trusted-by";

export async function TrustedByMarquee() {
  const t = await getTranslations("home.trustedBy");
  const doubled = [...trustedBy, ...trustedBy];

  return (
    <section className="border-b border-ink-200 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-ink-500">
          {t("title")}
        </p>
        <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-4 motion-reduce:animate-none">
            {doubled.map((logo, i) => (
              <div
                key={`${logo.id}-${i}`}
                className="flex h-16 w-40 shrink-0 items-center justify-center rounded-md border border-dashed border-ink-200 bg-ink-100 text-sm font-medium text-ink-500"
              >
                {logo.image ? (
                  <Image
                    src={logo.image}
                    alt={logo.label}
                    width={140}
                    height={48}
                    className="h-full w-full object-contain p-3"
                  />
                ) : (
                  logo.label
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
