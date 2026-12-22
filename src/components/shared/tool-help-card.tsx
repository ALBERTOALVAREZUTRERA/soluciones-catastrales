import Link from "next/link";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { TOOL_HELP } from "@/data/tool-help";
import type { ToolSeoKey } from "@/data/herramientas-seo";

export function ToolHelpCard({ tool }: { tool: ToolSeoKey }) {
  const help = TOOL_HELP[tool];

  return (
    <section className="rounded-xl border border-l-4 border-slate-200 border-l-accent bg-white p-6 shadow-md md:p-8">
      <h2 className="text-2xl font-bold text-primary">{help.title}</h2>
      <p className="mt-3 max-w-3xl text-slate-700">{help.text}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl(help.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#116b40] px-6 py-3 text-center font-bold text-white hover:bg-[#0d5432]"
        >
          Consultar mi caso por WhatsApp
        </a>
        <Link
          href="/#tramites"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary/30 px-6 py-3 text-center font-bold text-primary hover:bg-primary/5"
        >
          Enviar mi caso por formulario
        </Link>
      </div>
      <p className="mt-3 text-sm text-slate-600">Le damos alcance, plazo y precio antes de empezar.</p>
    </section>
  );
}
