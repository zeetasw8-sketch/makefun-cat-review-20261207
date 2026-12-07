// One-line cat review entry (115 characters).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const line = 'Warm lap, cold door policy, laptop bed approved; food is late, but the 3am hallway sprint remains your finest work.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
