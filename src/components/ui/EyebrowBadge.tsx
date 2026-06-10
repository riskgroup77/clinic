type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: "dark" | "light";
};

export function EyebrowBadge({ children, className = "", variant = "dark" }: Props) {
  const styles =
    variant === "light"
      ? "border border-slate-200/80 bg-white/75 text-blue-800 backdrop-blur-md"
      : "border border-white/15 bg-white/[0.06] text-sky-300 backdrop-blur-md";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] ${styles} ${className}`}
      style={{
        boxShadow:
          variant === "light"
            ? "inset 0 1px 0 rgba(255,255,255,0.9), 0 4px 20px -6px rgba(15,23,42,0.12)"
            : "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 24px -8px rgba(56,189,248,0.3)",
      }}
    >
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          variant === "light"
            ? "bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.45)]"
            : "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]"
        }`}
      />
      {children}
    </span>
  );
}
