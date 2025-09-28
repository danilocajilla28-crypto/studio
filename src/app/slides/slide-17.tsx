import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 17);

const Slide17 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;

  return (
    <Slide>
      <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-thematic-green/50 shadow-2xl shadow-thematic-green/10 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <CardHeader className="items-center text-center">
            <div className="p-4 bg-thematic-green/20 rounded-full border-2 border-thematic-green mb-4">
                <CheckCircle className="w-16 h-16 text-thematic-green" />
            </div>
          <CardTitle className="text-3xl font-bold text-thematic-green">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4 text-lg text-gray-300">
            <p>{content[0]?.text}</p>
            <p>{content[1]?.text}</p>
            <p>{content[2]?.text}</p>
        </CardContent>
      </Card>
    </Slide>
  );
};

export default Slide17;
