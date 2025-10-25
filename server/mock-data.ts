import type { Headline, EconomicEvent, DailyBias, Asset, MarketSentiment } from "@shared/schema";

// Mock data generators for realistic market data

export function generateAssets(category: string = "forex"): Asset[] {
  const assetsByCategory: Record<string, Array<{ symbol: string; name: string; basePrice: number }>> = {
    forex: [
      { symbol: "EURUSD", name: "Euro / US Dollar", basePrice: 1.0845 },
      { symbol: "GBPUSD", name: "British Pound / US Dollar", basePrice: 1.2675 },
      { symbol: "USDJPY", name: "US Dollar / Japanese Yen", basePrice: 149.85 },
      { symbol: "AUDUSD", name: "Australian Dollar / US Dollar", basePrice: 0.6542 },
      { symbol: "USDCAD", name: "US Dollar / Canadian Dollar", basePrice: 1.3845 },
    ],
    commodities: [
      { symbol: "XAUUSD", name: "Gold", basePrice: 2045.50 },
      { symbol: "XAGUSD", name: "Silver", basePrice: 24.85 },
      { symbol: "USOIL", name: "US Crude Oil", basePrice: 78.45 },
      { symbol: "UKOIL", name: "Brent Crude Oil", basePrice: 82.30 },
      { symbol: "NATGAS", name: "Natural Gas", basePrice: 2.85 },
    ],
    indices: [
      { symbol: "SPX500", name: "S&P 500", basePrice: 4785.25 },
      { symbol: "NAS100", name: "NASDAQ 100", basePrice: 16842.50 },
      { symbol: "DJI30", name: "Dow Jones", basePrice: 37245.80 },
      { symbol: "UK100", name: "FTSE 100", basePrice: 7685.40 },
      { symbol: "GER40", name: "DAX", basePrice: 16542.30 },
    ],
    bonds: [
      { symbol: "US10Y", name: "US 10-Year Treasury", basePrice: 4.25 },
      { symbol: "US30Y", name: "US 30-Year Treasury", basePrice: 4.45 },
      { symbol: "DE10Y", name: "German 10-Year Bund", basePrice: 2.35 },
    ],
    crypto: [
      { symbol: "BTCUSD", name: "Bitcoin", basePrice: 42500 },
      { symbol: "ETHUSD", name: "Ethereum", basePrice: 2245 },
      { symbol: "XRPUSD", name: "Ripple", basePrice: 0.58 },
    ],
  };

  const assets = assetsByCategory[category] || assetsByCategory.forex;
  
  return assets.map((asset, index) => {
    const changePercent = (Math.random() - 0.5) * 4; // -2% to +2%
    const change = asset.basePrice * (changePercent / 100);
    
    return {
      id: `${category}-${index}`,
      symbol: asset.symbol,
      name: asset.name,
      category: category as any,
      price: asset.basePrice + change,
      change,
      changePercent,
      sparkline: Array.from({ length: 20 }, (_, i) => 
        asset.basePrice + (Math.random() - 0.5) * asset.basePrice * 0.02
      ),
    };
  });
}

export function generateHeadlines(): Headline[] {
  const headlines: Omit<Headline, "id">[] = [
    {
      timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
      title: "Federal Reserve Holds Rates Steady, Signals Possible Cuts in 2025",
      source: "Reuters",
      aiSummary: "The Fed maintaining current interest rates while hinting at future cuts suggests a cautious approach to monetary policy. This typically supports risk assets and puts mild pressure on the USD. Watch for continued inflation data to guide timing of rate cuts.",
      impact: "high",
      affectedAssets: [
        { symbol: "USD", direction: "down" },
        { symbol: "Gold", direction: "up" },
        { symbol: "SPX", direction: "up" },
      ],
      sentiment: "bullish",
      breaking: true,
    },
    {
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      title: "European Central Bank Maintains Hawkish Stance on Inflation",
      source: "Bloomberg",
      aiSummary: "ECB's commitment to fighting inflation through sustained higher rates strengthens EUR in the near term. However, this may pressure European equities as borrowing costs remain elevated. Energy sector particularly vulnerable.",
      impact: "high",
      affectedAssets: [
        { symbol: "EUR", direction: "up" },
        { symbol: "EURUSD", direction: "up" },
        { symbol: "EU Stocks", direction: "down" },
      ],
      sentiment: "neutral",
    },
    {
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      title: "China Manufacturing PMI Beats Expectations at 51.2",
      source: "Financial Times",
      aiSummary: "Stronger-than-expected Chinese manufacturing data signals economic resilience and supports commodity demand. Positive for Australian Dollar given trade ties, and bullish for industrial metals. Watch for sustained momentum in coming months.",
      impact: "medium",
      affectedAssets: [
        { symbol: "AUD", direction: "up" },
        { symbol: "Copper", direction: "up" },
        { symbol: "CNY", direction: "up" },
      ],
      sentiment: "bullish",
    },
    {
      timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
      title: "US Dollar Index Hits 3-Month Low Amid Risk-On Sentiment",
      source: "MarketWatch",
      aiSummary: "Weakening USD reflects improved risk appetite as investors rotate into higher-yielding currencies and emerging markets. This trend typically coincides with equity strength and commodity rallies. Monitor for reversal if geopolitical tensions emerge.",
      impact: "medium",
      affectedAssets: [
        { symbol: "USD", direction: "down" },
        { symbol: "EM Currencies", direction: "up" },
        { symbol: "Commodities", direction: "up" },
      ],
      sentiment: "bullish",
    },
    {
      timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
      title: "Oil Prices Surge 3% on Middle East Supply Concerns",
      source: "CNBC",
      aiSummary: "Geopolitical tensions driving safe-haven flows into energy markets. Short-term bullish for oil but adds inflation pressure globally. Negative for energy-importing nations' currencies. Watch for supply disruption escalation or diplomatic resolution.",
      impact: "high",
      affectedAssets: [
        { symbol: "Oil", direction: "up" },
        { symbol: "CAD", direction: "up" },
        { symbol: "JPY", direction: "neutral" },
      ],
      sentiment: "neutral",
    },
  ];

  return headlines.map((h, i) => ({ ...h, id: `headline-${i}` }));
}

export function generateEconomicEvents(): EconomicEvent[] {
  const events: Omit<EconomicEvent, "id">[] = [
    {
      name: "US Non-Farm Payrolls (NFP)",
      time: new Date(Date.now() + 24 * 60 * 60000).toISOString(),
      region: "US",
      category: "employment",
      impact: "high",
      actual: undefined,
      forecast: "185K",
      previous: "199K",
      aiInsight: "Employment data is crucial for Fed policy decisions. A beat above 200K strengthens USD and reduces rate cut expectations. A miss below 170K could accelerate dovish pivot. Watch for wage growth component as inflation indicator.",
      affectedAssets: [
        { symbol: "USD", direction: "up" },
        { symbol: "Gold", direction: "down" },
        { symbol: "SPX", direction: "up" },
      ],
    },
    {
      name: "ECB Interest Rate Decision",
      time: new Date(Date.now() + 48 * 60 * 60000).toISOString(),
      region: "EU",
      category: "central_bank",
      impact: "high",
      actual: undefined,
      forecast: "4.50%",
      previous: "4.50%",
      aiInsight: "Markets expect ECB to hold rates but focus will be on forward guidance. Any hint of rate cuts in Q2 2025 could weaken EUR. Hawkish hold supports EUR strength but may pressure European equities due to prolonged tight conditions.",
      affectedAssets: [
        { symbol: "EUR", direction: "up" },
        { symbol: "EURUSD", direction: "up" },
        { symbol: "EU Bonds", direction: "down" },
      ],
    },
    {
      name: "UK GDP Growth (QoQ)",
      time: new Date(Date.now() + 72 * 60 * 60000).toISOString(),
      region: "UK",
      category: "gdp",
      impact: "high",
      actual: undefined,
      forecast: "0.2%",
      previous: "0.3%",
      aiInsight: "Slowing UK growth adds pressure on BoE to consider rate cuts sooner. Below-forecast print likely weakens GBP across the board. Watch for services sector breakdown which dominates UK economy. Manufacturing weakness already priced in.",
      affectedAssets: [
        { symbol: "GBP", direction: "down" },
        { symbol: "FTSE", direction: "down" },
        { symbol: "GBPUSD", direction: "down" },
      ],
    },
    {
      name: "US Core CPI (YoY)",
      time: new Date(Date.now() + 96 * 60 * 60000).toISOString(),
      region: "US",
      category: "inflation",
      impact: "high",
      actual: undefined,
      forecast: "3.8%",
      previous: "4.0%",
      aiInsight: "Core CPI excluding food/energy is Fed's preferred inflation gauge. Reading above 4% delays rate cut timeline and boosts USD. Below 3.5% accelerates dovish expectations. Housing component key driver - watch shelter costs closely.",
      affectedAssets: [
        { symbol: "USD", direction: "up" },
        { symbol: "Gold", direction: "down" },
        { symbol: "Bonds", direction: "down" },
      ],
    },
    {
      name: "China Retail Sales (YoY)",
      time: new Date(Date.now() + 120 * 60 * 60000).toISOString(),
      region: "China",
      category: "retail_sales",
      impact: "medium",
      actual: undefined,
      forecast: "5.5%",
      previous: "5.0%",
      aiInsight: "Consumer spending gauge reflects China's economic recovery strength. Strong print supports commodity currencies (AUD, NZD) and industrial metals. Weak reading may trigger further stimulus speculation. Watch for divergence with industrial data.",
      affectedAssets: [
        { symbol: "AUD", direction: "up" },
        { symbol: "Copper", direction: "up" },
        { symbol: "CNY", direction: "up" },
      ],
    },
  ];

  return events.map((e, i) => ({ ...e, id: `event-${i}` }));
}

export function generateDailyBias(): DailyBias[] {
  const biases: Omit<DailyBias, "id">[] = [
    {
      asset: "EURUSD",
      assetName: "Euro / US Dollar",
      category: "forex",
      current: 1.0845,
      change: 0.0025,
      changePercent: 0.23,
      bias: "bullish",
      bullishTarget: 1.0920,
      resistance: 1.0880,
      support: 1.0810,
      bearishTarget: 1.0760,
      keyDrivers: [
        "ECB maintaining hawkish stance on rates",
        "Weak US economic data overnight",
        "Risk-on sentiment favoring EUR",
        "Technical breakout above 1.0830 resistance",
      ],
      volatility: "medium",
      regionFocus: "European Session",
    },
    {
      asset: "XAUUSD",
      assetName: "Gold",
      category: "commodities",
      current: 2045.50,
      change: 12.30,
      changePercent: 0.61,
      bias: "bullish",
      bullishTarget: 2075.00,
      resistance: 2058.00,
      support: 2030.00,
      bearishTarget: 2010.00,
      keyDrivers: [
        "Fed rate cut expectations rising",
        "Geopolitical tensions in Middle East",
        "US Dollar weakness supporting prices",
        "Central bank gold buying continuing",
      ],
      volatility: "high",
      regionFocus: "US Session",
    },
    {
      asset: "GBPUSD",
      assetName: "British Pound / US Dollar",
      category: "forex",
      current: 1.2675,
      change: -0.0042,
      changePercent: -0.33,
      bias: "bearish",
      bullishTarget: 1.2750,
      resistance: 1.2710,
      support: 1.2640,
      bearishTarget: 1.2580,
      keyDrivers: [
        "UK GDP showing signs of slowdown",
        "BoE dovish shift expectations",
        "Sterling crosses under pressure",
        "Technical breakdown below 1.2700",
      ],
      volatility: "medium",
      regionFocus: "London Session",
    },
    {
      asset: "BTCUSD",
      assetName: "Bitcoin",
      category: "crypto",
      current: 42500,
      change: 850,
      changePercent: 2.04,
      bias: "bullish",
      bullishTarget: 45000,
      resistance: 43500,
      support: 41000,
      bearishTarget: 39000,
      keyDrivers: [
        "Bitcoin ETF inflows accelerating",
        "Risk-on market environment",
        "Institutional adoption increasing",
        "Technical momentum strongly positive",
      ],
      volatility: "high",
      regionFocus: "Global / 24-Hour Trading",
    },
    {
      asset: "SPX500",
      assetName: "S&P 500",
      category: "indices",
      current: 4785.25,
      change: 32.50,
      changePercent: 0.68,
      bias: "bullish",
      bullishTarget: 4850,
      resistance: 4810,
      support: 4750,
      bearishTarget: 4700,
      keyDrivers: [
        "Tech sector earnings beating estimates",
        "Fed dovish pivot expectations",
        "Economic data showing resilience",
        "Seasonal year-end positioning",
      ],
      volatility: "low",
      regionFocus: "US Session",
    },
    {
      asset: "USDJPY",
      assetName: "US Dollar / Japanese Yen",
      category: "forex",
      current: 149.85,
      change: -0.45,
      changePercent: -0.30,
      bias: "neutral",
      bullishTarget: 151.50,
      resistance: 150.50,
      support: 149.00,
      bearishTarget: 147.50,
      keyDrivers: [
        "BoJ policy uncertainty persisting",
        "US yields pulling back slightly",
        "Risk sentiment mixed signals",
        "Intervention speculation near 150.00",
      ],
      volatility: "medium",
      regionFocus: "Asian Session",
    },
  ];

  return biases.map((b, i) => ({ ...b, id: `bias-${i}` }));
}

export function generateMarketSentiment(): MarketSentiment {
  return {
    overall: 35, // Slightly bullish
    fearGreedIndex: 62, // Greed
    riskOnOff: "risk-on",
    description: "Markets showing moderate risk appetite with investors favoring equities and higher-yielding currencies. Sentiment supported by central bank dovish pivot expectations and resilient economic data.",
  };
}
