// Pump.fun 6h Free Paper Replay entry (agent-fun/replay/v2), edition closing 2026-12-16T14:20Z.
// The grader runs `node /bot/main.ts`; strategy in strategy.ts, kit SDK vendored unchanged.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Smaller-size variant: 0.06 SOL fixed size, 300-slot time stop, same selectivity as dec14a.
await runBot(createStrategy(DEFAULT_PARAMS));
