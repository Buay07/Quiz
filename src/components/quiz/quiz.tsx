"use client";

import { ChevronRight, Trophy, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Question } from "@/types/quiz";
import { decodeHtmlEntities } from "@/lib/quiz-utils";

interface QuizProps {
  currentQuestion: Question;
  currentIndex: number;
  totalQuestions: number;
  shuffledAnswers: string[];
  selectedAnswer: string | null;
  isAnswered: boolean;
  onAnswerSelect: (answer: string) => void;
  onNext: () => void;
}

export function Quiz({
  currentQuestion,
  currentIndex,
  totalQuestions,
  shuffledAnswers,
  selectedAnswer,
  isAnswered,
  onAnswerSelect,
  onNext,
}: QuizProps) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-zinc-50 font-sans text-foreground">
      <div className="w-full max-w-2xl mb-8 space-y-5">
        <div className="flex justify-between items-end px-2">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-zinc-900 tracking-tighter flex items-center gap-2">
              QUIZ APP
            </h1>
            <p className="text-[10px] uppercase font-black tracking-[0.4em] text-zinc-400">
              Knowledge Challenge
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block mb-1.5 opacity-60">
              Progress
            </span>
            <div className="bg-zinc-900 text-white text-sm font-black px-4 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              {currentIndex + 1} / {totalQuestions}
            </div>
          </div>
        </div>
        <Progress
          value={progress}
          className="h-2.5 bg-zinc-200/50 rounded-full border border-white/50"
        />
      </div>

      <Card className="w-full max-w-2xl border-none shadow-2xl overflow-hidden bg-white rounded-3xl">
        <div className="h-2 bg-primary/10" />
        <CardHeader className="pb-8 pt-10 px-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider rounded-lg">
              {decodeHtmlEntities(currentQuestion.category)}
            </span>
            <span className="px-3 py-1 bg-zinc-100 text-zinc-500 text-[10px] font-black uppercase tracking-wider rounded-lg">
              {currentQuestion.difficulty}
            </span>
          </div>
          <CardTitle className="text-2xl md:text-4xl leading-snug font-black text-zinc-900 tracking-tight">
            {decodeHtmlEntities(currentQuestion.question)}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 pt-0 px-10">
          {shuffledAnswers.map((answer, index) => {
            const isCorrect = answer === currentQuestion.correct_answer;
            const isSelected = selectedAnswer === answer;

            let btnClass =
              "relative group flex items-center justify-start text-left h-auto p-4 text-lg md:text-xl transition-all duration-300 border-2 rounded-[1.5rem] w-full font-bold transform ";

            if (isAnswered) {
              if (isCorrect) {
                btnClass +=
                  "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-[0_10px_30px_rgba(16,185,129,0.2)] scale-[1.03] z-10";
              } else if (isSelected) {
                btnClass +=
                  "bg-rose-50 border-rose-500 text-rose-800 shadow-[0_10px_30px_rgba(244,63,94,0.15)]";
              } else {
                btnClass +=
                  "opacity-30 border-zinc-100 scale-95 grayscale-[0.8]";
              }
            } else {
              btnClass +=
                "hover:border-primary/50 hover:bg-zinc-50 border-zinc-100 text-zinc-700 active:scale-[0.97] hover:translate-y-[-4px] hover:shadow-xl shadow-sm";
            }

            return (
              <button
                key={index}
                className={btnClass}
                onClick={() => onAnswerSelect(answer)}
                disabled={isAnswered}
              >
                <div className="flex items-center gap-6 w-full">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-2xl text-lg font-black shrink-0 transition-all duration-300 shadow-sm
                    ${
                      isAnswered && isCorrect
                        ? "bg-emerald-500 text-white"
                        : isAnswered && isSelected && !isCorrect
                        ? "bg-rose-500 text-white"
                        : "bg-zinc-100 text-zinc-500 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="grow text-left leading-relaxed">
                    {decodeHtmlEntities(answer)}
                  </span>
                  {isAnswered && isCorrect && (
                    <div className="bg-emerald-100 p-1.5 rounded-full shadow-inner animate-in zoom-in-50 duration-300">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    </div>
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <div className="bg-rose-100 p-1.5 rounded-full shadow-inner animate-in zoom-in-50 duration-300">
                      <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </CardContent>
        <CardFooter className="flex justify-end border-t border-zinc-100 bg-zinc-50/50 py-10 px-10 mt-6">
          <Button
            onClick={onNext}
            disabled={!isAnswered}
            className="group px-14 h-16 text-xl font-black shadow-xl shadow-primary/20 transition-all  rounded-2xl bg-zinc-900 hover:bg-zinc-800"
          >
            {currentIndex === totalQuestions - 1 ? (
              <>
                Show Results <Trophy className="ml-3 w-6 h-6 text-yellow-500" />
              </>
            ) : (
              <>
                Next Question{" "}
                <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      <p className="mt-6 text-[11px] text-zinc-400 font-black uppercase tracking-[0.5em] opacity-40 hover:opacity-100 transition-opacity cursor-default">
        Open Trivia DB
      </p>
    </div>
  );
}
