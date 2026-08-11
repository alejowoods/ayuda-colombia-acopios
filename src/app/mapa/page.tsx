import { MapPin, Navigation } from "lucide-react";

import { EmptyState } from "@/src/components/EmptyState";
import { LocationCard } from "@/src/components/LocationCard";
import { WarningBox } from "@/src/components/WarningBox";
import { mockLocations } from "@/src/lib/mock-data";

export default function MapPage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-8">
      <section className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
              Consulta publica
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-stone-950">
              Mapa de puntos
            </h1>
          </div>
          <Navigation className="h-5 w-5 text-emerald-700" aria-hidden="true" />
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-dashed border-stone-300 bg-stone-100">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#d6d3d1_1px,transparent_1px),linear-gradient(to_bottom,#d6d3d1_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute left-[18%] top-[28%] flex h-9 w-9 items-center justify-center rounded-md bg-emerald-700 text-white shadow-sm">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="absolute right-[24%] top-[42%] flex h-9 w-9 items-center justify-center rounded-md bg-amber-700 text-white shadow-sm">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="absolute bottom-[22%] left-[44%] flex h-9 w-9 items-center justify-center rounded-md bg-sky-700 text-white shadow-sm">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="absolute inset-x-4 bottom-4 rounded-lg border border-stone-200 bg-white/95 p-3 text-sm text-stone-700 shadow-sm">
            Espacio reservado para el mapa interactivo.
          </div>
        </div>

        <div className="mt-4">
          <WarningBox title="Verificacion comunitaria">
            Los puntos mock muestran estados temporales. Todo nuevo reporte
            comunitario debe iniciar como no_verificado.
          </WarningBox>
        </div>
      </section>

      <aside className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-stone-950">
            Puntos reportados
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Datos temporales para validar la interfaz publica.
          </p>
        </div>

        {mockLocations.length > 0 ? (
          <div className="space-y-3">
            {mockLocations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Sin puntos para mostrar"
            description="Aun no hay reportes comunitarios cargados para esta vista."
          />
        )}
      </aside>
    </main>
  );
}
