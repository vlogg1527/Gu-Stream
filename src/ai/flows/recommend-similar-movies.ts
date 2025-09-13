'use server';

/**
 * @fileOverview AI flow to recommend movies similar to those the user has enjoyed.
 *
 * - recommendSimilarMovies - Function to get movie recommendations.
 * - RecommendSimilarMoviesInput - Input type for the function.
 * - RecommendSimilarMoviesOutput - Output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSimilarMoviesInputSchema = z.object({
  movieTitles: z
    .array(z.string())
    .describe('An array of movie titles the user has enjoyed in the past.'),
});
export type RecommendSimilarMoviesInput = z.infer<
  typeof RecommendSimilarMoviesInputSchema
>;

const RecommendSimilarMoviesOutputSchema = z.object({
  recommendedMovies: z
    .array(z.string())
    .describe('An array of recommended movie titles.'),
});
export type RecommendSimilarMoviesOutput = z.infer<
  typeof RecommendSimilarMoviesOutputSchema
>;

export async function recommendSimilarMovies(
  input: RecommendSimilarMoviesInput
): Promise<RecommendSimilarMoviesOutput> {
  return recommendSimilarMoviesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendSimilarMoviesPrompt',
  input: {schema: RecommendSimilarMoviesInputSchema},
  output: {schema: RecommendSimilarMoviesOutputSchema},
  prompt: `Based on the movies the user has enjoyed in the past, recommend some new movies that they might like.

  The user has enjoyed the following movies:
  {{#each movieTitles}}
  - {{{this}}}
  {{/each}}

  Please provide a list of movie titles that are similar to these movies.
  The movie titles should be comma separated.
  Make sure there are no duplicates from the input movies.
  Make sure there are no movies that the user would dislike.
  The movie recommendations should be good movies with a good rating.
  `,
});

const recommendSimilarMoviesFlow = ai.defineFlow(
  {
    name: 'recommendSimilarMoviesFlow',
    inputSchema: RecommendSimilarMoviesInputSchema,
    outputSchema: RecommendSimilarMoviesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
