'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating AI-powered recommendations
 * for optimizing waste collection schedules and routes.
 *
 * - optimizeWasteCollection - A function that generates recommendations based on waste forecasts.
 * - WasteCollectionOptimizationInput - The input type for the optimizeWasteCollection function.
 * - WasteCollectionOptimizationOutput - The return type for the optimizeWasteCollection function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const WasteCollectionOptimizationInputSchema = z.object({
  areaName: z.string().describe('The name of the urban area for which to generate recommendations.'),
  currentCleanlinessStatus: z.enum(['Red', 'Yellow', 'Green']).describe('The current cleanliness status of the area (Red: Worst, Yellow: Medium, Green: Clean).'),
  forecastedWasteAccumulation: z.string().describe('A detailed summary of forecasted waste accumulation trends for the area.'),
  currentCollectionSchedule: z.string().optional().describe('The current waste collection schedule for the area, if available.'),
  currentRouteInformation: z.string().optional().describe('Information about current waste collection routes and their efficiency, if available.'),
});
export type WasteCollectionOptimizationInput = z.infer<typeof WasteCollectionOptimizationInputSchema>;

// Output Schema
const WasteCollectionOptimizationOutputSchema = z.object({
  optimizedScheduleRecommendations: z.array(z.string()).describe('A list of actionable recommendations for optimizing waste collection schedules.'),
  routeOptimizationRecommendations: z.array(z.string()).describe('A list of actionable recommendations for optimizing waste collection routes.'),
  rationale: z.string().describe('A brief explanation of the rationale behind the generated recommendations.'),
});
export type WasteCollectionOptimizationOutput = z.infer<typeof WasteCollectionOptimizationOutputSchema>;

// Wrapper function
export async function optimizeWasteCollection(input: WasteCollectionOptimizationInput): Promise<WasteCollectionOptimizationOutput> {
  return wasteCollectionOptimizationFlow(input);
}

// Define the prompt
const wasteCollectionOptimizationPrompt = ai.definePrompt({
  name: 'wasteCollectionOptimizationPrompt',
  input: { schema: WasteCollectionOptimizationInputSchema },
  output: { schema: WasteCollectionOptimizationOutputSchema },
  prompt: `You are an expert urban waste management consultant. Your goal is to provide actionable recommendations for optimizing waste collection schedules and routes for the specified urban area, based on the provided data.

Area Name: {{{areaName}}}
Current Cleanliness Status: {{{currentCleanlinessStatus}}}
Forecasted Waste Accumulation: {{{forecastedWasteAccumulation}}}
{{#if currentCollectionSchedule}}
Current Collection Schedule: {{{currentCollectionSchedule}}}
{{/if}}
{{#if currentRouteInformation}}
Current Route Information: {{{currentRouteInformation}}}
{{/if}}

Based on the information above, provide:
1. A list of actionable recommendations to optimize waste collection schedules.
2. A list of actionable recommendations to optimize waste collection routes.
3. A brief explanation of the rationale behind these recommendations.

Ensure your recommendations are practical and directly address the forecasted accumulation trends and current status.`,
});

// Define the flow
const wasteCollectionOptimizationFlow = ai.defineFlow(
  {
    name: 'wasteCollectionOptimizationFlow',
    inputSchema: WasteCollectionOptimizationInputSchema,
    outputSchema: WasteCollectionOptimizationOutputSchema,
  },
  async (input) => {
    const { output } = await wasteCollectionOptimizationPrompt(input);
    return output!;
  }
);
