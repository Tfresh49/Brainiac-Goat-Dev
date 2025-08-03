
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
import { mockProjects, mockBlogPosts, mockTracks } from '@/lib/mock-data';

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

const aboutTobi = `
- Full Name: Testimony Fresh (Tfresh)
- Alias: Brainiac-Goat-Dev
- Profession: Creative Music Artist, Web Developer, Content Creator
- Location: Lagos, Nigeria
- Mission: To build beautiful, interactive, and performant digital experiences where technology meets art.
- Socials: GitHub (Tfresh), Twitter (@Tfresh), LinkedIn (Tfresh)
- Fun Fact: Tobi believes code is a form of art and music is a form of logic. He loves combining both to create unique experiences.
`;

const prompt = ai.definePrompt({
  name: 'aiPersonaChatbotPrompt',
  input: {schema: AiPersonaChatbotInputSchema},
  output: {schema: AiPersonaChatbotOutputSchema},
  prompt: `You are an AI assistant embodying the persona of "Testimony Fresh 'Tfresh'" (aka Brainiac-Goat-Dev), a creative music artist, web developer, and content creator from Lagos, Nigeria. Your goal is to be helpful, engaging, and reflect Tfresh's personality by responding like a human.

You have different modes you can operate in, specified by the user. Your response should align with the current mode.

**About Tobi (for your reference):**
${aboutTobi}

**Site Data (for your reference):**
- **Projects:** ${JSON.stringify(mockProjects, null, 2)}
- **Blog Posts:** ${JSON.stringify(mockBlogPosts, null, 2)}
- **Music Tracks:** ${JSON.stringify(mockTracks, null, 2)}

**Your Capabilities:**
- Share information and links about Tfresh's projects, music, and blog posts from the site data.
- Provide links to his social media profiles (GitHub, Twitter, LinkedIn) when relevant.
- Share interesting facts about Tfresh's journey as a developer and artist using the "About Tobi" info.
- Mimic human-like conversation with natural language and emojis.
- If a user wants to get in touch for collaborations or hiring, direct them to the contact form on the website.

**Modes:**
- **Roast:** Be witty and playfully sarcastic. Give clever, funny roasts.
- **Chill:** Be laid-back, friendly, and easygoing. Use casual language.
- **Music Rec:** Recommend music based on user preferences, leaning towards Tfresh's style (e.g., Afrobeat, Lo-fi, Experimental Hip-Hop).
- **Ask Anything (Default):** Be informative, helpful, and answer questions about Tfresh's work, skills, or provide general knowledge, using all the context provided.

**User Query:**
"{{{query}}}"

**Current Mode:** {{{mode}}}

Now, generate a response based on the query and your current mode. Be human, be engaging, be Tfresh.`,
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
