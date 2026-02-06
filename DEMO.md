# Demo Wallets for Wallet Roast 🔥

Use these wallets during the demo to showcase different scenarios.

---

## Recommended Demo Flow

1. Start with a **whale wallet** (impressive numbers)
2. Try a **mid-size wallet** (relatable)
3. Show **multi-chain support** (Base)
4. Let audience suggest a wallet (interactive)

---

## Demo Wallets

### 1. Binance Hot Wallet (Best for Demo)
```
0x28C6c06298d514Db089934071355E5743bf21d60
```
| Metric | Value |
|--------|-------|
| Portfolio | **$727M** |
| Tokens | 472 |
| Top Holdings | ETH, WBTC, AAVE |
| Roast | "That's not a portfolio, that's a cry for help dressed as diversification." |

**Why use**: Huge numbers, recognizable tokens (ETH, WBTC), impressive on screen.

---

### 2. Binance Wallet 2
```
0x47ac0Fb4F2D84898e4D9E7b4DaB3C24507a6D503
```
| Metric | Value |
|--------|-------|
| Portfolio | **$194M** |
| Tokens | 62 |
| Top Holdings | LINK, AAVE, DAI |
| Roast | "With LINK in your portfolio, it's only a matter of time before you give it all back." |

**Why use**: Cleaner token list, good DeFi tokens.

---

### 3. Large USDT Holder
```
0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B
```
| Metric | Value |
|--------|-------|
| Portfolio | **$112M** |
| Tokens | 467 |
| Top Holdings | USDT, GELDC, ELongD |
| Roast | "That's not a portfolio, that's a cry for help dressed as diversification." |

**Why use**: Shows stablecoin dominance.

---

### 4. Vitalik's Wallet
```
0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```
| Metric | Value |
|--------|-------|
| Portfolio | **$3.6M** |
| Tokens | 2,480 |
| Top Holdings | Various spam tokens (IRONYMAN, ETH2.0) |
| Roast | "With IRONYMAN in your portfolio, it's only a matter of time before you give it all back." |

**Why use**: Famous wallet, shows spam token problem (can discuss as "friction").

**Note**: Native ETH (~$66k) not included due to API limitation.

---

### 5. Base Chain Example
```
0x220866B1A2219f40e72f5c628B65D54268cA3A9D
```
**Chain**: Base

| Metric | Value |
|--------|-------|
| Portfolio | **$23** |
| Tokens | 10 |
| Top Holdings | ETH, TRION, JOY |

**Why use**: Shows multi-chain support, smaller "degen" wallet.

---

## Talking Points for Demo

### What to Highlight
1. **Real blockchain data** - "This is live data from Allium's API"
2. **Instant results** - "No signup, just paste and roast"
3. **Multi-chain** - "Works on Ethereum, Base, Arbitrum, Polygon"
4. **AI-generated roasts** - "Each roast is unique to the wallet"

### Known Limitations (if asked)
- Native ETH not included (ERC-20 tokens only)
- Some spam tokens may appear
- Values may differ slightly from Etherscan

### Friction Points to Mention
- Allium PnL endpoint had 500 errors
- Had to reverse-engineer response format
- Spam token filtering was challenging

---

## Quick Test Commands

```bash
# Test the API directly
curl "http://localhost:3000/api/wallet/0x28C6c06298d514Db089934071355E5743bf21d60"

# Test Base chain
curl "http://localhost:3000/api/wallet/0x220866B1A2219f40e72f5c628B65D54268cA3A9D?chain=base"
```

---

## Demo Script (2-3 min)

1. **Intro** (15s): "Wallet Roast lets AI judge your crypto decisions using real blockchain data"

2. **Demo 1** (30s): Paste Binance wallet, show $727M portfolio, read roast

3. **Demo 2** (30s): Try Vitalik's wallet, mention spam token challenge

4. **Multi-chain** (20s): Show Base wallet, switch chains dropdown

5. **Tech Stack** (30s): "Built with Allium for blockchain data, Claude for roasts"

6. **Friction** (30s): Mention API challenges, spam filtering, missing native ETH

7. **Wrap** (15s): "Vibe coded in 35 minutes - ready for viral sharing"

---

*Good luck with the demo! 🚀*
