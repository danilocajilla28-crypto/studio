import Slide from "@/components/motion-verse/slide";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const Slide6 = ({ onPlayVideo }: { onPlayVideo: (url: string) => void }) => {
    const inertiaImage = PlaceHolderImages.find(img => img.id === 'inertia-diagram');
    const videoUrl = "https://www.youtube.com/embed/LEHR8YQ50nI";

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-5xl font-bold text-primary text-glow">Newton&apos;s First Law (Law of Inertia)</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-left">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 text-muted-foreground leading-relaxed">
                        An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force. This tendency to resist changes in a state of motion is inertia.
                    </CardContent>
                </Card>
                <Button size="lg" className="bg-accent/80 hover:bg-accent text-accent-foreground w-full" onClick={() => onPlayVideo(videoUrl)}>
                    <PlayCircle className="mr-2 h-6 w-6" />
                    Watch a Demonstration
                </Button>
            </div>
            {inertiaImage && (
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 p-4">
                    <Image
                        src={inertiaImage.imageUrl}
                        alt={inertiaImage.description}
                        data-ai-hint={inertiaImage.imageHint}
                        width={800}
                        height={400}
                        className="rounded-lg object-cover w-full"
                    />
                </Card>
            )}
        </div>
      </div>
    </Slide>
  );
};

export default Slide6;
