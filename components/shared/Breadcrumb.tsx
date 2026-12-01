import Link from "next/link";
import type { Lang } from "@/lib/i18n";

const INICIO: Record<Lang, string> = { es: "INICIO", en: "HOME" };

/** Migaja de una sola rama: Inicio / página actual. */
export function Breadcrumb({
  actual,
  lang = "es",
}: {
  actual: string;
  lang?: Lang;
}) {
  return (
    <div className="border-b border-line">
      <div className="wrap py-4 lg:py-[18px] flex gap-2 items-center">
        <Link
          href={lang === "es" ? "/" : "/en"}
          className="font-mono text-[11px] text-mute tracking-[0.08em] hover:text-ink transition-colors"
        >
          {INICIO[lang]}
        </Link>
        <span style={{ color: "var(--text-quiet)" }}>/</span>
        <span className="font-mono text-[11px] text-ink tracking-[0.08em]">
          {actual.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
