# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Wallet Roast is an AI-powered app that "roasts" crypto wallets based on their on-chain activity. It fetches wallet data from Allium's blockchain APIs and uses Claude to generate humorous roasts about the user's trading decisions.

## Commands

```bash
# Install dependencies
pnpm install

# Run the server
pnpm start
# or
node server.js

# Server runs at http://localhost:3000
```

## Architecture

- **server.js** - Express backend that:
  - Fetches wallet PnL data from Allium API (`POST /api/v1/developer/wallet/pnl`)
  - Generates roasts using Claude Sonnet
  - Serves the frontend and API endpoint (`GET /api/wallet/:address?chain=<chain>`)

- **index.html** - Single-page frontend with embedded CSS/JS

## Environment Variables

Required in `.env`:
- `ALLIUM_API_KEY` - Allium blockchain data API key
- `ANTHROPIC_API_KEY` - Claude API key (picked up automatically by SDK)

## Supported Chains

ethereum, base, arbitrum, polygon
