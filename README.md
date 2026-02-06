# Wallet Roast 🔥

**Let AI judge your on-chain decisions.**

Wallet Roast is a fun, viral web app that analyzes any crypto wallet and generates a savage (but hilarious) roast based on their token holdings.

## The Concept

Ever wondered what an AI would say about your crypto portfolio? Wallet Roast fetches real blockchain data and uses AI to generate personalized, brutal-but-funny commentary on your token choices.

- Holding 500 different shitcoins? Get roasted for it.
- All-in on one token? We'll question your strategy.
- "Diversified" across every Twitter shill? Prepare for the burn.

## Roasting Criteria

The AI analyzes your wallet and roasts based on:

| Criteria | What We Judge |
|----------|---------------|
| **Token Selection** | Are you holding blue chips or random shitcoins? |
| **Diversification** | Too many tokens = "cry for help", too few = "all eggs in one basket" |
| **Top Holdings** | Your biggest bag says a lot about you |
| **Portfolio Size** | Whale or minnow, everyone gets roasted |
| **Token Count** | 500 tokens? That's not a portfolio, that's a hoarding problem |

### Degen Score (0-100)

Your **Degen Score** is calculated based on:
- Meme coin holdings (PEPE, SHIB, DOGE, etc.) → +15 points each
- High token count → +points
- Obscure/unknown tokens → +points

**Score Interpretation:**
- 50-65: Cautious trader (boring)
- 65-80: Moderate degen
- 80-90: Full degen mode
- 90+: Certified degenerate

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (single-page app)
- **Backend**: Node.js + Express
- **Blockchain Data**: [Allium](https://allium.so) APIs (token balances)
- **AI**: Claude (Anthropic) for roast generation (with fallback roasts)
- **Chains Supported**: Ethereum, Base, Arbitrum, Polygon

## How It Works

1. User enters a wallet address (0x...)
2. Backend fetches token balances from Allium's API
3. AI analyzes the holdings and generates a personalized roast
4. Results displayed with portfolio stats and a "Degen Score"

## Demo Flow

```
[Enter Wallet] → [Fetch Allium Data] → [AI Roast] → [Display Results]
     ↓                   ↓                  ↓              ↓
  0x1234...      Portfolio: $X       "Your wallet..."   🔥 Roast Card
                 Tokens: [...]                          Token Count
                 Top Holdings                           Degen Score
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Add your ALLIUM_API_KEY and ANTHROPIC_API_KEY

# Run the server
pnpm start

# Open http://localhost:3000
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ALLIUM_API_KEY` | Your Allium API key for blockchain data |
| `ANTHROPIC_API_KEY` | Claude API key for roast generation |

## Features

- **Real blockchain data** - Actual token balances and portfolio values from Allium
- **AI-generated roasts** - Personalized, holdings-aware humor
- **Multi-chain support** - Ethereum, Base, Arbitrum, Polygon
- **Degen Score** - Calculated score based on your token choices
- **Fallback roasts** - Works even if APIs are down
- **Responsive UI** - Dark theme, modern design

## Why This Project?

Built for **VibeHacks** - Allium's internal hackathon celebrating AI-assisted development. The goal: showcase what's possible when combining blockchain data APIs with AI in a fun, demo-able way.

**Judging Criteria Focus:**
- Vision & Ambition (30%) - Viral potential, fun concept
- Customer Appeal (25%) - Something people actually want to use
- Demo-ability (20%) - Easy to show, instant results

## Future Ideas

- Share roast as image/tweet
- Leaderboard of "most roastable" wallets
- Compare two wallets head-to-head
- NFT roasts (judge their JPEG collection)
- Telegram/Discord bot integration

---

*Built with vibes at VibeHacks 2025* 🚀
