import { CheckCircle2, XCircle } from "lucide-react";

export function Toast({
  message,
  tone = "success",
}: {
  message: string;
  tone?: "success" | "error";
}) {
  if (!message) return null;
  const Icon = tone === "success" ? CheckCircle2 : XCircle;
  const colors =
    tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : "border-rose-200 bg-rose-50 text-rose-900";

  return (
    <div role="status" aria-live="polite" className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${colors}`}>
      <Icon size={18} aria-hidden="true" />
      {message}
    </div>
  );
}
