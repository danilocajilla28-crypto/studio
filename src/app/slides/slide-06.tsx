import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Rocket, Star } from "lucide-react";

const Slide6 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-primary text-glow">ADDIE Model Plan</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Rocket className="w-8 h-8 text-primary"/>
                    <CardTitle className="text-2xl text-primary font-bold">Implementation</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p><span className="font-bold text-primary-foreground">Delivery:</span> PDF file with embedded QR codes and links, suitable for Google Classroom.</p>
              <p><span className="font-bold text-primary-foreground">Access:</span> Learners use a smartphone/tablet to scan QR codes or click links.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Star className="w-8 h-8 text-primary"/>
                    <CardTitle className="text-2xl text-primary font-bold">Evaluation</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-2 text-muted-foreground">
              <p><span className="font-bold text-primary-foreground">Formative Assessment:</span> Short, interactive quizzes embedded throughout via Google Forms.</p>
              <p><span className="font-bold text-primary-foreground">Summative Assessment:</span> A final, comprehensive quiz on Kahoot! and the submission of their Book Creator project.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide6;
