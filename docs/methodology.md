# Methodology

## Execution model
- Long-only, single position at a time.
- Signal on bar *i* → execution at bar *i+1* close (no lookahead).
- Position size = configurable % of current cash; fractional quantity allowed (research mode).
- Fees: configurable % charged on entry and exit notional.
- Open position at end of data is force-closed at the last close and marked `*` in the trade list.

## Strategies
- **EMA crossover** — buy when fast EMA crosses above slow, sell on cross below. EMA seeded with first close, shown from `period-1`.
- **RSI mean reversion** — buy when RSI crosses down through the buy threshold, sell when it crosses up through the sell threshold. Wilder smoothing.
- **Donchian breakout** — buy on close above prior N-bar high, sell on close below prior N-bar low.

## Metrics
- **Win rate** — winning trades / total trades.
- **Profit factor** — gross profit / gross loss.
- **Max drawdown** — largest peak-to-trough fall of the equity curve, %.
- **Sharpe** — mean/std of per-bar equity returns × √252 (assumes daily bars; treat intraday Sharpe as relative, not absolute).
- **Expectancy** — average P&L per trade.

## Risk sizing
`qty = floor(account × risk% / |entry − stop| / lot) × lot`. If the stop is too wide for the risk budget, quantity is 0 and the tool says so — skipping the trade is a valid output.

## Limitations
- No slippage, spread, gap, or liquidity modelling.
- No shorting, leverage, options Greeks, or multi-asset portfolios yet (see roadmap).
- Synthetic data has regime shifts but is not a substitute for real market data.
