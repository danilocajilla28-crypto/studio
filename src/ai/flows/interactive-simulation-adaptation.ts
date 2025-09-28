'use server';

/**
 * @fileOverview An AI agent that adapts interactive simulations based on user input to ensure realistic physics.
 *
 * - adaptSimulation - A function that adjusts simulation variables based on user manipulation.
 * - AdaptSimulationInput - The input type for the adaptSimulation function.
 * - AdaptSimulationOutput - The return type for the adaptSimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptSimulationInputSchema = z.object({
  law: z.enum([
    'NewtonFirstLaw',
    'NewtonSecondLaw',
    'NewtonThirdLaw',
  ]).describe('The specific law of physics the simulation is demonstrating.'),
  variableName: z.string().describe('The name of the variable being manipulated.'),
  variableValue: z.number().describe('The new value of the variable.'),
  otherVariables: z.record(z.number()).describe('Other relevant variables and their current values in the simulation.'),
  units: z.string().describe('The unit of measurement of the manipulated variable'),
});

export type AdaptSimulationInput = z.infer<typeof AdaptSimulationInputSchema>;

const AdaptSimulationOutputSchema = z.object({
  adjustedVariables: z.record(z.number()).describe('A map of variable names to their adjusted values to maintain realistic physics.'),
  explanation: z.string().describe('An explanation of the adjustments made and why they were necessary.'),
});

export type AdaptSimulationOutput = z.infer<typeof AdaptSimulationOutputSchema>;

export async function adaptSimulation(input: AdaptSimulationInput): Promise<AdaptSimulationOutput> {
  return adaptSimulationFlow(input);
}

const adaptSimulationPrompt = ai.definePrompt({
  name: 'adaptSimulationPrompt',
  input: {schema: AdaptSimulationInputSchema},
  output: {schema: AdaptSimulationOutputSchema},
  prompt: `You are a physics expert tasked with ensuring an interactive simulation remains realistic when a user manipulates a variable.

You are given the following information about the simulation:

Law being demonstrated: {{{law}}}
Variable being manipulated: {{{variableName}}}
Current value of manipulated variable: {{{variableValue}}} {{units}}
Other variables and their values: {{{JSON.stringify otherVariables}}}

Based on the change to {{{variableName}}}, determine if any other variables need to be adjusted to maintain the integrity of the simulation and adherence to the laws of physics.

Return a JSON object with the adjusted variables and an explanation of why the adjustments were necessary. Be concise.

Example:
{
  "adjustedVariables": {
    "acceleration": 2.0
  },
  "explanation": "To maintain F=ma, acceleration must increase proportionally when force is increased and mass is constant."
}
`,
});

const adaptSimulationFlow = ai.defineFlow(
  {
    name: 'adaptSimulationFlow',
    inputSchema: AdaptSimulationInputSchema,
    outputSchema: AdaptSimulationOutputSchema,
  },
  async input => {
    const {output} = await adaptSimulationPrompt(input);
    return output!;
  }
);
