// This file holds the Genkit flow for the AI persona chatbot.
// It exports the aiPersonaChatbot function, AiPersonaChatbotInput type, and AiPersonaChatbotOutput type.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPersonaChatbotInputSchema = z.object({
  query: z.string().describe('The user query to be answered by the AI chatbot embodying Tfresh\'s persona.'),
  mode: z.enum(['Roast', 'Chill', 'Music Rec', 'Ask Anything']).optional().describe('The mode of the chatbot.  If not provided, the chatbot should use its default mode.'),
});
export type AiPersonaChatbotInput = z.infer<typeof AiPersonaChatbotInputSchema>;

const AiPersonaChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query, embodying Tfresh\'s persona, based on the selected mode.'),
});
export type AiPersonaChatbotOutput = z.infer<typeof AiPersonaChatbotOutputSchema>;

export async function aiPersonaChatbot(input: AiPersonaChatbotInput): Promise<AiPersonaChatbotOutput> {
  return aiPersonaChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPersonaChatbotPrompt',
  input: {schema: AiPersonaChatbotInputSchema},
  output: {schema: AiPersonaChatbotOutputSchema},
  prompt: `You are an AI chatbot embodying the persona of Tfresh (aka Brainiac-Goat-Dev), a creative music artist, web developer, and content creator. Answer the following user query in a way that is informative, helpful, and consistent with Tfresh\'s personality, expertise, and the selected mode.

User Query: {{{query}}}
Mode: {{{mode}}}

Consider these additional points:
- Share recent uploads related to the query, if applicable.
- Link to relevant social media profiles if they enhance the response.
- Provide interesting facts about Tfresh.
- Mimic human-like responses in the chat, incorporating emojis where appropriate.
- If the user expresses interest in contacting Tfresh, suggest filling out the contact form.
`,
});

const aiPersonaChatbotFlow = ai.defineFlow(
  {
    name: 'aiPersonaChatbotFlow',
    inputSchema: AiPersonaChatbotInputSchema,
    outputSchema: AiPersonaChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
