import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// TypeScript interfaces for application data models

export type ImpactLevel = "high" | "medium" | "low";
export type Sentiment = "bullish" | "bearish" | "neutral";
export type AssetCategory = "forex" | "commodities" | "indices" | "bonds" | "crypto";
export type Region = "US" | "EU" | "UK" | "Japan" | "China" | "Global";
export type EventCategory = "central_bank" | "employment" | "inflation" | "gdp" | "pmi" | "retail_sales" | "trade";

export interface Headline {
  id: string;
  timestamp: string;
  title: string;
  source: string;
  aiSummary: string;
  impact: ImpactLevel;
  affectedAssets: Array<{ symbol: string; direction: "up" | "down" | "neutral" }>;
  sentiment: Sentiment;
  breaking?: boolean;
}

export interface EconomicEvent {
  id: string;
  name: string;
  time: string;
  region: Region;
  category: EventCategory;
  impact: ImpactLevel;
  actual?: number | string;
  forecast: number | string;
  previous: number | string;
  aiInsight: string;
  affectedAssets: Array<{ symbol: string; direction: "up" | "down" | "neutral" }>;
}

export interface DailyBias {
  id: string;
  asset: string;
  assetName: string;
  category: AssetCategory;
  current: number;
  change: number;
  changePercent: number;
  bias: Sentiment;
  bullishTarget: number;
  resistance: number;
  support: number;
  bearishTarget: number;
  keyDrivers: string[];
  volatility: "low" | "medium" | "high";
  regionFocus: string;
}

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  category: AssetCategory;
  price: number;
  change: number;
  changePercent: number;
  sparkline?: number[];
}

export interface ChartAnalysis {
  pattern?: string;
  sentiment?: Sentiment;
  supportLevels?: number[];
  resistanceLevels?: number[];
  entryLevel?: number;
  stopLoss?: number;
  target?: number;
  confidence?: number;
  analysis?: string;
  keyLevels?: string;
}

export interface MarketSentiment {
  overall: number; // -100 to 100
  fearGreedIndex: number; // 0 to 100
  riskOnOff: "risk-on" | "risk-off" | "neutral";
  description: string;
}

// Zod schemas for validation
export const chartAnalysisRequestSchema = z.object({
  symbol: z.string(),
  timeframe: z.string(),
  chartData: z.string().optional(),
});

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type ChartAnalysisRequest = z.infer<typeof chartAnalysisRequestSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;
