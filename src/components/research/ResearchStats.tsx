import { Target, Clock, Globe, TrendingUp } from "lucide-react";

interface ResearchStatsProps {
  totalResults: number;
  searchTime: number;
  averageCredibility: number;
  sourcesAnalyzed: number;
}

const ResearchStats = ({ totalResults, searchTime, averageCredibility, sourcesAnalyzed }: ResearchStatsProps) => {
  const getCredibilityColor = (score: number) => {
    if (score >= 80) return "text-credibility-high";
    if (score >= 60) return "text-credibility-medium";
    return "text-credibility-low";
  };

  const stats = [
    {
      icon: Globe,
      label: "Sources Found",
      value: totalResults.toLocaleString(),
      color: "text-primary"
    },
    {
      icon: Clock,
      label: "Search Time",
      value: `${searchTime.toFixed(1)}s`,
      color: "text-secondary"
    },
    {
      icon: Target,
      label: "Avg. Credibility",
      value: `${averageCredibility}%`,
      color: getCredibilityColor(averageCredibility)
    },
    {
      icon: TrendingUp,
      label: "Sources Analyzed",
      value: sourcesAnalyzed.toLocaleString(),
      color: "text-accent"
    }
  ];

  return (
    <div className="glass-card p-6 mb-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Research Analytics</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-2">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div className={`text-2xl font-bold ${stat.color} mb-1`}>
              {stat.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResearchStats;