import Slide from "@/components/motion-verse/slide";
import { AppleIcon } from "@/components/motion-verse/icons";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Slide1 = () => {
  const newtonImage = PlaceHolderImages.find(img => img.id === 'newton-apple-tree');
  return (
    <Slide className="justify-center text-center">
      <div className="relative flex flex-col items-center">
        {newtonImage && (
          <div className="absolute -top-12 -translate-y-full w-48 h-48">
            <Image
              src={newtonImage.imageUrl}
              alt={newtonImage.description}
              data-ai-hint={newtonImage.imageHint}
              width={192}
              height={192}
              className="object-contain animate-fall"
            />
          </div>
        )}
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold mb-4 text-accent text-glow animate-subtle-float">
          Beyond the Apple: Mastering the Laws of Motion
        </h1>
        <h2 className="font-headline text-2xl md:text-4xl font-bold mb-8 text-primary animate-subtle-float [animation-delay:-0.2s]">
          GRADE 9 FIRST QUARTER - Force, Motion, and Energy
        </h2>
        <div className="mt-8 text-muted-foreground animate-subtle-float [animation-delay:-0.4s]">
          <p className="text-lg font-semibold text-primary">Student Author: Danilo L. Cajilla Jr.</p>
          <p className="mt-2">October 3, 2025</p>
        </div>
      </div>
    </Slide>
  );
};

export default Slide1;
