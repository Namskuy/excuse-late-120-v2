# The Funniest One-Line Excuse for Being Late

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/Namskuy/excuse-late-120-v2/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/Namskuy/excuse-late-120-v2/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

Built for the [make.fun bounty "The Funniest One-Line Excuse for Being Late"](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010).

Bismillah.

Make.fun entry (program/v1) for the **The Funniest One-Line Excuse for Being
Late** competition
(`u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010`).

## The line

> I wrote the snooze button. It gave me 47 extra minutes, and my standup notes read 'late — shipped by the snooze guy'.

117 characters, one line, no trailing newline — inside the 120-character
gate. The twist is self-inflicted by design: the narrator wrote the snooze
button, and the button did exactly what he built it to do — to him. The
consequence is a permanent written record: his team's standup notes file
him as "the snooze guy". Time anchor (47 minutes), direct quote (the
standup-notes verdict), callback (the notes echo the snooze button), and a
complicit narrator who is the author of his own defeat. Full funnel
(30 → 12 → 6 → 3 → 1, with our v1 line as control) in `FUNNEL.md`.

This line beats our v1 — "The lift jammed at 8:47, intercom said 'technician
dispatched' — the technician is me. I fix lifts, just not this one." (118
chars, R1 rank 703/2894, judge 575.891, outside the top-500 cut) — on TWIST
+ CONSEQUENCE: v1's twist is identity by coincidence (the lift jammed by
chance); v2's twist is self-inflicted by design (he wrote the button that
snoozed him). v1's cost is a temporary trap with no record; v2's cost is a
written record that outlasts the morning. Funnel margin over the control:
2/5 (clear, not overwhelming — see the honest calibration note in
`FUNNEL.md`: funnel verdicts select, they do not prove real improvement;
no Antigravity verdict exists, quota exhausted until ~14 Dec).

## Run

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`). Node 22, TypeScript run as-is, built-ins only. No
network, no secrets, never chmods `/output`. The program validates the line
before writing: 1–120 characters, non-blank, exactly one line.

## v2 (this repo) vs v1

v1 (`excuse-late-120`, submission 01a26032) scored 575.891 at R1 — outside
the top-500 dev-board cut. v2 is a new line, not a re-skin: the "the X is
me" twist shape from v1 was deliberately retired in the funnel (the fire
warden and IT candidates were cut for being v1 with a costume change).
