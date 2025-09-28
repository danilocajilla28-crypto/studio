import Slide from "@/components/motion-verse/slide";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mic, FlaskConical } from "lucide-react";

const activities = [
    {
        icon: <Mic className="w-10 h-10 text-primary" />,
        title: "Activity 1: Podcast a Law",
        task: "Using Audacity, record a short (1-2 minute) podcast episode explaining either Newton's First or Third Law of Motion with a real-world example.",
        deliverable: "An MP3 file of your podcast.",
        link: "https://www.audacityteam.org/download/"
    },
    {
        icon: <FlaskConical className="w-10 h-10 text-primary" />,
        title: "Activity 2: Second Law Virtual Lab (ICT-integrated)",
        task: "Use the Phet simulation on the previous slide to gather data. Investigate how changing force affects acceleration (at constant mass) and how changing mass affects acceleration (at constant force).",
        deliverable: "A brief summary of your findings with supporting data.",
        link: "#slide-10"
    }
];

const Slide13 = () => {
  return (
    <Slide>
      <div className="w-full max-w-6xl">
        <h2 className="font-headline text-4xl font-bold mb-8 text-primary">Learning Activities</h2>
        <div className="flex flex-col md:flex-row gap-8">
            {activities.map((activity, index) => (
                <a key={index} href={activity.link} target={activity.link.startsWith('#') ? '_self' : '_blank'} rel="noopener noreferrer" className="flex-1 group">
                    <Card className="h-full bg-card/50 backdrop-blur-sm border-primary/20 text-left group-hover:border-accent transition-colors">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                {activity.icon}
                                <CardTitle className="text-2xl text-accent group-hover:text-primary transition-colors">{activity.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <h4 className="font-bold text-primary-foreground">Task:</h4>
                                <p className="text-muted-foreground">{activity.task}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-primary-foreground">Deliverable:</h4>
                                <p className="text-muted-foreground">{activity.deliverable}</p>
                            </div>
                        </CardContent>
                    </Card>
                </a>
            ))}
        </div>
      </div>
    </Slide>
  );
};

export default Slide13;
