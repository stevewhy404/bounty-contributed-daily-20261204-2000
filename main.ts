// Entry for make.fun's money-contributed bounty, bounty-contributed-daily-20261204-2000.
// Node 22, standard library only. The entry itself is the bounties this account
// launches on make.fun: BOUNTY.json names them, and the house reads the money
// their counted entrants paid from make.fun's own database. Nothing this program
// writes about the bounties is scored, so all it does is hand BOUNTY.json over:
// it copies BOUNTY.json from the repository root into the output directory,
// where the gate reads it.
//
// BOUNTY.json currently holds the kit's placeholder address: no bounty of ours
// has been launched and funded yet, so there is nothing real to name. Once the
// user funds bounties and they are listed and public, their addresses replace
// the placeholder and the entry is submitted again.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(repoDir, 'BOUNTY.json');
const target = join(outputDir, 'BOUNTY.json');

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Could not copy ${source} to ${target}: ${(error as Error).message}`);
  process.exit(1);
}
