import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

const Slide6 = () => {
  return (
    <Slide>
      <Card className="w-full max-w-3xl bg-card/50 backdrop-blur-sm border-primary/20 text-left shadow-2xl shadow-primary/10 overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Rocket className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl text-accent font-bold">ADDIE: Implementation</CardTitle>
          </div>
        </CardHeader>
        <ScrollArea className="h-[40vh]">
          <CardContent className="space-y-6 text-muted-foreground text-lg p-6">
            <div>
              <h3 className="font-bold text-primary-foreground">How will the e-module be delivered?</h3>
              <p>The e-module will be delivered as a PDF file with embedded QR codes and links, suitable for Google Classroom or other online platforms.</p>
            </div>
            <div>
              <h3 className="font-bold text-primary-foreground">How will learners access the ICT tools or activities?</h3>
              <p>Learners will use a smartphone or tablet to scan QR codes or click on links within the PDF, which will direct them to the external interactive activities.</p>
            </div>
          </CardContent>
        </ScrollArea>
      </Card>
    </Slide>
  );
};

export default Slide6;
