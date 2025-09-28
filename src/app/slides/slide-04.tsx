import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, AlertTriangle, Computer } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 4);

const Slide4 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;

  const analysisItems = [
    { icon: <Users className="w-8 h-8 text-primary mt-1 flex-shrink-0" />, text: content[0]?.text || '' },
    { icon: <AlertTriangle className="w-8 h-8 text-primary mt-1 flex-shrink-0" />, text: content[1]?.text || '' },
    { icon: <Computer className="w-8 h-8 text-primary mt-1 flex-shrink-0" />, text: content[2]?.text || '' },
  ];
  
  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-red/30 text-left shadow-2xl shadow-thematic-red/10 flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader>
          <CardTitle className="text-3xl text-thematic-red font-black">{title}</CardTitle>
        </CardHeader>
          <CardContent className="space-y-6 text-gray-300 text-lg p-6">
            {analysisItems.map((item, index) => {
              const [heading, ...bodyParts] = item.text.split(':');
              const body = bodyParts.join(':');
              return (
                <div key={index} className={`flex items-start gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${0.2 + index * 0.2}s` }}>
                  {item.icon}
                  <div>
                    <h3 className="font-bold text-white">{heading}:</h3>
                    <p>{body}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide4;
