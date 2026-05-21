type Props = {
  children: React.ReactNode;
  onDark?: boolean;
  accent?: boolean;
  className?: string;
  withLine?: boolean;
};

export function Eyebrow({
  children,
  onDark,
  accent,
  className = "",
  withLine,
}: Props) {
  const tone = accent ? "eyebrow-accent" : onDark ? "eyebrow-on-dark" : "";
  return (
    <div className={`eyebrow ${tone} ${className} ${withLine ? "flex items-center gap-3" : ""}`}>
      {withLine && (
        <span
          className="inline-block h-px w-6"
          style={{ background: onDark ? "#9FA9BA" : "var(--text-mute)" }}
          aria-hidden
        />
      )}
      <span>{children}</span>
    </div>
  );
}
