// Cat's Out-of-Office — one-line entry (Node, standard library only).
// Writes the cat's auto-reply to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when unset). Deterministic: no clock, no
// randomness, no network, no external requests.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Auto-reply from the cat: my human is on vacation, so I'm in charge and the house is finally running correctly. I won't risk it by forwarding your email — try again when the staff returns.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
