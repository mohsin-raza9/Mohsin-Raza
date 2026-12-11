import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-marigold text-ink [--edge:#a86f00]",
  light: "bg-white text-ink [--edge:#9aa4cc]",
  dark: "bg-ink text-white [--edge:#050718]",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
}

export const buttonClass = (variant: keyof typeof variants = "primary") =>
  cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold",
    "shadow-[0_4px_0_var(--edge)] transition-[transform,box-shadow] duration-150",
    "hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--edge)] active:translate-y-[3px] active:shadow-[0_1px_0_var(--edge)]",
    variants[variant],
  );

export function ButtonArrow() {
  return <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />;
}

export function Button({ href, children, variant = "primary", arrow, className }: ButtonProps) {
  const external = /^(https?:|mailto:)/.test(href);
  const content = (
    <>
      {children}
      {arrow && <ButtonArrow />}
    </>
  );
  const classes = cn(buttonClass(variant), className);

  return external ? (
    <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
