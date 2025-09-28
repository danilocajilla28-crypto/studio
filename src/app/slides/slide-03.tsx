import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MicrophoneIcon, LabBeakerIcon, DigitalBookIcon, LeafIcon1 } from "@/components/motion-verse/icons";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 3);

const objectives = [
    {
        icon: <MicrophoneIcon className="w-10 h-10 text-primary" />,
        title: "Objective 1",
        text: slideContent?.content?.[0]?.text
    },
    {
        icon: <LabBeakerIcon className="w-10 h-10 text-primary" />,
        title: "Objective 2",
        text: slideContent?.content?.[1]?.text
    },
    {
        icon: <DigitalBookIcon className="w-10 h-10 text-primary" />,
        title: "Objective 3",
        text: slideContent?.content?.[2]?.text
    }
];

const Slide3 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title } = slideContent;
  
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className={`font-headline text-4xl font-black text-white text-glow animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>{title}</h2>
        <div className="grid md:grid-cols-3 gap-8">
            {objectives.map((obj, i) => (
                <Card key={i} className={`w-full bg-card/80 backdrop-blur-sm border-primary/20 shadow-2xl shadow-primary/10 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ animationDelay: `${0.2 + i * 0.2}s`}}>
                    <CardHeader className="items-center">
                        <div className="relative p-4 bg-primary/20 rounded-full mb-4 group">
                            {obj.icon}
                            <div className="absolute -bottom-2 -right-2 p-1 bg-background rounded-full">
                                <LeafIcon1 className="w-5 h-5 text-thematic-green transition-transform duration-300 group-hover:scale-125" />
                            </div>
                        </div>
                        <CardTitle className="text-2xl font-bold text-primary">{obj.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-lg text-gray-300">
                        <p>{obj.text}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </Slide>
  );
};

export default Slide3;
