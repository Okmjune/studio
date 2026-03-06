'use server';
/**
 * @fileOverview An AI agent that suggests relevant tags for note content.
 *
 * - aiSuggestedTags - A function that handles the tag suggestion process.
 * - AiSuggestedTagsInput - The input type for the aiSuggestedTags function.
 * - AiSuggestedTagsOutput - The return type for the aiSuggestedTags function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiSuggestedTagsInputSchema = z.object({
  content: z.string().describe('The content of the note for which to suggest tags.'),
});
export type AiSuggestedTagsInput = z.infer<typeof AiSuggestedTagsInputSchema>;

const AiSuggestedTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('A list of suggested tags based on the note content.'),
});
export type AiSuggestedTagsOutput = z.infer<typeof AiSuggestedTagsOutputSchema>;

export async function aiSuggestedTags(input: AiSuggestedTagsInput): Promise<AiSuggestedTagsOutput> {
  return aiSuggestedTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSuggestedTagsPrompt',
  input: { schema: AiSuggestedTagsInputSchema },
  output: { schema: AiSuggestedTagsOutputSchema },
  prompt: `You are an AI assistant specialized in organizing information. Your task is to analyze the provided note content and suggest relevant, concise tags (keywords or short phrases) that summarize the main topics and themes.

Rules:
- Suggest between 3 to 7 tags.
- Tags should be lowercase and single words or hyphenated phrases (e.g., "project-management", "brainstorming").
- Avoid generic tags like "note" or "idea" unless specifically relevant.
- Focus on the core subjects and concepts discussed in the content.

Note Content: {{{content}}}`,
});

const aiSuggestedTagsFlow = ai.defineFlow(
  {
    name: 'aiSuggestedTagsFlow',
    inputSchema: AiSuggestedTagsInputSchema,
    outputSchema: AiSuggestedTagsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
