import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import journalDashboard from "@/assets/journal-dashboard.jpg";

const JournalSection = () => {
  const features = [
    "Track symptoms, triggers, and relief methods with scientific backing",
    "Identify patterns and correlations in your headache experience", 
    "Generate comprehensive reports for healthcare providers",
    "Reduce recall bias with objective data collection",
    "Evidence-based approach validated by research"
  ];

  return (
    <section id="journal" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              My Headache Experience Journal
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Developing a better understanding of your lived headache experience through thorough awareness 
              of pattern recognition and a global view of your headaches.
            </p>
            
            <div className="bg-primary/10 border-l-4 border-primary p-6 mb-8 rounded-r-lg">
              <p className="text-lg text-foreground italic leading-relaxed">
                "Migraine is invisible with an MRI... but it is visible on a diary." - Migraine Canada
              </p>
              <p className="text-muted-foreground mt-3">
                This simple sentence speaks so much truth to the use of a diary to capture your headache experience.
              </p>
            </div>
            
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground text-lg">{feature}</span>
                </div>
              ))}
            </div>
            
            <Button variant="cta" size="lg" className="text-lg">
              Start Journaling Now
            </Button>
          </div>
          
          <div>
            <Card className="bg-gradient-card border-border shadow-glow-card overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src={journalDashboard} 
                  alt="Digital journal dashboard with analytics and tracking features"
                  className="w-full h-auto rounded-lg"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JournalSection;