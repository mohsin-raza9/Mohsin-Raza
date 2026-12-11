interface RiseProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/** Fades content up as the page loads. For things above the fold. */
export function Rise({ children, className, delay = 0 }: RiseProps) {
  return (
    <div data-reveal="load" className={className} style={{ "--delay": `${delay}s` } as React.CSSProperties}>
      {children}
    </div>
  );
}
