import { Brain, Shield, FileText, Zap, Users, Globe } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms analyze millions of sources to provide comprehensive research summaries.",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Credibility Scoring",
      description: "Every source is automatically scored for credibility using our proprietary trust algorithm.",
      color: "text-credibility-high"
    },
    {
      icon: FileText,
      title: "Professional Export",
      description: "Generate publication-ready documents in PDF, Word, or Markdown with proper citations.",
      color: "text-secondary"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Get comprehensive research results in minutes, not hours. Real-time processing at scale.",
      color: "text-accent"
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Share research projects with your team and collaborate in real-time with advanced sharing features.",
      color: "text-credibility-medium"
    },
    {
      icon: Globe,
      title: "Global Sources",
      description: "Access research from academic journals, news outlets, and verified sources worldwide.",
      color: "text-credibility-low"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">AI Research Agent</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powered by cutting-edge AI technology, we revolutionize how you conduct research 
            with intelligent automation and professional-grade outputs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-8 hover-lift transition-spring group"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-xl bg-background-secondary group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;