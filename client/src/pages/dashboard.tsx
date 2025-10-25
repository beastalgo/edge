import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Search, TrendingUp, TrendingDown, Clock, ChevronRight, Loader2 } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { TradingViewWidget } from "@/components/trading-view-widget";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Headline, Asset, ChartAnalysis, MarketSentiment } from "@shared/schema";

export default function Dashboard() {
  const [selectedAsset, setSelectedAsset] = useState("EURUSD");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"forex" | "commodities" | "indices" | "bonds" | "crypto">("forex");

  // Fetch assets
  const { data: assets = [], isLoading: assetsLoading } = useQuery<Asset[]>({
    queryKey: ["/api/assets", { category: selectedCategory }],
  });

  // Fetch headlines
  const { data: headlines = [], isLoading: headlinesLoading } = useQuery<Headline[]>({
    queryKey: ["/api/headlines"],
  });

  // Fetch market sentiment
  const { data: sentiment } = useQuery<MarketSentiment>({
    queryKey: ["/api/sentiment"],
  });

  // Chart analysis mutation
  const { mutate: analyzeChart, isPending: isAnalyzing, data: analysis } = useMutation<ChartAnalysis>({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/ai/analyze-chart", {
        symbol: selectedAsset,
        timeframe: "1H"
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chart-analysis"] });
    }
  });

  const filteredAssets = assets.filter(asset =>
    asset.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getImpactColor = (impact: "high" | "medium" | "low") => {
    switch (impact) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-success";
    }
  };

  const getImpactBadge = (impact: "high" | "medium" | "low") => {
    switch (impact) {
      case "high": return <Badge variant="destructive" className="text-xs">High</Badge>;
      case "medium": return <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500 text-xs">Medium</Badge>;
      case "low": return <Badge className="bg-success/20 text-success border-success text-xs">Low</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-[280px_1fr_400px] gap-6 h-full">
        {/* Left Sidebar - Asset Selector */}
        <div className="space-y-4 overflow-y-auto">
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Asset Selector</h3>
            
            <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as any)} className="mb-4">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="forex" className="text-xs" data-testid="tab-forex">Forex</TabsTrigger>
                <TabsTrigger value="commodities" className="text-xs" data-testid="tab-commodities">Comm</TabsTrigger>
                <TabsTrigger value="indices" className="text-xs" data-testid="tab-indices">Indices</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search assets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-assets"
              />
            </div>

            <div className="space-y-2">
              {assetsLoading ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                  <p className="text-sm">Loading assets...</p>
                </div>
              ) : (
                filteredAssets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset.symbol)}
                    className={`w-full p-3 rounded-lg text-left transition-all hover-elevate ${
                      selectedAsset === asset.symbol ? "bg-primary/10 border border-primary" : "border border-border"
                    }`}
                    data-testid={`button-asset-${asset.symbol}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono font-semibold text-sm">{asset.symbol}</span>
                      <span className={`text-sm font-mono ${asset.change >= 0 ? "text-success" : "text-destructive"}`}>
                        {asset.change >= 0 ? "+" : ""}{asset.changePercent.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{asset.name}</span>
                      <span className="text-sm font-mono">{asset.price.toFixed(asset.category === "forex" ? 5 : 2)}</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-4">
            <h4 className="font-semibold mb-3 text-sm">Top Movers</h4>
            <div className="space-y-2">
              {assets.slice(0, 3).map((asset) => (
                <div key={asset.id} className="flex items-center justify-between text-sm">
                  <span className="font-mono text-xs">{asset.symbol}</span>
                  <div className="flex items-center gap-1">
                    {asset.change >= 0 ? (
                      <TrendingUp className="h-3 w-3 text-success" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-destructive" />
                    )}
                    <span className={`font-mono text-xs ${asset.change >= 0 ? "text-success" : "text-destructive"}`}>
                      {asset.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Center - Chart */}
        <div className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold font-mono">{selectedAsset}</h2>
              <p className="text-sm text-muted-foreground">Live Trading Chart</p>
            </div>

            {/* TradingView Widget */}
            <div className="bg-background/50 rounded-lg border border-border overflow-hidden" style={{ height: "500px" }}>
              <TradingViewWidget symbol={selectedAsset} />
            </div>

            <div className="mt-4">
              <Button
                onClick={() => analyzeChart()}
                disabled={isAnalyzing}
                size="lg"
                className="w-full"
                data-testid="button-analyze-chart"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Chart...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Analyze Chart with AI
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Right - AI Insights */}
        <div className="space-y-4 overflow-y-auto">
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Market Insights
            </h3>

            <Tabs defaultValue="analysis" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="analysis" className="text-xs" data-testid="tab-analysis">Analysis</TabsTrigger>
                <TabsTrigger value="headlines" className="text-xs" data-testid="tab-headlines">Headlines</TabsTrigger>
                <TabsTrigger value="sentiment" className="text-xs" data-testid="tab-sentiment">Sentiment</TabsTrigger>
              </TabsList>

              <TabsContent value="analysis" className="space-y-4 mt-4">
                {analysis ? (
                  <div className="space-y-4" data-testid="analysis-result">
                    <div>
                      <h4 className="text-sm font-semibold mb-2">Pattern Detected</h4>
                      <Badge variant="outline" className="mb-2">{analysis.pattern || "Unknown"}</Badge>
                      <p className="text-sm text-muted-foreground">{analysis.analysis || "No analysis available"}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Sentiment</h4>
                      <Badge className={
                        analysis.sentiment === "bullish" ? "bg-success" :
                        analysis.sentiment === "bearish" ? "bg-destructive" :
                        "bg-muted"
                      }>
                        {analysis.sentiment?.toUpperCase() || "NEUTRAL"}
                      </Badge>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Key Levels</h4>
                      <div className="space-y-2 text-sm font-mono">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Target:</span>
                          <span className="text-success">{analysis.target || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Entry:</span>
                          <span>{analysis.entryLevel || "N/A"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Stop Loss:</span>
                          <span className="text-destructive">{analysis.stopLoss || "N/A"}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Confidence</h4>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${analysis.confidence || 0}%` }}
                          />
                        </div>
                        <span className="text-sm font-mono">{analysis.confidence || 0}%</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Click "Analyze Chart" to get AI insights</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="headlines" className="space-y-3 mt-4">
                {headlinesLoading ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                    <p className="text-sm">Loading headlines...</p>
                  </div>
                ) : (
                  headlines.slice(0, 5).map((headline) => (
                    <div key={headline.id} className="p-3 rounded-lg border border-border hover-elevate transition-all" data-testid={`headline-${headline.id}`}>
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(headline.timestamp).toLocaleTimeString()}
                        </span>
                        {getImpactBadge(headline.impact)}
                      </div>
                      <h4 className="text-sm font-semibold mb-2 leading-tight">{headline.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{headline.aiSummary}</p>
                      <div className="flex flex-wrap gap-1">
                        {headline.affectedAssets.slice(0, 3).map((asset, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {asset.symbol}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </TabsContent>

              <TabsContent value="sentiment" className="space-y-4 mt-4">
                {sentiment && (
                  <>
                    <div>
                      <h4 className="text-sm font-semibold mb-3">Overall Market Sentiment</h4>
                      <div className="relative h-4 bg-gradient-to-r from-destructive via-muted to-success rounded-full mb-2">
                        <div
                          className="absolute h-6 w-6 bg-primary rounded-full border-2 border-background top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all"
                          style={{ left: `${((sentiment.overall + 100) / 200) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-center text-muted-foreground">{sentiment.description}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Fear & Greed Index</h4>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all"
                            style={{ width: `${sentiment.fearGreedIndex}%` }}
                          />
                        </div>
                        <span className="text-sm font-mono font-semibold">{sentiment.fearGreedIndex}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Risk Profile</h4>
                      <Badge className={
                        sentiment.riskOnOff === "risk-on" ? "bg-success" :
                        sentiment.riskOnOff === "risk-off" ? "bg-destructive" :
                        "bg-muted"
                      }>
                        {sentiment.riskOnOff.toUpperCase()}
                      </Badge>
                    </div>
                  </>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
