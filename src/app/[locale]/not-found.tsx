import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("nav");

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-32 text-center">
      <p className="font-display text-6xl font-semibold text-ink-900">404</p>
      <p className="mt-4 text-ink-700">Nie znaleźliśmy tej strony.</p>
      <Link href="/" className={buttonVariants({ className: "mt-8" })}>
        {t("home")}
      </Link>
    </div>
  );
}
