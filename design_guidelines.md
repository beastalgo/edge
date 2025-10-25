# TradenEdge.ai Design Guidelines

## Design Approach
**Reference-Based Approach**: Professional financial terminal aesthetic inspired by Bloomberg Terminal, TradingView, and modern fintech platforms. This is a data-dense, utility-focused trading application requiring institutional-grade visual treatment with dark-mode-first design.

## Color System
- **Primary Dark Background**: `#0A0E1A` (deep navy/black)
- **Secondary Dark**: `#12182B` (cards, panels)
- **Accent Primary**: `#00C9A7` (cyan/teal - CTAs, highlights)
- **Accent Secondary**: `#5B8DEF` (blue - links, secondary actions)
- **Success**: `#10B981` | **Warning**: `#F59E0B` | **Danger**: `#EF4444`
- **Text Primary**: `#F9FAFB` (white/off-white)
- **Text Secondary**: `#9CA3AF` (gray for descriptions)
- **Border/Divider**: `#1F2937` (subtle borders)

## Typography
- **Headings**: Inter or Poppins (600-700 weight)
- **Body**: Inter (400-500 weight)
- **Data/Numbers**: JetBrains Mono or Fira Code (monospace)
- **Sizes**: Hero 48-56px | H1 36-42px | H2 28-32px | H3 20-24px | Body 16px | Small 14px | Tiny 12px

## Layout System
Use Tailwind spacing primitives: **2, 4, 8, 12, 16, 20, 24, 32** for consistent rhythm. Dashboard uses three-panel layout: Collapsible sidebar (~250px), Primary center panel (~60%), Right insights panel (~40%).

## Component Library

### Navigation
- Sticky header with glassmorphism (`backdrop-blur-lg`)
- Logo with gradient treatment
- Nav links with hover underline animation (0.2s)
- Prominent CTA button with accent color and rounded corners

### Cards & Panels
- Dark secondary background (`#12182B`)
- Subtle borders (`#1F2937`)
- Glassmorphism effects on hover
- 0.2-0.3s smooth transitions
- Rounded corners (8-12px)

### Buttons
Primary: Accent cyan (`#00C9A7`), rounded, medium shadow, hover lift effect
Secondary: Outlined with accent color, transparent background
Tertiary: Text-only with accent color

### Data Displays
- Monospace fonts for prices, percentages, numerical data
- Color-coded indicators: Green (positive), Red (negative), Gray (neutral)
- Mini sparkline charts for price trends
- Impact badges: 🔴 High | 🟡 Medium | 🟢 Low
- Percentage changes with directional arrows

### Forms & Inputs
- Dark backgrounds with subtle borders
- Focus states with accent color glow
- Rounded inputs consistent with card radius
- Search bars with icon prefix

### Charts & Visualizations
- Embedded TradingView widget with dark theme
- Sentiment gauges and meters
- Volatility heatmaps with color gradients
- Timeline-based economic calendar

## Visual Treatments
- **Glassmorphism**: Blur effects on overlays and sticky elements
- **Micro-interactions**: Smooth 0.2-0.3s transitions on hover/focus
- **Premium Feel**: Refined shadows, subtle gradients on accents
- **Data Density**: Information-rich without overwhelming, strategic whitespace

## Images
**Landing Page Hero**: Animated dashboard preview/mockup showing the terminal interface with floating feature cards (real-time headlines, economic calendar, AI insights). Use gradient background with subtle grid pattern. No large hero image needed - dashboard visualization serves this purpose.

**Feature Section**: Icon-based cards with AI/brain, calendar, news, chart, global, and compass icons

**Social Proof**: Verified badge icons and star ratings

## Accessibility
- High contrast ratios on dark backgrounds
- Focus indicators on all interactive elements
- Semantic HTML structure
- ARIA labels for icon-only buttons