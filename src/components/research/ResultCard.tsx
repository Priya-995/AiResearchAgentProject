import { useState } from "react";
import { Bookmark, ExternalLink, Clock, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResearchResult } from "@/types/research";

interface ResultCardProps {
  result: ResearchResult;
  onBookmark: (id: string) => void;
  onReadMore: (result: ResearchResult) => void;
}

const ResultCard = ({ result, onBookmark, onReadMore }: ResultCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const getCredibilityClass = (credibility: string) => {
    switch (credibility) {
      case "High":
        return "credibility-high";
      case "Medium":
        return "credibility-medium";
      case "Low":
        return "credibility-low";
      default:
        return "credibility-medium";
    }
  };

  return (
    <div
      className="glass-card p-6 hover-lift transition-spring group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCredibilityClass(result.credibility)}`}>
            {result.credibility}
          </span>
          <span className="text-xs text-muted-foreground flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {result.readTime} min read
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onBookmark(result.id)}
          className={`transition-colors ${result.isBookmarked ? 'text-accent' : 'text-muted-foreground hover:text-accent'}`}
        >
          <Bookmark className={`h-4 w-4 ${result.isBookmarked ? 'fill-current' : ''}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
          {result.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-3">
          {result.summary}
        </p>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
        <div className="flex items-center space-x-4">
          <span className="font-medium text-foreground">{result.source}</span>
          {result.author && (
            <span className="flex items-center">
              <User className="h-3 w-3 mr-1" />
              {result.author}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Tag className="h-3 w-3" />
          <span>{result.category}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-card-border">
        <span className="text-xs text-muted-foreground">
          {new Date(result.date).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
          })}
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80 transition-colors"
          onClick={() => onReadMore(result)}
        >
          <span className="mr-2">Read More</span>
          <ExternalLink className="h-3 w-3" />
        </Button>
      </div>

    </div>
  );
};

export default ResultCard;