# TradenEdge.ai - AI-Powered Financial Market Analysis Terminal

## Project Overview
TradenEdge.ai is a comprehensive AI-powered financial market analysis terminal with professional Bloomberg Terminal-inspired aesthetics. The application provides traders with real-time market insights, AI-driven chart analysis, economic calendar tracking, news headlines with impact analysis, and daily market bias predictions.

## Live Application
- **Development URL**: Available on port 5000 when running `npm run dev`
- **Login Credentials**: admin / admin (session-based authentication)

## Key Features

### 1. Dashboard
- **TradingView Chart Widget**: Embedded real-time charts with professional charting tools
- **AI Chart Analysis**: Click "Analyze Chart" to get GPT-5 powered technical analysis of current chart
- **Asset Categories**: Forex, Commodities, Indices, Bonds, Cryptocurrency
- **Collapsible Sidebar**: Asset selector with search functionality
- **Market Insights Panel**: Quick access to headlines, sentiment, and key events

### 2. Economic Calendar
- **Event Filtering**: Filter by Impact (High/Medium/Low), Region (US/EU/UK/Japan/China), Category (Central Bank, Employment, Inflation, GDP, PMI, Retail Sales, Trade)
- **AI Impact Analysis**: Each event includes AI-generated impact predictions
- **Color-Coded Badges**: Visual indicators for impact levels (green/yellow/red)
- **Actual vs Forecast**: Compare actual results against market expectations

### 3. Headlines Feed
- **Real-time News**: Market-moving headlines with AI summaries
- **Asset Filtering**: Filter by Forex, Stocks, Commodities, Crypto
- **Sentiment Analysis**: Bullish/Bearish/Neutral sentiment indicators
- **Affected Assets**: See which instruments are impacted by each headline
- **AI Summaries**: Quick GPT-5 generated summaries of complex news

### 4. Daily Bias
- **Market Predictions**: AI-generated daily bias for major instruments
- **Price Targets**: Support/Resistance levels and predicted price ranges
- **Confidence Scores**: AI confidence levels for each prediction
- **Multi-Category**: Coverage across Forex, Commodities, Indices, Bonds, Crypto

### 5. Landing Page
- **Hero Section**: Professional gradient background with value proposition
- **Features**: Showcase of AI capabilities, real-time data, professional charts
- **Testimonials**: Social proof from traders
- **Clear CTA**: Get started with the platform

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Wouter** for routing
- **TanStack Query v5** for data fetching and caching
- **Shadcn UI** components with Radix UI primitives
- **Tailwind CSS** with custom design system
- **TradingView Widget** for professional charting
- **Lucide React** for icons
- **Framer Motion** for animations

### Backend
- **Express.js** with TypeScript
- **Session-based Authentication** with express-session
- **OpenAI GPT-5** integration for AI features
- **In-memory Storage** (MemStorage) for MVP
- **Mock Data Generators** for realistic market data

## Design System

### Color Palette
- **Background**: Deep Navy (#0A0E1A / HSL 222 45% 5%)
- **Card/Surface**: Elevated Navy (#141B2D / HSL 222 35% 13%)
- **Primary/Accent**: Cyan (#00C9A7 / HSL 170 100% 39%)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Destructive**: Red (#EF4444)

### Typography
- **Headings**: Inter/Poppins
- **Financial Data**: JetBrains Mono (monospace for numbers/prices)
- **Body Text**: System font stack

### Design Principles
- **Dark-Mode First**: Terminal-inspired aesthetic
- **Glassmorphism**: Subtle transparency and backdrop blur effects
- **Color-Coded Indicators**: Green/Yellow/Red badges (no emojis)
- **Professional**: Bloomberg Terminal inspiration
- **Responsive**: Works on desktop, tablet, mobile

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── landing.tsx          # Landing page with hero/features
│   │   │   ├── login.tsx            # Authentication page
│   │   │   ├── dashboard.tsx        # Main trading terminal
│   │   │   ├── calendar.tsx         # Economic calendar
│   │   │   ├── headlines.tsx        # News feed
│   │   │   └── daily-bias.tsx       # Daily predictions
│   │   ├── components/
│   │   │   ├── ui/                  # Shadcn components
│   │   │   └── trading-view-widget.tsx  # TradingView integration
│   │   ├── lib/
│   │   │   └── queryClient.ts       # TanStack Query setup
│   │   └── App.tsx                  # Router and layout
├── server/
│   ├── routes.ts                    # API endpoints
│   ├── openai.ts                    # OpenAI GPT-5 integration
│   ├── mock-data.ts                 # Data generators
│   └── storage.ts                   # In-memory storage
├── shared/
│   └── schema.ts                    # TypeScript types/schemas
└── design_guidelines.md             # Design system documentation
```

## API Endpoints

### Authentication
- `POST /api/login` - Login with admin/admin
- `POST /api/logout` - End session
- `GET /api/user` - Get current user

### Market Data (All Protected)
- `GET /api/assets?category=forex` - Get assets by category
- `GET /api/headlines?assetFilter=all&sentimentFilter=all` - Get filtered headlines
- `GET /api/calendar?impactFilter=all&regionFilter=all&categoryFilter=all` - Get filtered events
- `GET /api/daily-bias?category=all` - Get daily bias predictions
- `GET /api/sentiment` - Get market sentiment overview

### AI Features
- `POST /api/ai/analyze-chart` - Analyze chart with GPT-5
  - Body: `{ symbol: string, timeframe: string }`
  - Returns: Technical analysis with trends, support/resistance, signals

## Environment Variables

### Required Secrets
- `SESSION_SECRET` - Express session secret (auto-configured by Replit)
- `OPENAI_API_KEY` - OpenAI API key (managed by Replit AI Integration)

## Development Guidelines

### Running the Project
```bash
npm run dev  # Starts both frontend and backend
```

### Authentication Flow
1. Navigate to `/login`
2. Enter `admin` / `admin`
3. Session cookie stored for authentication
4. All API routes protected with `requireAuth` middleware
5. Logout clears session

### Adding New Features
1. Update `shared/schema.ts` with types
2. Create React components in `client/src/pages/`
3. Add API endpoints in `server/routes.ts`
4. Update mock data in `server/mock-data.ts`
5. Register routes in `client/src/App.tsx`

### Query Parameter Filtering
- Always pass filters as objects in TanStack Query queryKey
- Example: `queryKey: ["/api/headlines", { assetFilter, sentimentFilter }]`
- Backend extracts from `req.query` and applies filters

### TradingView Integration
- Component: `client/src/components/trading-view-widget.tsx`
- Lazy loads TradingView library
- Automatically reinitializes on symbol changes
- Professional charting with full TradingView features

## Recent Changes (Latest Session)

### Fixed Issues
1. **TradingView Widget**: Implemented as proper React component with useEffect and cleanup
2. **Emoji Removal**: Replaced all emoji indicators with Badge components
3. **Authentication**: Added requireAuth middleware to all protected routes
4. **Backend Filtering**: Implemented proper query parameter filtering for all endpoints
5. **Frontend Query Parameters**: Fixed TanStack Query to pass filters as objects

## User Preferences
- **Design**: Bloomberg Terminal-inspired dark mode aesthetic
- **Authentication**: Simple admin/admin credentials (Replit Auth deferred to Phase 2)
- **Charts**: Must use real TradingView embedded widget (no mock charts)
- **AI Provider**: OpenAI GPT-5 via Replit AI Integrations
- **Storage**: In-memory for MVP (database upgrade in future phase)

## Next Steps (Future Enhancements)
1. **Phase 2**: Implement Replit Auth for multi-user support
2. **Database**: Migrate from in-memory to PostgreSQL with Drizzle ORM
3. **Real-time Data**: WebSocket integration for live market updates
4. **Advanced Filters**: More sophisticated filtering and search
5. **User Portfolios**: Personal watchlists and portfolio tracking
6. **Alerts**: Price alerts and event notifications
7. **Mobile App**: Native mobile experience
8. **More AI Features**: Sentiment analysis, pattern recognition, trade signals

## Testing Checklist
- ✅ Login flow (admin/admin)
- ✅ Dashboard loads with TradingView chart
- ✅ AI chart analysis generates insights
- ✅ Headlines filtering (asset type, sentiment)
- ✅ Calendar filtering (impact, region, category)
- ✅ Daily bias filtering (category)
- ✅ Navigation between all pages
- ✅ Logout functionality
- ✅ Session persistence across page refreshes

## Known Limitations (MVP)
- Single user authentication (admin/admin only)
- Mock data for headlines/events (no real-time feeds)
- In-memory storage (resets on server restart)
- AI features billed to Replit credits
- No user customization/preferences persistence

## Architecture Decisions

### Why In-Memory Storage?
- Faster MVP development
- Sufficient for single-user demo
- Easy migration path to PostgreSQL later

### Why Session-Based Auth?
- Simple and secure for MVP
- No JWT complexity needed
- Replit Auth integration planned for Phase 2

### Why TradingView Widget?
- Professional-grade charting
- Real market data
- No need to build custom chart solution
- Industry-standard tool

### Why OpenAI GPT-5?
- Best-in-class AI analysis
- Replit AI Integrations simplifies setup
- No manual API key management
- Cost-effective for demo usage

## Deployment Notes
- Application runs on port 5000
- Frontend and backend served from same origin (no CORS issues)
- Vite handles hot module reload in development
- Express serves static files in production
- All secrets managed by Replit environment

---

**Last Updated**: Current session
**Status**: MVP Complete - Ready for User Testing
**Version**: 1.0.0
