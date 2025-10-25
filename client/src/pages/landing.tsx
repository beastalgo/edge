import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Calendar, Newspaper, TrendingUp, Globe, Compass, Star, Check, ArrowRight, Play, BarChart3 } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Market Analysis",
      description: "Instant AI summaries of headlines, economic data, and central bank events in plain English"
    },
    {
      icon: Calendar,
      title: "Real-Time Economic Calendar",
      description: "Advanced economic calendar with AI impact analysis, shock measurements, and multi-asset ripple effects"
    },
    {
      icon: Newspaper,
      title: "Live Market Headlines",
      description: "Real-time news flow with AI analysis explaining what's driving markets—without expensive Bloomberg Terminal"
    },
    {
      icon: TrendingUp,
      title: "Positioning & COT Data",
      description: "See where hedge funds, commercial hedgers, and retail traders are positioned. Spot extremes and align with smart money"
    },
    {
      icon: Globe,
      title: "Multi-Asset Coverage",
      description: "Track Forex, Commodities, Indices, Bonds, and Crypto—all from one unified dashboard"
    },
    {
      icon: Compass,
      title: "Daily Bias & Volatility",
      description: "Region-based volatility insights and daily bias levels to time your entries with confidence"
    }
  ];

  const testimonials = [
    {
      text: "This AI-powered platform has been a true game-changer for my trading. Real-time insights help me make informed decisions with confidence.",
      author: "Ryan B.",
      location: "Canada"
    },
    {
      text: "The beautiful UI and comprehensive analytics make this a must-have tool for serious traders.",
      author: "Verified Trader",
      location: "United States"
    },
    {
      text: "Having institutional-level insights without the $20k/year price tag is incredible.",
      author: "Active Trader",
      location: "United Kingdom"
    }
  ];

  const comparison = [
    { feature: "Price", bloomberg: "$24,000+/year", tradenedge: "$499/year" },
    { feature: "AI-Powered Insights", bloomberg: "❌", tradenedge: "✅" },
    { feature: "Browser-Based", bloomberg: "❌", tradenedge: "✅" },
    { feature: "Training Required", bloomberg: "Yes", tradenedge: "No" },
    { feature: "Trader-Focused", bloomberg: "Corporate", tradenedge: "Retail Traders" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border backdrop-blur-lg bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              TradenEdge.ai
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">
              Features
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">
              Pricing
            </a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-testimonials">
              Testimonials
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="button-login">
                Login
              </Button>
            </Link>
            <Link href="/login">
              <Button size="sm" data-testid="button-access-terminal">
                Access Terminal
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMEM5QTciIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItMnptMCAwaDJ2LTJoLTJ2MnptMCAyaDJ2LTJoLTJ2MnptLTIgMGgydi0yaC0ydjJ6bTAtMmgydi0yaC0ydjJ6bTAgMGgydi0yaC0ydjJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Your Edge in the{" "}
              <span className="bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent">
                Financial Markets
              </span>
              <br />
              Powered by AI.
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered market terminal that gives traders institutional insights—from fundamentals to positioning—for the price of a coffee per day.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="text-base px-8" data-testid="button-launch-terminal">
                  Launch Terminal
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-watch-demo">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Floating Feature Cards */}
          <div className="mt-20 grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {["Real-time Headlines", "Economic Calendar", "AI Insights"].map((title) => (
              <Card key={title} className="p-4 backdrop-blur-sm bg-card/50 border-border hover-elevate transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-semibold">{title}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trade with Institutional Intelligence</h2>
            <p className="text-lg text-muted-foreground">
              Professional-grade tools designed for modern traders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature) => (
              <Card key={feature.title} className="p-6 hover-elevate transition-all duration-300 group" data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Traders Worldwide</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6" data-testid={`card-testimonial-${index}`}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{testimonial.text}</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why TradenEdge.ai vs Bloomberg Terminal?</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-left p-4 font-semibold">Bloomberg Terminal</th>
                      <th className="text-left p-4 font-semibold text-primary">TradenEdge.ai</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((row, index) => (
                      <tr key={index} className="border-b border-border last:border-0 hover-elevate">
                        <td className="p-4 font-medium">{row.feature}</td>
                        <td className="p-4 text-muted-foreground">{row.bloomberg}</td>
                        <td className="p-4 font-medium text-primary">{row.tradenedge}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="p-8 border-2 border-primary/50 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  Save 17%
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Premium Plan</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">$41.67</span>
                <span className="text-muted-foreground">/month</span>
                <p className="text-sm text-muted-foreground mt-1">billed annually</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Personalized AI-Powered Market Analysis",
                  "Real-Time Market Sentiment",
                  "Live Market Headlines & News",
                  "AI-Enhanced Economic Calendar",
                  "Global Market Dashboards",
                  "Advanced Stock Research Tools",
                  "COT Positioning Data",
                  "Daily Bias Levels"
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/login">
                <Button className="w-full" size="lg" data-testid="button-access-now">
                  Access Terminal Now
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="h-5 w-5 text-primary" />
                <span className="font-bold text-lg">TradenEdge.ai</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your edge in the financial markets, powered by AI.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Disclaimer</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
                <li><a href="mailto:support@tradenedge.ai" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 TradenEdge.ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
