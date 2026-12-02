import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export async function Hero() {
  const t = await getTranslations("home.hero");

  return (
    <section className="relative overflow-hidden border-b border-ink-200">
      <Image
        // src="/photos/stanowiska.jpg"
        src="/photos/sala3.jpg"
        // src="/photos/sala1.jpg"
        // src="/photos/20260613-123729-R6E_2625.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_70%]"
        priority
      />
      {/* <div className="absolute inset-0 bg-[#1E4B8F]/80" /> */}
      <div className="absolute inset-0 bg-[#000000]/80" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-white/75">
          {t("eyebrow")}
        </p>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/services" className={cn(buttonVariants({ size: "default" }), "bg-[#D9483C] hover:bg-[#c23d32]")}>
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "secondary", size: "default" }))} // add "border-0 bg-[#3E8E5A] text-white hover:bg-[#357a4e]" to change to green
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
