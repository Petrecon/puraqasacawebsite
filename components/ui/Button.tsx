import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
  className?: string;
};

export default function Button({
  href,
  onClick,
  children,
  variant = "outline",
  external = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-block text-center font-display uppercase tracking-widest2 text-sm px-6 py-3 transition-colors";
  const styles =
    variant === "primary"
      ? "bg-brand-black text-brand-white dark:bg-white dark:text-brand-black hover:bg-brand-lime hover:text-brand-black"
      : "border border-brand-black dark:border-white dark:text-white hover:bg-brand-lime hover:text-brand-black hover:border-brand-lime";

  const classes = `${base} ${styles} ${className}`;

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
