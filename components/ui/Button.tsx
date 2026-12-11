import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  /** Main action on light backgrounds. */
  primary: "border-ink bg-ink text-white shadow-button",
  /** Second action on light backgrounds. */
  line: "border-line-2 bg-white text-ink shadow-button-line hover:border-ink",
  /** Main action on dark backgrounds. */
  light: "border-white bg-white text-ink shadow-button",
  /** Second action on dark backgrounds. */
  ghost: "border-soft bg-transparent text-white hover:border-on-dark-mute",
};

const sizes = {
  md: "h-12 rounded-button px-[1.375rem] text-[0.9375rem]",
  sm: "h-10 rounded-button-sm px-4 text-sm",
};

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

/** The look of a button, for real `<button>` elements such as a form's submit. */
export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string } = {}) {
  return cn(
    "group inline-flex items-center justify-center gap-2.5 border font-semibold whitespace-nowrap tracking-[-0.01em]",
    "transition-[translate,scale,background-color,color,border-color] duration-300 ease-brand",
    "hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transition-colors motion-reduce:hover:translate-y-0",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({ href, children, variant = "primary", size = "md", arrow, className, onClick }: ButtonProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-brand group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
        />
      )}
    </>
  );

  if (/^(https?:|mailto:)/.test(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={classes} onClick={onClick} target={newTab ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
