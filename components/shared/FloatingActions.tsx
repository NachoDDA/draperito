import { Icon } from "./Icon";
import { whatsappUrl } from "@/lib/config";
import type { Lang } from "@/lib/i18n";

const TITULO: Record<Lang, string> = {
  es: "Dudas rápidas por WhatsApp",
  en: "Quick questions on WhatsApp",
};

export function FloatingActions({ lang = "es" }: { lang?: Lang }) {
  const t = TITULO[lang];
  return (
    <div className="fixed right-4 bottom-4 md:right-6 md:bottom-6 flex flex-col gap-2.5 z-40">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        title={t}
        aria-label={t}
        className="w-14 h-14 rounded-full bg-[#1A8F4A] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(26,143,74,0.4)] hover:scale-105 transition-transform"
      >
        <Icon name="whatsapp" size={28} color="#fff" />
      </a>
    </div>
  );
}
