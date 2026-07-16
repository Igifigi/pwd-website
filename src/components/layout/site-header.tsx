import { Link } from "@/i18n/navigation";
import { LogoFull } from "@/components/brand/logo";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { LocaleSwitcher } from "./locale-switcher";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <LogoFull variant="color" className="h-12" />
        </Link>
        <div className="flex items-center gap-3">
          <DesktopNav />
          <LocaleSwitcher />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
