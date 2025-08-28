'use server';

/**
 * @fileOverview AI-powered feature description generator for Zebrold OS.
 *
 * - generateFeatureDescriptions - A function that generates descriptions for Zebrold OS AI features.
 * - GenerateFeatureDescriptionsInput - The input type for the generateFeatureDescriptions function.
 * - GenerateFeatureDescriptionsOutput - The return type for the generateFeatureDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFeatureDescriptionsInputSchema = z.object({
  featureName: z.string().describe('The name of the AI-powered feature.'),
  featureDescription: z.string().describe('A detailed description of the AI-powered feature.'),
});
export type GenerateFeatureDescriptionsInput = z.infer<typeof GenerateFeatureDescriptionsInputSchema>;

const GenerateFeatureDescriptionsOutputSchema = z.object({
  conciseDescription: z.string().describe('A concise and engaging description of the AI-powered feature.'),
});
export type GenerateFeatureDescriptionsOutput = z.infer<typeof GenerateFeatureDescriptionsOutputSchema>;

export async function generateFeatureDescriptions(input: GenerateFeatureDescriptionsInput): Promise<GenerateFeatureDescriptionsOutput> {
  return generateFeatureDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFeatureDescriptionsPrompt',
  input: {schema: GenerateFeatureDescriptionsInputSchema},
  output: {schema: GenerateFeatureDescriptionsOutputSchema},
  prompt: `You are an AI assistant that specializes in creating concise and engaging descriptions for AI-powered features of Zebrold OS.

  Given the following feature name and detailed description, generate a concise description that highlights the value proposition of the feature to the user.

  Feature Name: {{{featureName}}}
  Detailed Description: {{{featureDescription}}}

  Concise Description:`, // The response should contain ONLY the concise description, and nothing else.
});

const generateFeatureDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateFeatureDescriptionsFlow',
    inputSchema: GenerateFeatureDescriptionsInputSchema,
    outputSchema: GenerateFeatureDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
