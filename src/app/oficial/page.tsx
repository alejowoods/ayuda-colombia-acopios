import { ExternalLink, ShieldCheck } from "lucide-react";

import { EmptyState } from "@/src/components/EmptyState";
import { WarningBox } from "@/src/components/WarningBox";
import {
  OFFICIAL_LINK_TYPE_LABELS,
  officialLinks,
} from "@/src/lib/mock-data";

export default function OfficialPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
          Fuentes institucionales
        </p>
        <div className="mt-2 flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h1 className="text-2xl font-semibold text-stone-950">
            Enlaces oficiales
          </h1>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
          Lista inicial editable de fuentes oficiales generales. No contiene
          enlaces especificos de un terremoto no verificado.
        </p>
      </section>

      <WarningBox title="Prioridad">
        Ante riesgo inmediato, sigue las instrucciones de autoridades locales,
        organismos de socorro y canales oficiales.
      </WarningBox>

      {officialLinks.length > 0 ? (
        <section className="mt-5 grid gap-3 sm:grid-cols-2">
          {officialLinks.map((link) => (
            <article
              key={link.id}
              className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    {OFFICIAL_LINK_TYPE_LABELS[link.type]}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-stone-950">
                    {link.title}
                  </h2>
                  <p className="mt-1 text-xs text-stone-500">
                    {link.organization}
                  </p>
                </div>
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {link.description}
              </p>
              <a
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-300 px-3 py-2 text-sm font-semibold text-stone-900 transition hover:bg-stone-100"
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                Abrir enlace
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>
      ) : (
        <div className="mt-5">
          <EmptyState
            title="Sin enlaces cargados"
            description="La lista oficial mock aun no tiene elementos para mostrar."
          />
        </div>
      )}
    </main>
  );
}
