import Slide from "@/components/motion-verse/slide";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

const Slide8 = () => {
    const inertiaImage = PlaceHolderImages.find(img => img.id === 'inertia-diagram');

  return (
    <Slide>
      <div className="w-full max-w-6xl space-y-8">
        <h2 className="font-headline text-5xl font-bold text-accent text-glow">Newton's First Law (Law of Inertia)</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-left">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                    <CardContent className="p-6 text-muted-foreground leading-relaxed text-xl">
                        An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.
                    </CardContent>
                </Card>
            </div>
            {inertiaImage && (
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20 p-4">
                    <div className="relative w-full aspect-video">
                        <Image
                            src={inertiaImage.imageUrl}
                            alt={inertiaImage.description}
                            data-ai-hint={inertiaImage.imageHint}
                            width={640}
                            height={360}
                            className="rounded-lg object-contain"
                        />
                    </div>
                </Card>
            )}
        </div>
      </div>
    </Slide>
  );
};

export default Slide8;
