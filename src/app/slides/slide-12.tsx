import Slide from "@/components/motion-verse/slide";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const examples = [
    {
        title: "Rocket Launch",
        description: "A rocket pushes hot gases down (action), and the gases push the rocket up (reaction).",
        imageId: "rocket-launch"
    },
    {
        title: "Pushing a Wall",
        description: "You push on a wall (action), and the wall pushes back on you with equal force (reaction).",
        imageId: "person-pushing-wall"
    }
];

const Slide12 = ({ onPlayVideo }: { onPlayVideo: (url: string) => void }) => {
  const videoUrl = "https://www.youtube.com/embed/GHDFLQhFZi8";
  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-4xl font-bold text-primary">Third Law in Action</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {examples.map((example, index) => {
            const imageData = PlaceHolderImages.find(img => img.id === example.imageId);
            return (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden flex flex-col">
                {imageData && (
                  <div className="relative w-full h-64">
                    <Image
                      src={imageData.imageUrl}
                      alt={imageData.description}
                      data-ai-hint={imageData.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-primary">{example.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{example.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Button size="lg" className="bg-accent/80 hover:bg-accent text-accent-foreground w-full md:w-1/2 mx-auto" onClick={() => onPlayVideo(videoUrl)}>
            <PlayCircle className="mr-2 h-6 w-6" />
            Watch Action-Reaction Examples
        </Button>
      </div>
    </Slide>
  );
};

export default Slide12;
