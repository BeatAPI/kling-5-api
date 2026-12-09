<p align="center">
  <img src="assets/banner.svg" alt="Kling 5.0 / Kling 5 API Starter Kit by BeatAPI" width="100%" />
</p>

# Kling 5.0 / Kling 5 API — Python, Node.js, TypeScript & cURL Client (by BeatAPI)

[![CI](https://github.com/BeatAPI/kling-5-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/kling-5-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/kling-5-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/kling-5-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/kling-v4-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/kling-5-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** Kuaishou has not released a public Kling 5.0 API yet. This repository does not invent Kling 5 specs: it exposes production-ready BeatAPI integrations targeting live **Kling v4** (`kling-v4`) and **Kling v4 Flash** (`kling-v4-flash`) today, with a configurable `BEATAPI_MODEL` override for immediate Day-0 upgrade.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter kit plus a local USD cost estimator for calling **Kling 5.0 / Kling 5** (`kling-v4`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / TypeScript / cURL App"] --> B["BeatAPI Kling 5 Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=kling-v4"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_video.py`](examples/text_to_video.py) — Text-to-video generation + polling.
- [`examples/image_to_video.py`](examples/image_to_video.py) — Animate a first frame into video.
- [`examples/reference_to_video.py`](examples/reference_to_video.py) — Reference-guided video generation.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`typescript/client.ts`](typescript/client.ts) — Strictly typed zero-dependency TypeScript client for Next.js, Express, and Workers.
- [`examples/webhook_handler.mjs`](examples/webhook_handler.mjs) — Production webhook receiver for `callback_url` async delivery.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for Kling 5?

| Capability | BeatAPI (`kling-v4`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 720p (kling-v4): **$0.15**/s · 1080p (kling-v4): **$0.23**/s · 720p (kling-v4-flash): **$0.0799**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Includes native audio with pay-as-you-go per-second billing and automatic refunds on failed jobs | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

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
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 10

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_video.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "kling-v4",
    "prompt": "Golden-hour drone shot sweeping over emerald coastal cliffs, natural ocean waves.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "kling-v4",
    "prompt": "Tracking shot through a sunlit bamboo grove, crisp wind audio.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `kling-v4`, `kling-v4-flash`, `kling-3` | Defaults to `kling-v4`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–5,000 chars | Scene, camera motion, lighting, and sound direction. |
| `duration` | `integer` | 3–30 seconds | Whole seconds billed only on succeeded tasks. |
| `resolution` | `string` | `720p`, `1080p` | Controls per-second pricing tier. |
| `aspect_ratio` | `string` | `16:9`, `9:16`, `1:1`, `21:9` | **Omit when passing `images` on Kling v4.** |
| `images` | `string[]` | Up to 10 HTTPS URLs | First frame (and optional last frame) for image-to-video. |
| `reference_images` / `reference_videos` / `reference_audios` | `string[]` | Up to 10 img · 5 vid · 3 aud | Cite in prompt as `@image_1, @video_1, @voice_1`. |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=kling-v4-flash python3 examples/text_to_video.py
```

## Production Prompt & Workflow Cookbook (Kling v4 / Kling 5 Watchlist)

Live `kling-v4` stands out for **physical motion realism**, **up to 10 keyframe references**, and **bundled native audio**:

### Recipe 1: Multi-Keyframe Storyboard Continuity
- Supply sequential keyframe URLs via `images` (up to 10) and describe the camera arc between beats:
  > *"Smooth crane movement transitioning from the wide harbor establishing keyframe into a tight portrait of the captain stepping onto the wet deck, authentic gull cries and harbor bell."*
- **Critical Contract Rule:** When passing `images` to `kling-v4`, **omit `aspect_ratio`** (the gateway derives framing from the input image; our clients strip it automatically so you never hit HTTP 422).

### Recipe 2: Subject + Voice Anchoring (`@image_1`, `@video_1`, `@voice_1`)
- Kling v4 uses underscore citation tags (`@image_1`, `@video_1`, `@voice_1`) rather than unseparated indices:
  > *"Keep the chef from `@image_1` plating pasta in a warm trattoria kitchen, matching the handheld push-in of `@video_1` and spoken cadence of `@voice_1`."*

### Recipe 3: Flash-First Rapid Prototyping
- Draft motion timing at `kling-v4-flash` 720p (**$0.0799/sec**, nearly half the cost of standard `kling-v4` 720p at `$0.15/sec`), then upgrade hero clips to `kling-v4` 1080p.

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `kling-v4` (selectable live models: `kling-v4`, `kling-v4-flash`, `kling-3`)
- Important contract rule: **do not send `aspect_ratio` when `images` is provided** on Kling v4 (aspect ratio is inherited from the input image; our clients handle this automatically).
- Supports 3–30 second clips in 720p/1080p with native audio and up to 10 keyframes / 10 reference images + 5 videos + 3 voices (`@image_1`, `@video_1`, `@voice_1`).
- Use `kling-v4-flash` for high-volume drafts at `$0.0799/sec` (720p).

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Do not send `aspect_ratio` alongside `images` on Kling v4; verify duration/resolution bounds. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Kling 5.0 / Kling 5 officially released yet?
No. Kuaishou (Kling AI) has not launched a confirmed public `kling-5` API endpoint yet. Rather than shipping fake placeholders, this API starter kit runs today against BeatAPI’s live **`kling-v4`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run Kling 5 via BeatAPI?
Live Kling v4 on BeatAPI: 720p $0.15/s ($1.20/8s) · 1080p $0.23/s ($1.84/8s); Flash 720p $0.0799/s ($0.64/8s). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new Kling 5 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `kling-v4` accepts up to **10 reference images**, **5 reference videos**, and **3 audio files** (@image_1, @video_1, @voice_1) with resolutions up to **1080p** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python, Node.js, or TypeScript examples?
No. The Python 3 scripts (`urllib.request`), Node.js 20+ scripts (native `fetch`), and strict TypeScript client all use zero external runtime packages, so you can clone the repo and integrate immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **Kling 4.0 API Pricing Breakdown:** [beatapi.io/blog/kling-4-0-api-pricing](https://beatapi.io/blog/kling-4-0-api-pricing)
- **Kling 4.0 Release Deep Dive:** [beatapi.io/blog/kling-4-release](https://beatapi.io/blog/kling-4-release)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/kling-v4-api](https://beatapi.io/kling-v4-api)
- **Kling 4.0 Flash API:** [beatapi.io/kling-v4-flash-api](https://beatapi.io/kling-v4-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/kling-5-mcp](https://github.com/BeatAPI/kling-5-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/kling-5-comfyui](https://github.com/BeatAPI/kling-5-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-kling-5](https://github.com/BeatAPI/n8n-nodes-kling-5)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
