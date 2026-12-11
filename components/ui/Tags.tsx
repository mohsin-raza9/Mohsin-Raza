export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-ink/20 bg-paper px-3 py-1 text-xs font-medium text-ink">
          {item}
        </li>
      ))}
    </ul>
  );
}
