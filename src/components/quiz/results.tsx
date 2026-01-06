"use client";

import { Trophy, RefreshCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Question } from "@/types/quiz";
import { decodeHtmlEntities } from "@/lib/quiz-utils";

interface ResultsProps {
  score: number;
  totalQuestions: number;
  questions: Question[];
  userAnswers: Record<number, string>;
  onRestart: () => void;
  onHome: () => void;
}

export function Results({
  score,
  totalQuestions,
  questions,
  userAnswers,
  onRestart,
  onHome,
}: ResultsProps) {
  const percentage = (score / totalQuestions) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-zinc-50 font-sans">
      <Card className="w-full max-w-2xl border-none shadow-2xl bg-white overflow-hidden flex flex-col max-h-[90vh]">
        <div className="h-2 bg-primary/10" />
        <CardHeader className="text-center pt-8 pb-4 shrink-0 px-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-yellow-100/50 rounded-2xl">
              <Trophy className="w-12 h-12 text-yellow-600 drop-shadow-sm" />
            </div>
          </div>
          <CardTitle className="text-3xl font-black text-zinc-900 tracking-tight">
            จบการทดสอบ!
          </CardTitle>
          <CardDescription className="text-lg font-bold text-zinc-500">
            สรุปคะแนนของคุณ
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-0 px-8 flex-1 overflow-hidden flex flex-col min-h-0">
          <div className="flex flex-col items-center gap-2 mb-2 shrink-0">
            <div className="flex items-baseline">
              <span className="text-7xl font-black text-primary tracking-tighter">
                {score}
              </span>
              <span className="text-2xl text-zinc-300 font-black ml-1">
                / {totalQuestions}
              </span>
            </div>
            <p className="font-black text-zinc-700 text-lg">
              {percentage >= 80
                ? "สุดยอดไปเลย! เฉียบคมมาก"
                : percentage >= 50
                ? "ทำได้ดี! เก่งมากครับ"
                : "สู้ๆ ครับ ลองใหม่อีกครั้ง"}
            </p>
            <Progress
              value={percentage}
              className="h-3 w-48 bg-zinc-100 rounded-full"
            />
          </div>

          <div className="flex-1 flex flex-col overflow-hidden min-h-0">
            <h3 className="text-sm font-black text-zinc-800 uppercase tracking-[0.2em] flex items-center gap-2 mb-4 shrink-0">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              Review Answers
            </h3>
            <ScrollArea className="flex-1 -mr-4 pr-4 overflow-y-auto">
              <div className="space-y-3 pb-6">
                {questions.map((q, idx) => {
                  const userAns = userAnswers[idx];
                  const isCorrect = userAns === q.correct_answer;
                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-2xl border-2 transition-all ${
                        isCorrect
                          ? "bg-emerald-50/50 border-emerald-100"
                          : "bg-rose-50/50 border-rose-100"
                      }`}
                    >
                      <div className="flex gap-4">
                        <span
                          className={`flex items-center justify-center w-8 h-8 rounded-lg text-xs font-black shrink-0 ${
                            isCorrect
                              ? "bg-emerald-500 text-white"
                              : "bg-rose-500 text-white"
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div className="space-y-2.5">
                          <p className="text-sm font-bold text-zinc-800 leading-snug">
                            {decodeHtmlEntities(q.question)}
                          </p>
                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-black text-zinc-400 uppercase tracking-widest min-w-[60px]">
                                Your Ans:
                              </span>
                              <span
                                className={`font-bold ${
                                  isCorrect
                                    ? "text-emerald-600"
                                    : "text-rose-600"
                                }`}
                              >
                                {decodeHtmlEntities(userAns || "Skipped")}
                              </span>
                            </div>
                            {!isCorrect && (
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-black text-zinc-400 uppercase tracking-widest min-w-[60px]">
                                  Correct:
                                </span>
                                <span className="font-bold text-emerald-600">
                                  {decodeHtmlEntities(q.correct_answer)}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 py-6 px-8 bg-zinc-50/50 border-t border-zinc-100 shrink-0">
          <div className="grid grid-cols-2 gap-4 w-full">
            <Button
              onClick={onRestart}
              className="gap-2 h-14 text-base font-black shadow-lg shadow-primary/10 transition-all hover:-translate-y-px active:scale-[0.98] rounded-xl"
            >
              <RefreshCcw className="w-5 h-5" /> เล่นอีกครั้ง
            </Button>
            <Button
              variant="outline"
              onClick={onHome}
              className="gap-2 h-14 text-base font-black text-zinc-600 border-zinc-200 hover:bg-zinc-50 rounded-xl bg-white"
            >
              <Home className="w-5 h-5" /> กลับหน้าแรก
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
