# Admin Dashboard - Angular

A responsive admin dashboard built with Angular 21, Angular Material, and ApexCharts. It displays key analytics, interactive charts, and a recent orders table with a functional sidebar and top navigation bar.

## Live Preview

Run `npm start` and navigate to `http://localhost:4200/`.

## Tech Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Core framework (standalone components, signals, new control flow) |
| Angular Material | UI component library (tables, icons, menus, datepickers, pagination) |
| ApexCharts (ng-apexcharts) | Interactive area and bar charts |
| SCSS | Styling with variables and responsive mixins |
| TypeScript 5.9 | Strict typing with interfaces and models |
| Angular SSR | Server-side rendering with Express |

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone <repository-url>
cd AdminDashboard
npm install
```

### Development Server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200). The app auto-reloads on file changes.

### Production Build

```bash
npm run build
```

Build output is in `dist/AdminDashboard/`.

### SSR Server

```bash
npm run serve:ssr:AdminDashboard
```

Runs on port 4000 by default.

### Run Tests

```bash
npm test
```

## Project Architecture

```
src/
├── app/
│   ├── core/                          # Shared models and services
│   │   ├── models/
│   │   │   ├── analytics.model.ts     # StatsCard, RevenueDataPoint, VisitsDataPoint, DateFilterOption, DateRange
│   │   │   ├── navigation.model.ts    # NavItem
│   │   │   └── order.model.ts         # Order, OrdersResponse
│   │   └── services/
│   │       ├── analytics.service.ts   # Stats cards, revenue data, visits data (mock)
│   │       └── orders.service.ts      # Orders CRUD operations (mock)
│   │
│   ├── layout/                        # App shell (shared across all routes)
│   │   ├── layout.ts/html/scss        # Flex layout with sidebar + main area
│   │   ├── sidebar/                   # Collapsible navigation sidebar
│   │   └── navbar/                    # Top bar with search, notifications, user menu
│   │
│   ├── pages/
│   │   ├── dashboard/                 # Main analytics page
│   │   │   ├── dashboard.ts/html/scss
│   │   │   └── components/
│   │   │       ├── stats-cards/       # 4 KPI metric cards
│   │   │       ├── date-filter/       # Period tabs + custom date range picker
│   │   │       ├── revenue-chart/     # Area chart (ApexCharts)
│   │   │       ├── visits-chart/      # Bar chart (ApexCharts)
│   │   │       └── recent-orders/     # Table with 5 latest orders
│   │   │
│   │   └── orders/                    # Full orders list page
│   │       ├── orders.ts/html/scss    # Paginated table with all orders
│   │       └── order-detail/          # Single order detail view
│   │
│   ├── app.ts                         # Root component (<router-outlet>)
│   ├── app.config.ts                  # Providers (router, animations, hydration)
│   ├── app.routes.ts                  # Route definitions with lazy loading
│   └── app.routes.server.ts           # SSR route config
│
├── styles.scss                        # Global styles + Material theme
└── index.html                         # HTML entry point with font imports
```

### Architecture Decisions

**Standalone Components** - Every component uses `standalone: true` instead of NgModules. This is the modern Angular approach that simplifies imports and enables tree-shaking at the component level.

**Signals for State** - Components use Angular signals (`signal()`, `input()`, `output()`) instead of traditional `@Input`/`@Output` decorators. Signals provide fine-grained reactivity and better change detection performance.

**Lazy Loading** - All page components are lazy-loaded via `loadComponent()` in routes. The Dashboard, Orders, and Order Detail pages are loaded on demand, keeping the initial bundle small (~41 kB).

**Core Layer** - Models and services live in `core/` and are `providedIn: 'root'` singletons. This keeps data access logic separate from presentation.

**Layout Shell** - The `Layout` component wraps all pages with a shared sidebar and navbar. Child routes render inside its `<router-outlet>`, so navigation doesn't re-render the shell.

**Mock Data with Simulated Latency** - Services return `Observable` with `delay()` to simulate real API calls. This allows the UI to demonstrate loading states and async patterns realistically.

## Features

- **Analytics Dashboard** - 4 KPI cards (Total Revenue, Daily Revenue, Items Sold, Active Users) that update based on the selected date filter
- **Date Filtering** - Period tabs (Day/Week/Month/Year) and a custom date range picker that re-fetches all dashboard data
- **Revenue Chart** - Interactive area chart with gradient fill, tooltips, and responsive labels
- **Visits Chart** - Bar chart showing visit counts by time period
- **Recent Orders** - Table with 5 latest orders, status chips, and clickable rows for navigation
- **Orders Page** - Full paginated orders table (8 per page) with status filters and action buttons
- **Order Detail** - Detailed view of a single order with item info, customer info, and total calculation
- **Responsive Sidebar** - Collapsible sidebar with tooltip navigation in collapsed mode; slides in as overlay on mobile
- **Mobile Support** - Hamburger menu toggle, adaptive grid layouts, scrollable tables on small screens
- **SSR Ready** - Server-side rendering configured with Angular SSR and Express

## Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| > 1100px | 4-column stats grid, full sidebar |
| 768px - 1100px | 2-column stats grid, charts stack vertically |
| < 768px | Sidebar hidden (overlay on toggle), mobile navbar menu |
| < 560px | 1-column stats grid |

## Design Choices & Trade-offs

1. **ApexCharts over ng2-charts** - Chose ApexCharts for its built-in gradient fills, smooth animations, and cleaner API. The trade-off is a larger lazy chunk (~518 kB), but since it's lazy-loaded with the dashboard, it doesn't affect initial load.

2. **Mock Data vs. API** - Used in-memory mock data with `Observable` + `delay()` instead of json-server. This makes the project self-contained with zero external dependencies while still demonstrating async patterns.

3. **SCSS over Tailwind** - Used SCSS with Angular Material for a consistent Material Design look. SCSS variables and nesting keep styles maintainable and colocated with components.

4. **Standalone Components over NgModules** - Adopted the modern Angular standalone approach. This removes the boilerplate of NgModules while maintaining clean dependency graphs.

5. **No State Management Library** - For this scale, component-level signals and service singletons are sufficient. Adding NgRx or similar would be over-engineering for a dashboard with mock data.

## Scripts Reference

| Command | Description |
|---|---|
| `npm start` | Start development server (port 4200) |
| `npm run build` | Production build |
| `npm run watch` | Build in watch mode |
| `npm test` | Run unit tests (Vitest) |
| `npm run serve:ssr:AdminDashboard` | Start SSR server (port 4000) |
