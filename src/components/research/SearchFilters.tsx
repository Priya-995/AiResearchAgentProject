import { useState } from "react";
import { Filter, Calendar, Shield, Globe, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SearchFiltersProps {
  onFiltersChange: (filters: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const SearchFilters = ({ onFiltersChange, isOpen, onToggle }: SearchFiltersProps) => {
  const [activeFilters, setActiveFilters] = useState({
    dateRange: "",
    credibility: [],
    sources: [],
    category: ""
  });

  const credibilityOptions = ["High", "Medium", "Low"];
  const sourceOptions = ["Nature Medicine", "Science", "The Lancet", "IEEE", "Medical Journals", "Research Papers"];
  const categoryOptions = ["Healthcare", "Medical Technology", "Neuroscience", "Digital Health", "Pharmaceuticals", "Mental Health"];
  const dateRangeOptions = ["Last 24 hours", "Last week", "Last month", "Last 3 months", "Last year", "All time"];

  const handleFilterChange = (type: string, value: any) => {
    const newFilters = { ...activeFilters, [type]: value };
    setActiveFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const emptyFilters = {
      dateRange: "",
      credibility: [],
      sources: [],
      category: ""
    };
    setActiveFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (activeFilters.dateRange) count++;
    if (activeFilters.credibility.length > 0) count++;
    if (activeFilters.sources.length > 0) count++;
    if (activeFilters.category) count++;
    return count;
  };

  return (
    <div className="glass-card">
      {/* Filter Toggle Button */}
      <Button
        variant="glass"
        onClick={onToggle}
        className="w-full justify-between p-4"
      >
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {getActiveFilterCount() > 0 && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {getActiveFilterCount()}
            </span>
          )}
        </div>
        <div className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </div>
      </Button>

      {/* Filter Content */}
      {isOpen && (
        <div className="p-4 space-y-6 border-t border-card-border">
          {/* Date Range */}
          <div>
            <label className="flex items-center text-sm font-medium text-foreground mb-2">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </label>
            <Select value={activeFilters.dateRange} onValueChange={(value) => handleFilterChange('dateRange', value)}>
              <SelectTrigger className="glass-input">
                <SelectValue placeholder="Select time period" />
              </SelectTrigger>
              <SelectContent>
                {dateRangeOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Credibility */}
          <div>
            <label className="flex items-center text-sm font-medium text-foreground mb-2">
              <Shield className="h-4 w-4 mr-2" />
              Credibility Level
            </label>
            <div className="space-y-2">
              {credibilityOptions.map((option) => (
                <label key={option} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeFilters.credibility.includes(option)}
                    onChange={(e) => {
                      const newCredibility = e.target.checked
                        ? [...activeFilters.credibility, option]
                        : activeFilters.credibility.filter(c => c !== option);
                      handleFilterChange('credibility', newCredibility);
                    }}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    option === 'High' ? 'credibility-high' :
                    option === 'Medium' ? 'credibility-medium' :
                    'credibility-low'
                  }`}>
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center text-sm font-medium text-foreground mb-2">
              <Globe className="h-4 w-4 mr-2" />
              Category
            </label>
            <Select value={activeFilters.category} onValueChange={(value) => handleFilterChange('category', value)}>
              <SelectTrigger className="glass-input">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Clear Filters */}
          {getActiveFilterCount() > 0 && (
            <Button
              variant="outline"
              onClick={clearAllFilters}
              className="w-full"
            >
              <X className="h-4 w-4 mr-2" />
              Clear All Filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilters;