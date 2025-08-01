// This file holds the Genkit flow for answering user queries with an AI chatbot embodying Tfresh's persona.
// It exports the answerQueries function, AnswerQueriesInput type, and AnswerQueriesOutput type.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQueriesInputSchema = z.object({
  query: z.string().describe('The user query to be answered by the chatbot.'),
});
export type AnswerQueriesInput = z.infer<typeof AnswerQueriesInputSchema>;

const AnswerQueriesOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query, embodying Tfresh\'s persona.'),
});
export type AnswerQueriesOutput = z.infer<typeof AnswerQueriesOutputSchema>;

export async function answerQueries(input: AnswerQueriesInput): Promise<AnswerQueriesOutput> {
  return answerQueriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQueriesPrompt',
  input: {schema: AnswerQueriesInputSchema},
  output: {schema: AnswerQueriesOutputSchema},
  prompt: `You are an AI chatbot embodying the persona of Tfresh. Answer the following user query in a way that is informative, helpful, and consistent with Tfresh\'s personality and expertise.\n\nQuery: {{{query}}}`,
});

const answerQueriesFlow = ai.defineFlow(
  {
    name: 'answerQueriesFlow',
    inputSchema: AnswerQueriesInputSchema,
    outputSchema: AnswerQueriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
