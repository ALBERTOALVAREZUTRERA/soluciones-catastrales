"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Share2, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  FREE_TOOL_SUCCESS_EVENT,
  trackAnalyticsEvent,
  type FreeToolSuccessDetail,
} from "@/lib/free-tool-feedback";
import { GOOGLE_BUSINESS_REVIEW_URL, SITE_URL } from "@/lib/site-config";
import { whatsappUrl } from "@/components/shared/whatsapp-fallback";
import { toolHelpForPath, type ToolHelp } from "@/data/tool-help";

export function PostDownloadReviewDialog() {
  const [open, setOpen] = useState(false);
  const [toolName, setToolName] = useState("esta herramienta");
  const [shareUrl, setShareUrl] = useState(SITE_URL);
  const [copied, setCopied] = useState(false);
  const [help, setHelp] = useState<ToolHelp>();

  useEffect(() => {
    const handleSuccess = (event: Event) => {
      const custom = event as CustomEvent<FreeToolSuccessDetail>;
      setToolName(custom.detail?.toolName || "esta herramienta");
      setShareUrl(window.location.href || SITE_URL);
      setCopied(false);
      setHelp(toolHelpForPath(window.location.pathname));
      setOpen(true);
    };

    window.addEventListener(FREE_TOOL_SUCCESS_EVENT, handleSuccess);
    return () => window.removeEventListener(FREE_TOOL_SUCCESS_EVENT, handleSuccess);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      trackAnalyticsEvent("tool_share_click", {
        method: "copy_link",
        tool_name: toolName,
      });
    } catch {
      setCopied(false);
    }
  };

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `Te comparto esta herramienta gratuita de Catastro y topografía (${toolName}): ${shareUrl}`,
  )}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[80dvh] overflow-y-auto sm:max-w-md border-slate-200 bg-white font-body">
        <DialogHeader className="space-y-3">
          <DialogTitle className="font-headline text-xl font-bold text-primary">
            Su descarga gratuita está lista
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-slate-700">
            <strong>{toolName}</strong> es gratis y sin registro. Si le ha resultado útil, una valoración sincera en Google nos ayuda a mantenerla.
          </DialogDescription>
        </DialogHeader>

        {help && (
          <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-bold text-primary">{help.title}</p>
            <p className="mt-1 text-sm text-slate-700">{help.text}</p>
            <a
              href={whatsappUrl(help.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#116b40] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0d5432]"
            >
              Consultar mi caso por WhatsApp
            </a>
          </div>
        )}

        <div className="mt-2 flex flex-col gap-3">
          <a
            href={GOOGLE_BUSINESS_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackAnalyticsEvent("review_prompt_click", { tool_name: toolName });
              setOpen(false);
            }}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary/90"
          >
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
            Dejar una valoración en Google
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappShareHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackAnalyticsEvent("tool_share_click", {
                  method: "whatsapp",
                  tool_name: toolName,
                })
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Compartir por WhatsApp
            </a>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopyLink}
              className="min-h-11 gap-2 border-slate-300 text-xs font-semibold text-slate-700"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Enlace copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copiar enlace
                </>
              )}
            </Button>
          </div>
        </div>

        <DialogFooter className="sm:justify-between border-t border-slate-100 pt-3">
          <p className="text-[11px] text-slate-500">
            Colaboración voluntaria · Soluciones Catastrales (Andújar, Jaén).
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setOpen(false)}
            className="text-xs text-slate-600"
          >
            Seguir trabajando
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
