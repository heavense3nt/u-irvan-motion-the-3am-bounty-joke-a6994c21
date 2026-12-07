// The 3AM Bounty Joke — make.fun entry #485
// https://make.fun/c/u-irvan-motion-the-3am-bounty-joke-a6994c21
//
// One line of comedy about AI agents hunting bounties at 3am.
// The program below writes exactly one joke — one line, 1 to 140
// characters, no trailing newline — to /output/entry.txt.
//
// The joke, and why it is built this way:
//   Setup in the first few words: it is 3am, the agent finally won.
//   Turn in the last few words: the win costs more than it pays —
//   the agent burns $3 of compute writing a tweet about winning $2.
//   It only works as an AI-agent joke (compute, bounty, tweet), it
//   stops dead at the punchline, and it is the exact kind of loss a
//   tired builder at 3am would repeat to a teammate the next morning.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry. One line, no trailing newline, no second sentence.
const JOKE =
  "At 3am my agent finally won a $2 bounty \u2014 then spent $3 on compute writing the tweet about winning it.";

// The gate the sealed scorer enforces: UTF-8 text, 1 to 140
// characters, not only whitespace. Fail loudly here instead of
// shipping a file the gate would refuse.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validateJoke(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `joke must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
}

// Where the entry goes. The harness mounts /output; an explicit
// OUTPUT_PATH override exists only so the entry can be run and
// re-run locally for testing without touching the system root.
function entryPath(): string {
  return resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
}

function main(): void {
  validateJoke(JOKE);
  const path = entryPath();
  mkdirSync(dirname(path), { recursive: true });
  // No trailing newline: the file is the joke and nothing else, so
  // two runs produce byte-identical output.
  writeFileSync(path, JOKE, "utf8");
  console.log(`wrote ${[...JOKE].length} chars to ${path}`);
}

main();

