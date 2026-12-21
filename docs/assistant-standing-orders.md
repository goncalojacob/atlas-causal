# Standing orders for the assistant

The assistant wrote this document on 22 September 2026, before the owner
went away for a week. The owner asked for it: *"Escreve este processo
todo e as regras que te dei num documento para que o sigas sempre e não te
esqueceres"*. It holds the process the assistant follows and the rules the
owner has given. The assistant reads it at the start of every session. Where
it differs from the assistant's memory notes, this document wins.

## 1. What the project is, in the owner's words

- **A demo to win funding.** *"I'm not going to review
  anything yet... for now we are building a demo to show the platform and
  if I get funding we'll worry about building the contribution and review
  part."* Review, contribution, the `CONTRIBUTION_PAT` secret and the
  standing of records are on no list until the owner reopens them.
- **A world atlas.** *"We want the whole world, Africa, Asia, South
  America."* *"The goal is to have chains throughout the globe and time"*,
  from 1492 onward.
- **Real events only.** *"Do not use synthetic events, go on Wikipedia and
  complete with real events all over the world."* The sources are Wikipedia
  and Wikidata. Confidence is `probable`. It is `consensus` only through a
  work that Wikipedia itself cites.
- **A demo, and accuracy can wait.** *"No need to wait for me, we are not
  looking for accuracy but instead to have a demo."* A run settles whatever
  it can settle from a cited source. The assistant assigns nothing to a
  person.

## 2. The rules with no exceptions

- **No AI-written historical claim** outside the dated exception in
  `CLAUDE.md`, and **no invented date**. A run may read a span from the
  record's own cited article at a named revision (A7), a place from
  Wikidata's own coordinates (A9) and a summary from the Wikipedia lead at a
  revision. If the source does not state a fact, the record goes without it.
- **With nothing selected, the views show the main events** (M65, choosing
  an event narrows the views). Every view draws the events that are part of
  nothing. Choosing an event narrows the three views to it and its children.
  A period that historians name is an umbrella (A6), and an event may sit
  under several (M79, A8). **The count of main events must not rise** as the
  corpus grows.
- **No new hex value, token or type size.** No runtime dependency, build
  step, map library or database (`CLAUDE.md`).
- **Tests come before the behaviour they judge** (711, 717). **Records
  first, then the rebuild, then the index commit** (798). `validate --index`
  is clean. No test pins a count or a pixel. The check reports what it finds
  (M63), and each of its waits is the thing it asserts (M78).
- **`delete_branch_on_merge` stays false.** The assistant checks it before
  every merge. `m0` must survive every merge.

## 3. The lanes and where each pushes

- **Lane A is the display.** It runs one milestone at a time, each on its
  own branch `mNN`. A milestone starts only when the milestone before it has
  its done line (`MNN done`) on `m0` and its own brief is on `m0`. The order
  of milestones is in the "Next" section of `STATUS.md` and in the
  assistant's memory.
- **Lane B is the records.** **M42** (Africa and Asia, and the daily
  curation fire) runs on `m42`. **M42b** (the Americas, and Europe before
  1900) runs on `m42b`. Both follow `docs/m42-brief.md` and its amendments.
  The amendments override the body where they differ, and a run reads them
  last. **There is no ceiling.** Both lanes run until the owner writes a done
  condition.
- **A lane's runs never push to `m0` or `main`.** The assistant lands
  branches into `m0` with `land.sh` (`--snapshot` for a records branch in the
  middle of its milestone). It then opens the pull request to `main`, waits
  for the check and merges. **When the assistant has not landed for six
  hours, the landing routine lands instead** (run protocol, 22 September
  amendment).
- **Every routine fires hourly, can safely repeat, and checks its gate
  first.** It stops at once in three cases: its milestone's done line is on
  `m0` or on its branch, the milestone before it has not merged, or its brief
  is not on `m0`. When credits or a rate limit kill a run, the next fire
  resumes it under the claim rule. The next fire skips if the claim is under
  five hours old and either the last push is under ninety minutes old or the
  claim is under sixty minutes old. **The assistant disables a routine when
  its milestone lands.** It fires a routine by hand when a run has been
  silent for longer than the claim rule allows.
- **The assistant writes every amendment to the M42 brief into the
  routine's prompt as well** (the whole `job_config.ccr`). A run follows the
  list of amendments in its prompt, and one run once ignored an amendment
  that only the brief carried.

## 4. The process for the week of 22 to 29 September 2026

The assistant runs a supervision tick about every thirty minutes while this
machine is on. Each tick:

1. Read the monitor and the waiters. Re-arm the monitor (`watch2.sh`).
2. Land any lane A branch that carries its done line. Open its PR, merge
   when the check passes, deploy, disable its routine and fire the next
   lane A milestone.
3. **Land a snapshot of `m42` and of `m42b` into `m0` at least once a day**
   and publish it, so the site keeps growing whatever its size. The day's
   snapshot carries the **daily curation fire** (A11, A13). The first M42
   fire after 02:00Z reviews every active event and the relations between
   them from their cited sources, and imports nothing.
4. Fire again a records routine whose run has been silent for longer than
   the claim rule allows.
5. Run again a check that failed because a browser did not launch or a test
   flaked. Read a failed check before assuming the machine was under load.
6. Keep `STATUS.md`, this document and the memory notes current.

The lane A order for the week:

1. M80 (a connection can be selected, marks by precision, the wording of the
   count).
2. M81 (the graph stretches time when it zooms).
3. **A review run with fresh eyes** over the code and the live site. It
   wrote a numbered findings file (`docs/review-2026-09-22.md`, done
   22 September).
4. M82 (the first screen).
5. M83 (the graph under a lens, the display bugs the review found, first
   paint). Landed on the evening of 22 September, PR #21.
6. **M84 (the owner's feedback document, `docs/feedback-2026-09-22.md`: a
   cross closes a card, the ring in its own colour). Landed 22 September,
   PR #22.**
7. M85 (`docs/m85-brief.md`, the rest of the first review). Landed on the
   night of 22 September, PR #23, all nine sections done.
8. The second Fable review, done 24 September (`docs/review-2026-09-24.md`:
   part A the reader, B the display, C the records, with a fix plan).
9. M86 (what a funder meets first). Landed on the morning of 24 September,
   PR #26, all nine sections done.
10. M87 (what breaks at 3,000 events). Landed at midday on 24 September,
    PR #28, all twelve sections done.
11. **A third Fable review on 26 September** over the live site, the code
    and the records as they stand then. Three independent subagents run it
    as before. It writes `docs/review-2026-09-26.md` with a fix plan.
12. Its fixes as M88 onward, landed before the owner returns on
    29 September.

Lane A is idle between M87's landing and that review. Lane B keeps growing
the corpus and lands a snapshot every day after the 02:00Z curation fire.
Lane B runs amendment A14 (the second review's data passes) before any
further import.

**25 September, evening (added by the assistant).** The third review ran a
day early, on the evening of 25 September. It read `m0` at 12ecb81f and the
live site at snapshot 11 (`docs/review-2026-09-26.md`). Its display findings
are **M88** (`docs/m88-brief.md`, thirteen sections, routine
`trig_01HDQbv9FhZZThmhjdwTRuej`, cron :13, gated on M87 done, fired 17:50Z).
Its records findings are **amendment A15** to the M42 brief, in force for
both lanes. M42b's "Europe before 1900" clause is paused until Africa and
Asia each hold A10's 303 active events. Any part A findings that need code
are M89, gated on M88 done. Lane A then lands M88 and M89 and keeps the
snapshots daily until the owner returns.

**1 October, 08:00 Lisbon (added by the assistant).** The owner came back on
30 September and said "Stop at 8am". The assistant's supervision loop
stopped at 07:00Z on 1 October. Between 25 and 30 September the landing
fallback routine (`trig_0136jn2YgnxH85MJ9BRBP9Nr`, cron :50, still enabled)
landed M88 (PR #33), M89 (PR #34) and the daily snapshots up to PR #38. The
assistant landed the 1 October curation snapshot (PR #39) because the
routine skipped it. Still running: M42, M42b and the landing fallback.
Disabled: every lane A routine up to M89. The corpus at the stop: 1,614
event records, 1,374 active, 1,193 edges, 799 places. Curation fires ran on
22, 23, 24, 25, 29 and 30 September and 1 October. Questions 1 to 12 of §6
wait for the owner. The third review is `docs/review-2026-09-26.md`. To
restart the loop, follow §4 above and the memory notes.

**Two lessons from the landings of 22 September**, for every brief from
here:

- A test of a display property over the live corpus derives its expectation
  from the corpus it runs on. It never assumes that the day's corpus shows
  the property. M83's test of merged lines was true at 581 events and false
  at 668.
- Every `$(... | grep ...)` assignment in the landing script carries
  `|| true`. An empty match stopped the script without a message under
  `set -e`.

**Reviews and coordination always run on Fable.** The owner, 22 September:
*"for the code reviews and coordination always use Fable, even if changes
and coding are made with another model."* The assistant (Fable 5.1)
coordinates. Fable runs every review, of code, of the live site and of a
milestone before it lands. It runs as independent subagents of this session
or as a cloud routine whose model is `claude-fable-5-1`. The model that
wrote a change never reviews it. The build routines stay on Opus 5. **The
assistant briefs and lands the display fixes and structural improvements
from the reviews without asking.** The owner decides two kinds of change: a
change to what the atlas says about history beyond reading a cited source,
and a new rule about what counts as an event or a parent.

Lane B for the week:

- A9's place pass.
- A10's balance between lanes.
- A11's daily curation fire. Its first run writes every polity's
  description (area, population and geopolitical context from cited
  sources).
- Batches from the lanes and centuries with the fewest records.
- M42b at the same time.

## 5. The owner's instructions this cycle, verbatim, and where each lives

- "The dates two-handled band should not be hidden": M75.
- "If I select portugal, the map timeline... should show only those events":
  M76.
- "Picking up the dates exactly is unnecessary... This can be removed": M76.
- "The graph can always show all dates, then one can zoom in and out and
  pan": M76.
- "It looks clouded and there are too many labels on top": M77.
- "The timeline has too many events... only parent and main events and the
  title": M77, A6.
- "The grouping function is useless, let's simplify the platform and remove
  it": M77.
- "I agree" (a run may widen an interval from the cited article): A7.
- "Can't we have many umbrellas for the same event?": M79, A8.
- "I still only see 252 events" (the count says what it counts): M80.
- "It should show children events on the map in case they have a place":
  A9, M80.
- "I should be able to select a connection the same way I select an event":
  M80.
- "The platform has mostly events related to Europe. We want the whole
  world": A10, M42b.
- "On the graph it should expand more horizontally when I zoom in": M81.
- "The curation should be, every now and then, fired to analyze all events
  globally": A11.
- "Each country should have a short description mentioning approximate
  area, population and... geopolitical situation": A11.
- "The site must keep growing until I get back, no matter how many events it
  has already": A11, §4.
- "Run as many things in parallel as feasible": M42b, §3.
- "Credits might end every now and then, so you should have a process that
  will later resume work": §3, the landing routine.
- "This machine will stay on": §4.
- "No ceiling": A11.
- "For the code reviews and coordination always use Fable, even if changes
  and coding are made with another model": §4.

## 6. The questions the assistant asks the owner on their return

The owner writes a feedback document after the current improvements land
(M80, M81, A9, A10, the first curation fire). The assistant's questions:

1. When you open an umbrella on the timeline, the map and the graph, does
   what appears match what you expected? Is the way back obvious?
2. Is the graph readable after M81 with a narrative open, and with an event
   opened? If it is still crowded, where?
3. Does dragging the band on the map feel like the control you asked for?
   Is the profile useful?
4. Does a connection's card (M80) show enough to judge the link?
5. Are the country descriptions the right length, with the right facts and
   the right tone?
6. After a week of A10 and M42b, which region or century still feels empty?
7. Is there anything the atlas says that you know to be wrong? Please give
   the record's id, so the assistant can find the rule that let it in.
8. Since M85 the atlas opens with nothing selected on the whole span, 1492
   to the present, with main events only (the review's finding A4). Is that
   the first picture you want, or do you want the densest century as before?
9. These come from part C of the 24 September review. Each is a rule about
   what counts, so each waits for you:
   - May the import place an event whose item names several countries
     (C1)?
   - May a war cause its own battle? Is an umbrella one by its flag or by
     having children (C3)?
   - Does a mention of an earlier event in a background section make a
     `precondition-of` (C4)?
   - Is a partial list of participants with a note acceptable? What is the
     role of a revolution's participants (C7)?
   - Does `parent` meet the rule of §1 that a record earns its place by an
     edge (C8)?
   - Should the Wikipedia cache hold the bodies of articles (C5)?
10. Part A's finding 3: the corpus and the front card still read as
    Portugal in the twentieth century. One "Start here" account outside
    Portugal is a narrative record and waits for you. Which chain would you
    like it to tell?
11. From part C of the 25 September review. This is the fourth time the
    assistant asks, because the graph is the second thing a reader clicks.
    314 active events touch no edge. Every chain outside the main component
    is a single war that the parent rule keeps apart. One line would settle
    most of it: *a war may carry an edge to its own opening engagement, and
    an engagement to the next, where the article states it. `parent` alone
    does not earn a record its place.* The other questions:
    - May a partial list of participants stand with a note (C11, the
      24 September C7)? 853 events name no actor.
    - Does the `europe` lane hold Russian Asia (deviation 1423, the Romanov
      record)?
    - The 24 September C1 and C4 still stand.

    A15's passes run without you. These questions do not.
12. From part A of the 25 September review:
    - The tagline says "every event linked", yet the umbrellas a funder
      opens first (Scramble for Africa, Decolonisation of Africa, Arab
      Spring) have no link of their own. May an umbrella carry the links its
      parts carry, or may the fire write the umbrella's own cited edges
      (A3)?
    - An actor's lens on Japan shows the Winter War, because Japan holds
      World War II and its parts. Should the lens show only the events that
      name the actor (A10)?
    - Which chain should the "Start here" account outside Portugal tell
      (A4)?

## 7. The planner and the writers (12 October 2026)

The owner paused every cloud routine on 2 October at 19:52Z ("Pausa tudo o
que esteja a correr na cloud imediatamente"). On 12 October the owner resumed
the records lane in a new form: *"could we have opus deciding which events to
add and how to connect them, and sonnet to write the events?"* The assistant
landed the rest of the 2 October batches (PR #43, snapshot 16: 1,873 records,
1,654 active). It wrote `docs/m90-brief.md`, `docs/m90-rules.md` and the
12 October amendment of `docs/run-protocol.md`. M90 builds the queue schema,
`tools/queue/apply.mjs` and `tools/queue/state.mjs` on branch `m90`. Opus
builds, and the assistant reviews on Fable and lands. When M90 lands, the
assistant creates three routines from §7 and §8 of the brief: the planner
(Opus, daily at 03:10Z, branch `plan`) and the two writers (Sonnet, hourly,
`m42` and `m42b`). It lands the three branches daily. M42, M42b and the
landing fallback stay disabled. The owner named no budget. The assistant set
the planner's queue at about fifty items a day and told the writers to stop
when the queue is empty, so the queue limits the spend. The owner's open
questions in §6 stand.

13. From the planner's first day (12 October, `docs/plans/2026-10-12*.md`).
    The rule that a record earns its place by an edge yields an edge for one
    to four percent of the sentences the planner reads. Three rules decide
    most of what the planner refuses:
    - (a) C8 again. A war may not carry an edge to its own opening
      engagement, and an engagement may not carry one to the war it opened.
      The planner queued Operation Searchlight ("ultimately led to the
      Bangladesh Liberation War") with no parent, so that it would not be
      its own parent's child.
    - (b) The validator's check that a cause starts before its effect
      compares the starts of the two ends. So the planner refuses a stated
      cause of a change *inside* an ongoing event, such as the fall of Kabul
      in 2021 and the insurgency in Khyber Pakhtunkhwa, 2004 onward. One
      fire had nine such refusals. May an edge point into an event that
      began earlier, where the article states it?
    - (c) Two Imjin War dates disagree by calendar (`battle-of-chungju`
      1592-04-28 against `battle-of-sangju-1592` 1592-06-03), and
      `operation-sutton` (1982-05-23) falls after `battle-of-san-carlos`
      (from 1982-05-21). The fault is in the records, and the rule is sound.

## 8. 13 October: the parent-to-child rule removed

The assistant told the owner that on its first day the planner refused its
clearest sentences under A14 (question 13a). The owner: *"Ok let's remove
the parent to child rule for now."* The assistant applied it the same hour:

- `tools/queue/queue.mjs` writes such edges.
- The test that pinned the refusal now asserts the write.
- Card 11 of the rules card and amendment A16 of the M42 brief record the
  decision.
- The planner's prompt no longer applies the rule.

Questions 13b (an edge into an ongoing event) and 13c (two dates) stand.

## 9. 13 October: the most important events first, and no event needs an edge

The owner, the same evening: *"Right now the priority is to add most events
of historical significance since around 1500, even if for now there is no
parent or child for it. Just add all events that are relevant and connect
them when you can. Start by adding the main and most important historical
event and then progress to adding events that are not as important or that
are children of the main events."* The assistant applied it in four places:

- A17 (`docs/m42-brief.md`).
- Cards 7, 12 and 13 of the rules card.
- M91. The queue may carry an item with no edge, the writer imports it, and
  the duplicate check also matches by title.
- The planner's prompt. The planner ranks by Wikipedia's vital-article
  levels and lists, then by the children of main events the atlas holds,
  with the lanes as the tiebreak.

The owner also has cloud credits to spend (*"I also have cloud credit
sessions that you are free to use"*). The planner fires four times a day and
the writers take ten items a fire.

14. From the planner's fires of 13 October (`docs/plans/2026-10-13-*.md`),
    three decisions that are yours. (a) The import's class table marks
    Q718893, "theatre of war", as a place, so the Pacific War and the other
    theatres and fronts of the two world wars cannot enter as events, though
    the atlas already holds the Eastern Front as one. May a theatre of war
    be an event? (b) The labels for spans of time (the early modern period,
    the modern era, the late modern period, contemporary history) are not
    events on the planner's reading and stay out. Do you want them as
    umbrellas? (c) Three vital articles are held under their own titles with
    no Wikidata id (the Industrial Revolution, the Haitian Revolution, the
    Spanish-American War), so every fire reads them as absent until a
    curation pass writes the id on the record.

## 10. 13 October: Opus and Sonnet are enough

The owner, asked whether Fable was in use: *"Are you using fable anywhere?
Opus and sonnet should be enough."* This replaces the 22 September line
that reviews and coordination always use Fable. Reviews and builds run on
Opus; the writers and other mechanical routines run on Sonnet. The
supervising session of 12 and 13 October ran on Fable; a new one starts on
Opus.

## 11. 13 October, 07:00Z: everything paused

The owner wrote "Anyway let's pause now" at about 06:58Z on 13 October. The
assistant disabled the four routines at 06:58Z: the planner
(`trig_01KAvDPWvURj8JFPnC8ngr4b`), writer A (`trig_01J2ampc4sLf7fCv7W8Jn6ky`),
writer B (`trig_01Hvmac6PMfQqk6nF99R1Paf`) and the rewriter
(`trig_01C6p8bsqexSaHLdD7k1T7my`). The supervision loop stopped. Nothing fires
until the owner says so.

State at the pause. The site is `main` e2d0b59b, snapshot 23: 1,926 event
records, 1,281 edges, 937 places. `m0` is 6ede3cb75 before this section.
Unlanded work on the lanes: writer A's 06:27Z fire on `m42` (8 events:
Indian independence movement, Magellan expedition, Counter-Reformation,
Livonian War, French Wars of Religion, Eighty Years' War, English Civil War,
Peace of Westphalia); the rewriter's 06:16Z fire on `w3` (97 edges and 31
events rewritten, 4,054 of 4,962 done); the planner's notes and queue on
`plan` (44 items on the queue, 24 of them still waiting for writer A). Two
runs were in flight when the routines went off and could not be cancelled:
writer B's claim at 06:42Z on `m42b` and the rewriter's claim at 06:53Z on
`w3`. Each may push one more fire.

To resume: land `m42`, `m42b`, `w3` and `plan` into `m0` with `land.sh`,
publish a snapshot, re-enable the four routines with `RemoteTrigger update
{"enabled": true}`, and read the newest `docs/plans/` note for its
`## Classes`, `## Lanes` and `## Main` headings. Questions 13 and 14 in
section 6 are still open.

## 12. 14 October: which model does what

The owner, about 00:15 Lisbon on 14 October: "You are an Opus and you will
be coordinating all the work. However, for the writing of new events, you
can use Sonnet and Haiku agents to do the work. Specially Haiku to write
the events, maybe Sonnet to analyze and figure out which events are to be
included." And then: "Basically make sure you don't use Fable and use Opus
only you to coordinate the work." This replaces section 10.

- The assistant's own session runs on Opus. Nothing else does.
- The planner and the rewriter run on Sonnet. Review subagents run on
  Sonnet.
- Writers A and B run on Haiku.
- No routine or subagent runs on Fable.

The owner also said "You can work tonight until 7am". The routines were
re-enabled at 23:20Z on 13 October. At 06:00Z on 14 October the assistant
disables them again.

## 13. 14 October, 06:00Z: the night's close

The owner said "You can work tonight until 7am". The assistant disabled the
four routines at 06:00Z on 14 October: the planner
(`trig_01KAvDPWvURj8JFPnC8ngr4b`), writer A (`trig_01J2ampc4sLf7fCv7W8Jn6ky`),
writer B (`trig_01Hvmac6PMfQqk6nF99R1Paf`) and the rewriter
(`trig_01C6p8bsqexSaHLdD7k1T7my`). Nothing fires until the owner says so.

**What the night did.** The planner ran on Sonnet, the writers on Haiku and
the rewriter on Sonnet, as section 12 says. Snapshots 24, 25 and 26 are
live. The site, at snapshot 26, holds 1,973 event records. `m0` holds 2,006,
and they reach the site with snapshot 27. The plain-prose rewrite of every record is complete.

**Why snapshot 27 is not live.** Pull request #55 fails one browser test,
`tests/m87-browser.test.mjs` §9, on every run. In the graph view on a phone,
the open event's name is not drawn when its title is too wide for the pane.
The graph writes a name whole or not at all (`src/graph-view/labels.js`,
`placeOne`), and "Transition from Ming to Qing" does not fit. The records
are right. The display has had this gap since M88. The new event only
exposed it, because the test opens the first mark the graph draws. The
assistant did not change the display at night. It needs a brief: the open
event's own name should always be drawn, on a second line or with the pane
framed to fit it. The test now waits thirty seconds and names the event it
opened, so its failure message says which event.

**Writer fixes the assistant made by hand.**
- Haiku built the index in a shallow clone. The writer prompts now unshallow
  every time and check before the build.
- Haiku typed times instead of reading the clock. The prompts now take every
  time from `date`.
- The Battle of Stalingrad was filed under the Eastern Front and World War
  II together. The Guatemalan and Mozambican civil wars were filed under the
  Cold War, which ends in 1991, though both run past it. The rules card
  (card 12) now forbids both mistakes. The planner reads it at its next
  fire.
- The Battle of the Atlantic needed a row in `docs/m62-umbrellas.md`. The
  import tool writes rows in `docs/m67-umbrellas.md` but not there.

**To resume.** Fix the graph label gap first, so pull request #55 can merge.
Then land `m42`, `m42b`, `w3` and `plan` with `land.sh` and re-enable the
routines. Before each landing, run the fast suite on the lane branch. The
browser test `tests/m87-browser.test.mjs` §9 flaked twice tonight before
the real cause was found. A failure that repeats on a rerun is real.

## 14. 15 October: big events from 1415 to 1900

The owner, about 18:20 Lisbon on 15 October: "Podes continuar até às 8am de
amanhã" (you can go on until 8am tomorrow), then "Foca-te em adicionar
vários eventos grandes de 1415 a 1900" (focus on adding several big events
from 1415 to 1900). The planner's window is now 1415 to 1900, big events
first (rules card 13). The run ends at 07:00Z on 16 October. Section 12's
model rule still holds: Opus coordinates, Sonnet plans and rewrites, Haiku
writes.

## 15. 16 October, 07:00Z: the close of the second night

The assistant disabled the planner, writer A and writer B at 07:00Z on 16
October, as the owner asked ("Podes continuar até às 8am de amanhã"). The
rewriter has been off since 14 October, because its work is complete.

**What the night did.** The planner (Sonnet) worked the window 1415 to 1900
every three hours. Writer A and writer B (Haiku) wrote the queue. The
graph label fix (branch `m93`, built by a Sonnet agent) let snapshot 27
publish. Snapshots 27 to 32 went out. The site holds 2,122 event records,
and `m0` holds 2,132: the last ten wait for the next snapshot. The new events are mostly wars, battles and
treaties: the Portuguese in the Indian Ocean, Japan's unification and
opening, the British wars in India and Afghanistan, the Mahdist, Zulu and
Ethiopian wars, and the European wars from the Peasants' War to the
Vendée.

**What waits for the owner.**
- **`m42b` broke and healed itself.** About 05:00Z writer B's own merges of
  `m0` had deleted index files, and eight tests failed. The assistant's
  reset was refused by the permission check as a destructive git action.
  Writer B's 06:40Z fire merged `m0` again and rebuilt the index, and the
  branch passed and landed. Watch for it: a writer with an empty queue
  still merges `m0` every hour, and Haiku resolves those merges badly.
- **Three Anglo-Ashanti War items** keep failing because their Wikipedia
  lead is missing (the planner's 0312Z note). Their articles may
  redirect, or the cache fetch may be broken.
- **Haiku sometimes writes a wrong time** in its status lines, though the
  prompt says to read `date`. The claim rule still works, because it reads
  whether a summary line follows a claim.
- **The Paris Commune** stays out: Wikidata calls it both an event and an
  actor, and that choice is the owner's.

**Fixes by hand during the night.** The 1890 British Ultimatum lost its
Scramble for Africa filing, because its lane is europe. A second Haitian
Revolution record was removed, since the atlas holds it as
`haitian-revolution-1791-1804`. Fifteen title-table entries that writer
B's merge had dropped were restored. Rules cards 12 and 13 now carry both
lessons.

**To resume.** Open a snapshot for the ten records on `m0`. Re-enable the planner and the two writers.
The window and the model rule (sections 12 and 14) still hold.

## 16. 16 October: faster imports, links later

The owner asked why events came in slowly. The night of 15 October wrote
about ten an hour. The planner set the pace: it read every article for a
causal sentence, though nearly every item ended with no edge. Writer B also
sat idle, since it took only the Americas. The owner then wrote: "You can
implement all of those, let's unlock the planner for now and look for the
links later". So:
- The planner queues events without edges and reads no article for links
  (rules card 13). It aims for about a hundred items a fire.
- The planner hands out items by turn, so both writers work in any lane.
  The queue tool's lane check allows that since branch `m94`.
- Each writer fire takes up to forty items.
- Links come later, in a separate pass the owner will start.

## 17. 16 October, evening: the planner back, faster

At about 10:00Z the owner wrote "Pause the planner and let the writers
finish their thing". The writers drained the last queue and were then
disabled. At about 17:20Z the owner wrote "continue until 8am". The
assistant read that as a restart of the whole pipeline with the faster
settings of section 16, until 07:00Z on 17 October.

- The planner queues 100 to 150 events a fire, every two hours, with no
  edges, and hands them out by turn.
- Writers A and B take up to forty a fire each, in any lane.
- A writer whose queue is empty stops before it merges `m0`. That fixes
  the broken `m42b` of the morning of 16 October.
- A second Spanish–American War record was removed on 16 October. A scan
  of every active event for titles that differ only by a leading "The" or
  a bracket found no other true duplicate.

## 18. 17 October, 07:00Z: the close of the faster night

The assistant disabled the planner, writer A and writer B at 07:00Z on 17
October, as the owner asked ("continue until 8am"). The night ran on the
faster settings of section 16: the planner queues 100 to 150 events a fire
with no links, and each writer takes forty a fire in any lane.

**What the night did.** Snapshots 33 to 38 went out. The site went
from 2,156 to 2,653 event records. Most new events are battles and
wars of 1415 to 1900 in Africa and Asia, then Europe and the Americas, with
epidemics, rebellions and treaties among them. The pace was about forty
events an hour, four times the night of 15 October.

**What the assistant fixed by hand.**
- The planner's first fast fire wrote every item for writer A. The rules
  card now carries the exact command that hands items out by turn.
- The writers sometimes wrote a second batch after the index build, or
  committed records after the cache. The assistant rebuilt the index or
  filled the title table, and the check-in script now fills the title
  table on its own.
- Children dated outside their parent lost that filing: the Siege of
  Baler, the Italian campaigns of 1792 to 1801 and the Russo-Turkish War of
  1686 to 1700.
- Writer B stopped twice on the Satsuma Rebellion (Q714820). Wikidata gives
  it a start of 29 January 2005 and an end of 24 September 1877. The import
  wrote the record anyway, the validator refused it, and writer B stopped
  without pushing. Its claim then blocked the next fires. The item is out
  of the queue.

- At about 2,570 events three browser tests failed. Two counted the graph
  before it had finished drawing, and now wait for it (branch `m95`). The
  third was real: the phone timeline wrote no bar names at all. A title now
  tries the other side of its bar before it is dropped (branch `m96`), but
  a 390-px phone still shows only about four names at rest.

**What waits for the owner.**
- The phone timeline's names: a fuller fix would reserve title room for the
  most important bars in `src/lanes.js` once the row cap binds.
- Wikidata's start date for the Satsuma Rebellion needs correcting before
  it can enter.
- `tools/queue/apply.mjs` should refuse an item whose end comes before its
  start, so one bad Wikidata date cannot stop a writer.
- The links between events: section 16 left them for a later pass.

**To resume.** Re-enable the planner and the two writers. Sections 12, 14
and 16 still hold.

## 19. 27 October to 3 November: the local writer, then the connections

**The owner's words.** 27 October: "try to find the most effective way that
will get as many events as possible. we will only add the connections
later". 2 November: "Good, finish the events still queued", "The plan should
include making some events parents and others children" and "Send a fable
agent to review the plan and make recommendations for changes. Then start".
The Fable review was the owner's own exception to section 12.

**The local writer.** The writer step is a script, `tools/queue/apply.mjs`,
so it ran on the assistant's machine with no model, from scripts in the
session scratchpad: `local-writer.sh` (one fire, writers A and B), the loop
`writer-loop-v3.sh` (waits for Wikidata's lag under four seconds, lands each
fire through `tick.sh` after the fast suite), `fix-filings.mjs` (drops a
filing dated outside its parent or under a measured umbrella with no written
case), `fix-placeless.sh` (puts the planner's lane for a placeless item into
the seeds file and queues it again) and `skip-qids.txt` (items the import
would write wrongly: a bad Wikidata date, a place with no English or
Portuguese name, an alias of a held record, a list page). The cloud writers
stayed off. The writer stops whenever the machine sleeps or the session
ends.

**Events.** The site went from 2,653 to 7,929 events, in snapshots 39 to 63.
The planner queued events from the vital-article lists, the lists of wars,
revolutions and treaties, then a list of Wikidata items the assistant wrote
to `docs/candidates-1415-1900.md`. The owner switched the planner off on 2
November; the writer finished its queue on 3 November.

**Parents and children.** `tools/links/parents.mjs` read Wikidata's "part
of" and "has part" for the events with no parent and kept a pair only where
the child lies inside the parent at both ends, shares its lane or names its
actor or place, and no parent is reachable through another. 214 events
gained a parent. A single parent is written as a string.

**Causal links.** `tools/links/edges.mjs` reads each event's English article
at the revision the record already cites, keeps each sentence that names
exactly two held events, and applies the writer's own rules first: no third
held event, no sentence that only gives order, the arrow of time, no pair
already linked, no cycle. Over all 7,221 articles that left 24,229
sentences, 3,328 with causal wording. Two independent Sonnet readers judged
those; a link is kept only where both accept it with the same type, and its
explanation is a fixed template around the quote. 164 links were written,
from 1,283 to 1,447, and the writer refused none. A link must quote the
revision its record cites: the lead cache holds one revision per article.

**What waits for the owner.**
- The graph's opening view names no event at this size.
- A writer on GitHub, so the work goes on while the machine sleeps.
- The 28 United States Congress terms, imported as "legislative term".
- Wikidata ids for the old records that have none, so they are not
  imported twice.
- More links: judge the 20,900 sentences without causal wording, or let a
  reader decide on sentences that name a third event.
- More parents: the infobox "part of" field for the events still without
  one.

## 20. 21 December: more parents, and links checked both ways

**The owner's words.** Asked what would improve the project most, the
assistant put the first screen first (about 2,500 main events are drawn at
rest), then the links, then the parents. The owner: "Ok começa pelo 2 e 3,
força" (start with 2 and 3, go ahead). Then: "Whatever you can automate by
writing scripts do it, to save tokens".

**Scripts.** The scripts of 2 November were in a session scratchpad and were
lost. The new ones live in `~/atlas-ops/` on the owner's machine, outside the
repository:
- `checkin.sh` drops any parent that another parent already contains,
  validates, commits the records, rebuilds the index, commits it and runs
  `validate --index`.
- `land.sh` merges a branch into `m0` in the `~/atlas-wt` worktree, runs the
  pure test suite, pushes, opens or reuses the pull request to `main`, waits
  for its check and merges it. It stops if `delete_branch_on_merge` is not
  false.
- `widefilter.mjs`, `judge-prep.mjs`, `judge.sh` and `judge-merge.mjs` choose
  the link sentences, run two Sonnet readers through `claude -p` and keep a
  link only where both agree. `links-run.sh` chains them with the writers and
  the check-in. `judged-keys.txt` lists every sentence a reader has seen, so
  no sentence is judged twice.

**Parents.** `tools/links/infobox.mjs` reads the "part of" field of each
event's English infobox at the revision the record cites.
`tools/links/parents.mjs --infobox` adds those pairs to Wikidata's before
the same filters. A list or a timeline is never a parent. 410 events gained
a parent, against 214 on 2 November. The Sengoku period took 103 Japanese
battles and sieges. The main events (part of nothing) fell from 2,954 to
2,544.

**Links.** `tools/links/edges.mjs --third` keeps a sentence that names a
third held event, and the queue edge lists it in `thirdEvents`. The writer
accepts a third event only when the edge lists every one it finds.
`--between` also pairs two events a sentence links when neither is the
article's own. For the 300 biggest events, 1,695 sentences went to two
readers and 87 links were written. A second, blind check then showed the two
events in a random order and asked which one the sentence names as the
cause. 32 of the 87 failed, most of them backwards: the tool had set the
direction from the start dates, and the first readers did not catch it. The
32 are retracted. Since then the readers always name the cause blind, and a
link stands only where both name its own start.

The second round read all 7,535 articles in the cache with `--between`
(`node --max-old-space-size=8500`, since the default heap ran out). It sent
6,161 sentences that no reader had seen to the readers: those that name a
third event, those that pair two linked events, and those with only a wider
causal word. Both readers named the same cause and type for 691. 187 of
those were dropped because the cause they named starts after the effect.
460 links went to the writers and 448 were written. Two of them were then
retracted: they quote "Battle of Vienna" for the record
`second-turkish-siege-of-vienna`, whose English title redirects there, at a
later revision than `battle-of-vienna` cites. The atlas went from 1,447 to
1,948 active links in the day. A sample of fifteen read by the
assistant had one or two weak links, where the sentence names a policy
rather than a cause.

**Mistakes the check caught.** Pull request #92 failed three tests at first:
the writer's recache had moved two lead caches off their most cited
revision (it did so again in the second round; `checkin.sh` now runs
`tools/cache-evidence.mjs --fill` over the whole corpus, which puts each
lead back), six events kept a parent that a new filing already contained, and
`CLAUDE.md` did not name the new module. All three are fixed, and
`checkin.sh` and `land.sh` now catch the first two kinds.

**What waits for the owner.**
- The first screen: about 2,500 main events at rest. The proposal is to draw
  the 150 to 200 with the most Wikipedia sitelinks and the rest on zoom.
- `second-turkish-siege-of-vienna` (Q7222682) and `battle-of-vienna`
  (Q200855) are one article on English Wikipedia. One of them should be
  merged into the other.
- `list-of-indigenous-rebellions-in-mexico-and-central-america` is a list
  page held as an event, and the 28 United States Congress terms are
  legislatures. Both should be retracted.
