import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, BookOpen } from "lucide-react";

const OurStorySection = () => {
  return (
    <section id="our-story" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Story
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            No person, or system for that matter works in isolation. Just as there are many different 
            triggers for headaches, research suggests there are as many options available to manage headaches.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="bg-gradient-card border-border shadow-glow-card mb-12">
            <CardContent className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-3 gap-8 items-center mb-8">
                <div className="text-center">
                  <Heart className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground">Personal Impact</h3>
                </div>
                <div className="text-center">
                  <Users className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground">Clinical Experience</h3>
                </div>
                <div className="text-center">
                  <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground">Research-Based</h3>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
                <p>
                  Developing an interest in the physiotherapy/physical therapy management of headache started 
                  at university, where I observed the impact of advice and exercises on a family member 
                  experiencing chronic headaches. It was so profound, not the reduction in frequency or pain 
                  intensity, but rather <strong className="text-foreground">the impact on her life!</strong>
                </p>
                
                <p>
                  As with continued experience this theme of positive impact on the sufferer's life is what 
                  has been significant. How can we find a more sustainable way to impact other sufferers as well?
                </p>
                
                <p>
                  Thanks to the researchers within different professions (systems), we have a better understanding 
                  of the different aspects that can have a positive impact. Through clinical experience, we applied 
                  these different aspects, and observed the outcomes achieved.
                </p>
                
                <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-lg">
                  <p className="text-foreground font-medium mb-2">The Key Discovery:</p>
                  <p>
                    What was interesting was that most of these sufferers, people, could apply these aspects 
                    independently through guidance. Once they were explained and were taken by the hand, 
                    they could continue by themselves.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;