import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, Computer } from "lucide-react";

const InfoPanel = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 w-full">
        <CardHeader className="flex-row items-center gap-4 space-y-0">
            {icon}
            <CardTitle className="text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground text-left">
            {children}
        </CardContent>
    </Card>
);

const Slide7 = () => {
  return (
    <Slide>
        <div className="w-full max-w-4xl space-y-6">
            <h2 className="font-headline text-4xl font-bold mb-8">Prior Knowledge & Context</h2>
            <div className="flex flex-col md:flex-row gap-6">
                <InfoPanel icon={<Users className="w-8 h-8 text-primary"/>} title="Target Learners">
                    Grade 9 students, aged 14-15.
                </InfoPanel>
                <InfoPanel icon={<AlertTriangle className="w-8 h-8 text-accent"/>} title="Knowledge Gaps">
                    Students are expected to have a basic understanding of force, mass, and acceleration, but may struggle with applying abstract concepts to concrete problems.
                </InfoPanel>
                <InfoPanel icon={<Computer className="w-8 h-8 text-forest-green"/>} title="Delivery Mode">
                    The e-module will be designed for self-paced, asynchronous learning, accessible via a digital platform.
                </InfoPanel>
            </div>
        </div>
    </Slide>
  );
};

export default Slide7;
