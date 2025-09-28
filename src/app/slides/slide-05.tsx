import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, Code } from "lucide-react";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 5);

const Slide5 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;
  
  const designContent = content.slice(1, 4);
  const devContent = content.slice(5, 7);

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-4xl font-black text-thematic-red animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>{title}</h2>
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Workflow className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Design</CardTitle>
              </div>
            </CardHeader>
              <CardContent className="space-y-4 text-gray-300 p-6">
                {designContent.map((item, index) => {
                   const [heading, ...bodyParts] = item.text?.split(':') || [':'];
                   const body = bodyParts.join(':');
                   return (
                    <div key={index}>
                      <h4 className="font-bold text-white">{heading}:</h4>
                      <p>{body}</p>
                    </div>
                   )
                })}
              </CardContent>
          </Card>

          <Card className={`bg-card/80 backdrop-blur-sm border-primary/20 text-left flex flex-col animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Code className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl text-primary font-bold">Development</CardTitle>
              </div>
            </CardHeader>
              <CardContent className="space-y-4 text-gray-300 p-6">
                {devContent.map((item, index) => {
                    const [heading, ...bodyParts] = item.text?.split(':') || [':'];
                    const body = bodyParts.join(':');
                    return (
                      <div key={index}>
                        <h4 className="font-bold text-white">{heading}:</h4>
                        <p>{body}</p>
                      </div>
                    )
                })}
              </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide5;
