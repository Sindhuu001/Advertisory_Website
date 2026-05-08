import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/utils/cn";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  showIcon?: boolean;
};

const variantStyles = {
  primary:
    "bg-[var(--accent-gold)] text-slate-950 shadow-[0_18px_40px_rgba(216,175,95,0.28)] hover:-translate-y-0.5 hover:bg-[#e4c57b]",
  secondary:
    "border border-white/25 bg-white/10 text-white backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white/15",
  ghost:
    "border border-[var(--border-strong)] bg-[var(--surface-soft)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--accent-sky)]",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
  onClick,
  showIcon = false,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300",
    variantStyles[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showIcon ? <ArrowRight className="h-4 w-4" /> : null}
    </>
  );

  if (href) {
    return (
      <Link className={classes} onClick={onClick} to={href}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} type={type}>
      {content}
    </button>
  );
}
