import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Slide13 = ({ onPlayVideo }: { onPlayVideo: (url:string) => void }) => {
  const videoUrl = "https://www.youtube.com/watch?v=GHDFLQhFZi8";
  const actionReactionImage = PlaceHolderImages.find(img => img.id === 'action-reaction');

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-5xl font-bold text-accent text-glow">Newton's Third Law (Action-Reaction)</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-left space-y-4">
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-center">
                <CardContent className="p-6 text-xl text-muted-foreground leading-relaxed">
                    <p>For every action, there is an equal and opposite reaction. This means that in every interaction, there is a pair of forces acting on the two interacting objects.</p>
                </CardContent>
            </Card>
            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 text-left">
                <CardContent className="p-6 text-muted-foreground leading-relaxed">
                  <p><span className="font-bold text-accent">Example:</span> A rocket pushes hot gases down (Action - in Russet Red), and the gases push the rocket up (Reaction - in Forest Green).</p>
                </CardContent>
            </Card>
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground w-full" onClick={() => onPlayVideo(videoUrl)}>
                <PlayCircle className="mr-2 h-6 w-6" />
                Watch Action-Reaction Examples
            </Button>
          </div>
          {actionReactionImage && (
            <div className="relative w-full aspect-video">
              <Image
                src={actionReactionImage.imageUrl}
                alt={actionReactionImage.description}
                data-ai-hint={actionReactionImage.imageHint}
                width={640}
                height={360}
                className="object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </Slide>
  );
};

export default Slide13;
