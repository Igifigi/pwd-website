import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoVariant = "color" | "mono" | "white" | "vertical-mono";

const LOGO_SRCS: Record<LogoVariant, string> = {
  color: "/PWD_LOGO_POZIOM_KOLOR_CMYK.svg",
  mono: "/PWD_LOGO_POZIOM_CZARNE_CMYK.svg",
  white: "/PWD_LOGO_POZIOM_BIAŁE_CMYK.svg",
  "vertical-mono": "/PWD_LOGO_PION_CZARNE_CMYK.svg",
};

export function LogoFull({
  variant = "color",
  className,
}: {
  variant?: LogoVariant;
  className?: string;
}) {
  return (
    <Image
      src={LOGO_SRCS[variant]}
      alt="PWD Events"
      width={200}
      height={100}
      className={cn("h-10 w-auto", className)}
      unoptimized
    />
  );
}
