"use client";

import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorDisplayProps {
  message?: string;
  onRetry: () => void;
  onHome: () => void;
}

export function ErrorDisplay({ message, onRetry, onHome }: ErrorDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-4 text-center bg-zinc-50">
      <div className="p-8 bg-white rounded-[32px] shadow-2xl border border-rose-100 max-w-sm w-full">
        <div className="bg-rose-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-10 h-10 text-rose-500" />
        </div>
        <h1 className="text-2xl font-black text-zinc-900 tracking-tight">
          เกิดข้อผิดพลาด
        </h1>
        <p className="text-zinc-500 font-bold mt-3 leading-relaxed">
          {message || "ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง"}
        </p>
      </div>
      <div className="flex gap-4">
        <Button
          size="lg"
          onClick={onRetry}
          className="rounded-xl px-8 font-black shadow-lg shadow-primary/20"
        >
          ลองใหม่
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={onHome}
          className="rounded-xl px-8 font-black border-zinc-200"
        >
          กลับไปหน้าแรก
        </Button>
      </div>
    </div>
  );
}
