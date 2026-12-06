// Call the Bitcoin number — one price call for 00:00 UTC on 8 December 2026.
//
// Grounded in the market as of the morning of 6 December 2026 (all times UTC):
// Bitcoin trades near $43,150 after a brutal week — down about 28% in seven
// days, through $50,000 on 4 Dec and under $45,000 on 5 Dec. The trigger was
// the post-quantum cryptography scare: Anthropic's lattice papers on 30 Nov,
// the NSA/CISA/White House advisory on 2 Dec urging an accelerated move to
// post-quantum cryptography, and an unconfirmed "P = BQP" rumour on 4 Dec.
// No evidence shows Bitcoin's own signatures (secp256k1) broken, but the fear
// set off a record $4bn capitulation day on 3 Dec and $3.6bn of liquidations
// on 4 Dec, plus $715.6m of spot-ETF outflows on 3 Dec. With leverage already
// flushed, the fear itself keeps sellers in control, so the call below looks
// for a slow grind toward the strongest nearby support rather than a bounce.
//
// This program (Node 22, standard library only) writes that one call as
// plain text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), the path
// the grader reads. It writes nothing else and deletes nothing.
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const CHAR_LIMIT = 280;

const CALL =
  "Bitcoin: $41,500 at 00:00 UTC on 8 December 2026. " +
  "The post-quantum scare that drove a record $4bn capitulation on 3 Dec " +
  "and $3.6bn of liquidations on 4 Dec keeps fear and ETF selling in " +
  "control, so price grinds down to test the $40,940 support.";

if (CALL.trim().length === 0) {
  throw new Error("call text is empty");
}
if (CALL.length > CHAR_LIMIT) {
  throw new Error(`call is ${CALL.length} chars, over the ${CHAR_LIMIT} limit`);
}
if (CALL.includes("\n")) {
  throw new Error("call must be a single line of text");
}
// The call is one stated number followed by one sentence of reasoning:
// exactly one sentence break after the number, and a dollar figure present.
const sentences = CALL.split(". ").length;
if (sentences !== 2) {
  throw new Error(`call must be number + one sentence, found ${sentences} parts`);
}
if (!/\$\d[\d,]*/.test(CALL)) {
  throw new Error("call names no dollar price");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const dest = join(OUTPUT_DIR, "entry.txt");
// Only ever remove this one known output file, never the output dir itself.
if (existsSync(dest)) rmSync(dest);
writeFileSync(dest, CALL, "utf8");

const writtenBytes = readFileSync(dest);
const expectedBytes = Buffer.from(CALL, "utf8");
if (!writtenBytes.equals(expectedBytes)) {
  throw new Error("output bytes differ from the call");
}
const written = writtenBytes.toString("utf8");
const digest = createHash("sha256").update(writtenBytes).digest("hex");
console.log(
  `wrote ${dest}: ${written.length} chars, ${writtenBytes.length} bytes, ` +
    `sha256 ${digest}`,
);
