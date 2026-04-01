export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex rounded-full border px-2 py-0.5 text-xs">{children}</span>;
}
