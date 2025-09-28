import Slide from "@/components/motion-verse/slide";
import { Card, CardContent } from "@/components/ui/card";
import { slideData } from "./slide-data";

const slideContent = slideData.find(s => s.id === 20);

const Slide20 = ({ isVisible }: { isVisible: boolean }) => {
  if (!slideContent) return null;
  const { title, content = [] } = slideContent;
  
  const referencesText = content.find(c => c.text?.startsWith('Audacity Team'))?.text || '';
  const references = referencesText.split('\n').map(ref => {
    const urlMatch = ref.match(/https?:\/\/[^\s]+/);
    const url = urlMatch ? urlMatch[0] : '';
    const text = ref.replace(url, '').trim();
    return { text, url };
  });


  return (
    <Slide>
      <div className="w-full max-w-6xl h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-8">
            <div className={`flex flex-col gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
                <h2 className="font-headline text-3xl font-black text-thematic-red text-left">{content.find(c => c.text === 'Summary')?.text}</h2>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20 text-left">
                    <CardContent className="p-6 text-gray-300 leading-relaxed text-sm">
                        <p>{content.find(c => c.text?.includes('This e-module'))?.text}</p>
                    </CardContent>
                </Card>
            </div>
            <div className={`flex flex-col gap-4 animate-slide-in ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                <h2 className="font-headline text-3xl font-black text-primary text-left">{content.find(c => c.text === 'References')?.text}</h2>
                <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-4 space-y-1">
                      {references.map((ref, index) => (
                          <div key={index} className="text-xs text-muted-foreground text-left">
                            <span>{ref.text} </span>
                            <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
                              {ref.url}
                            </a>
                          </div>
                      ))}
                  </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </Slide>
  );
};

export default Slide20;
