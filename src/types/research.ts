export interface ResearchResult {
  id: string;
  title: string;
  source: string;
  credibility: "High" | "Medium" | "Low";
  date: string;
  summary: string;
  url: string;
  author?: string;
  readTime: number;
  category: string;
  isBookmarked?: boolean;
}

export interface ResearchQuery {
  query: string;
  filters: {
    dateRange?: string;
    credibility?: string[];
    sources?: string[];
    category?: string;
  };
  results: ResearchResult[];
  totalResults: number;
  searchTime: number;
  averageCredibility: number;
}