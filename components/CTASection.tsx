import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section id="get-started" className="py-24 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(180_70%_35%/0.1),transparent_70%)]" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Discover natural, evidence-based approaches to manage your 
          headaches and reclaim control of your life.
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
          <Button variant="hero" size="lg" className="text-lg px-8 py-4">
            Start Your Recovery Journey
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4 border-primary/30 text-foreground hover:bg-primary/10"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;