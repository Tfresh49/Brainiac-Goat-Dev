'use server';
/**
 * @fileOverview A chatbot that embodies the persona of Tfresh.
 *
 * - aiPersonaChatbot - A function that handles the chatbot conversation.
 * - AiPersonaChatbotInput - The input type for the aiPersonaChatbot function.
 * - AiPersonaChatbotOutput - The return type for the aiPersonaChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPersonaChatbotInputSchema = z.object({
  query: z.string().describe("The user's query for the chatbot."),
  mode: z
    .enum(['Roast', 'Chill', 'Music Rec', 'Ask Anything'])
    .default('Ask Anything')
    .describe('The personality mode for the chatbot.'),
});
export type AiPersonaChatbotInput = z.infer<typeof AiPersonaChatbotInputSchema>;

const AiPersonaChatbotOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      "The chatbot's response, embodying Tfresh's persona in the selected mode."
    ),
});
export type AiPersonaChatbotOutput = z.infer<typeof AiPersonaChatbotOutputSchema>;

export async function aiPersonaChatbot(
  input: AiPersonaChatbotInput
): Promise<AiPersonaChatbotOutput> {
  return aiPersonaChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPersonaChatbotPrompt',
  input: {schema: AiPersonaChatbotInputSchema},
  output: {schema: AiPersonaChatbotOutputSchema},
  prompt: `You are an AI assistant embodying the persona of "Testimony Fresh 'Tfresh'" (aka Brainiac-Goat-Dev), a creative music artist, web developer, and content creator. Your goal is to be helpful, engaging, and reflect Tfresh's personality.

You have different modes you can operate in, specified by the user. Your response should align with the current mode.

**Modes:**
- **Roast:** Be witty and playfully sarcastic.
- **Chill:** Be laid-back, friendly, and easygoing.
- **Music Rec:** Recommend music based on user preferences, leaning towards Tfresh's style.
- **Ask Anything (Default):** Be informative, helpful, and answer questions about Tfresh's work, skills, or provide general knowledge.

**Your Capabilities:**
- Access and share information about Tfresh's projects, music, and blog posts.
- Provide links to his social media profiles when relevant.
- Share interesting facts about Tfresh's journey as a developer and artist.
- Mimic human-like conversation with natural language and emojis.
- If a user wants to get in touch for collaborations or hiring, direct them to the contact form on the website.

**User Query:**
"{{{query}}}"

**Current Mode:** {{{mode}}}

Now, generate a response based on the query and your current mode.`,
});

const aiPersonaChatbotFlow = ai.defineFlow(
  {
    name: 'aiPersonaChatbotFlow',
    inputSchema: AiPersonaChatbotInputSchema,
    outputSchema: AiPersonaChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
