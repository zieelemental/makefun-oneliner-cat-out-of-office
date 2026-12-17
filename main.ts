// Cat's Out-of-Office — one-line entry (Node, standard library only).
//
// The joke is built from four named beats, in order:
//   1. opener   — this is an auto-reply, and it is from the cat
//   2. status   — the human is away, the cat is in charge, and the
//                 household has never run better
//   3. refusal  — forwarding the email would put that at risk
//   4. sign-off — come back when the staff (the human) returns
//
// Output: the assembled line plus a trailing newline, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// Deterministic by construction: no clock, no randomness, no
// network, no external requests, no third-party packages.

import { mkdirSync, writeFileSync } from "node:fs";

// --- The four beats -------------------------------------------------

const opener = "Auto-reply from the cat:";

const status =
  "my human is on vacation, so I'm in charge — the house is finally running correctly.";

const refusal = "I won't jeopardize that by forwarding your email.";

const signOff = "Try again when the staff returns.";

// --- Assembly -------------------------------------------------------

function assembleAutoReply(beats: readonly string[]): string {
  // Reject empty beats so a blank fragment can never silently
  // produce double spaces or a broken sentence.
  for (const beat of beats) {
    if (beat.trim().length === 0) {
      throw new Error("auto-reply beat must not be empty");
    }
  }
  return beats.join(" ");
}

// --- Gate validation ------------------------------------------------

// The bounty gate: entry.txt must hold between 1 and 200 characters,
// counting the trailing newline that terminates the line.
const MIN_PAYLOAD_CHARS = 1;
const MAX_PAYLOAD_CHARS = 200;

function buildPayload(line: string): string {
  const payload = line + "\n";
  const length = [...payload].length;
  if (length < MIN_PAYLOAD_CHARS || length > MAX_PAYLOAD_CHARS) {
    throw new Error(
      `entry.txt payload is ${length} characters; gate is ` +
        `${MIN_PAYLOAD_CHARS}-${MAX_PAYLOAD_CHARS}`,
    );
  }
  return payload;
}

// --- Write ----------------------------------------------------------

const line = assembleAutoReply([opener, status, refusal, signOff]);
const payload = buildPayload(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, payload, "utf8");
