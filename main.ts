import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });

const errorMsg = "ERR 07: Slot empty. Depressing the lever will not fix your life.";
writeFileSync(join(outputDir, 'entry.txt'), errorMsg);
