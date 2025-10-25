import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Calendar as CalendarIcon, Clock, TrendingUp, TrendingDown, Minus, Sparkles, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { EconomicEvent } from "@shared/schema";

export default function Calendar() {
  const [impactFilter, setImpactFilter] = useState<"all" | "high" | "medium" | "low">("all");
  const [regionFilter, setRegionFilter] = useState<"all" | "US" | "EU" | "UK" | "Japan" | "China">("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | "central_bank" | "employment" | "inflation" | "gdp" | "pmi" | "retail_sales" | "trade">("all");

  const { data: events = [], isLoading } = useQuery<EconomicEvent[]>({
    queryKey: ["/api/calendar", { impactFilter, regionFilter, categoryFilter }],
  });

  const getImpactBadge = (impact: "high" | "medium" | "low") => {
    switch (impact) {
      case "high":
        return <Badge variant="destructive" className="bg-destructive/20 text-destructive border-destructive">High Impact</Badge>;
      case "medium":
        return <Badge className="bg-yellow-500/20 text-yellow-500 border-yellow-500">Medium Impact</Badge>;
      case "low":
        return <Badge className="bg-success/20 text-success border-success">Low Impact</Badge>;
    }
  };

  const getRegionBadge = (region: string) => {
    const colors: Record<string, string> = {
      US: "bg-blue-500/20 text-blue-400 border-blue-500",
      EU: "bg-yellow-500/20 text-yellow-400 border-yellow-500",
      UK: "bg-purple-500/20 text-purple-400 border-purple-500",
      Japan: "bg-red-500/20 text-red-400 border-red-500",
      China: "bg-red-600/20 text-red-400 border-red-600",
      Global: "bg-primary/20 text-primary border-primary"
    };
    return <Badge variant="outline" className={colors[region] || ""}>{region}</Badge>;
  };

  const getCategoryLabel = (category: string) => {
    return category.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">AI-Enhanced Economic Calendar</h1>
          <p className="text-muted-foreground">
            See actual vs forecast vs context. Know why events matter and what they mean for every asset.
          </p>
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold mb-3">Impact Level</h3>
              <Tabs value={impactFilter} onValueChange={(v) => setImpactFilter(v as any)}>
                <TabsList>
                  <TabsTrigger value="all" data-testid="filter-impact-all">All</TabsTrigger>
                  <TabsTrigger value="high" data-testid="filter-impact-high">High</TabsTrigger>
                  <TabsTrigger value="medium" data-testid="filter-impact-medium">Medium</TabsTrigger>
                  <TabsTrigger value="low" data-testid="filter-impact-low">Low</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Region</h3>
              <Tabs value={regionFilter} onValueChange={(v) => setRegionFilter(v as any)}>
                <TabsList className="flex-wrap h-auto">
                  <TabsTrigger value="all" data-testid="filter-region-all">All</TabsTrigger>
                  <TabsTrigger value="US" data-testid="filter-region-us">US</TabsTrigger>
                  <TabsTrigger value="EU" data-testid="filter-region-eu">EU</TabsTrigger>
                  <TabsTrigger value="UK" data-testid="filter-region-uk">UK</TabsTrigger>
                  <TabsTrigger value="Japan" data-testid="filter-region-japan">Japan</TabsTrigger>
                  <TabsTrigger value="China" data-testid="filter-region-china">China</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Category</h3>
              <Tabs value={categoryFilter} onValueChange={(v) => setCategoryFilter(v as any)}>
                <TabsList className="flex-wrap h-auto">
                  <TabsTrigger value="all" data-testid="filter-category-all">All</TabsTrigger>
                  <TabsTrigger value="central_bank" data-testid="filter-category-central-bank">Central Bank</TabsTrigger>
                  <TabsTrigger value="employment" data-testid="filter-category-employment">Employment</TabsTrigger>
                  <TabsTrigger value="inflation" data-testid="filter-category-inflation">Inflation</TabsTrigger>
                  <TabsTrigger value="gdp" data-testid="filter-category-gdp">GDP</TabsTrigger>
                  <TabsTrigger value="pmi" data-testid="filter-category-pmi">PMI</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </Card>

        {/* Events List */}
        <div className="space-y-4">
          {isLoading ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-3" />
                <p>Loading economic events...</p>
              </div>
            </Card>
          ) : events.length === 0 ? (
            <Card className="p-12">
              <div className="text-center text-muted-foreground">
                <CalendarIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No events match your filters</p>
              </div>
            </Card>
          ) : (
            events.map((event) => (
              <Card key={event.id} className="p-6 hover-elevate transition-all" data-testid={`event-${event.id}`}>
                {/* Event Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-semibold text-lg">{event.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.time).toLocaleString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                          timeZoneName: 'short'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {getImpactBadge(event.impact)}
                    {getRegionBadge(event.region)}
                    <Badge variant="outline">{getCategoryLabel(event.category)}</Badge>
                  </div>
                </div>

                {/* Event Data */}
                <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-background/50 rounded-lg">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Actual</p>
                    <p className="text-xl font-mono font-bold" data-testid={`actual-${event.id}`}>
                      {event.actual || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Forecast</p>
                    <p className="text-xl font-mono" data-testid={`forecast-${event.id}`}>
                      {event.forecast}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Previous</p>
                    <p className="text-xl font-mono text-muted-foreground" data-testid={`previous-${event.id}`}>
                      {event.previous}
                    </p>
                  </div>
                </div>

                {/* AI Insight */}
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg mb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm mb-2">AI Insight</h4>
                      <p className="text-sm leading-relaxed">{event.aiInsight}</p>
                    </div>
                  </div>
                </div>

                {/* Affected Assets */}
                <div>
                  <h4 className="text-sm font-semibold mb-2">Affected Assets</h4>
                  <div className="flex flex-wrap gap-2">
                    {event.affectedAssets.map((asset, idx) => (
                      <Badge
                        key={idx}
                        variant="outline"
                        className="flex items-center gap-1"
                        data-testid={`affected-asset-${idx}`}
                      >
                        {asset.direction === "up" && <TrendingUp className="h-3 w-3 text-success" />}
                        {asset.direction === "down" && <TrendingDown className="h-3 w-3 text-destructive" />}
                        {asset.direction === "neutral" && <Minus className="h-3 w-3" />}
                        <span className="font-mono">{asset.symbol}</span>
                      </Badge>
                    ))}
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
