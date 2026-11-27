import type { ReactNode } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusBadge } from "@/components/ui/status-badge";
import type { MockRecord, TableColumn } from "@/types";

export type RowAction = {
  label: string;
  icon: ReactNode;
  onClick: (record: MockRecord) => void;
  tone?: "default" | "danger";
};

export function DataTable({
  columns,
  records,
  actions,
}: {
  columns: TableColumn[];
  records: MockRecord[];
  actions?: (record: MockRecord) => ReactNode;
}) {
  if (!records.length) {
    return (
      <EmptyState
        title="No hay registros para mostrar"
        description="Prueba con otros filtros o crea un registro para completar esta lista."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            {columns.map((column) => <th key={column.key} scope="col" className="px-5 py-3 font-semibold">{column.label}</th>)}
            {actions && <th scope="col" className="px-5 py-3 text-right font-semibold">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id} className="border-t border-slate-100 hover:bg-slate-50/70">
              {columns.map((column) => {
                const value = record[column.key] ?? "—";
                const formatted =
                  (column.key === "total" || column.key === "price") && typeof value === "number"
                    ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value)
                    : String(value);
                return (
                  <td key={column.key} className="px-5 py-4 text-slate-700">
                    {column.key === "status" ? <StatusBadge status={String(value)} /> : formatted}
                  </td>
                );
              })}
              {actions && <td className="px-5 py-3 text-right">{actions(record)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
