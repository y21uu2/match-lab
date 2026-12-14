# Match Lab — محلل الماتشات بالذكاء الاصطناعي

Free, open-source football match analysis in Arabic. A static web app with no backend and no build step: open it in a browser, pick a match, and get a full readable analysis of what happened and why.

**Live:** https://y21uu2.github.io/match-lab/

![Match Lab: league chips and today's matches](docs/screenshot.png)

## What it does

Most people watch a match and remember the goals. Match Lab reads the real event data of a finished match and turns it into something you can learn from:

- **Match numbers** — possession, shots, shots on target, expected-style chance quality, pass volume and accuracy per team.
- **Timeline and momentum** — who was on top, minute by minute, and the spells where the game turned.
- **Shot and event map** — every shot, goal, card and substitution placed on the pitch.
- **Mistakes and discipline** — the errors and fouls that cost a team, with where they happened.
- **Attack sequences** — how each goal was built, in order.
- **Player ratings** — per-player score from what they actually did, not from reputation.
- **Per-15-minute dominance, chance profile, game-state performance, substitutes' impact, goals against the run of play** — the cards that answer "why did this match end this way".
- **Season context** — score prediction from season numbers, a table-luck card, and benchmarks against a set of real matches.
- **3D match view** — a stadium, crowd, LED boards, multiple cameras and jointed players, with slow-motion goal replays, offside lines, referee cards, keeper dives and free-kick walls. Player movement between real events is **reconstructed**, not tracked: only the events (scorer, minute, shot location, cards, substitutions) come from the data.
- **Optional local AI** — an in-browser open-source model (WebLLM + Qwen2.5-0.5B, needs WebGPU) writes the summary on your device. Nothing is sent to a server.
- **Works offline** — a service worker caches the last data it fetched, so the app still opens with the last matches you looked at.

## Data

Match data comes from ESPN's public soccer JSON endpoints. They are unofficial and can change without notice, so a broken card usually means the upstream data moved. No API key and no account are needed.

## Run it locally

No dependencies, no build:

```bash
git clone https://github.com/y21uu2/match-lab.git
cd match-lab
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. (Serve it over HTTP rather than opening `index.html` directly — the app uses ES modules and a service worker.)

## Deploy it

It is plain static files, so any static host works. The live copy runs on GitHub Pages from the `main` branch.

## Tech

Vanilla JavaScript ES modules, three.js for the 3D view, a service worker for offline use, and WebLLM for the optional on-device model. No framework, no bundler, no server.

## Contributing

Issues and pull requests are welcome — especially for the Arabic copy, new analysis cards, and keeping up with changes in the ESPN endpoints.

## License

No license file is included yet.

