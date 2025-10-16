import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,hsl(180_70%_35%/0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,hsl(180_90%_45%/0.05),transparent_50%)]" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          Discover natural, evidence-based approaches to manage your 
          <span className="bg-gradient-primary bg-clip-text text-transparent"> headaches</span> and reclaim control of your life.
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Our mission is to facilitate the development of skills needed for self-management of your headaches. Help for those exhausted by the impact on their lives, relationships, work, and health.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            variant="hero" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => scrollToSection('get-started')}
          >
            Start Your Recovery Journey
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-4 border-primary/30 text-foreground hover:bg-primary/10"
            onClick={() => scrollToSection('about')}
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;