# Sundar Nursery Pre-Wedding Shoot Guide

Anonymous, mobile-first, installable (PWA) pre-wedding shoot guide for **Sundar Nursery, New Delhi** (`07:30 – 14:00`), designed for quick coordination between **Photographer**, **Bride**, and **Groom**.

**Live site:** https://notastitva.github.io/photoshoot/

## What's Inside
- **4 Park Zones & Coordinated Outfits** (`07:30` Sunder Burj Canal → `09:10` Sunderwala Mahal → `10:45` Rose Garden & Lotus Pond → `12:25` Heritage Picnic Meadow), with live shoot-day schedule indicator and dedicated changing-room/café breaks.
- **28-Shot Framing Board** with inline SVG diagrams, rig/lighting notes, zone/rig/search filters, and live progress tracking.
- **31-Item Role Checklists** for **Photographer (8)**, **Bride (8)**, **Groom (8)**, and **Shared & Picnic (7)** — each with a one-tap **Copy Brief / Copy List** button.
- **Deliverables, Song & Reels Plan** covering `~28` edited stills, `1` full song film (8 shortlisted songs including *Tumse Hi Din Hota Hai* with Spotify & YouTube links), clickable 4-zone beat arc, and `2` selectable reel concepts with shot-ID progress chips.
- **Offline-Ready PWA & Shareable Links** — caches the shell and all 4 optimized zone images (`0.89 MB` total) for reload on spotty park signal, plus URL sync (`?poses=`, `?pack=`, `?song=`, `?reels=`), Print/PDF layout, and Undo toast on reset.

## Local Checks & Preview
```bash
npm run lint
python3 -m http.server 4173
```

## Privacy
This repository intentionally contains **zero personal information** (no names, handles, or personal outfit photos). Automated checks in [scripts/check.mjs](scripts/check.mjs) enforce script syntax, PWA/asset integrity, image size budgets, and disallowed terms on every push via GitHub Actions.