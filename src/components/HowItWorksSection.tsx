import { Search, Brain, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const HowItWorksSection = () => {
  const steps = [
    {
      step: "01",
      icon: Search,
      title: "Enter Your Topic",
      description: "Simply type your research question or topic. Our AI understands context and intent.",
      gradient: "gradient-primary"
    },
    {
      step: "02", 
      icon: Brain,
      title: "AI Analysis",
      description: "Our advanced algorithms scan millions of sources, analyze credibility, and extract key insights.",
      gradient: "gradient-secondary"
    },
    {
      step: "03",
      icon: FileDown,
      title: "Export Results",
      description: "Get professional reports with citations, summaries, and exportable formats ready for use.",
      gradient: "gradient-accent"
    }
  ];

  return (
    <section className="py-20 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to transform your research workflow and get professional results in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-1/3 right-1/3 h-px bg-gradient-to-r from-primary via-secondary to-accent opacity-30 transform -translate-y-1/2"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="glass-card p-8 text-center hover-lift transition-spring group">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className={`w-8 h-8 rounded-full ${step.gradient} flex items-center justify-center text-sm font-bold text-white`}>
                    {step.step}
                  </div>
                </div>

                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <div className={`p-4 rounded-2xl ${step.gradient} group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to revolutionize your research?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of researchers, students, and professionals who trust AI Research Agent.
            </p>
            <Button variant="hero" className="hover-glow">
              Start Researching Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;