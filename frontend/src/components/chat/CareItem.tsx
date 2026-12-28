import { Sun, Droplet, Thermometer, PawPrint } from "lucide-react";

import type { CareCategory } from "../../types/chat";

type CareItemProps = {
  category: CareCategory;
  description: string;
};

const careConfig: Record<
  CareCategory,
  { title: string; icon: React.ElementType; color: string }
> = {
  lighting: {
    title: "Lighting",
    icon: Sun,
    color: "text-lighting",
  },
  watering: {
    title: "Watering",
    icon: Droplet,
    color: "text-watering",
  },
  temperature: {
    title: "Temperature",
    icon: Thermometer,
    color: "text-temperature",
  },
  "pet-safety": {
    title: "Pet Safety",
    icon: PawPrint,
    color: "text-pet-safety",
  },
};

export function CareItem({ category, description }: CareItemProps) {
  const { title, icon: Icon, color } = careConfig[category];

  return (
    <div className="flex items-center gap-3">
      <Icon className={`size-8 shrink-0 ${color}`} strokeWidth={1.6} />

      <div className="flex flex-col">
        <h3 className="text-lg font-semibold text-heading">{title}</h3>
        <p className="text-md text-heading">{description}</p>
      </div>
    </div>
  );
}
