'use server';

import {
  generateFeatureDescriptions,
  type GenerateFeatureDescriptionsInput,
} from '@/ai/flows/generate-feature-descriptions';

export async function generateDescriptionAction(input: GenerateFeatureDescriptionsInput) {
  try {
    const result = await generateFeatureDescriptions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: errorMessage };
  }
}
