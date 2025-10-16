import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Brain, Target, MessageCircle } from "lucide-react";
import meditationHero from "@/assets/meditation-hero.jpg";

const ProgramSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Educational Modules",
      description: "Evidence-based content for understanding and managing headaches"
    },
    {
      icon: Brain,
      title: "Mindfulness Tools", 
      description: "Guided exercises for stress reduction and pain management"
    },
    {
      icon: Target,
      title: "Action Plans",
      description: "Personalized strategies for prevention and management"
    },
    {
      icon: MessageCircle,
      title: "Community Support",
      description: "Connect with others on similar recovery journeys"
    }
  ];

  return (
    <section id="program" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div>
            <Card className="bg-gradient-card border-border shadow-glow-card overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src={meditationHero} 
                  alt="Person practicing mindfulness meditation in a peaceful setting"
                  className="w-full h-auto rounded-lg"
                />
              </CardContent>
            </Card>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Recover from Headache, Reclaim Your Life!
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A structured program designed to develop your capacity to be in control of the management 
              of your headaches. An immersive journey which will result in recovery for you to reclaim your life!
            </p>
            
            <div className="bg-secondary/30 border border-border rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Your Journey in 3 Steps:</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">1.</span>
                  <div>
                    <span className="font-semibold text-foreground">Your Status</span>
                    <span className="text-muted-foreground"> - Be aware of where you are starting in terms of impact</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">2.</span>
                  <div>
                    <span className="font-semibold text-foreground">Your Journey</span>
                    <span className="text-muted-foreground"> - Acquire skills for active self-management</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-primary font-bold text-lg">3.</span>
                  <div>
                    <span className="font-semibold text-foreground">The Impact</span>
                    <span className="text-muted-foreground"> - Gain improved control of the life you want to live</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-secondary/50 border-border">
                  <CardContent className="p-6">
                    <div className="mb-4 w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Button variant="cta" size="lg" className="text-lg">
              Join the Program
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;