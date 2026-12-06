# Call the Bitcoin number

[![Call the Bitcoin number](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Wanxt27/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2-entry/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Wanxt27/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2-entry/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One short Bitcoin price call for **00:00 UTC on 8 December 2026**, plus one
sentence of reasoning — no code, no data feed, no trading, just the claim and
the reason behind it.

## The call

> Bitcoin: $41,500 at 00:00 UTC on 8 December 2026. The post-quantum scare
> that drove a record $4bn capitulation on 3 Dec and $3.6bn of liquidations
> on 4 Dec keeps fear and ETF selling in control, so price grinds down to
> test the $40,940 support.

## Why this number

Bitcoin trades near **$43,150** on the morning of 6 December 2026, down about
28% in seven days after breaking $50,000 on 4 Dec and $45,000 on 5 Dec. The
driver is the post-quantum cryptography scare — Anthropic's lattice papers
(30 Nov), the NSA/CISA/White House advisory urging an accelerated move to
post-quantum cryptography (2 Dec), and an unconfirmed "P = BQP" rumour
(4 Dec). No evidence shows Bitcoin's own signatures (secp256k1) broken, but
the fear produced a record **$4bn capitulation day on 3 Dec**, **$3.6bn of
liquidations on 4 Dec**, and **$715.6m of spot-ETF outflows on 3 Dec**. With
the leveraged longs already flushed, the fear itself keeps sellers in
control, so the call looks for a slow grind down toward the strongest nearby
support at **$40,940** — a further ~4% slide, not a crash and not a bounce.

## How it runs

`main.ts` (Node 22, standard library only) writes the call above as plain
text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), the path the
grader reads. It checks the text is non-empty, a single line, one stated
number followed by one sentence of reasoning, and within the 280-character
gate, then verifies the written bytes match the call exactly and logs the
character count, byte count and sha256. Three runs produce byte-identical
output: `sha256 1406753e6508cd6d5121c7aa68e621ad4f9209640edb1f7cc48d513206146595`
(244 chars, 244 bytes). It never deletes the output directory itself, only
the one known output file before rewriting it.
