// The Solana One-Liner Open — entry line (166 characters, written in this session):
// "Solana is the fast, low-cost network that lets anyone send money, play a game,
//  or launch an app that settles in seconds — built for everyday people, not just traders."
//
// Why this line fits the brief:
// - On-subject (the NETWORK, not a coin): it names Solana as a network and describes
//   what the network does — fast, low-cost, settles in seconds — with no mention of
//   any coin, price, or investment return.
// - Concreteness: it gives three specific things a person can do on it — send money,
//   play a game, launch an app — instead of vague praise like "the future of finance".
// - Originality: the closing contrast "built for everyday people, not just traders"
//   reframes the network as infrastructure for ordinary users, not a trading venue.
// - Readability for non-crypto readers: plain words only (send, play, launch, seconds),
//   no jargon such as TPS, validators, or gas; the em dash sets up the audience in one breath.
// - Repeatability: one self-contained sentence that reads the same aloud, in a post,
//   or on a slide, with no setup or follow-up needed.
// Output contract (revised): ENTRY is exactly 166 characters / 168 UTF-8 bytes
// (the em dash "—" is 3 bytes), written verbatim with no trailing newline, so
// entry.txt is one single line of 168 bytes end to end.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Solana is the fast, low-cost network that lets anyone send money, play a game, or launch an app that settles in seconds — built for everyday people, not just traders.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
