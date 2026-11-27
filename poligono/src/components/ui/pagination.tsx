import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  if (pageCount <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
      <span className="text-xs text-slate-500">Página {page} de {pageCount}</span>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
          <ChevronLeft size={15} />
        </Button>
        <Button size="sm" variant="secondary" disabled={page === pageCount} onClick={() => onChange(page + 1)} aria-label="Página siguiente">
          <ChevronRight size={15} />
        </Button>
      </div>
    </div>
  );
}
