"use client";

import { useState, type ReactNode, type MouseEvent } from "react";
import { Button } from "./Button";
import { CAL_EMBED_JS_URL } from "@/lib/config";

type CalApi = Awaited<
  ReturnType<typeof import("@calcom/embed-react").getCalApi>
>;

let calInitPromise: Promise<CalApi> | null = null;

const EMBED_TIMEOUT_MS = 8000;

/**
 * getCalApi() resolves at once with a queueing stub, whether or not embed.js
 * ever loads. If the script is blocked (CSP, ad-blocker, network), every call
 * just sits in the queue and the button does nothing. Wait until embed.js has
 * really run (it sets `window.Cal.instance`) so a failure reaches the caller
 * and the button can fall back to the plain booking link.
 */
function waitForEmbed(): Promise<void> {
  return new Promise((resolve, reject) => {
    const ready = () =>
      Boolean((window as unknown as { Cal?: { instance?: unknown } }).Cal?.instance);
    if (ready()) return resolve();

    const script = document.querySelector<HTMLScriptElement>(
      `script[src="${CAL_EMBED_JS_URL}"]`,
    );
    const started = Date.now();
    const cleanup = () => {
      clearInterval(timer);
      script?.removeEventListener("error", onError);
    };
    const onError = () => {
      cleanup();
      reject(new Error("Cal embed failed to load"));
    };
    const timer = setInterval(() => {
      if (ready()) {
        cleanup();
        resolve();
      } else if (Date.now() - started > EMBED_TIMEOUT_MS) {
        cleanup();
        reject(new Error("Cal embed timed out"));
      }
    }, 50);
    script?.addEventListener("error", onError);
  });
}

/** Load Cal.com embed only on first booking click — keeps it off the critical path. */
async function loadCal(): Promise<CalApi> {
  if (calInitPromise) return calInitPromise;
  calInitPromise = (async () => {
    const { getCalApi } = await import("@calcom/embed-react");
    const cal = await getCalApi({ embedJsUrl: CAL_EMBED_JS_URL });
    await waitForEmbed();
    cal("ui", {
      theme: "light",
      cssVarsPerTheme: {
        light: {
          "cal-brand": "#B8664B",
          "cal-brand-text": "#FFFFFF",
        },
        dark: {
          "cal-brand": "#B8664B",
          "cal-brand-text": "#FFFFFF",
        },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
    return cal;
  })();
  return calInitPromise;
}

type Variant =
  | "primary"
  | "secondary"
  | "ghost"
  | "ghost-dark"
  | "accent"
  | "whatsapp";
type Size = "sm" | "md" | "lg";

type Props = {
  calLink: string;
  fallbackHref: string;
  children: ReactNode;
  /**
   * Valores para prerrellenar campos del formulario de reserva, por slug de la
   * pregunta configurada en Cal.com. Viajan dentro del iframe que construye el
   * embed: no aparecen en la barra de direcciones, ni en el historial, ni en la
   * cabecera Referer. Aun así, Cal.com los almacena y los incluye en el email
   * de notificación — solo pasar datos con consentimiento explícito.
   */
  prefill?: Record<string, string>;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  full?: boolean;
  className?: string;
};

export function BookingCTA({
  calLink,
  fallbackHref,
  children,
  prefill,
  ...buttonProps
}: Props) {
  const [opening, setOpening] = useState(false);

  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (opening) return;
    setOpening(true);
    try {
      const cal = await loadCal();
      cal("modal", prefill ? { calLink, config: prefill } : { calLink });
    } catch {
      window.location.assign(fallbackHref);
    } finally {
      setOpening(false);
    }
  };

  return (
    <Button
      {...buttonProps}
      href={fallbackHref}
      onClick={onClick}
      aria-busy={opening}
    >
      {children}
    </Button>
  );
}
