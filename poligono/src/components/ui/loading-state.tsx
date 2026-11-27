import { LoaderCircle } from "lucide-react";

export function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="inline-flex items-center gap-2 text-sm font-medium text-blue-800">
      <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
      {label}
    </div>
  );
}
