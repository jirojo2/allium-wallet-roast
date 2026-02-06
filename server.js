import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const ALLIUM_API_KEY = process.env.ALLIUM_API_KEY;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

// Initialize Anthropic client only if key is available
const anthropic = ANTHROPIC_API_KEY ? new Anthropic({ apiKey: ANTHROPIC_API_KEY }) : null;

// Fetch with timeout helper
async function fetchWithTimeout(url, options, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeout);
    return response;
  } catch (error) {
    clearTimeout(timeout);
    throw error;
  }
}

// Fetch wallet data from Allium API
async function fetchWalletData(wallet, chain) {
  const chainName = chain || "ethereum";

  // Try Allium API first
  if (ALLIUM_API_KEY) {
    try {
      console.log(`Fetching data for ${wallet} on ${chainName}...`);

      const response = await fetchWithTimeout(
        "https://api.allium.so/api/v1/developer/wallet/balances",
        {
          method: "POST",
          headers: {
            "X-API-KEY": ALLIUM_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([{ chain: chainName, address: wallet }]),
        },
        5000 // 5 second timeout
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Allium response items:", data.items?.length || 0);

        if (data.items && data.items.length > 0) {
          // Parse ALL tokens to get accurate total
          let totalBalance = 0;
          const allTokens = [];

          for (const item of data.items) {
            const tokenInfo = item.token?.info || {};
            const decimals = item.token?.decimals || 18;
            const rawBalance = parseFloat(item.raw_balance || 0);
            const price = parseFloat(item.token?.price || 0);
            const balance = rawBalance / Math.pow(10, decimals);
            const valueUsd = balance * price;

            // Filter spam: known tokens can be high value, others max $500k
            const symbol = (tokenInfo.symbol || "").toUpperCase();
            const knownTokens = ["ETH", "WETH", "USDC", "USDT", "DAI", "WBTC", "BTC", "LINK", "UNI", "AAVE", "ARB", "OP", "MATIC", "STETH"];
            const isKnown = knownTokens.includes(symbol);
            const maxValue = isKnown ? 1000000000 : 500000;
            if (valueUsd > 0.01 && valueUsd < maxValue) {
              totalBalance += valueUsd;
              allTokens.push({
                symbol: tokenInfo.symbol || tokenInfo.name || "???",
                balance: balance.toFixed(4),
                valueUsd: Math.round(valueUsd * 100) / 100,
                pnl: 0,
              });
            }
          }

          // Sort by value and take top 10 for display
          allTokens.sort((a, b) => b.valueUsd - a.valueUsd);
          const topTokens = allTokens.slice(0, 10);

          if (allTokens.length > 0) {
            return {
              address: wallet,
              chain: chainName,
              totalBalance: Math.round(totalBalance),
              realizedPnl: 0,
              unrealizedPnl: 0,
              tokenCount: allTokens.length,
              tokens: topTokens,
              topTokens: topTokens.slice(0, 5).map(t => ({ symbol: t.symbol, valueUsd: t.valueUsd })),
              source: "allium",
            };
          }
        }
      } else {
        console.error("Allium API error:", response.status);
      }
    } catch (error) {
      console.error("Allium fetch error:", error.message);
    }
  }

  // Fallback to mock data
  return generateMockData(wallet, chainName);
}

// Generate mock data based on wallet address
function generateMockData(wallet, chain) {
  const seed = parseInt(wallet.slice(2, 10), 16);
  const rand = (min, max) => {
    const x = Math.sin(seed + min * max) * 10000;
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
  };

  const tokenPools = {
    ethereum: ["ETH", "USDC", "USDT", "WBTC", "LINK", "UNI", "PEPE", "SHIB"],
    base: ["ETH", "USDC", "BRETT", "DEGEN", "TOSHI", "AERO"],
    arbitrum: ["ETH", "ARB", "USDC", "GMX", "MAGIC"],
    polygon: ["MATIC", "USDC", "WETH", "AAVE", "QUICK"],
  };

  const pool = tokenPools[chain] || tokenPools.ethereum;
  const numTokens = rand(2, 5);
  const tokens = [];

  for (let i = 0; i < numTokens; i++) {
    const symbol = pool[rand(0, pool.length - 1)];
    if (tokens.find(t => t.symbol === symbol)) continue;

    const valueUsd = rand(500, 20000);
    const pnlPct = (rand(-60, 80)) / 100;
    tokens.push({
      symbol,
      balance: symbol.includes("ETH") ? (rand(10, 100) / 10).toFixed(2) : rand(100, 50000),
      valueUsd,
      pnl: Math.floor(valueUsd * pnlPct),
    });
  }

  const totalBalance = tokens.reduce((sum, t) => sum + t.valueUsd, 0);
  const unrealizedPnl = tokens.reduce((sum, t) => sum + t.pnl, 0);

  return {
    address: wallet,
    chain,
    totalBalance,
    realizedPnl: rand(-3000, 5000),
    unrealizedPnl,
    tokenCount: tokens.length,
    tokens: tokens.sort((a, b) => b.valueUsd - a.valueUsd),
    topTokens: tokens.slice(0, 5).map(t => ({ symbol: t.symbol, valueUsd: t.valueUsd })),
    source: "mock",
  };
}

// Generate roast based on holdings
async function generateRoast(walletData) {
  const totalValue = walletData.totalBalance?.toLocaleString() || "0";
  const tokenCount = walletData.tokenCount || 0;
  const topTokens = walletData.tokens.slice(0, 5);
  const tokenList = topTokens.map(t => `${t.symbol}: $${t.valueUsd?.toLocaleString() || 0}`).join(", ");
  const topToken = topTokens[0]?.symbol || "nothing";
  const topTokenValue = topTokens[0]?.valueUsd?.toLocaleString() || "0";

  // Try Claude if available
  if (anthropic) {
    try {
      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 200,
        messages: [{
          role: "user",
          content: `You're a savage crypto roast comedian. Roast this wallet based on their token holdings. 2-3 sentences max. Be brutal but funny. Reference their specific tokens.

Portfolio: $${totalValue}
Number of tokens: ${tokenCount}
Top holdings: ${tokenList}

Roast their token choices, diversification strategy, or lack thereof. Be creative and crypto-native!`
        }],
      });
      return message.content[0].text;
    } catch (error) {
      console.error("Claude error:", error.message);
    }
  }

  // Fallback roasts based on holdings
  const roasts = [
    `$${totalValue} spread across ${tokenCount} tokens? That's not diversification, that's a collection of regrets waiting to happen.`,
    `Your biggest bag is ${topToken} at $${topTokenValue}. Bold strategy. Let's see how that works out when the market dumps.`,
    `${tokenCount} different tokens and ${topToken} is your top holding? Your portfolio looks like you bought every Twitter shill.`,
    `Holding ${topToken} like it's gonna make you rich? Cute. The only thing getting rich here is the gas fees.`,
    `$${totalValue} portfolio with ${tokenCount} tokens. You didn't buy the dip, you ARE the exit liquidity.`,
    `I see ${topToken} in your wallet. Nothing says "I do my own research" like buying what CT told you to.`,
    `${tokenCount} tokens and somehow you managed to pick ${topToken} as your largest position. The conviction is... misplaced.`,
    `Your wallet screams "I bought the top on everything." At least you're consistent.`,
  ];

  return roasts[Math.floor(Math.random() * roasts.length)];
}

// API endpoint
app.get("/api/wallet/:address", async (req, res) => {
  const { address } = req.params;
  const chain = req.query.chain || "ethereum";

  try {
    const walletData = await fetchWalletData(address, chain);
    const roast = await generateRoast(walletData);

    // Degen score based on meme coins and losses
    const memes = ["PEPE", "SHIB", "DOGE", "BRETT", "DEGEN", "TOSHI", "BONK"];
    const memeCount = walletData.tokens.filter(t => memes.includes(t.symbol)).length;
    const degenScore = Math.min(99, 50 + (memeCount * 12) + (walletData.unrealizedPnl < 0 ? 15 : 0));

    res.json({ ...walletData, roast, degenScore });
  } catch (error) {
    console.error("API error:", error);
    res.status(500).json({ error: "Failed to roast wallet" });
  }
});

// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 Wallet Roast running at http://localhost:${PORT}`);
  console.log(`   Allium API: ${ALLIUM_API_KEY ? "✓" : "✗"}`);
  console.log(`   Claude API: ${ANTHROPIC_API_KEY ? "✓" : "✗"}`);
});
