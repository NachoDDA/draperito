import Link from "next/link";
import type { ReactNode, AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "ghost-dark" | "accent" | "whatsapp";
type Size = "sm" | "md" | "lg";

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  full?: boolean;
  href?: string;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

const sizeMap: Record<Size, string> = {
  sm: "px-3.5 py-2 text-[13px]",
  md: "px-5 py-[13px] text-sm",
  lg: "px-6 py-4 text-[15px]",
};

const variantMap: Record<Variant, string> = {
  primary: "bg-ink text-white border border-ink hover:bg-ink-soft",
  secondary: "bg-transparent text-ink border border-ink hover:bg-ink hover:text-white",
  ghost: "bg-transparent text-ink border border-transparent hover:border-line",
  "ghost-dark":
    "bg-transparent text-white border border-white/30 hover:bg-white/10",
  accent: "bg-accent text-white border border-accent hover:bg-accent-ink hover:border-accent-ink",
  whatsapp:
    "bg-[#1A8F4A] text-white border border-[#1A8F4A] hover:bg-[#157A3F] hover:border-[#157A3F]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  full,
  href = "#",
  className = "",
  ...rest
}: Props) {
  const isExternal =
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  const classes = `inline-flex items-center gap-2.5 font-medium tracking-[-0.005em] rounded-[2px] transition-colors ${
    full ? "w-full justify-between" : "justify-start"
  } ${sizeMap[size]} ${variantMap[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (isExternal) {
    // For http(s) external links, force new tab + safe rel attributes.
    // Tabnabbing protection: noopener prevents the opened page from manipulating
    // window.opener. noreferrer also strips the Referer header.
    const isHttp = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}
