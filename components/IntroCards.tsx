import { Activity, Heart, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const IntroCards = () => {
  const cards = [
    {
      icon: Activity,
      title: "Track & Understand",
      description: "Identify patterns and triggers through our comprehensive digital journal system.",
    },
    {
      icon: Heart,
      title: "Natural Solutions",
      description: "Access evidence-based, medication-free approaches to manage your headaches.",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a community of individuals on their journey to headache recovery.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Welcome to Headache Recovery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Supporting individuals seeking non-pharmacological methods for managing their headaches 
            by offering two core digital products designed to empower your recovery journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card, index) => (
            <Card key={index} className="bg-gradient-card border-border shadow-glow-card hover:shadow-glow-primary/20 transition-all duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6 mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <card.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{card.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{card.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroCards;