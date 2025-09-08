import { Search, Brain, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-card-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="relative">
              <Brain className="h-8 w-8 text-primary" />
              <div className="absolute inset-0 blur-sm bg-primary/30 rounded-full"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">AI Research Agent</h1>
              <p className="text-xs text-muted-foreground">Smart Research Assistant</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Button 
              variant="ghost" 
              className="text-foreground hover:text-primary transition-smooth"
              onClick={() => navigate('/')}
            >
              Home
            </Button>
            <Button 
              variant="ghost" 
              className="text-foreground hover:text-primary transition-smooth"
              onClick={() => navigate('/research')}
            >
              Research
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary transition-smooth">
              History
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary transition-smooth">
              Export
            </Button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button 
              size="sm" 
              variant="gradient"
              className="hover-glow transition-smooth"
              onClick={() => navigate('/research')}
            >
              <Search className="h-4 w-4 mr-2" />
              New Research
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;