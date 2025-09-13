'use server';

/**
 * @fileOverview Movie synopsis generation AI agent.
 *
 * - generateSynopsis - A function that generates a movie synopsis from a prompt.
 * - GenerateSynopsisInput - The input type for the generateSynopsis function.
 * - GenerateSynopsisOutput - The return type for the generateSynopsis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSynopsisInputSchema = z.object({
  prompt: z.string().describe('The prompt to generate the movie synopsis from.'),
});
export type GenerateSynopsisInput = z.infer<typeof GenerateSynopsisInputSchema>;

const GenerateSynopsisOutputSchema = z.object({
  synopsis: z.string().describe('The generated movie synopsis.'),
});
export type GenerateSynopsisOutput = z.infer<typeof GenerateSynopsisOutputSchema>;

export async function generateSynopsis(input: GenerateSynopsisInput): Promise<GenerateSynopsisOutput> {
  return generateSynopsisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSynopsisPrompt',
  input: {schema: GenerateSynopsisInputSchema},
  output: {schema: GenerateSynopsisOutputSchema},
  prompt: `You are a movie expert. Please generate a short movie synopsis from the following prompt: {{{prompt}}}`,
});

const generateSynopsisFlow = ai.defineFlow(
  {
    name: 'generateSynopsisFlow',
    inputSchema: GenerateSynopsisInputSchema,
    outputSchema: GenerateSynopsisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
