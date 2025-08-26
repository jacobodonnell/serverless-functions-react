# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production using Vite
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Architecture Overview

This is a React + Vite application deployed on Netlify with serverless functions. The project demonstrates two approaches to fetching product data:

### Frontend Structure
- **App.jsx** - Main component that renders Basic and Airtable components
- **Basic.jsx** - Fetches data from external API endpoint
- **Airtable.jsx** - Fetches data from local serverless function at `/api/products.js`

### Serverless Functions
- **functions/products.js** - Netlify serverless function that connects to Baserow API
- API routes are automatically mapped: `/api/*` → `/.netlify/functions/:splat`

### Key Integration Points
- Uses **Baserow** as the backend database (similar to Airtable)
- Serverless function uses `BASEROW_API_KEY` environment variable
- All API responses include CORS headers for cross-origin requests
- Functions support query parameters (e.g., `?id=123` for single product)

### Environment Variables
- `BASEROW_API_KEY` - Required for serverless function to access Baserow API
- Store in `.env` file for local development and Netlify environment variables for production

## Netlify Configuration
- Build command: `npm run build`
- Functions directory: `./functions`
- Redirects configured for API routes and SPA routing