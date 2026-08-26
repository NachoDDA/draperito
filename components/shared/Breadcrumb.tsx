import Link from "next/link";

/** Migaja de una sola rama: Inicio / página actual. */
export function Breadcrumb({ actual }: { actual: string }) {
  return (
    <div className="border-b border-line">
      <div className="wrap py-4 lg:py-[18px] flex gap-2 items-center">
        <Link
          href="/"
          className="font-mono text-[11px] text-mute tracking-[0.08em] hover:text-ink transition-colors"
        >
          INICIO
        </Link>
        <span style={{ color: "var(--text-quiet)" }}>/</span>
        <span className="font-mono text-[11px] text-ink tracking-[0.08em]">
          {actual.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
