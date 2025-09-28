import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 6);

const Slide6 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;
  
  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-red/30 text-left shadow-2xl shadow-thematic-red/10 flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Rocket className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl text-thematic-red font-black">{title}</CardTitle>
          </div>
        </CardHeader>
          <CardContent className="space-y-6 text-gray-300 text-lg p-6">
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-white">{content[0]?.text}</h3>
              <p>{content[1]?.text}</p>
            </div>
            <div className={`animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <h3 className="font-bold text-white">{content[2]?.text}</h3>
              <p>{content[3]?.text}</p>
            </div>
          </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide6;
