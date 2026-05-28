import Image from "next/image";

type Props = {
  height?: number; // when provided, applies as inline px height; omit to let className control height (e.g. responsive `h-[400px] md:h-[520px]`)
  caption?: string;
  className?: string;
  src?: string; // when provided, renders the real photo; otherwise hatched placeholder
  alt?: string;
};

export function Portrait({
  height,
  caption = "Retrato profesional · pendiente",
  className = "",
  src,
  alt = "",
}: Props) {
  // Real photo path — render via next/image for optimisation.
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden ${className}`}
        style={height !== undefined ? { height } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
          className="object-cover object-center"
          priority={(height ?? 0) > 500 || /grayscale|h-\[/.test(className)}
        />
      </div>
    );
  }

  // Fallback: hatched placeholder with silhouette.
  const patternId = `portrait-pattern-${height}`;
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        height,
        background: "linear-gradient(180deg, #E9E3D5 0%, #DDD5C3 100%)",
      }}
    >
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0 opacity-35"
        aria-hidden
      >
        <defs>
          <pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            width="8"
            height="8"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="#B8AE95" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <svg
        viewBox="0 0 200 260"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-20"
        style={{ width: "60%", height: "78%" }}
        aria-hidden
      >
        <ellipse cx="100" cy="70" rx="42" ry="48" fill="var(--ink)" />
        <path
          d="M 20 260 Q 20 150 100 150 Q 180 150 180 260 Z"
          fill="var(--ink)"
        />
      </svg>
      <div
        className="font-mono absolute left-3.5 bottom-3.5 text-[10px] tracking-[0.1em] px-2 py-1"
        style={{
          color: "var(--ink-soft)",
          background: "rgba(250,248,244,0.85)",
        }}
      >
        {caption}
      </div>
    </div>
  );
}
