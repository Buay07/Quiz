"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Question, Category, GameState } from "@/types/quiz";
import { quizService } from "@/services/quiz-service";
import { Setup } from "@/components/quiz/setup";
import { Quiz } from "@/components/quiz/quiz";
import { Results } from "@/components/quiz/results";
import { ErrorDisplay } from "@/components/quiz/common";
import { shuffleArray } from "@/lib/quiz-utils";
import { Loading } from "@/components/loading";

export default function Page() {
  const [gameState, setGameState] = useState<GameState>("setup");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [config, setConfig] = useState({
    amount: "10",
    categoryId: "9",
  });

  useEffect(() => {
    async function init() {
      try {
        const data = await quizService.getCategories();
        setCategories(data.trivia_categories);
      } catch (error) {
        console.error(error);
        setErrorMessage(
          "ไม่สามารถโหลดหมวดหมู่ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต"
        );
        setGameState("error");
      } finally {
        setIsCategoriesLoading(false);
      }
    }
    init();
  }, []);

  const startQuiz = useCallback(async () => {
    setGameState("loading");
    setErrorMessage("");
    try {
      const data = await quizService.getQuestions(
        config.amount,
        config.categoryId
      );

      switch (data.response_code) {
        case 0:
          setQuestions(data.results);
          setCurrentIndex(0);
          setScore(0);
          setSelectedAnswer(null);
          setIsAnswered(false);
          setUserAnswers({});
          setGameState("playing");
          break;
        case 1:
          setErrorMessage(
            "ไม่พบคำถามสำหรับหมวดหมู่นี้ หรือจำนวนที่เลือกเยอะเกินไป"
          );
          setGameState("error");
          break;
        case 5:
          setErrorMessage(
            "คุณเรียกข้อมูลบ่อยเกินไป กรุณารอ 5 วินาทีแล้วลองใหม่"
          );
          setGameState("error");
          break;
        default:
          setErrorMessage(
            "เกิดข้อผิดพลาดในการโหลดข้อมูล (Code: " + data.response_code + ")"
          );
          setGameState("error");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้"
      );
      setGameState("error");
    }
  }, [config]);

  const currentQuestion = questions[currentIndex];

  const shuffledAnswers = useMemo(() => {
    if (!currentQuestion) return [];
    return shuffleArray([
      currentQuestion.correct_answer,
      ...currentQuestion.incorrect_answers,
    ]);
  }, [currentQuestion]);

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: answer }));
    if (answer === currentQuestion.correct_answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setGameState("finished");
    }
  };

  const resetToSetup = () => {
    setGameState("setup");
    setQuestions([]);
  };

  switch (gameState) {
    case "setup":
      return (
        <Setup
          categories={categories}
          isCategoriesLoading={isCategoriesLoading}
          config={config}
          setConfig={setConfig}
          onStart={startQuiz}
        />
      );
    case "loading":
      return <Loading />;
    case "error":
      return (
        <ErrorDisplay
          message={errorMessage}
          onRetry={startQuiz}
          onHome={resetToSetup}
        />
      );
    case "playing":
      return (
        <Quiz
          currentQuestion={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={questions.length}
          shuffledAnswers={shuffledAnswers}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          onAnswerSelect={handleAnswerSelect}
          onNext={handleNext}
        />
      );
    case "finished":
      return (
        <Results
          score={score}
          totalQuestions={questions.length}
          questions={questions}
          userAnswers={userAnswers}
          onRestart={startQuiz}
          onHome={resetToSetup}
        />
      );
    default:
      return null;
  }
}
