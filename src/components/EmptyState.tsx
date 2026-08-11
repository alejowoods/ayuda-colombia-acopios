import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <section className="rounded-lg border border-dashed border-stone-300 bg-white p-6 text-center">
      <Inbox className="mx-auto h-8 w-8 text-stone-500" aria-hidden="true" />
      <h2 className="mt-3 text-base font-semibold text-stone-950">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-stone-600">
        {description}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </section>
  );
}
