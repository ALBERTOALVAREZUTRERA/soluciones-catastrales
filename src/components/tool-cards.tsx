import Link from "next/link";
import type { Herramienta } from "@/data/herramientas";

export function ToolCards({ items, compact = false }: { items: Herramienta[]; compact?: boolean }) {
  const Heading = compact ? "h3" : "h2";
  return (
    <ul className={`grid gap-3 lg:grid-cols-3 ${compact ? "grid-cols-2" : "sm:grid-cols-2"}`}>
      {items.map(({ nombre, descripcion, href, Icon }) => (
        <li key={href}>
          <Link href={href} className="flex h-full flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-accent sm:flex-row sm:gap-3">
            <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
            <span className="min-w-0">
              <Heading className="font-semibold leading-snug text-primary">{nombre}.</Heading>
              <span className={`mt-1 text-sm text-slate-600 ${compact ? "hidden sm:block" : "block"}`}>{descripcion}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
