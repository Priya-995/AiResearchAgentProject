import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Download, Filter, ArrowLeft, SortDesc, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResultCard from "@/components/research/ResultCard";
import SearchFilters from "@/components/research/SearchFilters";
import ResearchStats from "@/components/research/ResearchStats";
import ExportDialog from "@/components/research/ExportDialog";
import ResearchDetailModal from "@/components/research/ResearchDetailModal";
import { mockResearchResults } from "@/data/mockResearch";
import { ResearchResult } from "@/types/research";

const ResearchResults = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || "AI in Healthcare 2024");
  const [results, setResults] = useState<ResearchResult[]>(mockResearchResults);
  const [filteredResults, setFilteredResults] = useState<ResearchResult[]>(mockResearchResults);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [selectedResult, setSelectedResult] = useState<ResearchResult | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Research statistics
  const searchTime = 2.3;
  const averageCredibility = 88;
  const sourcesAnalyzed = 50000;

  useEffect(() => {
    // Apply filters and sorting to results
    let filtered = [...results];
    
    // Apply sorting
    if (sortBy === "date") {
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortBy === "credibility") {
      filtered.sort((a, b) => {
        const credibilityOrder = { "High": 3, "Medium": 2, "Low": 1 };
        return credibilityOrder[b.credibility] - credibilityOrder[a.credibility];
      });
    }
    
    setFilteredResults(filtered);
  }, [results, sortBy]);

  const handleSearch = async () => {
    setIsLoading(true);
    // Simulate search delay
    setTimeout(() => {
      setIsLoading(false);
      // In a real app, this would make an API call
    }, 1500);
  };

  const handleBookmark = (id: string) => {
    setResults(prev => prev.map(result => 
      result.id === id ? { ...result, isBookmarked: !result.isBookmarked } : result
    ));
  };

  const handleReadMore = (result: ResearchResult) => {
    setSelectedResult(result);
    setIsDetailModalOpen(true);
  };

  const handleFiltersChange = (filters: any) => {
    let filtered = [...results];
    
    if (filters.credibility.length > 0) {
      filtered = filtered.filter(result => filters.credibility.includes(result.credibility));
    }
    
    if (filters.category) {
      filtered = filtered.filter(result => result.category === filters.category);
    }
    
    setFilteredResults(filtered);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Button variant="ghost" className="text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </div>

        {/* Search Bar */}
        <div className="glass-card p-4 mb-8">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Refine your search..."
                className="pl-10 glass-input text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={isLoading} variant="gradient">
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Research Stats */}
        <ResearchStats
          totalResults={filteredResults.length}
          searchTime={searchTime}
          averageCredibility={averageCredibility}
          sourcesAnalyzed={sourcesAnalyzed}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters
              onFiltersChange={handleFiltersChange}
              isOpen={isFiltersOpen}
              onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
            />
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {filteredResults.length} Research Results
                </h2>
                <p className="text-muted-foreground">
                  for "{searchQuery}"
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                {/* Sort Options */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="glass-input px-3 py-2 text-sm"
                >
                  <option value="relevance">Sort by Relevance</option>
                  <option value="date">Sort by Date</option>
                  <option value="credibility">Sort by Credibility</option>
                </select>

                {/* Export Button */}
                <Button
                  variant="gradient"
                  onClick={() => setIsExportOpen(true)}
                  className="whitespace-nowrap"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Results
                </Button>
              </div>
            </div>

            {/* Results Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="glass-card p-6 animate-pulse">
                    <div className="h-4 bg-muted rounded mb-4"></div>
                    <div className="h-6 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded mb-4"></div>
                    <div className="h-16 bg-muted rounded"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredResults.map((result) => (
                  <ResultCard
                    key={result.id}
                    result={result}
                    onBookmark={handleBookmark}
                    onReadMore={handleReadMore}
                  />
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && filteredResults.length === 0 && (
              <div className="text-center py-12">
                <div className="glass-card p-8 max-w-md mx-auto">
                  <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No results found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or filters to find what you're looking for.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Export Dialog */}
        <ExportDialog
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          results={filteredResults}
          searchQuery={searchQuery}
        />

        {/* Research Detail Modal */}
        <ResearchDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          result={selectedResult}
          onBookmark={handleBookmark}
        />
      </main>

      <Footer />
    </div>
  );
};

export default ResearchResults;