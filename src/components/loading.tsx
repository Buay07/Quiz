import { Loader2 } from "lucide-react";

export function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-zinc-50">
      <div className="p-4 bg-white rounded-3xl shadow-xl">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
      <p className="text-zinc-500 animate-pulse font-bold text-lg tracking-tight">
        กำลังเตรียมคำถาม...
      </p>
    </div>
  );
}
