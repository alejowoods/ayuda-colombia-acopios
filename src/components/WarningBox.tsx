import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";

type WarningBoxProps = {
  title: string;
  children: ReactNode;
};

export function WarningBox({ title, children }: WarningBoxProps) {
  return (
    <section className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-950">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <div className="mt-1 text-sm leading-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
