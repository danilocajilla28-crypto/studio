import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MicrophoneIcon } from "@/components/motion-verse/icons";

const Slide14 = ({ isVisible }: { isVisible: boolean }) => {
  const uploadLink = "https://drive.google.com/drive/folders/1YgEelb6FkybT7HHzMOZiowXh-Yft0vsu?usp=sharing";

  return (
    <Slide>
        <Card className={`w-full max-w-3xl bg-card/80 backdrop-blur-sm border-accent/30 shadow-2xl shadow-accent/10 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <CardHeader className="items-center text-center">
                <div className="p-4 bg-accent/20 rounded-full border-2 border-accent mb-4">
                    <MicrophoneIcon className="w-16 h-16 text-accent" />
                </div>
              <CardTitle className="text-3xl font-bold text-accent">Activity 1: Podcast a Law</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
                <div>
                    <h4 className="font-bold text-lg text-white">Task:</h4>
                    <p className="text-gray-300 mt-1 text-lg">Using Audacity, record a simple, 2-3 minute podcast explaining Newton's First and Third Laws of Motion with real-life examples.</p>
                </div>
                <div>
                    <h4 className="font-bold text-lg text-white">Deliverable:</h4>
                    <p className="text-gray-300 mt-1 text-lg">An audio file of the podcast.</p>
                </div>
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground transition-transform hover:scale-105" asChild>
                <a href={uploadLink} target="_blank" rel="noopener noreferrer">
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Here
                </a>
              </Button>
            </CardContent>
        </Card>
    </Slide>
  );
};

export default Slide14;
