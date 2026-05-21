import { Icon } from "./Icon";
import { whatsappUrl } from "@/lib/config";

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 md:right-6 md:bottom-6 flex flex-col gap-2.5 z-40">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        title="Dudas rápidas por WhatsApp"
        aria-label="Dudas rápidas por WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform"
      >
        <Icon name="whatsapp" size={28} color="#fff" />
      </a>
    </div>
  );
}
