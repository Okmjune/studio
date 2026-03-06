"use server";
import { aiSuggestedTags } from "@/ai/flows/ai-suggested-tags-flow";

export async function suggestTagsAction(content: string): Promise<string[]> {
  if (!content.trim()) {
    return [];
  }
  try {
    const result = await aiSuggestedTags({ content });
    // Ensure we don't return more than 7 tags and all are lowercase without spaces
    return result.tags.slice(0, 7).map(tag => tag.toLowerCase().replace(/\s+/g, '-'));
  } catch (error) {
    console.error("Error suggesting tags:", error);
    // In case of an error, return an empty array to prevent crashing the client.
    return [];
  }
}
