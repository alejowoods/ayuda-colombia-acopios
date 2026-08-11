import { Clock, MapPin, PackageCheck, Phone, Siren } from "lucide-react";

import { CategoryBadge } from "@/src/components/CategoryBadge";
import { VerificationBadge } from "@/src/components/VerificationBadge";
import type { LocationCategory, VerificationStatus } from "@/src/lib/constants";

export type LocationCardData = {
  id: string;
  title: string;
  category: LocationCategory;
  verificationStatus: VerificationStatus;
  city: string;
  department: string;
  address: string;
  contact: string;
  schedule: string;
  receives: string[];
  needs: string[];
  source: string;
  lastConfirmedAt: string | null;
};

type LocationCardProps = {
  location: LocationCardData;
};

export function LocationCard({ location }: LocationCardProps) {
  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-stone-950">
              {location.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {location.city}, {location.department}
            </p>
          </div>
          <VerificationBadge status={location.verificationStatus} />
        </div>

        <CategoryBadge category={location.category} />

        <div className="space-y-2 text-sm text-stone-700">
          <p className="flex gap-2">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-stone-500"
              aria-hidden="true"
            />
            <span>{location.address}</span>
          </p>
          <p className="flex gap-2">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-stone-500"
              aria-hidden="true"
            />
            <span>{location.schedule}</span>
          </p>
          <p className="flex gap-2">
            <Phone
              className="mt-0.5 h-4 w-4 shrink-0 text-stone-500"
              aria-hidden="true"
            />
            <span>{location.contact}</span>
          </p>
        </div>

        <div className="grid gap-2 border-t border-stone-200 pt-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <p className="mb-1 flex items-center gap-1.5 font-semibold text-stone-800">
              <PackageCheck
                className="h-4 w-4 text-emerald-700"
                aria-hidden="true"
              />
              Recibe
            </p>
            <p className="leading-6 text-stone-600">
              {location.receives.join(", ")}
            </p>
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1.5 font-semibold text-stone-800">
              <Siren className="h-4 w-4 text-amber-700" aria-hidden="true" />
              Necesita
            </p>
            <p className="leading-6 text-stone-600">
              {location.needs.join(", ")}
            </p>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-3 text-xs text-stone-500">
          <p>Fuente: {location.source}</p>
          <p>
            Ultima confirmacion:{" "}
            {location.lastConfirmedAt ?? "sin confirmacion reciente"}
          </p>
        </div>
      </div>
    </article>
  );
}
