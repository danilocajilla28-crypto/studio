import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mic, FlaskConical, Upload, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const activities = [
    {
        icon: <Mic className="w-10 h-10 text-primary" />,
        title: "Activity 1: Podcast a Law",
        task: "Using Audacity, record a simple, 2-3 minute podcast explaining Newton's First and Third Laws of Motion with real-life examples.",
        deliverable: "An audio file of the podcast.",
        link: "https://drive.google.com/drive/folders/1YgEelb6FkybT7HHzMOZiowXh-Yft0vsu?usp=sharing",
        buttonText: "Upload Here",
        buttonIcon: <Upload className="mr-2 h-5 w-5" />
    },
    {
        icon: <FlaskConical className="w-10 h-10 text-primary" />,
        title: "Activity 2: Second Law Virtual Lab",
        task: "Access a Phet simulation to apply Newton's Second Law, record your observations, and solve for acceleration.",
        deliverable: "A screenshot or digital document with recorded data and calculations.",
        link: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html",
        buttonText: "Open Virtual Lab",
        buttonIcon: <ExternalLink className="mr-2 h-5 w-5" />
    }
];

const Slide13 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl">
        <h2 className="font-headline text-4xl font-bold mb-8 text-primary">Learning Activities</h2>
        <div className="flex flex-col md:flex-row gap-8">
            {activities.map((activity, index) => (
                <Card key={index} className="flex-1 bg-card/50 backdrop-blur-sm border-primary/20 text-left flex flex-col">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            {activity.icon}
                            <CardTitle className="text-2xl text-accent">{activity.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-grow">
                        <div>
                            <h4 className="font-bold text-primary-foreground">Task:</h4>
                            <p className="text-muted-foreground">{activity.task}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-primary-foreground">Deliverable:</h4>
                            <p className="text-muted-foreground">{activity.deliverable}</p>
                        </div>
                    </CardContent>
                    <div className="p-6 pt-0">
                         <Button className="w-full bg-primary hover:bg-primary/80 text-primary-foreground" asChild>
                            <a href={activity.link} target="_blank" rel="noopener noreferrer">
                                {activity.buttonIcon}
                                {activity.buttonText}
                            </a>
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </Slide>
  );
};

export default Slide13;
