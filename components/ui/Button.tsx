import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  icon?: ReactNode;
}

export function Button({ variant = "primary", icon, className = "", children, type = "button", ...rest }: ButtonProps) {
  const base =
    "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 text-[0.8rem] font-medium uppercase tracking-[0.22em] transition-[color,background-color,border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";
  const variants = {
    primary:
      "border border-bone/25 bg-bone/[0.04] text-bone backdrop-blur-md hover:border-bone/60 hover:bg-bone hover:text-ink hover:shadow-[0_0_40px_-8px_rgba(232,228,223,0.45)]",
    ghost: "text-bone/70 hover:text-bone",
  } as const;

  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span className="relative z-10">{children}</span>
      {icon ? <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-0.5">{icon}</span> : null}
    </button>
  );
}
