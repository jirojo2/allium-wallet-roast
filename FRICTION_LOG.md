# Friction Log 📝

Issues and learnings encountered while building Wallet Roast during VibeHacks.

---

## 1. Browser Authentication for Hackathon Rules

**Issue**: The hackathon rules page required Google authentication, couldn't be fetched via WebFetch.

**Attempted**:
- WebFetch → redirected to Google OAuth
- Playwright automation → landed on Google sign-in page

**Resolution**: User manually copied the HTML rules.

**Suggestion**: Host public documentation on a non-authenticated page, or provide a PDF/markdown version.

---

## 2. Playwright Browser Configuration

**Issue**: User wanted to use Brave browser instead of Chrome, but Playwright MCP server doesn't support runtime browser switching.

**Attempted**:
- `browser_run_code` with custom executable path
- Got `ReferenceError: require is not defined` (sandboxed environment)

**Resolution**: Abandoned browser automation, proceeded with manual testing.

**Suggestion**: Allow browser executable configuration via MCP tool parameters or environment variables.

---

## 3. Environment Variables Not Passing to Background Processes

**Issue**: `ANTHROPIC_API_KEY` wasn't available when running `pnpm start` in background.

**Error**:
```
Could not resolve authentication method. Expected either apiKey or authToken to be set.
```

**Attempted**:
- `ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" pnpm start` - variable expansion happened before command
- Running `node server.js &` directly

**Resolution**: Added `dotenv/config` import to load `.env` file automatically.

**Learning**: Always use dotenv for Node.js apps rather than relying on shell environment inheritance.

---

## 4. Allium API - PnL Endpoint Issues

**Issue**: The `/api/v1/developer/wallet/pnl` endpoint returns errors or empty data.

**Attempted**:
```bash
curl -X POST "https://api.allium.so/api/v1/developer/wallet/pnl" \
  -H "X-API-KEY: <key>" \
  -H "Content-Type: application/json" \
  -d '[{"chain":"ethereum","address":"0xd8dA..."}]'
```

**Response**: `{"detail":"Internal Server Error"}`

**Also tried**: `/developer/wallet/balances` endpoint - similar issues.

**Resolution**: Implemented fallback mock data so the demo still works.

**Suggestion**:
- Better error messages from API (what went wrong?)
- Example requests in docs with known-working wallet addresses
- Status page for API health

---

## 5. Allium API Documentation Discovery

**Issue**: Hard to find exact endpoint URLs and request formats.

**Attempted**:
- WebFetch on docs.allium.so → 404 errors on direct page URLs
- Web search for specific endpoints

**What helped**: Found API reference at `docs.allium.so/api/developer/holdings/holdings-pnl` which showed:
- Correct header: `X-API-KEY` (not `X-Api-Key`)
- POST body format: array of `{chain, address}` objects
- Response structure

**Suggestion**:
- Add `/llms.txt` or `/llms-full.txt` with complete API reference
- OpenAPI/Swagger spec for easy integration
- Quickstart with copy-paste curl examples

---

## 6. Curl Command Parsing Issues

**Issue**: Some curl commands failed with "blank argument where content expected"

**Suspected cause**: Invisible characters or shell escaping issues when commands were copied/pasted.

**Resolution**: Rewrote commands manually.

---

## 7. Allium Balances API - Response Format Discovery

**Issue**: The `/api/v1/developer/wallet/balances` endpoint response format was undocumented.

**Discovery process**:
- First attempts returned empty arrays
- Had to log raw responses to discover actual structure:
  ```json
  {
    "items": [{
      "token": {
        "info": { "symbol": "...", "name": "..." },
        "decimals": 18,
        "price": 0.001
      },
      "raw_balance": "6969000000000000000000"
    }]
  }
  ```

**Resolution**: Reverse-engineered the response format from actual API responses.

**Suggestion**: Document response schemas with TypeScript types or JSON Schema.

---

## 8. Allium Balances API - Native ETH Missing

**Issue**: The `/developer/wallet/balances` endpoint only returns ERC-20 tokens, not native ETH balance.

**Impact**: Vitalik's wallet shows $3.6M but is missing his ~32 ETH (~$66k) native balance.

**Workaround needed**: Separate API call for native balance, or different endpoint.

**Suggestion**: Include native token balance in the balances response, or document this limitation clearly.

---

## 9. Allium Balances API - Spam Token Pollution

**Issue**: Wallets like Vitalik's return 7000+ tokens, mostly spam/scam airdrops with fake prices.

**Examples of spam tokens with inflated values**:
- MOCO: claimed value of $6×10^32 (quintillion dollars)
- Various "ETH2.0", "BITCOIN" scam tokens with fake prices

**Resolution**: Implemented aggressive filtering:
- Max $500k for unknown tokens
- Whitelist for known tokens (ETH, USDC, etc.)

**Suggestion**:
- Add `exclude_spam` parameter
- Include token liquidity/volume data to filter dust
- Mark low-liquidity tokens in response

---

## 10. Portfolio Values Don't Match Etherscan

**Issue**: Final portfolio values don't match Etherscan due to:
1. Missing native ETH balance
2. Spam token filtering removes some legitimate low-value tokens
3. Price differences between data sources

**Impact**: Demo shows $3.6M for Vitalik, Etherscan might show different.

**Acceptable for hackathon**: Data is real blockchain data, just with these caveats.

---

## Summary of Allium Integration Pain Points

| Area | Issue | Impact |
|------|-------|--------|
| API Stability | 500 errors on PnL endpoint | Had to use balances endpoint |
| Documentation | Undocumented response format | Lost ~15 min reverse-engineering |
| Error Messages | Generic "Internal Server Error" | No debugging info |
| Missing Data | No native ETH in balances | Portfolio values incomplete |
| Spam Tokens | 7000+ spam tokens per wallet | Required aggressive filtering |
| Examples | No working curl examples | Trial and error |

---

## What Worked Well

- **Anthropic SDK**: Just worked with `ANTHROPIC_API_KEY` env var
- **Express setup**: Standard and fast
- **dotenv**: Solved env var issues immediately
- **Fallback design**: App works even when APIs fail

---

## Time Breakdown (35 min hackathon)

| Task | Time |
|------|------|
| Ideation & rules review | 5 min |
| UI scaffolding | 8 min |
| Backend setup | 5 min |
| Allium API debugging | 12 min |
| Claude integration | 3 min |
| Polish & docs | 2 min |

**Biggest time sink**: Allium API troubleshooting (34% of total time)
