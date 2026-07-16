import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EquipmentGrid } from "@/components/sections/equipment-grid";
import { QuickInquiryForm } from "@/components/sections/quick-inquiry-form";
import { TrustedByMarquee } from "@/components/sections/trusted-by-marquee";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: `${t("title")} — PWD Events` };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");

  return (
    <>
      <div className="mx-auto max-w-3xl px-4 pt-20 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-600">
          {t("title")}
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold text-ink-900">
          {t("intro")}
        </h1>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-ink-900">
          {t("equipmentTitle")}
        </h2>
        <p className="mt-3 max-w-2xl text-ink-700">{t("equipmentIntro")}</p>
        <div className="mt-8">
          <EquipmentGrid />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-ink-200 bg-white md:grid md:grid-cols-2">
          <div className="relative h-64 md:h-auto">
            <Image
              src="/photos/stanowiska.jpg"
              alt="Rzędy identycznych stanowisk komputerowych"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-8 md:p-12">
            <h2 className="font-display text-2xl font-semibold text-ink-900">
              {t("uspTitle")}
            </h2>
            <p className="mt-4 text-ink-700">{t("uspText")}</p>
            <Link href="/contact" className={buttonVariants({ className: "mt-6" })}>
              {t("uspCta")}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ink-100 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-ink-900">
            {t("organizationTitle")}
          </h2>
          <p className="mt-4 text-ink-700">{t("organizationText")}</p>
          <Link href="/contact" className={buttonVariants({ className: "mt-6" })}>
            {t("organizationCta")}
          </Link>
        </div>
      </section>

      {/* <TrustedByMarquee /> */}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <QuickInquiryForm />
      </section>
    </>
  );
}
