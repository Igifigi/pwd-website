import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LogoFull } from "@/components/brand/logo";
import { SocialIcon } from "@/components/icons/social-icons";
import { navItems } from "@/content/nav";
import { company } from "@/content/company";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");

  return (
    <footer className="border-t border-ink-200 bg-ink-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <LogoFull variant="vertical-mono" className="h-24" />
            <p className="mt-4 max-w-xs text-sm text-ink-700">{t("tagline")}</p>
            <div className="mt-5 flex gap-3">
              {company.social.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="rounded-md p-2 text-ink-700 hover:bg-white hover:text-accent-600"
                >
                  <SocialIcon id={s.id} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-900">{t("sitemapTitle")}</h3>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-700 hover:text-accent-600"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-900">{t("companyDataNote")}</h3>
            <address className="mt-4 space-y-1 text-sm not-italic text-ink-700">
              <p>{company.legalName}</p>
              <p>{company.address.street}</p>
              <p>
                {company.address.postalCode} {company.address.city}
              </p>
              <p>NIP: {company.nip}</p>
              <p>REGON: {company.regon}</p>
              <p className="pt-2">
                <a href={`mailto:${company.email}`} className="hover:text-accent-600">
                  {company.email}
                </a>
              </p>
              <p>
                <a href={`tel:${company.phone}`} className="hover:text-accent-600">
                  {company.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-200 pt-6 text-xs text-ink-500">
          © {new Date().getFullYear()} {company.name}. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
