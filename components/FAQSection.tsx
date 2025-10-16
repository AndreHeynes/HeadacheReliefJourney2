import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "How does the digital journal work?",
      answer: "Our digital journal guides you through tracking your headache experiences with intuitive prompts. You'll log symptoms, potential triggers, severity, duration, and relief methods. The system then analyzes your data to identify patterns and provide personalized insights that can help you better understand and manage your headaches."
    },
    {
      question: "Is this program suitable for all types of headaches?",
      answer: "Unfortunately, it is not suitable for all headache types! The reason for this is that there are many causes of headaches; remember, headaches are only a symptom. The program is based on research for Primary Headaches. These include: Migraine, Tension-Type headaches, Cluster Headaches. Those with Secondary Headaches, such as Cervicogenic Headaches and Temporomandibular Dysfunction (TMD)-related Headaches, will also benefit. Most other Secondary needs different management strategies. Therefore, it is most suitable to have been diagnosed with a Primary Headache."
    },
    {
      question: "Can I share my journal with my healthcare provider?",
      answer: "Absolutely! One of the key features of our platform is the ability to generate comprehensive reports from your journal data. These reports can be easily shared with your healthcare providers to give them detailed insights into your headache patterns, triggers, and the effectiveness of different management strategies."
    },
    {
      question: "What support is available if I need help?",
      answer: "We offer multiple levels of support including detailed tutorials, a comprehensive FAQ section, email support, and access to our community forums where you can connect with other users. Additionally, our program includes guidance on when to seek professional medical care and how to work effectively with healthcare providers."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-6">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-gradient-card border border-border rounded-lg shadow-glow-card px-6"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;