import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LabBeakerIcon } from "@/components/motion-verse/icons";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 15);

const Slide15 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;
  const phetLink = content[2]?.text?.replace('Lab Link: ', '') || '';

  return (
    <Slide>
        <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-accent/30 shadow-2xl shadow-accent/10 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <CardHeader className="items-center text-center">
                <div className="p-4 bg-accent/20 rounded-full border-2 border-accent mb-4">
                    <LabBeakerIcon className="w-16 h-16 text-accent" />
                </div>
              <CardTitle className="text-3xl font-bold text-accent">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
                <div>
                    <h4 className="font-bold text-lg text-white">Task:</h4>
                    <p className="text-gray-300 mt-1 text-lg">{content[0]?.text?.replace('Task: ', '')}</p>
                </div>
                <div>
                    <h4 className="font-bold text-lg text-white">Deliverable:</h4>
                    <p className="text-gray-300 mt-1 text-lg">{content[1]?.text?.replace('Deliverable: ', '')}</p>
                </div>
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground transition-transform hover:scale-105" asChild>
                <a href={phetLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Open Virtual Lab
                </a>
              </Button>
            </CardContent>
        </Card>
    </Slide>
  );
};

export default Slide15;
