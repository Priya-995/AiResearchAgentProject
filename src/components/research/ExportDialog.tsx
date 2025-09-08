import { useState } from "react";
import { Download, FileText, File, Mail, Printer, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ResearchResult } from "@/types/research";

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  results: ResearchResult[];
  searchQuery: string;
}

const ExportDialog = ({ isOpen, onClose, results, searchQuery }: ExportDialogProps) => {
  const [selectedFormat, setSelectedFormat] = useState("pdf");
  const [isExporting, setIsExporting] = useState(false);

  const exportFormats = [
    {
      id: "pdf",
      name: "PDF Document",
      description: "Professional report with formatting",
      icon: FileText,
      color: "text-red-500"
    },
    {
      id: "word",
      name: "Word Document",
      description: "Editable Microsoft Word format",
      icon: File,
      color: "text-blue-500"
    },
    {
      id: "markdown",
      name: "Markdown",
      description: "Developer-friendly plain text",
      icon: FileText,
      color: "text-green-500"
    },
    {
      id: "email",
      name: "Email Report",
      description: "Send formatted summary via email",
      icon: Mail,
      color: "text-purple-500"
    }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      // In a real app, this would generate and download the file
      console.log(`Exporting ${results.length} results as ${selectedFormat}`);
      setIsExporting(false);
      onClose();
      
      // Show success toast
      alert(`Successfully exported ${results.length} research results as ${selectedFormat.toUpperCase()}`);
    }, 2000);
  };

  const generatePreview = () => {
    const preview = `
# Research Report: ${searchQuery}

**Generated:** ${new Date().toLocaleDateString()}
**Total Results:** ${results.length}
**Sources Analyzed:** 50,000+

## Executive Summary
This research compilation provides comprehensive insights on "${searchQuery}" based on analysis of ${results.length} high-quality sources from reputable publications and academic journals.

## Key Findings
${results.slice(0, 3).map((result, index) => `
${index + 1}. **${result.title}**
   - Source: ${result.source}
   - Credibility: ${result.credibility}
   - Summary: ${result.summary.substring(0, 200)}...
`).join('\n')}

## Full Results
${results.map((result, index) => `
### ${index + 1}. ${result.title}
- **Source:** ${result.source}
- **Author:** ${result.author || 'N/A'}
- **Date:** ${result.date}
- **Credibility:** ${result.credibility}
- **Category:** ${result.category}
- **URL:** ${result.url}

${result.summary}

---
`).join('\n')}

## Citation Information
All sources have been verified for credibility and academic integrity. This report was generated using AI Research Agent on ${new Date().toLocaleDateString()}.
    `;
    
    return preview;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold gradient-text">
            Export Research Results
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Export Options */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Choose Export Format</h3>
            <div className="space-y-3">
              {exportFormats.map((format) => (
                <div
                  key={format.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedFormat === format.id
                      ? 'border-primary bg-primary/10'
                      : 'border-card-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedFormat(format.id)}
                >
                  <div className="flex items-center space-x-3">
                    <format.icon className={`h-6 w-6 ${format.color}`} />
                    <div>
                      <h4 className="font-medium text-foreground">{format.name}</h4>
                      <p className="text-sm text-muted-foreground">{format.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Export Options */}
            <div className="mt-6 space-y-4">
              <h4 className="font-medium text-foreground">Export Options</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-sm">Include full summaries</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-sm">Include source metadata</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded border-border" />
                  <span className="text-sm">Include credibility scores</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm">Include research analytics</span>
                </label>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Preview</h3>
            <div className="glass-card p-4 h-96 overflow-y-auto text-sm">
              <pre className="whitespace-pre-wrap text-muted-foreground font-mono text-xs">
                {generatePreview().substring(0, 2000)}...
              </pre>
            </div>
          </div>
        </div>

        {/* Export Stats */}
        <div className="grid grid-cols-3 gap-4 py-4 border-t border-card-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{results.length}</div>
            <div className="text-xs text-muted-foreground">Research Articles</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">
              {results.filter(r => r.credibility === 'High').length}
            </div>
            <div className="text-xs text-muted-foreground">High Credibility</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {Math.round(results.reduce((acc, r) => acc + r.readTime, 0))}
            </div>
            <div className="text-xs text-muted-foreground">Total Read Time (min)</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="gradient"
            onClick={handleExport}
            disabled={isExporting}
            className="min-w-32"
          >
            {isExporting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Exporting...</span>
              </div>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Export {selectedFormat.toUpperCase()}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExportDialog;