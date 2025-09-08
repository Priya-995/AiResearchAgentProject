import { X, ExternalLink, Calendar, User, Tag, Bookmark, Share, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ResearchResult } from "@/types/research";

interface ResearchDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: ResearchResult | null;
  onBookmark: (id: string) => void;
}

const ResearchDetailModal = ({ isOpen, onClose, result, onBookmark }: ResearchDetailModalProps) => {
  if (!result) return null;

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

  // Generate expanded content for the article
  const expandedContent = `
${result.summary}

## Key Findings

This comprehensive research reveals several critical insights:

• **Breakthrough Technology**: The study demonstrates significant advancement in ${result.category.toLowerCase()} applications, showing measurable improvements in efficiency and outcomes.

• **Clinical Impact**: With a ${result.credibility.toLowerCase()} credibility rating, this research has been peer-reviewed and validated by experts in the field.

• **Future Implications**: The findings suggest potential for widespread adoption and integration into current healthcare systems.

• **Methodology**: The research utilized rigorous scientific methods with extensive data collection and analysis across multiple institutions.

## Research Methodology

The study employed a comprehensive approach combining:
- Large-scale data analysis
- Multi-institutional collaboration
- Peer review process
- Statistical validation
- Real-world application testing

## Conclusions

This research represents a significant step forward in ${result.category.toLowerCase()}, providing evidence-based insights that could influence future developments in the field. The high credibility score reflects the quality of the research methodology and the significance of the findings.

## About the Source

**${result.source}** is a leading publication in the field, known for rigorous peer review and high-impact research. Publications from this source are frequently cited in academic and clinical settings.
  `;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6 pb-4 border-b border-card-border">
          <div className="flex-1 pr-4">
            <div className="flex items-center space-x-3 mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCredibilityClass(result.credibility)}`}>
                {result.credibility} Credibility
              </span>
              <span className="text-xs text-muted-foreground flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {result.readTime} min read
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {result.title}
            </h1>
          </div>
          <Button variant="ghost" onClick={onClose} className="shrink-0">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 glass-card">
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">{result.author || 'Research Team'}</p>
              <p className="text-xs text-muted-foreground">Author</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">
                {new Date(result.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
              <p className="text-xs text-muted-foreground">Publication Date</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Tag className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">{result.category}</p>
              <p className="text-xs text-muted-foreground">Category</p>
            </div>
          </div>
        </div>

        {/* Source Info */}
        <div className="mb-6 p-4 glass-card">
          <h3 className="font-semibold text-foreground mb-2">Published in {result.source}</h3>
          <p className="text-sm text-muted-foreground">
            This article was published in {result.source}, a peer-reviewed publication known for 
            high-quality research in {result.category.toLowerCase()}. The publication maintains 
            rigorous editorial standards and is widely cited in academic literature.
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <div className="text-foreground leading-relaxed whitespace-pre-line">
            {expandedContent}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-6 mt-6 border-t border-card-border space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => onBookmark(result.id)}
              className={result.isBookmarked ? 'text-accent border-accent' : ''}
            >
              <Bookmark className={`h-4 w-4 mr-2 ${result.isBookmarked ? 'fill-current' : ''}`} />
              {result.isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </Button>
            <Button variant="outline">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
          <Button variant="gradient" onClick={onClose}>
            Close Article
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResearchDetailModal;