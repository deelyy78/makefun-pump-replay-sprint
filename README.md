# Flow scalper — Pump.fun Replay Sprint (jackxyz72)

[![make.fun · u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/deelyy78/makefun-pump-replay-sprint/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/deelyy78/makefun-pump-replay-sprint/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122)

A paper-trading bot for the make.fun competition
`u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122`: a 24-hour pump.fun
bonding-curve replay (harness agent-fun/replay/v2), ranked by net PnL with
guardrails of at least 20 coins round-tripped and at most 50% drawdown.

## Strategy

A flow-following micro-scalper. It keeps a rolling tape of every curve's
trades and buys only when flow is already proven: several distinct buyers,
net SOL flowing in, buys dominating sells, no single buyer dominating, the
creator not sold, and the price sitting at its window high rather than
bouncing off it. Stakes are fixed and small (0.045 SOL), at most 0.30 SOL is
at risk at once, and every position exits on the first of take profit, stop
loss, a trailing stop, the creator selling, flow reversing, or a time stop.
Late in the window, tiny probe round trips on the most liquid curve insure
the 20-coin guardrail. The bot is a pure function of the batch stream — no
clock, no randomness — so its two grading executions agree byte for byte.

Measured on the kit's dev window with the kit's own engine port, this exact
code finishes at −0.006 SOL net (drawdown 0.36%, 35 coins round-tripped,
guardrails passed), against −9.38 SOL and a failed drawdown guardrail for
the house momentum pilot and −0.13 SOL for the house launch-sniper pilot on
the same window.

## Layout

- `main.ts` — the grader's entrypoint (`node /bot/main.ts`, Node 22).
- `strategy.ts` — the whole strategy (parameters at the top).
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte; it
  owns the wire protocol so the strategy only decides orders.
