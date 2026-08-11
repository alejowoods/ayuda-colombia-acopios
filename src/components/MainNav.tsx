"use client";

import { ClipboardPlus, Home, MapPinned, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/",
    label: "Inicio",
    icon: Home,
  },
  {
    href: "/mapa",
    label: "Mapa",
    icon: MapPinned,
  },
  {
    href: "/reportar",
    label: "Reportar",
    icon: ClipboardPlus,
  },
  {
    href: "/oficial",
    label: "Oficial",
    icon: ShieldCheck,
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-stone-950">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-emerald-700 text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-5">
              Ayuda Colombia
            </span>
            <span className="block text-xs text-stone-500">
              Acopios Verificados
            </span>
          </span>
        </Link>

        <div className="grid grid-cols-4 gap-1 rounded-lg border border-stone-200 bg-stone-50 p-1 sm:flex sm:w-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "bg-white text-stone-950 shadow-sm"
                    : "text-stone-700 hover:bg-white hover:text-stone-950"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
