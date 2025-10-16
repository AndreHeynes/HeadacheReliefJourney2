import { Button } from "@/components/ui/button";

const Header = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">HR</span>
          </div>
          <span className="text-xl font-bold text-foreground">HeadacheRecovery</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('about')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('impact')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Impact
          </button>
          <button 
            onClick={() => scrollToSection('journal')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Journal
          </button>
          <button 
            onClick={() => scrollToSection('program')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Program
          </button>
          <button 
            onClick={() => scrollToSection('our-story')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Our Story
          </button>
          <button 
            onClick={() => scrollToSection('faq')}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            FAQ
          </button>
          <Button variant="cta" size="sm" onClick={() => scrollToSection('get-started')}>
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;