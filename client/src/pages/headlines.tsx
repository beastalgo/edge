import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Search, Clock, Sparkles, TrendingUp, TrendingDown, Minus, Newspaper, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Headline } from "@shared/schema";

export default function Headlines() {
  const [searchQuery, setSearchQuery] = useState("");
  const [assetFilter, setAssetFilter] = useState<"all" | "forex" | "stocks" | "commodities" | "crypto">("all");
  const [sentimentFilter, setSentimentFilter] = useState<"all" | "bullish" | "bearish" | "neutral">("all");

  const { data: headlines = [], isLoading } = useQuery<Headline[]>({
    queryKey: ["/api/headlines", { assetFilter, sentimentFilter }],
  });

  const filteredHeadlines = headlines.filter(headline =>
    headline.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    headline.aiSummary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getImpactBadge = (impact: "high" | "medium" | "low") => {
    switch (impact) {
      case "high":
        return <Badge variant="destructive" className="bg-destructive/20 text-destructive border-destructive">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500">Medium</Badge>;
      case "low":
        return <Badge className="bg-success/20 text-success border-success">Low</Badge>;
    }
  };

  const getSentimentBadge = (sentiment: "bullish" | "bearish" | "neutral") => {
    switch (sentiment) {
      case "bullish":
        return <Badge className="bg-success/20 text-success border-success">Bullish</Badge>;
      case "bearish":
        return <Badge className="bg-destructive/20 text-destructive border-destructive">Bearish</Badge>;
      case "neutral":
        return <Badge variant="outline">Neutral</Badge>;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return time.toLocaleDateString();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Market Headlines</h1>
          <p className="text-muted-foreground">
            Real-time news flow with AI analysis explaining what's driving markets
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search headlines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-headlines"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold mb-3">Asset Class</h3>
                <Tabs value={assetFilter} onValueChange={(v) => setAssetFilter(v as any)}>
                  <TabsList className="grid grid-cols-5 w-full">
                    <TabsTrigger value="all" className="text-xs" data-testid="filter-asset-all">All</TabsTrigger>
                    <TabsTrigger value="forex" className="text-xs" data-testid="filter-asset-forex">Forex</TabsTrigger>
                    <TabsTrigger value="stocks" className="text-xs" data-testid="filter-asset-stocks">Stocks</TabsTrigger>
                    <TabsTrigger value="commodities" className="text-xs" data-testid="filter-asset-commodities">Comm</TabsTrigger>
                    <TabsTrigger value="crypto" className="text-xs" data-testid="filter-asset-crypto">Crypto</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Sentiment</h3>
                <Tabs value={sentimentFilter} onValueChange={(v) => setSentimentFilter(v as any)}>
                  <TabsList className="grid grid-cols-4 w-full">
                    <TabsTrigger value="all" className="text-xs" data-testid="filter-sentiment-all">All</TabsTrigger>
                    <TabsTrigger value="bullish" className="text-xs" data-testid="filter-sentiment-bullish">Bullish</TabsTrigger>
                    <TabsTrigger value="bearish" className="text-xs" data-testid="filter-sentiment-bearish">Bearish</TabsTrigger>
                    <TabsTrigger value="neutral" className="text-xs" data-testid="filter-sentiment-neutral">Neutral</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>
          </div>
        </Card>

        {/* Headlines Feed */}
        <div className="space-y-4">
          {isLoading ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3" />
                <p>Loading headlines...</p>
              </div>
            </Card>
          ) : filteredHeadlines.length === 0 ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <Newspaper className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No headlines match your search</p>
              </div>
            </Card>
          ) : (
            filteredHeadlines.map((headline) => (
              <Card key={headline.id} className="p-6 hover-elevate transition-all" data-testid={`headline-${headline.id}`}>
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span data-testid={`time-${headline.id}`}>{getTimeAgo(headline.timestamp)}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {headline.breaking && (
                      <Badge variant="destructive" className="animate-pulse">
                        BREAKING
                      </Badge>
                    )}
                    {getImpactBadge(headline.impact)}
                    {getSentimentBadge(headline.sentiment)}
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold mb-4 leading-tight" data-testid={`title-${headline.id}`}>
                  {headline.title}
                </h2>

                {/* AI Analysis */}
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg mb-4">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-sm mb-2">AI Analysis</h3>
                      <p className="text-sm leading-relaxed" data-testid={`summary-${headline.id}`}>
                        {headline.aiSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Market Impact */}
                <div>
                  <h3 className="text-sm font-semibold mb-3">Market Impact</h3>
                  <div className="space-y-2">
                    {headline.affectedAssets.map((asset, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 bg-background/50 rounded-lg"
                        data-testid={`impact-${idx}`}
                      >
                        <div className="flex items-center gap-2">
                          {asset.direction === "up" && <TrendingUp className="h-5 w-5 text-success" />}
                          {asset.direction === "down" && <TrendingDown className="h-5 w-5 text-destructive" />}
                          {asset.direction === "neutral" && <Minus className="h-5 w-5 text-muted-foreground" />}
                          <span className="font-mono font-semibold">{asset.symbol}</span>
                        </div>
                        <span className={`text-sm font-medium ${
                          asset.direction === "up" ? "text-success" :
                          asset.direction === "down" ? "text-destructive" :
                          "text-muted-foreground"
                        }`}>
                          {asset.direction === "up" ? "Bullish pressure expected" :
                           asset.direction === "down" ? "Bearish pressure expected" :
                           "Neutral impact"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Source */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Source: <span className="font-medium">{headline.source}</span>
                  </p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
