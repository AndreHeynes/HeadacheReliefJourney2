import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, AlertCircle } from "lucide-react";

const ImpactSection = () => {
  const impacts = [
    "Regularly needing quiet time (a dark room, being alone)",
    "No or not so regular exercises/active activity routine",
    "Becoming too dependent on medication",
    "Difficulty in demonstrating your value at home or work",
    "Questioning your self-management capacity"
  ];

  const challenges = [
    "You frequently decline social invites",
    "Poor or limited interaction with family",
    "Productivity is affected – simple household activity is restricted",
    "Absent/time off from work, postponing meetings"
  ];

  const frustrations = [
    "Management options are scattered",
    "Management options don't seem structured",
    "Feeling anxious and depressed about the quality of your life"
  ];

  return (
    <section id="impact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            The Big Headache Problem
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            The impact of the headache experience on your life is unique to you. 
            As individual as you are, so seem to be the impact of headaches on your life.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-gradient-card border-border shadow-glow-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">Do you feel like?</h3>
                </div>
                <div className="space-y-3">
                  {impacts.map((impact, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{impact}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border shadow-glow-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">Does it seem?</h3>
                </div>
                <div className="space-y-3">
                  {challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{challenge}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border shadow-glow-card">
              <CardContent className="p-8">
                <div className="mb-6">
                  <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                  <h3 className="text-2xl font-bold text-foreground mb-4">Are you frustrated?</h3>
                </div>
                <div className="space-y-3">
                  {frustrations.map((frustration, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{frustration}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-primary/10 border-primary/20 shadow-glow-primary">
            <CardContent className="p-8 text-center">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-foreground mb-4">You're Not Alone</h3>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                According to The World Health Organization, headache disorders place sufferers in the 3rd position 
                for the number of years lived with disability. There is a need to develop the skills necessary to manage your headache.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;