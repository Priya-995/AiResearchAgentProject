import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles, TrendingUp, Clock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const exampleTopics = [
    "AI in Healthcare 2024",
    "Climate Change Solutions",
    "Quantum Computing Advances",
    "Renewable Energy Trends",
    "Space Technology Innovation"
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      setIsSearching(false);
      // Navigate to results page
      navigate('/research?q=' + encodeURIComponent(searchQuery));
    }, 2000);
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl float" style={{animationDelay: "2s"}}></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-accent/20 rounded-full blur-3xl float" style={{animationDelay: "4s"}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <div className="mb-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              <span className="gradient-text">AI Research Agent</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground/90 mb-4">
              Your Smart Research Assistant
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform hours of research into minutes. Get intelligent summaries, credibility scores, 
              and professional citations powered by advanced AI.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <div className="glass-card p-2 hover-glow transition-smooth">
                <div className="flex items-center space-x-2">
                  <Search className="h-5 w-5 text-muted-foreground ml-3" />
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter your research topic... (e.g., AI in Healthcare 2024)"
                    className="flex-1 border-0 bg-transparent text-lg placeholder:text-muted-foreground focus:ring-0"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <Button 
                    onClick={handleSearch}
                    disabled={isSearching || !searchQuery.trim()}
                    className="gradient-primary hover-glow transition-spring px-6"
                  >
                    {isSearching ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Researching...</span>
                      </div>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        Research
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Example Topics */}
          <div className="mb-12">
            <p className="text-sm text-muted-foreground mb-4">Try these popular research topics:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {exampleTopics.map((topic, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchQuery(topic)}
                  className="glass-card hover-lift transition-spring text-sm"
                >
                  {topic}
                </Button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="glass-card p-6 hover-lift transition-smooth">
              <div className="flex items-center justify-center mb-3">
                <Target className="h-8 w-8 text-credibility-high" />
              </div>
              <h3 className="text-2xl font-bold text-credibility-high">98.5%</h3>
              <p className="text-sm text-muted-foreground">Research Accuracy</p>
            </div>
            <div className="glass-card p-6 hover-lift transition-smooth">
              <div className="flex items-center justify-center mb-3">
                <Clock className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-secondary">5 Min</h3>
              <p className="text-sm text-muted-foreground">Average Research Time</p>
            </div>
            <div className="glass-card p-6 hover-lift transition-smooth">
              <div className="flex items-center justify-center mb-3">
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-accent">10M+</h3>
              <p className="text-sm text-muted-foreground">Sources Analyzed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;