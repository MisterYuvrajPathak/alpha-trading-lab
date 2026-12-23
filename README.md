![Alpha Trading Lab](banner.svg)

# Alpha Trading Lab

**Build a strategy. Backtest it honestly. Size the risk. Journal the trade.**

A browser-based trading research system in vanilla HTML/CSS/JS — no build step, no sign-up, no data leaves your machine.

![Vanilla JS](https://img.shields.io/badge/vanilla-JS-f7df1e) ![No build](https://img.shields.io/badge/build-none-brightgreen) ![License MIT](https://img.shields.io/badge/license-MIT-blue) ![Offline](https://img.shields.io/badge/runs-offline-success)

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
