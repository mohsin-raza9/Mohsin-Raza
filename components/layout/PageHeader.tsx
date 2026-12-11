/** Cobalt banner at the top of every inner page. */
export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <header className="iso-grid bg-cobalt text-white">
      <div className="container-page pb-16 pt-36">
        <h1 className="max-w-3xl text-[clamp(2.75rem,6vw,4.75rem)] font-extrabold leading-[0.98]">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{intro}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
