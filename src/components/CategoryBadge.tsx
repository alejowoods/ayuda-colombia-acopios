import {
  Building2,
  Bus,
  HandHeart,
  HeartPulse,
  Package,
  Phone,
  Soup,
  Users,
} from "lucide-react";

import {
  LOCATION_CATEGORY_LABELS,
  type LocationCategory,
} from "@/src/lib/constants";

type CategoryBadgeProps = {
  category: LocationCategory;
};

const categoryStyles: Record<LocationCategory, string> = {
  puntos_de_acopio: "border-emerald-200 bg-emerald-50 text-emerald-800",
  albergues: "border-sky-200 bg-sky-50 text-sky-800",
  comedores_comunitarios: "border-amber-200 bg-amber-50 text-amber-800",
  centros_medicos: "border-rose-200 bg-rose-50 text-rose-800",
  transporte_solidario: "border-cyan-200 bg-cyan-50 text-cyan-800",
  voluntarios_logisticos: "border-lime-200 bg-lime-50 text-lime-800",
  fundaciones_organizaciones: "border-indigo-200 bg-indigo-50 text-indigo-800",
  lineas_de_atencion: "border-teal-200 bg-teal-50 text-teal-800",
  donaciones_oficiales: "border-stone-300 bg-stone-100 text-stone-800",
  necesidades_urgentes_por_zona: "border-red-200 bg-red-50 text-red-800",
  otros_servicios_de_apoyo: "border-orange-200 bg-orange-50 text-orange-800",
};

const categoryIcons = {
  puntos_de_acopio: Package,
  albergues: Building2,
  comedores_comunitarios: Soup,
  centros_medicos: HeartPulse,
  transporte_solidario: Bus,
  voluntarios_logisticos: Users,
  fundaciones_organizaciones: HandHeart,
  lineas_de_atencion: Phone,
  donaciones_oficiales: Package,
  necesidades_urgentes_por_zona: HandHeart,
  otros_servicios_de_apoyo: HandHeart,
} satisfies Record<LocationCategory, typeof Package>;

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const Icon = categoryIcons[category];

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-semibold ${categoryStyles[category]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{LOCATION_CATEGORY_LABELS[category]}</span>
    </span>
  );
}
