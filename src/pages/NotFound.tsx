import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="glass-card p-12 max-w-md mx-auto">
          <div className="text-8xl font-bold gradient-text mb-4">404</div>
          <h1 className="mb-4 text-2xl font-bold text-foreground">Page Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="space-y-3">
            <Button 
              variant="gradient" 
              onClick={() => navigate('/')}
              className="w-full"
            >
              <Home className="h-4 w-4 mr-2" />
              Return to Home
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate('/research')}
              className="w-full"
            >
              <Search className="h-4 w-4 mr-2" />
              Start Research
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
