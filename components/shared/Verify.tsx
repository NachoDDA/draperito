type Props = {
  children?: React.ReactNode;
  onDark?: boolean;
  className?: string;
};

export function Verify({ children = "VERIFICAR", onDark, className = "" }: Props) {
  return (
    <span className={`verify ${onDark ? "verify-on-dark" : ""} ${className}`}>
      {children}
    </span>
  );
}
