import {
  ArrowRight,
  ClipboardPlus,
  MapPinned,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { CategoryBadge } from "@/src/components/CategoryBadge";
import { WarningBox } from "@/src/components/WarningBox";
import { LOCATION_CATEGORY_LABELS } from "@/src/lib/constants";
import { mockLocations } from "@/src/lib/mock-data";
import type { LocationCategory } from "@/src/lib/constants";

const categorySummaries: Array<{
  category: LocationCategory;
  description: string;
}> = [
  {
    category: "puntos_de_acopio",
    description: "Recepcion comunitaria de agua, alimentos y elementos basicos.",
  },
  {
    category: "albergues",
    description: "Espacios temporales para descanso, abrigo y orientacion.",
  },
  {
    category: "comedores_comunitarios",
    description: "Puntos de comida preparada para personas afectadas.",
  },
  {
    category: "centros_medicos",
    description: "Atencion inicial, triage y apoyo sanitario visible.",
  },
  {
    category: "transporte_solidario",
    description: "Traslados coordinados para insumos y apoyo logistico.",
  },
  {
    category: "necesidades_urgentes_por_zona",
    description: "Solicitudes agregadas por barrio, vereda o municipio.",
  },
];

const actions = [
  {
    href: "/mapa",
    label: "Ver mapa",
    icon: MapPinned,
  },
  {
    href: "/reportar",
    label: "Reportar punto",
    icon: ClipboardPlus,
  },
  {
    href: "/oficial",
    label: "Enlaces oficiales",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-700">
              Red comunitaria de apoyo
            </p>
            <h1 className="text-4xl font-semibold tracking-normal text-stone-950 sm:text-5xl">
              Ayuda Colombia - Acopios Verificados
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg">
              Consulta, reporta y contrasta puntos de ayuda comunitaria para
              coordinar acopios, albergues, comedores, transporte y necesidades
              urgentes despues de un terremoto en Colombia.
            </p>
          </div>

          <WarningBox title="Aviso importante">
            Esta plataforma es comunitaria y no reemplaza a las autoridades.
          </WarningBox>

          <div className="grid gap-3 sm:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-stone-300 bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {action.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center gap-3">
          <PackageCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-stone-950">
            Categorias principales
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categorySummaries.map((item) => {
            const count = mockLocations.filter(
              (location) => location.category === item.category,
            ).length;

            return (
              <article
                key={item.category}
                className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <CategoryBadge category={item.category} />
                  <span className="rounded-md bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-700">
                    {count} mock
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-stone-950">
                  {LOCATION_CATEGORY_LABELS[item.category]}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
