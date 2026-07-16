import { equipment } from "@/content/equipment";
import { EquipmentCard } from "./equipment-card";

export function EquipmentGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {equipment.map((item) => (
        <EquipmentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
