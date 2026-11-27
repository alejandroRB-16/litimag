export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const color =
    normalized.includes("pendiente") || normalized.includes("revisión") || normalized.includes("bajo")
      ? "bg-amber-50 text-amber-800 ring-amber-600/20"
      : normalized.includes("vencido") || normalized.includes("inactivo") || normalized.includes("rechaz")
        ? "bg-rose-50 text-rose-700 ring-rose-600/20"
        : "bg-emerald-50 text-emerald-800 ring-emerald-600/20";

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${color}`}>
      {status}
    </span>
  );
}
