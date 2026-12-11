# FUNNEL — The Funniest One-Line Excuse for Being Late (v2)

Bismillah.

- Campaign: `u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010`
  (program/v1, pot $2, top 8 paid, FREE, deadline 2026-12-13T00:05:00Z,
  R2 cutoff 2026-12-12T04:11:00Z — v2 must be submitted well before that).
- Gate: exactly ONE line, 1–120 characters, UTF-8, to `/output/entry.txt`.
- Judge: GLM-5.3-flash pairwise; criteria in order: (1) is a one-line excuse
  for being late, (2) funnier, (3) more human, (4) more original, (5) drier,
  more specific, more surprising — not a generic template like "traffic was
  bad". Blind rounds (3 rounds); top 500 dev-board entries go to the final
  heat. Max 5 submissions/day per entrant; we have used 1.
- Sources read before any candidate was written: WINNER-PATTERNS.md
  (§1 P1–P7, §4 R1–R10, §7 L1–L5), LESSONS.md (all sections, esp. §12),
  research-memory/excuse-late-120.md (v1 note + funnel), and RULES.txt
  in full (fresh kit, downloaded 2026-12-11).

## HONEST JUDGING NOTE — no Antigravity verdict exists

Antigravity quota is EXHAUSTED (429 RESOURCE_EXHAUSTED, verified by the
parent 2026-12-11 ~18:20 WIB, resets ~14 Dec). `agy` was NOT called in this
build. No Gemini browser and no GLM/Dahl mock judging was used (both
retired). Every cut below was judged directly against the published judge
brief + WINNER-PATTERNS (R1–R10, L1–L5). No verdict is claimed that does
not exist.

## HONEST CALIBRATION NOTE — funnel verdicts do NOT verify real improvement

LESSONS.md §12 (evidence 2026-12-11 morning): 4 funnel v3s submitted at the
03:15 WIB tier-check reached final R3 — **3 REGRESSED, 1 improved slightly,
0 approached prize**. Funnel verdicts are a selection tool, not proof. The
margin claimed below (2/5, modest) is an internal judgement against the
brief + patterns, not a measured improvement. The parent pipeline
(grader-sim + independent Verifier) gates submission; the real test is the
R2 board.

## The control — our v1 (must be beaten, not ignored)

- Line: "The lift jammed at 8:47, intercom said 'technician dispatched' —
  the technician is me. I fix lifts, just not this one." (118 chars)
- Submission 01a26032-39f3-74c9-9952-bc73813f5299; R1 rank 703/2894, judge
  score 575.891 — 24.3rd percentile, OUTSIDE the top-500 dev-board cut
  (500/2894 = 17.3rd percentile), so v1 would not reach the final heat.
- v1's strength: clean second twist (the rescue IS the victim), time anchor,
  quote, callback, complicit narrator. v1's weakness: the lift jammed by
  CHANCE (not by the narrator's hand), the cost is a temporary trap with no
  lasting record, and there is no named person. A v2 must beat it on a
  concrete dimension — see "Dimension beats v1" below — or it is not worth
  the quota.

## 30 candidates (all lengths verified with python3 len())

| # | Chars | Line |
|---|-------|------|
| C00 | 118 | The lift jammed at 8:47, intercom said 'technician dispatched' — the technician is me. I fix lifts, just not this one. |
| C01 | 116 | I fitted the deadbolt on this flat, and at 8:40 it jammed — the locksmith is locked out, and my spare key is inside. |
| C02 | 119 | The fire alarm went off at 8:50 and I evacuated — the fire warden is me, and I can't re-enter until I sign my own form. |
| C03 | 116 | I teach driving. I stalled three times at the lights, and my student filmed it — it's the group chat's pinned video. |
| C04 | 117 | I wrote the snooze button. It gave me 47 extra minutes, and my standup notes read 'late — shipped by the snooze guy'. |
| C05 | 117 | Mara took my car at 7:30 for milk and brought it back at 9:00 — with the milk, a parking ticket, and my name on both. |
| C06 | 119 | My laptop updated at 7:58 and restored my 2019 password — I've spent an hour proving to IT that I am me. IT is also me. |
| C07 | 117 | I guard this building. I locked myself out at 8:00, and the guard won't let me in — my ID is inside, next to my keys. |
| C08 | 117 | I'm the plumber. My kitchen flooded at 7:20 — I'd fixed three neighbours' leaks before my own floor was an inch deep. |
| C09 | 118 | My calendar declined the 9:00 — 'tentative', it said — and my boss has made the decline permanent, with my name on it. |
| C10 | 117 | The 8:05 driver waved me on, then fined me for no ticket — my monthly pass is in the coat I left on yesterday's 8:05. |
| C11 | 120 | Security gave me a visitor pass at 8:50 because my badge photo 'doesn't look like me' — it's from 2019, when I had hair. |
| C12 | 118 | My watch logged my 6:00 snooze as 'deep sleep achieved' and emailed my boss — it cc'd me, so I know how rested I look. |
| C13 | 117 | The 9:00 started without me, and by 9:20 they'd promoted my replacement — his name is on my chair, in my handwriting. |
| C14 | 115 | My dog ate my badge at 7:45, and security won't issue a pass without ID — my ID is in the badge holder, in the dog. |
| C15 | 120 | The conductor fined me at 8:04 for 'travelling without a ticket' — my ticket was in my other coat, at home, on the hook. |
| C16 | 118 | My alarm played my own voice at 6:00 saying 'five more minutes' — a 2019 recording, and I still obey it like an order. |
| C17 | 112 | My phone died at 7:55, so I asked a stranger for the time — he was my boss, also late, and he still wrote me up. |
| C18 | 119 | My smart lock recognised my face at 8:00 and refused to open — it has my 2019 photo, and I've changed more than it has. |
| C19 | 114 | The postman delivered my own letter to me at 8:40 — it was my parking fine, and he'd already signed for it, as me. |
| C20 | 117 | I caught the 8:12 and realised at 8:40 I'd boarded the depot train — the driver let me off at the depot, in the rain. |
| C21 | 109 | My umbrella inverted at 7:50 and the wind took it — a tourist filmed the chase. I'm in his holiday album now. |
| C22 | 113 | The office moved floors last week. I went to the old floor at 9:00 — my desk now belongs to a plant called Kevin. |
| C23 | 104 | I stopped to help a man change his tyre at 7:45. He was my boss. He still docked me, and kept the spare. |
| C24 | 111 | My badge worked at 8:55 and the lift took me to the roof — no stairs down, only a sign saying 'enjoy the view'. |
| C25 | 117 | The invite said 9:00. My calendar said 9:00. The room said 8:30, and the room was right — it's been right since 2019. |
| C26 | 113 | My son's school called at 8:10 — he's fine, but his teacher has my number now, and she asked why I'm always late. |
| C27 | 117 | My train was on time, my platform wasn't — they moved it at 8:00, and the announcement apologised in my boss's voice. |
| C28 | 117 | I arrived at 9:00 for yesterday's meeting — my calendar synced the wrong day, and the room was booked for my apology. |
| C29 | 118 | The 8:15 left without me — I held the door for a woman with a pram. My boss's wife called me 'very polite, very late'. |

Banned lines NOT reused or closely imitated: the goose-lanyard winner, the
GPS-wedding line, the mechanic "listen" line, the vikram-raj wrong-client
line, the sibling campaign's Dave/tyre line (u-quiet-lynx-90-1758 — different
campaign, different line, not reused here in any shape).

## 30 → 12

Kept: C00 (control), C02, C03, C04, C05, C06, C08, C13, C16, C18, C25, C29.

Cut (18), each with the reason — no candidate was cut for familiarity alone
(R2 honoured):

- C01 (locksmith locked out): no quote, no callback, ending "my spare key
  is inside" is a flat fact, not a reversal. One beat.
- C07 (guard locked out): duplicates C02's expert-locked-out shape with a
  weaker ending; C02's self-signed form is the better version of this idea.
- C09 (calendar declined): narrator is passive (the calendar did it), no
  callback, no named person; "decline permanent" is a good consequence but
  the narrator did nothing.
- C10 (bus pass): no quote, no named person; the fine is mild and the
  callback (yesterday's 8:05) is the only craft.
- C11 (badge photo): self-own is good ("when I had hair") but no callback,
  no named person, consequence is a visitor pass — mild.
- C12 (watch emailed boss): no named person, no callback; the cc twist is
  thin — knowing how rested you look is a shrug, not a cost.
- C14 (dog ate badge): consequence is a delay, not a cost; no named person,
  no quote; dog jokes need a second twist and this one has none after the
  badge holder.
- C15 (conductor fined me): familiar shrug, no second twist, no callback;
  the ticket-in-the-other-coat is the whole joke.
- C17 (stranger was boss): L3 2/5 — no named person/artefact, no quote, no
  callback; the "also late, still wrote me up" beat is good but the line is
  thin around it.
- C19 (postman signed as me): passive narrator, flat ending, no quote, no
  callback; the fine is real but the narrator is a bystander to it.
- C20 (depot train): no second twist, no callback; "let me off at the
  depot, in the rain" is a mild ending, not a consequence.
- C21 (umbrella / holiday album): consequence is being in a photo — no
  cost, no quote, no named person; vivid but weightless.
- C22 (desk belongs to a plant): one visual beat, no personal cost, no
  quote, no callback; the narrator seems unbothered.
- C23 (helped boss change tyre): 104 chars, thin; no quote, no callback;
  "kept the spare" is a good beat but the line has nothing around it.
- C24 (lift to the roof): too close to v1's lift setting — a v2 must not
  re-enter the same lift; also no named person, no callback.
- C26 (school called): consequence is a question, not a cost; no quote, no
  named person; thin.
- C27 (platform moved): twist lands on a simile ("in my boss's voice"),
  not a consequence; no quote, no named person.
- C28 (on time for yesterday's meeting): familiar shrug (wrong day), no
  quote, no named person; "booked for my apology" is nice but cannot carry
  a line with no other craft.

## 12 → 6

Kept: C00 (control), C04, C05, C08, C13, C29.

- Cut C02 (fire warden): "the fire warden is me" is v1's twist shape with
  a costume change — "the technician is me" → "the fire warden is me". A v2
  must DIFFER from v1, not re-skin it. The self-signed form is good, but
  the mechanism is v1's.
- Cut C03 (driving instructor): no time anchor, no quote — L3 3/5, weakest
  of the twelve on density; the pinned-video consequence is strong but the
  line is two beats (stalled + filmed) with no callback.
- Cut C06 (IT is me): literally v1's twist ("X is me") with IT instead of a
  lift — a re-skin, not a new line. The 2019 password is good craft, but
  the twist is v1's.
- Cut C16 (alarm plays my own voice): passive narrator (victim of a
  recording), consequence is only lateness; loses R1 to C05/C13 and R5 to
  C04. "Obey it like an order" is a good closer but the narrator did
  nothing.
- Cut C18 (smart lock): trapped-by-own-device repeats v1's situation (a
  locked door / a trap); "I've changed more than it has" is dry and good,
  but the consequence is a locked door — v1 already owns that shape.
- Cut C25 (room said 8:30): the driest line, L3 5/5 — but R1 FAILS: nobody
  is worse off, the narrator is just late; "the room was right" is a shrug,
  not a cost. Dryness without consequence loses to C13/C05.

## 6 → 3

Kept: C00 (control), C04, C13.

- Cut C05 (Mara / parking ticket): L3 5/5 and a real financial cost, but
  the narrator is a PASSIVE victim of Mara (R5) — the joke is "Mara did
  it"; his only contribution is lending the car. Loses R5 to C04 (he wrote
  the button) and R1 to C13 (he lost his chair). No quote, either.
- Cut C08 (plumber / flooded kitchen): no quote, no callback (S3/S5 fail);
  reads as a report, not a reversal — "I'd fixed three neighbours' leaks"
  is a good beat but the line has no closing loop. Loses on L3 density to
  C04 and C13.
- Cut C29 (boss's wife / 'very polite, very late'): quote + callback +
  second twist, L3 5/5 — but the consequence is SECOND-HAND (a report
  delivered to the boss) and the narrator's politeness is the cause; the
  cost is indirect. Loses R1 to C13 and R7 to C04.

## L3 pre-screen — the final three (finalist must score ≥3/5)

| # | S1 name/artefact | S2 time | S3 quote / ≥2 numbers | S4 second twist | S5 callback | Total |
|---|---|---|---|---|---|---|
| C00 (control) | ✓ lift / intercom / technician trade | ✓ 8:47 | ✓ 'technician dispatched' | ✓ the technician is me | ✓ 'I fix lifts' echoes 'The lift jammed' | **5/5** |
| C04 | ✓ snooze button | ✓ 47 minutes (duration) | ✓ 'late — shipped by the snooze guy' | ✓ the button's author got snoozed by it | ✓ standup notes echo the snooze button | **5/5** |
| C13 | ✓ chair | ✓ 9:00, 9:20 | ✓ two number groups: 9:00 + 9:20 | ✓ his name is on my chair, in my handwriting | ✓ 'in my handwriting' echoes 'my chair' | **5/5** |

## 3 → 1 — judge's criteria in order (criterion 1 first, per the brief)

**Criterion 1 — is it an excuse for being late?** C00 and C04 both state a
cause for the lateness (lift jammed; snooze button gave 47 extra minutes).
C13 states NO cause — it reports the aftermath (meeting started without me,
replacement promoted). As an excuse it is a consequence report, not a
reason. Per the brief, criterion 1 decides unless a later criterion differs
by much more. C13's later-criteria advantage (biggest consequence) is real
but not overwhelming against C04's documented shame — so C13 is out on
criterion 1. (Honest note: C13 had the strongest R1 consequence of any
candidate; if the judge reads aftermath as excuse, it would win — but the
brief's order says cause first, and C13 offers none.)

**C04 vs C00 — head-to-head control matchup:**

- Criterion 2 (funnier): C04 — the self-inflicted mechanism (he designed
  the thing that defeated him) is funnier than chance (a lift happened to
  jam). "Shipped by the snooze guy" is a colleague's verdict, not a quip.
  Edge C04.
- Criterion 3 (more human): tie, slight edge C04 — the standup note is a
  human artefact (someone wrote that label about him); C00's intercom is a
  machine's voice.
- Criterion 4 (more original): C04 — "I wrote the snooze button" is a
  fresher premise than a lift jamming; v1's twist shape ("the X is me") is
  now a known quantity in this campaign's field. Edge C04.
- Criterion 5 (drier, more specific, more surprising): tie on specificity
  (47 + quote vs 8:47 + quote); C04's closer is drier than C00's quip
  ("just not this one"). Slight edge C04.
- R1 (consequence): C04's cost is a PERMANENT WRITTEN RECORD — the standup
  notes label him "the snooze guy" (reputational, filed, re-read). C00's
  cost is a TEMPORARY trap (the lift, this morning) with no record. C04 > C00.
- R7 (second twist): C04's reversal is self-inflicted BY DESIGN — the
  button did exactly what he built it to do, to him. C00's reversal is
  identity by coincidence — the dispatched technician happens to be the
  victim. C04's mechanism is tighter. C04 > C00.
- R9 (undertone): C04 — a formal work record quietly files your shame
  ("shipped by the snooze guy" reads like a commit message about a person).
  C00's undertone is mild. C04 > C00.

**Verdict: C04 beats the control C00, margin 2 (clear, not overwhelming).**
C00 wins no criterion outright; the matchup is decided on criteria 2 and 4
plus R1/R7. The control did NOT win the funnel — so this is an
IMPROVEMENT verdict, not a NO-IMPROVEMENT verdict — but the margin is
modest (2/5) and, per the §12 calibration note above, this is a selection
judgement, not a measured improvement. v1's proven score (575.891) is the
bar; C04's real score will only be known from the R2 board.

## WINNER — C04 (117 characters, verified with python3 len())

> I wrote the snooze button. It gave me 47 extra minutes, and my standup notes read 'late — shipped by the snooze guy'.

## Dimension beats v1 — TWIST + CONSEQUENCE

- TWIST: v1's twist is identity by coincidence — the lift jammed by chance
  and the dispatched technician happens to be the victim. C04's twist is
  self-inflicted BY DESIGN: the narrator WROTE the snooze button, and the
  button did exactly what he built it to do — to him. The disaster is not
  bad luck; it is his own shipped code working as intended. The premise
  inverts (the tool's author is its victim) and the mechanism is his own.
- CONSEQUENCE: v1's cost is a temporary trap — the lift, this morning, no
  record. C04's cost is a PERMANENT WRITTEN RECORD: the standup notes file
  him as "late — shipped by the snooze guy", a label his colleagues will
  re-read. The shame is documented, attributed, and filed — a cost that
  outlasts the morning.

ONE original twist: the man who wrote the snooze button was snoozed by his
own button — and his own team's standup notes recorded it as his job title.

## L5 pre-submit checklist

1. [x] Panjang dalam budget L1 untuk jenis brief ini? 117 chars — naratif,
   gate caps at 120, target band 100–120. Yes.
2. [x] Pre-screen L3 ≥3/5 — skor ditulis di atas: C04 5/5, C00 5/5, C13 5/5.
3. [x] Uji R1: siapa yang lebih buruk di akhir, dan bagaimana — dalam satu
   kalimat? The narrator, the snooze button's author, is late because his
   own button gave him 47 extra minutes, and his team's standup notes now
   file him as "the snooze guy".
4. [x] Uji satu gambar: bisakah baris ini digambar sebagai SATU gambar? Yes —
   a man staring at a snooze button he designed, with standup notes on a
   screen reading "late — shipped by the snooze guy".
5. [x] Bukan daftar: hapus satu klausa demi satu — kalau baris tetap jalan,
   itu padding (R6). Each clause load-bearing: "I wrote the snooze button"
   (premise) → "47 extra minutes" (scale) → standup-notes quote
   (consequence). Removing any one breaks the line.
6. [x] Bukan meta: apakah baris ini lucu kalau diceritakan ke teman tanpa
   setup? (R3) Yes — "shipped by the snooze guy" needs no explanation.
7. [x] Familiaritas: adakah kandidat yang dibuang hanya karena "sudah biasa"?
   No — C14/C15/C28 were cut for missing consequence/callback, not for
   being dog/conductor/wrong-day jokes (R2 honoured).
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? NOT RUN — no mock
   judge exists for this build (GLM/Dahl retired; Antigravity quota exhausted).
9. [x] Brief kode/prediksi: N/A — this is a one-line excuse brief, not a
   code/prediction brief. No tool demo, no arithmetic.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? (C1)
    NOT RUN — no mock judge verdict exists; the consequence clause
    ("my standup notes read 'late — shipped by the snooze guy'") and the
    callback clause (the notes echo the snooze button) are named here
    instead, by direct judgement against the brief.
