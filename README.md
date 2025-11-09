# Fintegrate

A trust-grade data engine bridging traditional finance and decentralized value exchange for African markets.

## Overview

Fintegrate aggregates and monetizes African macro, trade, and alternative datasets with instant APIs, live dashboards, and a TAO-incentivized Bittensor layer for verified contributions.

### Key Features

- **Verified Financial Intelligence**: Consolidated corporate financial insights across 27 African markets
- **Real-time Data**: Live metrics refreshed every 15 minutes
- **Interactive Dashboards**: Financial leaderboards with sorting and pagination
- **Modern Architecture**: Built with React 19, React Router v7, and Vite
- **Code Splitting**: Lazy-loaded routes for optimal performance
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation
- **Environment Configuration**: Runtime configuration without code changes

## Tech Stack

- **Frontend**: React 19.2.0 with Hooks
- **Routing**: React Router v7.6.1
- **Build Tool**: Vite 7.1.14 with rolldown (experimental Rust-based bundler)
- **Styling**: CSS Grid, custom properties, responsive design
- **Data Source**: JSON-based mock data (configurable via environment)

## Project Structure

```
finW/
├── public/
│   └── MOCK_DATA.json         # Financial dataset (1.5MB)
├── src/
│   ├── assets/
│   │   └── qq-icon.svg        # Brand icon
│   ├── components/
│   │   ├── ErrorBoundary.jsx  # Error handling component
│   │   ├── Layout.jsx         # App shell with header/footer
│   │   ├── Loading.jsx        # Loading spinner component
│   │   └── Navigation.jsx     # Main navigation menu
│   ├── data/
│   │   └── constants.js       # Data arrays and mappings
│   ├── pages/
│   │   ├── LandingPage.jsx    # Home page with hero/metrics
│   │   └── FinancialsPage.jsx # Financial data table with pagination
│   ├── utils/
│   │   ├── env.js             # Environment configuration helper
│   │   └── formatters.js      # Data formatting utilities
│   ├── App.css                # Global styles
│   ├── App.jsx                # Route configuration
│   ├── index.css              # Reset and base styles
│   └── main.jsx               # React root entry point
├── .env.example               # Environment variable template
├── .gitattributes             # Git line ending configuration
├── .gitignore                 # Git ignore rules
├── eslint.config.js           # Linting configuration
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── README.md                  # This file
└── vite.config.js             # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm 9+

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd finW
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment** (optional)

```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

Build output will be in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Environment Configuration

The application uses Vite's environment variable system. Variables must be prefixed with `VITE_` to be accessible in the browser.

### Available Variables

See `.env.example` for the full list of configurable options:

- **VITE_APP_NAME** - Application name (default: "Fintegrate")
- **VITE_APP_VERSION** - Version tracking
- **VITE_API_BASE_URL** - API base URL (default: "/")
- **VITE_DATA_SOURCE** - Path to data file (default: "/MOCK_DATA.json")
- **VITE_CONTACT_EMAIL** - Contact email address
- **VITE_DEFAULT_PAGE_SIZE** - Pagination page size (default: 10)
- **VITE_ENABLE_ANALYTICS** - Analytics flag (default: false)

### Usage in Code

Import the environment helper:

```javascript
import { env } from './utils/env'

// Access configuration
const dataSource = env.api.dataSource
const pageSize = env.pagination.defaultPageSize
```

## Architecture

### Routing

The app uses React Router v7 with lazy-loaded route components:

- `/` - Landing page with hero, metrics, architecture, roadmap
- `/data` - Financial data table with sorting and pagination
- `/*` - 404 redirect to home

### Code Splitting

Routes are lazy-loaded to optimize initial bundle size:

```javascript
const LandingPage = lazy(() => import('./pages/LandingPage'))
const FinancialsPage = lazy(() => import('./pages/FinancialsPage'))
```

### Error Handling

- **ErrorBoundary** - Catches React errors and displays fallback UI
- **Loading** - Suspense fallback for lazy-loaded components
- **Error states** - Data fetching errors handled per component

### Data Flow

1. **FinancialsPage** fetches data from `VITE_DATA_SOURCE`
2. Records are validated and sorted by revenue (descending)
3. **useMemo** optimizes sorting and pagination
4. **useCallback** optimizes cell rendering
5. Pagination controls update visible records

### Performance Optimizations

- Lazy loading reduces initial bundle to ~232KB (main) + ~10KB (routes)
- Memoization prevents unnecessary re-renders
- CSS Grid reduces layout thrashing
- Keyboard navigation without JavaScript overhead

## Build Output

Production build creates optimized chunks:

```
dist/
├── index.html                         0.45 kB
├── assets/
│   ├── qq-icon-BSHgDhmb.svg           4.56 kB
│   ├── index-CrSk9VQI.css             9.84 kB (styles)
│   ├── constants-BsEiD2Rd.js          3.72 kB (data)
│   ├── LandingPage-BxIegRFD.js        4.12 kB (route)
│   ├── FinancialsPage-v9I-NB9w.js     5.72 kB (route)
│   └── index-BnZ27p7x.js            232.18 kB (main bundle)
```

## Deployment

### Static Hosting (Recommended)

The app is a static SPA suitable for:

- **Vercel** - `vercel --prod`
- **Netlify** - `netlify deploy --prod`
- **GitHub Pages** - Build and push `dist/` to gh-pages branch
- **AWS S3 + CloudFront** - Upload `dist/` and configure routing

### Docker

Create a `Dockerfile`:

```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf` for SPA routing:

```nginx
server {
  listen 80;
  location / {
    root /usr/share/nginx/html;
    try_files $uri $uri/ /index.html;
  }
}
```

Build and run:

```bash
docker build -t fintegrate .
docker run -p 80:80 fintegrate
```

### Environment Variables in Production

For production deployments, set environment variables before build:

```bash
VITE_API_BASE_URL=https://api.fintegrate.africa npm run build
```

Or use `.env.production` file for production-specific configuration.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers with ES2020+ support

## Accessibility

- Semantic HTML with proper heading hierarchy
- ARIA labels for interactive elements
- Keyboard navigation with focus indicators
- Screen reader friendly table markup
- Color contrast ratios meet WCAG AA

## Known Issues

- **Currency symbols**: Some currencies use generic $ instead of locale-specific symbols
- **Large dataset**: 1.5MB mock data file impacts initial load time
- **No TypeScript**: Project uses JavaScript - consider migration for type safety

## Future Improvements

- Add TypeScript for type safety
- Implement API integration for real-time data
- Add unit/integration tests with Vitest
- Implement data caching strategy
- Add performance monitoring
- Integrate Bittensor subnet for decentralized validation
- Add authentication and user accounts
- Implement data export functionality

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## License

Copyright © 2025 Fintegrate · Secure · Compliant · Decentralized

## Contact

- **Email**: hello@fintegrate.africa
- **Inspiration**: [TrustMRR](https://trustmrr.com/)

---

Built with ❤️ for African financial markets
