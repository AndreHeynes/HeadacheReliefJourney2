import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Chronic Migraine Survivor",
      content: "The journal helped me identify my triggers and patterns. I've reduced my headache frequency by 60% in just three months!",
      initials: "SM"
    },
    {
      name: "James Cooper", 
      role: "Program Participant",
      content: "The mindfulness techniques and community support have been game-changers in my recovery journey.",
      initials: "JC"
    },
    {
      name: "Emma Rodriguez",
      role: "Healthcare Professional", 
      content: "I recommend this platform to my patients. The evidence-based approach and comprehensive tools make a real difference.",
      initials: "ER"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our Users Say
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gradient-card border-border shadow-glow-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-12 h-12 bg-gradient-primary">
                    <AvatarFallback className="text-primary-foreground font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                    <p className="text-sm text-primary">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;