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

export function PostDownloadReviewDialog() {
  const [open, setOpen] = useState(false);
  const [toolName, setToolName] = useState("esta herramienta");
  const [shareUrl, setShareUrl] = useState(SITE_URL);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleSuccess = (event: Event) => {
      const custom = event as CustomEvent<FreeToolSuccessDetail>;
      setToolName(custom.detail?.toolName || "esta herramienta");
      setShareUrl(window.location.href || SITE_URL);
      setCopied(false);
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
      <DialogContent className="sm:max-w-md border-slate-200 bg-white font-body">
        <DialogHeader className="space-y-3">
          <div className="mx-auto sm:mx-0 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Star className="h-6 w-6 fill-amber-500 text-amber-500" aria-hidden="true" />
          </div>
          <DialogTitle className="font-headline text-xl font-bold text-primary">
            Su descarga gratuita está lista
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-slate-700">
            Mantenemos <strong>{toolName}</strong> abierta, gratuita y sin registro para facilitar el trabajo a propietarios y técnicos. Si le ha resultado útil, una valoración sincera en Google o compartir el enlace nos ayuda a darle visibilidad y sostener el mantenimiento de la página.
          </DialogDescription>
        </DialogHeader>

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

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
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
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#128C7E]"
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
