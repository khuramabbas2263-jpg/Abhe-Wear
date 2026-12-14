# ABHE WEAR — AI Business Growth Assistant

A web-first dashboard and Node.js API foundation for managing ABHE WEAR's Shopify SEO and social content workflow. Android packaging can be added with Capacitor after the web app is configured.

## Current starter scope
- Responsive dashboard for social planning and Shopify SEO tasks
- Content approval queue: publishing is blocked until a human approves
- API health endpoint
- Environment-based configuration; never store social account passwords
- Integration placeholders for Shopify, Meta, TikTok, YouTube, WhatsApp Business, Google Search Console and Analytics

## Requirements
- Node.js 20+
- npm

## Run locally
1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm start`.
4. Open http://localhost:3000.

## Important
This is the initial working foundation, not a fully connected publishing or SEO automation service. Real integrations require developer app credentials, OAuth consent, platform permissions and, in some cases, business verification or approved API access. Add credentials only to server environment variables. Never commit `.env`.

## Approval policy
All content is saved as a draft. Publishing endpoints must verify an approved status and valid platform connection before any external publish action is implemented.
