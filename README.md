# Avurudu 2027 • Sinhala & Tamil New Year Wish Generator

A modern, responsive, trilingual greeting-card experience for Sri Lanka's Sinhala and Tamil New Year 2027. Create a personalised card in English, Sinhala or Tamil, download it as a PNG, or share it from supported devices.

## Features
- **Three languages:** English, සිංහල and தமிழ் interface.
- **Personalised greeting cards:** Add a name, optionally include or hide the wish message, independently adjust greeting and name font sizes, and choose the name colour. The dark text backing panels automatically resize around the text.
- **Four designs:** Classic (uses the original `Post.jpg` artwork when available), Golden, Floral and Minimal.
- **Download & share:** Export a high-resolution PNG or use the device's native share sheet where supported.
- **2027 countdown:** Counts down to 14 April 2027, 12:00 a.m. Sri Lanka time (UTC+5:30).
- **Cultural highlights:** Short introductions to familiar New Year traditions.
- **Responsive & accessible:** Mobile-friendly layout, keyboard-friendly controls and reduced-motion support.
- **Installable PWA foundation:** Web app manifest and service worker.
- **Original project features retained:** Donation QR modal, author link and original artwork asset.

## Run locally
1. Clone or download this repository.
2. Open the folder in VS Code.
3. Start a local web server (for example, the Live Server extension).
4. Open the local URL in a modern browser.

A local server is recommended for service-worker support and reliable image export.

## Project files
- `index.html` — page structure and content
- `style.css` — responsive visual design
- `script.js` — language switching, countdown and card generation
- `manifest.json` — install metadata
- `service-worker.js` — basic offline caching
- `Post.jpg` — original Classic card artwork
- `donate-qr.jpg` — optional donation QR image

## 2027 auspicious times
Official 2027 nakath times are intentionally not hard-coded until published by the relevant Sri Lankan authorities. Please consult official announcements before relying on auspicious times.

## Credits
Created by [Shashen Nethmika](https://linktr.ee/Shashen_Nethmika).


### Independent text positioning
- Use the **Wish vertical position** slider to move the wish message up or down.
- Use the **Name vertical position** slider to move the sender name independently.
- Negative values move text up; positive values move it down. Both start at the original default position.
