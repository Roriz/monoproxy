---
title: "Connect Old Phone Home Cam to Claude, Cursor & AI Assistants (MCP)"
heading: "Connect your home cameras to AI assistants (MCP)"
description: "Connect Claude Desktop, Cursor, Claude Code, or any Streamable HTTP MCP client to Old Phone Home Cam at https://api.oldphonehomecam.com/mcp. Check camera health, daily recaps, recordings, and pictures with strict rate limits."
date: 2026-12-31
lastmod: 2026-12-31
type: "mcp"
faqs:
  - q: "What is the Old Phone Home Cam MCP server URL?"
    a: "The cloud MCP endpoint is https://api.oldphonehomecam.com/mcp using stateless Streamable HTTP (JSON-RPC 2.0 POST with Authorization: Bearer token). It keeps zero idle sockets open and requires no local binary to install."
  - q: "Does the MCP server stream live video or let AI delete recordings?"
    a: "No. MCP never streams video, never runs ffmpeg, and never exposes destructive actions like deleting recordings, changing camera settings, or playing audio through speakers. It reads metadata, day recaps, and pre-stored JPEG pictures (up to 256 KiB), plus optional phone pairing QR codes."
  - q: "Does MCP work on the Free plan or only on Cloud?"
    a: "Both. Free accounts with a linked home computer get 100 metadata calls and 20 pictures per 24 hours. Cloud plan accounts ($3/month or $29/year per home) get 500 metadata calls, 60 pictures, and up to 10 pairing QR codes per 24 hours."
  - q: "Is MCP enabled by default on my account?"
    a: "No. MCP access is off by default until you explicitly create a scoped Bearer token in Settings → AI assistants (MCP). You can create up to 5 tokens and revoke any token in one click."
---

> **The short answer:** Old Phone Home Cam provides an official, stateless **Model Context Protocol (MCP)** server at **`https://api.oldphonehomecam.com/mcp`**. Connect **Claude Desktop**, **Cursor**, **Claude Code**, or any Streamable HTTP MCP client using a scoped Bearer token from your account settings to check camera health, read daily recaps and recording gaps, search motion events by label (`person`, `pet`, `bird`, `vehicle`), fetch the latest stored JPEG picture, or generate a 5-minute pairing QR code for an old phone.

*Last verified: 31 December 2026. Privacy notice: pictures fetched through MCP are sent to the AI assistant provider you connect (such as Anthropic, OpenAI, or Cursor). Raw video never leaves the server.*

---

## Set up in 2 minutes

### 1. Create a scoped MCP token

1. Sign in at [app.oldphonehomecam.com/settings](https://app.oldphonehomecam.com/settings).
2. Open **Account → AI assistants (MCP)**.
3. Enter a name (for example, `Claude Desktop` or `Cursor`) and click **Create token**.
   - Tokens are **read-only by default**. On a Cloud plan, you can optionally check **Allow pairing new cameras** if you want your AI assistant to generate pairing QR codes.
4. Copy the `ohc_mcp_...` token right away (it is shown only once; only its SHA-256 hash is stored).

### 2. Add the MCP server to your AI client

#### Cursor (`~/.cursor/mcp.json`) or MCP-compatible clients

```json
{
  "mcpServers": {
    "oldphonehomecam": {
      "url": "https://api.oldphonehomecam.com/mcp",
      "headers": {
        "Authorization": "Bearer ohc_mcp_YOUR_TOKEN_HERE"
      }
    }
  }
}
```

#### Claude Code (CLI)

```sh
claude mcp add --transport http oldphonehomecam https://api.oldphonehomecam.com/mcp \
  --header "Authorization: Bearer ohc_mcp_YOUR_TOKEN_HERE"
```

### 3. Try asking your assistant

- *"Are all my home cameras online, charging, and cool right now?"*
- *"Summarize yesterday's recap for my home—were there any recording gaps overnight?"*
- *"Did any pets or people move in the kitchen in the last 24 hours?"*
- *"Show me the latest picture from the kitchen camera."*
- *"Generate a pairing QR code so I can add my old Android phone to my home."*

---

## Available tools (6 tools)

All read tools are marked `readOnlyHint: true` and `destructiveHint: false`. Destructive actions (deleting recordings, removing cameras, editing settings, or playing Talk audio) are **never** exposed over MCP.

| Tool | What it returns | Notes |
| :--- | :--- | :--- |
| `list_homes` | Homes and cameras visible to your account (online, battery %, charging, thermal state) | Works for owners and invited family members |
| `get_home_health` | Home computer online status, disk free/floor bytes, pending sync pieces, and per-camera status | Fast SQLite metadata lookup |
| `get_day_recap` | Pre-computed whole-home daily summary: totals, busiest hour, per-camera movement, **recording gaps**, top moments, and Day page link | Defaults to yesterday in the home's timezone |
| `list_recordings` | Motion recording timestamps, durations, local recognition labels (`person`, `pet`, `bird`, `vehicle`), and direct watch URLs | Max 7-day range, max 50 items per call, zero video bytes |
| `get_camera_picture` | Latest stored JPEG still or motion picture (`≤ 256 KiB`) plus timestamp and live watch URL | 15 s per-camera cooldown, 30 s cache, counts toward monthly traffic |
| `create_camera_pairing_qr` | 5-minute single-use pairing URL + compact UTF-8 ASCII QR code | Cloud plan owner + `allow_pair` token scope only |

---

## Strict rate limits and performance boundaries

To keep the cloud server fast and protect live viewing from runaway agent loops, `POST /mcp` enforces strict limits:

| Limit | Free (linked home) | Cloud ($3/mo or $29/yr) |
| :--- | :--- | :--- |
| **Transport** | Stateless HTTP `POST /mcp` (`GET` returns `405`) | Stateless HTTP `POST /mcp` (`GET` returns `405`) |
| **Max request body** | 16 KiB (JSON-RPC batch arrays rejected) | 16 KiB (JSON-RPC batch arrays rejected) |
| **Metadata tools** (`list_homes`, `get_home_health`, `get_day_recap`, `list_recordings`) | 10 / min · **100 / 24h** | 10 / min · **500 / 24h** |
| **Picture tool** (`get_camera_picture`) | 4 / min · 15 s/camera cooldown · **20 / 24h** | 4 / min · 15 s/camera cooldown · **60 / 24h** |
| **Pairing QR** (`create_camera_pairing_qr`) | Disabled | 2 / 10 min · **10 / 24h** |
| **Active tokens per account** | Up to 5 (revocable anytime) | Up to 5 (revocable anytime) |

---

## Frequently asked questions

### What is the Old Phone Home Cam MCP server URL?
The cloud MCP endpoint is `https://api.oldphonehomecam.com/mcp` using stateless Streamable HTTP (JSON-RPC 2.0 POST with `Authorization: Bearer` token). It keeps zero idle sockets open and requires no local binary to install.

### Does the MCP server stream live video or let AI delete recordings?
No. MCP never streams video, never runs ffmpeg, and never exposes destructive actions like deleting recordings, changing camera settings, or playing audio through speakers. It reads metadata, day recaps, and pre-stored JPEG pictures (up to 256 KiB), plus optional phone pairing QR codes.

### Does MCP work on the Free plan or only on Cloud?
Both. Free accounts with a linked home computer get 100 metadata calls and 20 pictures per 24 hours. Cloud plan accounts ($3/month or $29/year per home) get 500 metadata calls, 60 pictures, and up to 10 pairing QR codes per 24 hours.

### Is MCP enabled by default on my account?
No. MCP access is off by default until you explicitly create a scoped Bearer token in Settings → AI assistants (MCP). You can create up to 5 tokens and revoke any token in one click.
