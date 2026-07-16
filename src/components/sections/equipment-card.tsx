import Image from "next/image";
import { Laptop, Monitor, Keyboard, Mouse, Webcam } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import type { EquipmentItem } from "@/types/content";
import { getLocalized } from "@/types/i18n";
import { Badge } from "@/components/ui/badge";

const ICONS: Record<EquipmentItem["category"], typeof Laptop> = {
  laptop: Laptop,
  monitor: Monitor,
  keyboard: Keyboard,
  mouse: Mouse,
  webcam: Webcam,
};

export async function EquipmentCard({ item }: { item: EquipmentItem }) {
  const locale = (await getLocale()) as "pl" | "en";
  const t = await getTranslations("services");
  const Icon = ICONS[item.category];

  return (
    <div className="overflow-hidden rounded-lg border border-ink-200 bg-white">
      <div className="relative h-44">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-accent-100">
            <Icon className="h-14 w-14 text-accent-600/30" aria-hidden />
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-100 text-accent-600">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <Badge>
            {item.quantity}× {t("quantityLabel")}
          </Badge>
        </div>
        <h3 className="mt-4 text-base font-semibold text-ink-900">{item.name}</h3>
        <p className="mt-2 text-sm text-ink-700">
          {getLocalized(item.description, locale)}
        </p>
      </div>
    </div>
  );
}
