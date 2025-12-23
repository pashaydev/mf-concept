# IBMS Microfrontends

A microfrontends application built with React and Webpack Module Federation.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    mf-core (Host Shell)                     │
│                      Port: 3000                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  mf-cases   │  │  mf-maps    │  │   mf-midlsearch     │  │
│  │  Port: 3001 │  │  Port: 3002 │  │   Port: 3003        │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Applications

| App | Port | Description |
|-----|------|-------------|
| mf-core | 3000 | Host/Shell application with navigation |
| mf-cases | 3001 | Case management microfrontend |
| mf-maps | 3002 | Building map visualization |
| mf-midlsearch | 3003 | Global search functionality |

## Getting Started

### Install Dependencies

```bash
npm run install:all
```

### Development

Start all applications concurrently:

```bash
npm run dev
```

Or start individually:

```bash
npm run dev:core    # Start host shell (port 3000)
npm run dev:cases   # Start cases MF (port 3001)
npm run dev:maps    # Start maps MF (port 3002)
npm run dev:search  # Start search MF (port 3003)
```

### Access the Application

- **Main Application**: http://localhost:3000
- **Cases (standalone)**: http://localhost:3001
- **Maps (standalone)**: http://localhost:3002
- **Search (standalone)**: http://localhost:3003

## How It Works

Each microfrontend is a separate React application that:

1. **Exposes** its main component via Module Federation
2. **Can run standalone** for independent development
3. **Shares dependencies** (React, React Router) to avoid duplication

The host shell (`mf-core`) dynamically loads remote microfrontends at runtime using their `remoteEntry.js` files.

## Technology Stack

- React 18
- TypeScript
- Webpack 5 Module Federation
- React Router v6

## Building for Production

```bash
npm run build
```

This builds all microfrontends. Deploy each `dist` folder to your hosting service.
