import { CheckCircle2, Clock3, ShieldCheck, TriangleAlert, XCircle } from "lucide-react";

import {
  VERIFICATION_STATUS_LABELS,
  type VerificationStatus,
} from "@/src/lib/constants";

type VerificationBadgeProps = {
  status: VerificationStatus;
};

const statusStyles: Record<VerificationStatus, string> = {
  no_verificado: "border-stone-300 bg-stone-100 text-stone-800",
  verificado_1: "border-amber-200 bg-amber-50 text-amber-800",
  verificado_2: "border-sky-200 bg-sky-50 text-sky-800",
  verificado_comunidad: "border-emerald-200 bg-emerald-50 text-emerald-800",
  verificado_oficial: "border-teal-200 bg-teal-50 text-teal-800",
  desactualizado: "border-orange-200 bg-orange-50 text-orange-800",
  cerrado: "border-stone-300 bg-stone-200 text-stone-800",
  en_disputa: "border-red-200 bg-red-50 text-red-800",
  rechazado: "border-zinc-300 bg-zinc-100 text-zinc-800",
};

const statusIcons = {
  no_verificado: Clock3,
  verificado_1: CheckCircle2,
  verificado_2: CheckCircle2,
  verificado_comunidad: CheckCircle2,
  verificado_oficial: ShieldCheck,
  desactualizado: TriangleAlert,
  cerrado: XCircle,
  en_disputa: TriangleAlert,
  rechazado: XCircle,
} satisfies Record<VerificationStatus, typeof Clock3>;

export function VerificationBadge({ status }: VerificationBadgeProps) {
  const Icon = statusIcons[status];

  return (
    <span
      className={`inline-flex max-w-[180px] shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{VERIFICATION_STATUS_LABELS[status]}</span>
    </span>
  );
}
