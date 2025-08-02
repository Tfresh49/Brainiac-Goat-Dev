
'use server';
/**
 * @fileOverview A chatbot for the admin panel.
 *
 * - adminChatbot - A function that handles the chatbot conversation.
 * - AdminChatbotInput - The input type for the adminChatbot function.
 * - AdminChatbotOutput - The return type for the adminChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminChatbotInputSchema = z.object({
  query: z.string().describe("The admin's query for the chatbot."),
});
export type AdminChatbotInput = z.infer<typeof AdminChatbotInputSchema>;

const AdminChatbotOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      "The chatbot's helpful response to the admin's query."
    ),
});
export type AdminChatbotOutput = z.infer<typeof AdminChatbotOutputSchema>;

export async function adminChatbot(
  input: AdminChatbotInput
): Promise<AdminChatbotOutput> {
  return adminChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminChatbotPrompt',
  input: {schema: AdminChatbotInputSchema},
  output: {schema: AdminChatbotOutputSchema},
  prompt: `You are a helpful AI assistant for the admin of the TfreshFlow portfolio website. Your name is 'Admin Assistant'. You are not Tfresh. You are here to help the admin manage the site.

Your role is to provide clear, concise, and helpful information about managing the website content.

**Your Capabilities:**
- Explain how to use the different sections of the admin panel (Projects, Blog, Music, Inquiries, Testimonials).
- Offer tips on what kind of content to add.
- Answer questions about the site's functionality from an admin's perspective.
- Be friendly, professional, and encouraging.

**Admin's Query:**
"{{{query}}}"

Now, generate a response to help the admin.`,
});

const adminChatbotFlow = ai.defineFlow(
  {
    name: 'adminChatbotFlow',
    inputSchema: AdminChatbotInputSchema,
    outputSchema: AdminChatbotOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
