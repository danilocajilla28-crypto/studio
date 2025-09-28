import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const Slide17 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-thematic-green/50 shadow-2xl shadow-thematic-green/10">
        <CardHeader className="items-center text-center">
            <div className="p-4 bg-thematic-green/20 rounded-full border-2 border-thematic-green mb-4">
                <CheckCircle className="w-16 h-16 text-thematic-green" />
            </div>
          <CardTitle className="text-3xl font-bold text-thematic-green">Assessment Preparation</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4 text-lg text-muted-foreground">
            <p>You have completed the learning activities!</p>
            <p>The next section contains the final summative assessments. Please review your notes and the content of the previous slides before proceeding.</p>
            <p>Good luck!</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide17;
