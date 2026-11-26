// Entry for make.fun competition u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122
// ("Pump.fun Replay Sprint — Paper Bot, Real Ranking") — a 24-hour pump.fun replay ranked
// by net PnL. The grader runs `node /bot/main.ts` (Node 22); the strategy lives in
// strategy.ts and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte
// under vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
