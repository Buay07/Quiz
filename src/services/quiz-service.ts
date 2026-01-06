import { CategoryResponse, QuizResponse } from "@/types/quiz";

const BASE_URL = "https://opentdb.com";

export const quizService = {
  async getCategories(): Promise<CategoryResponse> {
    const response = await fetch(`${BASE_URL}/api_category.php`);
    if (!response.ok) throw new Error("Failed to fetch categories");
    return response.json();
  },

  async getQuestions(amount: string, categoryId: string): Promise<QuizResponse> {
    const url = `${BASE_URL}/api.php?amount=${amount}&category=${categoryId}&type=multiple`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("Request timed out");
      }
      throw error;
    }
  },
};
