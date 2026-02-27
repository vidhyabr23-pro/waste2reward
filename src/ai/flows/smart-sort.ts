'use server';
/**
 * @fileOverview This file implements a Genkit flow for identifying waste categories from photos.
 *
 * - smartSort - A function that analyzes an image of waste and provides disposal instructions.
 * - SmartSortInput - The input type for the smartSort function (image data URI).
 * - SmartSortOutput - The return type for the smartSort function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { WASTE_REWARD_POINTS } from '@/app/lib/constants';

const SmartSortInputSchema = z.object({
  photoDataUri: z.string().describe("A photo of the waste item, as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type SmartSortInput = z.infer<typeof SmartSortInputSchema>;

const SmartSortOutputSchema = z.object({
  itemName: z.string().describe('The name of the identified item.'),
  category: z.enum(['ORGANIC', 'PLASTIC', 'PAPER', 'GLASS', 'E_WASTE', 'MEDICAL']).describe('The classified waste category.'),
  instructions: z.string().describe('Brief instructions on how to properly dispose of this item.'),
  estimatedPoints: z.number().describe('The number of reward points this item is worth.'),
  rationale: z.string().describe('A brief explanation of why it was categorized this way.'),
});
export type SmartSortOutput = z.infer<typeof SmartSortOutputSchema>;

export async function smartSort(input: SmartSortInput): Promise<SmartSortOutput> {
  return smartSortFlow(input);
}

const smartSortPrompt = ai.definePrompt({
  name: 'smartSortPrompt',
  input: { schema: SmartSortInputSchema },
  output: { schema: SmartSortOutputSchema },
  prompt: `You are an expert environmental assistant. Analyze the provided image of a waste item.
Identify the item and classify it into one of the following categories: ORGANIC, PLASTIC, PAPER, GLASS, E_WASTE, or MEDICAL.

Refer to these reward values for classification:
- ORGANIC: 5 points (Food waste, leaves, etc.)
- PLASTIC: 10 points (Bottles, containers, packaging)
- PAPER: 8 points (Newspapers, cardboard)
- GLASS: 12 points (Bottles, jars)
- E_WASTE: 20 points (Batteries, electronics, cables)
- MEDICAL: 25 points (Masks, syringes, medicine strips)

Provide clear disposal instructions.

Photo: {{media url=photoDataUri}}`,
});

const smartSortFlow = ai.defineFlow(
  {
    name: 'smartSortFlow',
    inputSchema: SmartSortInputSchema,
    outputSchema: SmartSortOutputSchema,
  },
  async (input) => {
    const { output } = await smartSortPrompt(input);
    return output!;
  }
);
