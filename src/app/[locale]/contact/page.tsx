import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/contact-form";
import { company } from "@/content/company";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: `${t("title")} — PWD Events` };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 py-20">
        <Image src="/photos/zawody1.jpg" alt="Zawody informatyczne" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-[#000000]/80" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/60">
            {t("title")}
          </p>
          <h1 className="font-display mt-3 max-w-2xl text-4xl font-semibold text-white">
            {t("intro")}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="order-last md:order-first">
            <div className="relative h-32 w-32 overflow-hidden rounded-full">
              <Image
                src="/photos/prezes2.jpg"
                alt={t("ceoPhotoAlt")}
                fill
                sizes="128px"
                className="object-cover object-top"
                priority
              />
            </div>
            <p className="mt-4 text-sm font-semibold text-ink-900">{t("ceoLabel")}</p>
            <p className="mt-2 text-sm italic text-ink-500">“We keep the competitive running”</p>

            <dl className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent-600" aria-hidden />
                <div>
                  <dt className="text-xs text-ink-500">{t("emailLabel")}</dt>
                  <dd>
                    <a href={`mailto:${company.email}`} className="text-sm font-medium text-ink-900 hover:text-accent-600">
                      {company.email}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent-600" aria-hidden />
                <div>
                  <dt className="text-xs text-ink-500">{t("phoneLabel")}</dt>
                  <dd>
                    <a href={`tel:${company.phone}`} className="text-sm font-medium text-ink-900 hover:text-accent-600">
                      {company.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="order-first md:order-last rounded-lg border border-ink-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-ink-900">{t("formTitle")}</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
