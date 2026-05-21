import Link from "next/link";
import { Button } from "./Button";
import { BookingCTA } from "./BookingCTA";
import { CAL_VALORACION_LINK, CAL_VALORACION_URL, valoracionHref } from "@/lib/config";

type NavItem = { label: string; href: string; id: string };

const ITEMS: NavItem[] = [
  { id: "sobre", label: "Sobre mí", href: "/#sobre" },
  { id: "servicios", label: "Servicios", href: "/#servicios" },
  { id: "abogados", label: "Abogados", href: "/abogados" },
  { id: "faq", label: "FAQ", href: "/#faq" },
];

type Active = "home" | "abogados" | (string & {});

export function Header({ active = "home" }: { active?: Active }) {
  return (
    <header
      className="sticky top-0 z-50 border-b border-line"
      style={{
        background: "rgba(250, 248, 244, 0.9)",
        backdropFilter: "saturate(140%) blur(10px)",
        WebkitBackdropFilter: "saturate(140%) blur(10px)",
      }}
    >
      <div className="wrap flex items-center gap-6 py-4 lg:py-[18px]">
        <Link href="/" className="flex flex-col leading-none shrink-0">
          <span className="font-serif text-ink text-[17px] lg:text-[20px] tracking-[-0.02em]">
            Dra. Clara Vidal Millet
          </span>
          <span className="font-mono text-[10px] text-mute tracking-[0.08em] mt-1">
            PERITO MÉDICO · VALENCIA
          </span>
        </Link>

        <nav className="hidden lg:flex gap-[22px] ml-auto">
          {ITEMS.map((it) => {
            const isActive =
              (active === "abogados" && it.id === "abogados") ||
              (active === "home" && it.id === active);
            return (
              <Link
                key={it.id}
                href={it.href}
                className={`text-sm pb-[2px] whitespace-nowrap border-b ${
                  isActive
                    ? "text-ink font-medium border-ink"
                    : "text-mute font-normal border-transparent hover:text-ink"
                }`}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center ml-3 shrink-0">
          <BookingCTA
            calLink={CAL_VALORACION_LINK}
            fallbackHref={CAL_VALORACION_URL}
            variant="primary"
            size="sm"
            className="whitespace-nowrap"
          >
            Valorar mi caso
          </BookingCTA>
        </div>

        {/* Mobile: details/summary disclosure, no JS */}
        <details className="lg:hidden ml-auto group mobile-nav">
          <summary
            className="list-none cursor-pointer inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-[2px] border border-line text-ink"
            aria-label="Abrir menú"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-open:hidden"
              aria-hidden
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="hidden group-open:block"
              aria-hidden
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </summary>
          <div
            className="absolute left-0 right-0 top-full border-b border-line"
            style={{ background: "rgba(250, 248, 244, 0.98)" }}
          >
            <div className="wrap py-6 flex flex-col gap-3">
              {ITEMS.map((it) => {
                const isActive =
                  (active === "abogados" && it.id === "abogados") ||
                  (active === "home" && it.id === active);
                return (
                  <Link
                    key={it.id}
                    href={it.href}
                    className={`text-base py-2 ${
                      isActive ? "text-ink font-medium" : "text-mute"
                    }`}
                  >
                    {it.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <BookingCTA
                  calLink={CAL_VALORACION_LINK}
                  fallbackHref={CAL_VALORACION_URL}
                  variant="primary"
                  size="md"
                  full
                >
                  Valorar mi caso
                </BookingCTA>
              </div>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
