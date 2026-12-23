![Alpha Trading Lab](banner.svg)

# Alpha Trading Lab

**Build a strategy. Backtest it honestly. Size the risk. Journal the trade.**

A browser-based trading research system in vanilla HTML/CSS/JS — no build step, no sign-up, no data leaves your machine.

![Vanilla JS](https://img.shields.io/badge/vanilla-JS-f7df1e?style=flat-square) ![No build](https://img.shields.io/badge/build-none-10b981?style=flat-square) ![License MIT](https://img.shields.io/badge/license-MIT-0d9488?style=flat-square) ![Offline](https://img.shields.io/badge/runs-offline-34d399?style=flat-square)

## Why

Most retail losses come from three places: untested ideas, oversized positions, and no journal. Alpha Trading Lab attacks all three in one console — the same workflow used in Indian intraday, forex and long-term investing, with presets for each.

## Features

| Module | What it does |
|---|---|
| **Market data** | Seeded synthetic OHLC generator with regime shifts, or upload your own CSV (`date,open,high,low,close`) |
| **Strategy builder** | EMA crossover, RSI mean reversion, Donchian breakout — parameters editable |
| **Backtest engine** | Long-only, next-bar execution (no lookahead), fees on entry + exit, forced close accounting |
| **Metrics** | Total return, win rate, profit factor, max drawdown, annualised Sharpe, expectancy |
| **Equity curve** | Canvas chart + full trade list, export trades CSV / report Markdown |
| **Risk sizing** | Fixed-% risk position calculator with lot-size rounding and exposure check |
| **Trade journal** | localStorage journal with live win rate / P&L / expectancy, JSON export |
| **Presets** | 🇮🇳 Indian Intraday · 💱 Forex · 📈 Long Term |

## Interface

Dark premium finance-terminal UI: aurora gradient mesh over a `#05070d` base, glassmorphism cards with gradient borders and layered shadows, emerald accent, tabular numbers throughout (prices, metrics and tables never jitter), glowing canvas price/equity charts, custom scrollbars, visible keyboard focus, and `prefers-reduced-motion` support. Pure CSS — no framework, no build step.

## Quick start

```bash
git clone https://github.com/MisterYuvrajPathak/alpha-trading-lab.git
cd alpha-trading-lab
# open index.html in any browser — that's it
```

## How the engine stays honest

- Signals computed on bar *i* execute at bar *i+1* close — no lookahead bias.
- Fees are charged on both entry and exit.
- Open positions are force-closed at the last bar so equity is never overstated.
- Synthetic data is seeded, so every result is reproducible and shareable.

See [docs/methodology.md](docs/methodology.md) for formulas and limitations, and [docs/roadmap.md](docs/roadmap.md) for what's next.

## Disclaimer

Research and education tool only — **not financial advice**. Backtests on synthetic or historical data do not guarantee future results. Trading involves risk of loss.

## License

[MIT](LICENSE)

## 🚀 Try it in 30 seconds

```bash
git clone https://github.com/MisterYuvrajPathak/alpha-trading-lab.git
cd alpha-trading-lab
# open index.html in your browser — that's it, no build step
```

**First thing to try:** Load a preset (Indian Intraday / Forex / Long Term), run the backtest, and read return, drawdown and Sharpe — research only, not financial advice.

## ⭐ Why star this repo?

Strategy builder, honest backtest engine, risk sizing and trade journal in one research lab.

- **Free & open source (MIT)** — use it, fork it, learn from it
- **No signup, no tracking** — everything runs locally in your browser
- **Readable vanilla code** — HTML/CSS/JS you can actually study, no framework magic

If this saved you time or taught you something, a ⭐ star helps other creators/developers discover it — and tells me to keep building tools like this. Issues and pull requests are welcome.

---
Built by [Yuvraj Pathak](https://github.com/MisterYuvrajPathak) — independent developer building UI/UX, web tools and AI products.
