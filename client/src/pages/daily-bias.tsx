import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardLayout } from "@/components/dashboard-layout";
import { TrendingUp, TrendingDown, Target, AlertCircle, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { DailyBias } from "@shared/schema";

export default function DailyBiasPage() {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "forex" | "commodities" | "indices" | "bonds" | "crypto">("all");

  const { data: biases = [], isLoading } = useQuery<DailyBias[]>({
    queryKey: ["/api/daily-bias", { category: categoryFilter }],
  });

  const getBiasColor = (bias: "bullish" | "bearish" | "neutral") => {
    switch (bias) {
      case "bullish": return "text-success";
      case "bearish": return "text-destructive";
      case "neutral": return "text-muted-foreground";
    }
  };

  const getBiasBadge = (bias: "bullish" | "bearish" | "neutral") => {
    switch (bias) {
      case "bullish":
        return (
          <Badge className="bg-success/20 text-success border-success text-base px-4 py-1">
            <TrendingUp className="mr-2 h-4 w-4" />
            BULLISH
          </Badge>
        );
      case "bearish":
        return (
          <Badge className="bg-destructive/20 text-destructive border-destructive text-base px-4 py-1">
            <TrendingDown className="mr-2 h-4 w-4" />
            BEARISH
          </Badge>
        );
      case "neutral":
        return (
          <Badge variant="outline" className="text-base px-4 py-1">
            NEUTRAL
          </Badge>
        );
    }
  };

  const getVolatilityBadge = (volatility: "low" | "medium" | "high") => {
    switch (volatility) {
      case "high":
        return <Badge variant="destructive">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500">Medium</Badge>;
      case "low":
        return <Badge className="bg-success/20 text-success border-success">Low</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Daily Market Bias</h1>
          <p className="text-muted-foreground">
            AI-generated daily market bias with price targets, key levels, and region-specific volatility analysis
          </p>
        </div>

        {/* Category Filter */}
        <Card className="p-6">
          <h3 className="text-sm font-semibold mb-3">Asset Category</h3>
          <Tabs value={categoryFilter} onValueChange={(v) => setCategoryFilter(v as any)}>
            <TabsList className="grid grid-cols-6 w-full">
              <TabsTrigger value="all" data-testid="filter-all">All</TabsTrigger>
              <TabsTrigger value="forex" data-testid="filter-forex">Forex</TabsTrigger>
              <TabsTrigger value="commodities" data-testid="filter-commodities">Commodities</TabsTrigger>
              <TabsTrigger value="indices" data-testid="filter-indices">Indices</TabsTrigger>
              <TabsTrigger value="bonds" data-testid="filter-bonds">Bonds</TabsTrigger>
              <TabsTrigger value="crypto" data-testid="filter-crypto">Crypto</TabsTrigger>
            </TabsList>
          </Tabs>
        </Card>

        {/* Bias Cards Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {isLoading ? (
            <Card className="p-12 md:col-span-2 xl:col-span-3">
              <div className="text-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3" />
                <p>Loading daily bias...</p>
              </div>
            </Card>
          ) : biases.length === 0 ? (
            <Card className="p-12 md:col-span-2 xl:col-span-3">
              <div className="text-center text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No bias data available</p>
              </div>
            </Card>
          ) : (
            biases.map((bias) => (
              <Card key={bias.id} className="p-6 hover-elevate transition-all" data-testid={`bias-${bias.id}`}>
                {/* Header */}
                <div className="mb-4">
                  <h2 className="text-2xl font-bold font-mono mb-1" data-testid={`symbol-${bias.id}`}>
                    {bias.asset}
                  </h2>
                  <p className="text-sm text-muted-foreground">{bias.assetName}</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-xl font-mono font-semibold" data-testid={`price-${bias.id}`}>
                      {bias.current.toFixed(bias.category === "forex" ? 5 : 2)}
                    </span>
                    <span className={`text-sm font-mono ${bias.change >= 0 ? "text-success" : "text-destructive"}`} data-testid={`change-${bias.id}`}>
                      {bias.change >= 0 ? "↑" : "↓"} {bias.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>

                <div className="h-px bg-border mb-4" />

                {/* Daily Bias */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Daily Bias</span>
                  </div>
                  {getBiasBadge(bias.bias)}
                </div>

                {/* Price Targets */}
                <div className="space-y-2 mb-4">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Price Targets
                  </h3>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between items-center p-2 bg-success/5 rounded">
                      <span className="text-muted-foreground">Bullish Target:</span>
                      <span className="text-success font-semibold" data-testid={`bullish-target-${bias.id}`}>
                        {bias.bullishTarget.toFixed(bias.category === "forex" ? 5 : 2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-background/50 rounded">
                      <span className="text-muted-foreground">Resistance:</span>
                      <span data-testid={`resistance-${bias.id}`}>
                        {bias.resistance.toFixed(bias.category === "forex" ? 5 : 2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-background/50 rounded">
                      <span className="text-muted-foreground">Support:</span>
                      <span data-testid={`support-${bias.id}`}>
                        {bias.support.toFixed(bias.category === "forex" ? 5 : 2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-destructive/5 rounded">
                      <span className="text-muted-foreground">Bearish Target:</span>
                      <span className="text-destructive font-semibold" data-testid={`bearish-target-${bias.id}`}>
                        {bias.bearishTarget.toFixed(bias.category === "forex" ? 5 : 2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Drivers */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold mb-2">Key Drivers</h3>
                  <ul className="space-y-1">
                    {bias.keyDrivers.map((driver, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{driver}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Volatility & Region */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Volatility</p>
                    {getVolatilityBadge(bias.volatility)}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">Region Focus</p>
                    <p className="text-sm font-medium">{bias.regionFocus}</p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
