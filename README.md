# Kling 5 API Starter Kit — Python, Node.js & cURL (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/kling-v4-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Kuaishou has not released a public Kling 5.0 API yet. This repository does not invent Kling 5 specs: it exposes production-ready BeatAPI integrations targeting live **Kling v4** (`kling-v4`) and **Kling v4 Flash** (`kling-v4-flash`) today, with a configurable `BEATAPI_MODEL` override for immediate Day-0 upgrade.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter examples plus a local cost estimator for calling **Kling 5** (`kling-v4`) through BeatAPI's unified gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `720p (kling-v4)` | **$0.15** / second | $1.20 per 8s clip (native audio included) |
| `1080p (kling-v4)` | **$0.23** / second | $1.84 per 8s clip (native audio included) |
| `720p (kling-v4-flash)` | **$0.0799** / second | $0.6392 per 8s clip (fast tier) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/kling-5-api.git
cd kling-5-api
export BEATAPI_API_KEY=sk-your-beatapi-key

# Estimate cost locally (no API key required)
node scripts/estimate-cost.mjs 10

# Run with Node.js 20+ (zero dependencies)
node node/quickstart.mjs

# Or run with Python 3 (zero dependencies)
python3 python/client.py
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **Kling 4.0 Flash API:** [beatapi.io/kling-v4-flash-api](https://beatapi.io/kling-v4-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/kling-5-mcp](https://github.com/BeatAPI/kling-5-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/kling-5-comfyui](https://github.com/BeatAPI/kling-5-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-kling-5](https://github.com/BeatAPI/n8n-nodes-kling-5)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
