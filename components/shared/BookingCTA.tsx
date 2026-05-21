"use client";

import { useEffect, type ReactNode, type MouseEvent } from "react";
import { getCalApi } from "@calcom/embed-react";
import { Button } from "./Button";
import { CAL_EMBED_JS_URL } from "@/lib/config";

let calInitPromise: Promise<void> | null = null;

/**
 * Initialise the Cal.com embed once per page. Returns a promise that resolves
 * after `cal("ui", ...)` has been called, so subsequent modal calls inherit
 * the same theme + styles.
 */
function initCal() {
  if (calInitPromise) return calInitPromise;
  calInitPromise = (async () => {
    const cal = await getCalApi({ embedJsUrl: CAL_EMBED_JS_URL });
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
  calLink: string; // e.g. "clara-vidal-millet-ym8li5/valoracion"
  fallbackHref: string; // full URL used when JS is disabled
  children: ReactNode;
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
  ...buttonProps
}: Props) {
  useEffect(() => {
    initCal();
  }, []);

  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await initCal();
    const cal = await getCalApi({ embedJsUrl: CAL_EMBED_JS_URL });
    cal("modal", { calLink });
  };

  return (
    <Button {...buttonProps} href={fallbackHref} onClick={onClick}>
      {children}
    </Button>
  );
}
