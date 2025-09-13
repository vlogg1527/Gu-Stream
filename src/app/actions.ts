"use server";

import { recommendSimilarMovies } from "@/ai/flows/recommend-similar-movies";

export async function getMovieRecommendations(movieTitles: string[]) {
  try {
    const result = await recommendSimilarMovies({ movieTitles });
    return { success: true, data: result.recommendedMovies };
  } catch (error) {
    console.error("Error getting movie recommendations:", error);
    return { success: false, error: "Failed to get recommendations." };
  }
}
