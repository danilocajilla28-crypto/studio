'use server';

/**
 * @fileOverview Implements an adaptive learning path flow that personalizes the e-module content based on student performance.
 *
 * - adaptiveLearningPath - A function that generates a customized learning path.
 * - AdaptiveLearningPathInput - The input type for the adaptiveLearningPath function.
 * - AdaptiveLearningPathOutput - The return type for the adaptiveLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveLearningPathInputSchema = z.object({
  studentId: z.string().describe('Unique identifier for the student.'),
  currentSlide: z.number().describe('The current slide number the student is on.'),
  performanceData: z
    .string()
    .describe(
      'A data, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type AdaptiveLearningPathInput = z.infer<typeof AdaptiveLearningPathInputSchema>;

const AdaptiveLearningPathOutputSchema = z.object({
  nextSlideRecommendation: z
    .number()
    .describe('The slide number the student should navigate to next.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why this slide was recommended, based on the student performance data.'
    ),
});
export type AdaptiveLearningPathOutput = z.infer<typeof AdaptiveLearningPathOutputSchema>;

export async function adaptiveLearningPath(
  input: AdaptiveLearningPathInput
): Promise<AdaptiveLearningPathOutput> {
  return adaptiveLearningPathFlow(input);
}

const adaptiveLearningPathPrompt = ai.definePrompt({
  name: 'adaptiveLearningPathPrompt',
  input: {schema: AdaptiveLearningPathInputSchema},
  output: {schema: AdaptiveLearningPathOutputSchema},
  prompt: `You are an AI learning path optimizer for an e-module about Newton\'s Laws of Motion.

You will receive student performance data and the current slide number. Based on this information, you will recommend the next slide the student should visit to optimize their learning.

Consider the student\'s strengths and weaknesses when making your recommendation. If the student is struggling with a particular concept, recommend a slide that provides more information or practice on that concept.

Student ID: {{{studentId}}}
Current Slide: {{{currentSlide}}}
Performance Data: {{performanceData}}

Based on the student\'s performance, should they proceed sequentially, or revisit a prior slide? Or skip ahead?

Reasoning:

Next Slide Recommendation:`, // Keep this on one line
});

const adaptiveLearningPathFlow = ai.defineFlow(
  {
    name: 'adaptiveLearningPathFlow',
    inputSchema: AdaptiveLearningPathInputSchema,
    outputSchema: AdaptiveLearningPathOutputSchema,
  },
  async input => {
    const {output} = await adaptiveLearningPathPrompt(input);
    return output!;
  }
);
