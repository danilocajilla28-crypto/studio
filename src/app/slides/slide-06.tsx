import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from "lucide-react";

const Slide6 = ({ isVisible }: { isVisible: boolean }) => {
  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-red/30 text-left shadow-2xl shadow-thematic-red/10 flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Rocket className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl text-thematic-red font-black">ADDIE: Implementation</CardTitle>
          </div>
        </CardHeader>
          <CardContent className="space-y-6 text-gray-300 text-lg p-6">
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-white">How will the e-module be delivered?</h3>
              <p>The e-module will be delivered as a PDF file with embedded QR codes and links, suitable for Google Classroom or other online platforms.</p>
            </div>
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <h3 className="font-bold text-white">How will learners access the ICT tools or activities?</h3>
              <p>Learners will use a smartphone or tablet to scan QR codes or click on links within the PDF, which will direct them to the external interactive activities.</p>
            </div>
          </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide6;
