'use client';

import React, { useState, useCallback } from 'react';
import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Beaker, FlaskConical, Play } from 'lucide-react';
import { adaptSimulation } from '@/ai/flows/interactive-simulation-adaptation';
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from '@/components/ui/skeleton';

const Slide13 = () => {
    const [simState, setSimState] = useState({ mass: 10, force: 50, acceleration: 5 });
    const [explanation, setExplanation] = useState("Adjust the sliders to see how force, mass, and acceleration are related. The AI will ensure the simulation adheres to F=ma.");
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleSimulationChange = useCallback(async (variableName: 'mass' | 'force', value: number) => {
        setLoading(true);
        const otherVariables: Record<string, number> = {};
        if (variableName === 'mass') {
            otherVariables.force = simState.force;
        } else {
            otherVariables.mass = simState.mass;
        }

        try {
            const result = await adaptSimulation({
                law: 'NewtonSecondLaw',
                variableName,
                variableValue: value,
                otherVariables,
                units: variableName === 'mass' ? 'kg' : 'N'
            });

            setSimState(prevState => ({
                ...prevState,
                [variableName]: value,
                ...result.adjustedVariables
            }));
            setExplanation(result.explanation);
        } catch (error) {
            console.error("Simulation adaptation error:", error);
            toast({
                variant: "destructive",
                title: "AI Simulation Error",
                description: "Could not adapt the simulation variables.",
            });
        } finally {
            setLoading(false);
        }
    }, [simState, toast]);

    const handleMassChange = (value: number[]) => {
        setSimState(prev => ({...prev, mass: value[0]}));
    }
    const handleForceChange = (value: number[]) => {
        setSimState(prev => ({...prev, force: value[0]}));
    }

  return (
    <Slide>
        <div className="w-full max-w-6xl">
            <h2 className="font-headline text-4xl font-bold mb-2 text-primary">Second Law Virtual Lab</h2>
            <p className="text-muted-foreground mb-8">An interactive lab to explore F=ma</p>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><FlaskConical className="text-primary"/> Simulation Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div>
                            <Label htmlFor="mass" className="text-lg">Mass: <span className="font-mono text-primary">{simState.mass.toFixed(1)} kg</span></Label>
                            <Slider id="mass" value={[simState.mass]} onValueChange={handleMassChange} onValueCommit={(v) => handleSimulationChange('mass', v[0])} max={100} step={0.5} className="mt-2" />
                        </div>
                        <div>
                            <Label htmlFor="force" className="text-lg">Force: <span className="font-mono text-primary">{simState.force.toFixed(1)} N</span></Label>
                            <Slider id="force" value={[simState.force]} onValueChange={handleForceChange} onValueCommit={(v) => handleSimulationChange('force', v[0])} max={500} step={1} className="mt-2" />
                        </div>
                        <Button className="w-full" variant="link" size="lg" asChild>
                            <a href="https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_en.html" target="_blank" rel="noopener noreferrer">
                                <Play className="mr-2"/> Open Full Phet Simulation
                            </a>
                        </Button>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    <Card className="bg-secondary text-left">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-primary-foreground"><Beaker className="text-primary"/> Results</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <p className="text-lg text-muted-foreground">Acceleration</p>
                            {loading ? <Skeleton className="h-20 w-3/4 mx-auto my-2"/> : (
                                <p className="font-mono text-7xl font-bold text-primary">{simState.acceleration.toFixed(2)}</p>
                            )}
                            <p className="text-muted-foreground">m/s²</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
                        <CardHeader><CardTitle className="text-primary">AI Physics Expert</CardTitle></CardHeader>
                        <CardContent className="text-muted-foreground min-h-[100px]">
                           {loading ? (
                             <div className="space-y-2">
                               <Skeleton className="h-4 w-full" />
                               <Skeleton className="h-4 w-5/6" />
                             </div>
                           ) : explanation}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </Slide>
  );
};

export default Slide13;
