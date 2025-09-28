import Slide from "@/components/motion-verse/slide";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

const Slide2 = () => {
  const newtonImage = PlaceHolderImages.find(img => img.id === 'newton-portrait');

  return (
    <Slide className="lg:text-left">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full max-w-6xl">
        <div className="flex justify-center items-center animate-subtle-float">
          {newtonImage && (
            <div className="relative w-64 h-64 md:w-80 md:h-80">
                <Image
                    src={newtonImage.imageUrl}
                    alt={newtonImage.description}
                    data-ai-hint={newtonImage.imageHint}
                    width={600}
                    height={600}
                    className="rounded-full object-cover border-4 border-thematic-green/50 shadow-2xl shadow-primary/10"
                />
                <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-20"></div>
            </div>
          )}
        </div>
        <div className="space-y-4">
          <h2 className="font-headline text-4xl font-bold text-primary">Introduction</h2>
          <Card className="bg-card/50 backdrop-blur-sm border-thematic-green/30">
            <CardContent className="p-6 text-muted-foreground leading-relaxed">
              <p>
                Newton's Laws of Motion are foundational principles in physics that describe the relationship between an object and the forces acting upon it, as well as the object's motion in response to those forces. Understanding these laws is crucial for comprehending the physical world and is a core component of the Grade 9 Science curriculum. This e-module aims to simplify these complex concepts using multimedia and interactive elements to provide a more engaging and effective learning experience. By exploring the laws through relatable examples and hands-on activities, learners will develop a strong conceptual understanding that can be applied to real-life situations, from playing sports to driving a car.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Slide>
  );
};

export default Slide2;
