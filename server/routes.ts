import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import { openai } from "./openai";
import {
  generateAssets,
  generateHeadlines,
  generateEconomicEvents,
  generateDailyBias,
  generateMarketSentiment,
} from "./mock-data";
import type { ChartAnalysis } from "@shared/schema";

declare module "express-session" {
  interface SessionData {
    user?: { username: string };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "tradenedge-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24, // 24 hours
      },
    })
  );

  // Login endpoint
  app.post("/api/login", async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body;

      // Simple hardcoded authentication
      if (username === "admin" && password === "admin") {
        req.session.user = { username };
        return res.json({ success: true, message: "Login successful" });
      }

      return res.status(401).json({ success: false, message: "Invalid credentials" });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  });

  // Logout endpoint
  app.post("/api/logout", async (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ success: false, message: "Logout failed" });
      }
      res.json({ success: true, message: "Logout successful" });
    });
  });

  // Authentication middleware
  const requireAuth = (req: Request, res: Response, next: any) => {
    if (!req.session.user) {
      return res.status(401).json({ error: "Unauthorized - please log in" });
    }
    next();
  };

  // Get assets (protected)
  app.get("/api/assets", requireAuth, async (req: Request, res: Response) => {
    try {
      const category = (req.query.category as string) || "forex";
      const assets = generateAssets(category);
      return res.json(assets);
    } catch (error) {
      console.error("Assets error:", error);
      return res.status(500).json({ error: "Failed to fetch assets" });
    }
  });

  // Get headlines (protected, with filtering)
  app.get("/api/headlines", requireAuth, async (req: Request, res: Response) => {
    try {
      let headlines = generateHeadlines();
      
      const assetFilter = req.query.assetFilter as string;
      const sentimentFilter = req.query.sentimentFilter as string;
      
      // Apply filters
      if (sentimentFilter && sentimentFilter !== "all") {
        headlines = headlines.filter(h => h.sentiment === sentimentFilter);
      }
      
      // Apply asset filter - filter by affected assets matching category
      if (assetFilter && assetFilter !== "all") {
        headlines = headlines.filter(h => {
          // Check if any affected asset matches the filter category
          return h.affectedAssets.some(asset => {
            const symbol = asset.symbol.toUpperCase();
            switch (assetFilter) {
              case "forex":
                return /USD|EUR|GBP|JPY|AUD|CAD|CHF|NZD/.test(symbol);
              case "stocks":
                return /SPX|NAS|DJI|UK100|GER40/.test(symbol);
              case "commodities":
                return /GOLD|SILVER|OIL|COPPER|NATGAS/.test(symbol);
              case "crypto":
                return /BTC|ETH|XRP|CRYPTO/.test(symbol);
              default:
                return true;
            }
          });
        });
      }
      
      return res.json(headlines);
    } catch (error) {
      console.error("Headlines error:", error);
      return res.status(500).json({ error: "Failed to fetch headlines" });
    }
  });

  // Get calendar events (protected, with filtering)
  app.get("/api/calendar", requireAuth, async (req: Request, res: Response) => {
    try {
      let events = generateEconomicEvents();
      
      const impactFilter = req.query.impactFilter as string;
      const regionFilter = req.query.regionFilter as string;
      const categoryFilter = req.query.categoryFilter as string;
      
      // Apply filters
      if (impactFilter && impactFilter !== "all") {
        events = events.filter(e => e.impact === impactFilter);
      }
      if (regionFilter && regionFilter !== "all") {
        events = events.filter(e => e.region === regionFilter);
      }
      if (categoryFilter && categoryFilter !== "all") {
        events = events.filter(e => e.category === categoryFilter);
      }
      
      return res.json(events);
    } catch (error) {
      console.error("Calendar error:", error);
      return res.status(500).json({ error: "Failed to fetch calendar events" });
    }
  });

  // Get daily bias (protected, with filtering)
  app.get("/api/daily-bias", requireAuth, async (req: Request, res: Response) => {
    try {
      let biases = generateDailyBias();
      const category = req.query.category as string;
      
      if (category && category !== "all") {
        biases = biases.filter((b) => b.category === category);
      }
      
      return res.json(biases);
    } catch (error) {
      console.error("Daily bias error:", error);
      return res.status(500).json({ error: "Failed to fetch daily bias" });
    }
  });

  // Get market sentiment (protected)
  app.get("/api/sentiment", requireAuth, async (req: Request, res: Response) => {
    try {
      const sentiment = generateMarketSentiment();
      return res.json(sentiment);
    } catch (error) {
      console.error("Sentiment error:", error);
      return res.status(500).json({ error: "Failed to fetch sentiment" });
    }
  });

  // AI Chart Analysis endpoint (protected)
  app.post("/api/ai/analyze-chart", requireAuth, async (req: Request, res: Response) => {
    try {
      const { symbol, timeframe } = req.body;

      if (!symbol) {
        return res.status(400).json({ error: "Symbol is required" });
      }

      // Call OpenAI GPT-5 for chart analysis
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: `You are an expert financial market analyst. Analyze trading charts and provide professional insights including pattern identification, sentiment, key levels, and trading recommendations. Always respond in JSON format.`,
          },
          {
            role: "user",
            content: `Analyze the ${symbol} chart on ${timeframe || "1H"} timeframe. Provide:
1. Pattern detected (e.g., "Bullish flag formation", "Head and shoulders", "Double bottom")
2. Sentiment (bullish, bearish, or neutral)
3. Support levels (array of 2-3 price levels)
4. Resistance levels (array of 2-3 price levels)
5. Entry level (recommended entry price)
6. Stop loss (recommended stop loss price)
7. Target (profit target price)
8. Confidence (percentage 0-100)
9. Analysis (brief 2-3 sentence explanation)
10. Key levels description (brief summary of important price levels)

Respond in this exact JSON format:
{
  "pattern": "pattern name",
  "sentiment": "bullish|bearish|neutral",
  "supportLevels": [number, number, number],
  "resistanceLevels": [number, number, number],
  "entryLevel": number,
  "stopLoss": number,
  "target": number,
  "confidence": number,
  "analysis": "detailed analysis",
  "keyLevels": "key levels summary"
}`,
          },
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 8192,
      });

      const result = completion.choices[0].message.content;
      if (!result) {
        throw new Error("No response from AI");
      }

      const analysis: ChartAnalysis = JSON.parse(result);
      return res.json(analysis);
    } catch (error: any) {
      console.error("AI analysis error:", error);
      return res.status(500).json({ 
        error: "Failed to analyze chart", 
        details: error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
