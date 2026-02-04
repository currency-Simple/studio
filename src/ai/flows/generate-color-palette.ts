'use server';

/**
 * @fileOverview Color palette generation flow using AI based on a text prompt.
 *
 * - generateColorPalette - A function that generates a color palette based on a text prompt.
 * - GenerateColorPaletteInput - The input type for the generateColorPalette function.
 * - GenerateColorPaletteOutput - The return type for the generateColorPalette function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateColorPaletteInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired color palette.'),
});
export type GenerateColorPaletteInput = z.infer<typeof GenerateColorPaletteInputSchema>;

const GenerateColorPaletteOutputSchema = z.object({
  colors: z.array(z.string().regex(/^#([0-9A-Fa-f]{3}){1,2}$/)).describe('An array of color hex codes.'),
});
export type GenerateColorPaletteOutput = z.infer<typeof GenerateColorPaletteOutputSchema>;

export async function generateColorPalette(input: GenerateColorPaletteInput): Promise<GenerateColorPaletteOutput> {
  return generateColorPaletteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateColorPalettePrompt',
  input: {schema: GenerateColorPaletteInputSchema},
  output: {schema: GenerateColorPaletteOutputSchema},
  prompt: `You are a color palette generator. Generate a color palette based on the following prompt. Return the colors as hex codes.

Prompt: {{{prompt}}}

Return a JSON array of hex color codes.  For example: ["#FFFFFF", "#000000", "#FF0000"]
Do not return any explanation, only the array.
`,
});

const generateColorPaletteFlow = ai.defineFlow(
  {
    name: 'generateColorPaletteFlow',
    inputSchema: GenerateColorPaletteInputSchema,
    outputSchema: GenerateColorPaletteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
