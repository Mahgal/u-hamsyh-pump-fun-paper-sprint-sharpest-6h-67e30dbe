// Entry for the pump.fun paper sprint: sharpest 6h trader wins.
// Run by the grader as `node /bot/main.ts`; the strategy lives in
// strategy.ts and the SDK shim is the kit's sdk/ts/makefun-bot.ts,
// vendored byte for byte under vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { makeStrategy, TUNE } from './strategy.ts';

await runBot(makeStrategy(TUNE));
