---
name: add-pulsi-day
description: Add a new day entry to the /pulsi protest participation tracker in this repo (diaspora_zbarkon), pulling raw crowd-model numbers and the narrative summary from the sibling research repo. Use this whenever the user says a new protest day's data/analysis is available and asks to add it to pulsi — phrasing like "add day N to pulsi", "day N is available now, add it", "the ML results for day N are ready". Covers both the numeric normalization and writing the bilingual (sq/en) story note in house style, plus bumping every hardcoded day-count on the site, refreshing the Flamingo Map numbers the site quotes, checking for new diaspora contributions (letters, petitions, meetings) for the /marshimi section "Ndihmë për sheshin, zë jashtë vendit" and proposing them to the user, and, once the day is pushed, republishing the site chatbot's knowledge so it knows the new day.
---

# Add a day to the pulsi tracker

This is a recurring task: a sibling project produces per-day crowd-model
statistics and a research writeup for the ongoing protest series, and that
data needs to land in this site's `/pulsi` participation index — as a new
normalized data point *and* as a short bilingual story note, plus every
hardcoded "N days" reference on the site kept in sync.

Don't skip straight to guessing numbers or inventing prose. Read the actual
source file first; every number and every claim in the note must trace back
to it.

## 1. Find and read the source file

The source lives in a **different repo**, not this one:

```
/home/rejnald/projects/miscellaneous/albanian/demos/outputs/protesta_summary/protest_story_notes_1_N.md
```

where `N` is the new day number. It's an incremental extension file — it
only documents day `N`, referencing the previous file for earlier days. If
that exact file doesn't exist yet, check `ls` on that directory for the
highest available `protest_story_notes_1_*.md` and confirm the day number
with the user before proceeding — don't assume data exists that hasn't been
produced yet.

Read the whole file. It has four sections that matter here:

- **`## Day N Snapshot`** — raw stats: calendar date (with weekday
  abbreviation), the News24 YouTube stream link (`?v=VIDEO_ID`), and
  `Median visible estimate` / `Mean visible estimate`.
- **`## Story Note`** — several paragraphs of narrative analysis: what
  changed vs. recent days, what the footage actually shows, the core
  demands/slogans, day-specific developments (speeches, government
  responses, mobilization calls), and how the evening closed.
- **`## Graph Relevance`** (at the very end) — the **top-10 highest-frame
  average** (this is the raw `peak` input, distinct from the single-frame
  "Peak visible estimate" in the Snapshot — always use the top-10 average,
  not the single-frame max) and a suggested short annotation line.

**Recent research files no longer carry the top-10 average**: it stops
appearing around day 94, and from day 115 the Graph Relevance section is gone
altogether (days 108 to 120 were already computed from the run, as their
header comments say). Their Snapshot gives a single-frame raw peak, a "strongest 10-sample window"
(contiguous, not the top-10 average) and whole-run retained mean/median. None
of those is the published input. Compute all three from the run itself,
`/home/rejnald/projects/miscellaneous/albanian/demos/outputs/protesta_N/*_scenes/timeline.json`:
keep frames with `ensemble_count >= 100`, then build a contact sheet of each
scene's highest kept frame and look at it. Drop every blue-framed split
(crowd beside a speaker, studio or press conference) and every studio shot in
front of a crowd video wall, from the peak *and* the mean/median (the day
118/120 treatment). A mean of the frame's outer ring, blue minus red, flags
blue-framed splits well (they score about +75 to +100, single street views
under +30), but blue street lighting can push a clean view to +50 and a
studio video wall scores about +10, so the sheet decides. Then `peak` = mean
of the 10 highest clean frames, `mean`/`median` = over all clean frames,
rounded to 0.1 before normalizing. Also check the run finished after the
research file was written: day 121's note called its run incomplete, but the
run completed twelve minutes later. Record the retained count, what was
dropped and what keeping it would have read in the header comment, and say so
when retention is unusually thin (day 124 kept 19 of 1562).

### Transcribe every video of the day, and look at the footage

Do this for every day and every video, pooled into the figure or not, before
writing a word of the note. The research files follow what outlets wrote; the
footage has what people said, sang, carried and painted.

1. **Get the sound.** The crowd run's video has none. Use the newest `yt-dlp`
   (the `jehona` pyenv environment; an older one gets HTTP 403), one video at a time:
   ```bash
   O=/home/rejnald/projects/miscellaneous/albanian/demos/outputs/protesta_N.M/speech; mkdir -p "$O"
   ~/.pyenv/versions/jehona/bin/yt-dlp --ignore-config -f '251/140/bestaudio' -o "$O/%(id)s.%(ext)s" "https://www.youtube.com/watch?v=VIDEO_ID"
   ```
2. **Transcribe it with our own model**, [Jehona](https://huggingface.co/rleshi/jehona):
   ```bash
   ~/.pyenv/versions/jehona/bin/jehona "$O"/VIDEO_ID.* --format srt --output-dir "$O"
   ```
   About a minute for an hour of footage on the graphics card, once
   `nvidia-smi` shows it is free; with `--device cpu` about 40 minutes, in the
   background. One copy at a time.
3. **Write the summary**, `speech_summary.md` in the same folder, with the time
   of each point: who speaks (reporter, protester, police, stage; no names of
   private people), what they say, which demands and chants are heard, what the
   reporter says about route, mood and police, and two or three sentences worth
   quoting. Say so when a stream has nothing but music and chants.
4. **Look at the frames in full size**: signs, costumes, children, what people do
   with their hands. Read the signs and write down their words.

Jehona can misspell names, garble chants and invent words where nobody speaks.
Check every name, place and quote before it goes into a note, by reading the
passage a second time (`--fast` uses the smaller model) or in a written source.
The transcript and the summary stay out of this public repo. They are kept when
the footage is deleted (step 12); only the sound goes.

## 2. Normalize the three numbers

The tracker stores everything as an index where Day 7's top-10 peak average
(2582.5) equals 50 index points (Day 21 and 35 are separately anchored to
on-the-ground geometry estimates and aren't part of this formula — every
other day, including the new one, is).

```
stored = round(raw * 50 / 2582.5, 2)
```

Apply it to all three raw inputs independently:
- `peak` ← top-10 highest-frame average (from Graph Relevance, or computed
  from the run when the research file lacks it, see step 1)
- `mean` ← Mean visible estimate (from Snapshot, or the clean-frame mean)
- `median` ← Median visible estimate (from Snapshot, or the clean-frame median)

**Verify before trusting it**: recompute the formula against the most
recent existing day already in `data/participation.ts` (its raw inputs are
recorded in that day's header comment, see step 3) and confirm you reproduce
its stored `peak`/`mean`/`median` exactly. Only then apply it to the new
day's raw numbers.

Also work out `saturday` from the calendar date (Saturdays: days 7, 14, 21,
28, 35, 42, 49, 56, ...).

## 3. Write the story note (sq + en)

Open `data/participation.ts` and read the last 5-10 entries in the
`participation` array to recalibrate on house style before writing anything.
Established conventions:

- Short. Early notes were one sentence of 15-40 words; from October they grew
  into paragraphs, and on 19 Nov 2026 the user set about 60 to 100 words for
  phone reading (the first standing rule below).
- Dry, factual, present tense. No hedging language, no "it seems" — state
  what happened.
- Weekday-flavored openers are common for non-Saturday days ("E mërkura...",
  "E enjtja...", "Të dielën...") but not mandatory — plenty of notes just
  state the fact.
- **Objective, journalist-grade register** (the user's rule from 2026-10-20, now
  that the site is pitched to international media). The PM is always plain
  **"Rama"** in both languages: never "mjekrra", "mjekrrës", "mjekërroshi" or any
  other nickname, and no adjectives about him. Report what he said or did
  ("Rama kërcënon...", "Rama refuzon dorëheqjen"), not what to think of it.
  Attribute contested claims and figures to their source ("sipas policisë",
  "police say", "according to the ministry"), keep both sides when accounts
  conflict, and leave out loaded words ("regjim", "diktator", "terror",
  "brutal") unless quoting a slogan or a named source, in quotation marks.
  Day 215's opening sentence ("regjimit Rama") and its length are the user's own
  choice for New Year's Eve: leave them.
- Numbers/dates/times mentioned in the note should be verbatim-accurate
  against the source file (e.g. an explicit mobilization call with a date
  and time is exactly the kind of detail that belongs in the note).

Ten standing rules the user has corrected notes for more than once, or set
outright. Apply them while drafting rather than waiting to be told:

- **One story per note.** Pick one thread and let every sentence follow from the
  one before. A fact that doesn't belong to it goes into the header log. Start
  from something seen or said that day, and look up its history in earlier notes
  (the table outside the PM's office goes back to October). Never tell standing
  things as news: the demand for Rama's resignation, the nightly march, and
  "Rama në burg, Berisha në burg", which is as old as the protest.

- **Short enough for a phone.** The notes are read on phones. Keep each to the
  day's main facts: about 60 to 100 words in Albanian, three to five short
  sentences (the user had days 171 and 172 cut from about 250 words to that on
  19 Nov 2026). Leave out secondary interviews, closing stops, side events and
  breakdowns of figures; record in the header log what was left out.

- **Local media, not outlet names.** For routine facts, attribute to "sipas
  mediave vendase" / "according to local media" (or state them plainly when
  they obviously happened), not to News24, Report TV, Piranjat, SYRI, Exit and
  the like: a foreign reader doesn't know them (the user's call, 19 Nov 2026).
  Name the source only where it matters: official bodies (police, prosecutors,
  courts), organisations speaking for themselves, or an outlet reporting about
  its own staff ("a local TV channel says ... its reporter"). The header log
  keeps the outlets.

- **No student day count.** From day 170 on, leave out the students' own
  day count, "dita e tridhjetekatërt e studentëve" / "the students'
  thirty-fourth day" (the user's call, 16 Nov 2026). Open with the weekday
  alone ("E hëna: ..." / "Monday: ...") or with the fact itself. Notes up to
  day 169 keep the count; don't sweep them unasked.

- **No singular activist names.** The source file names individuals freely;
  the site refers to participants collectively — "aktivistë", "protestuesit",
  "qytetarë", "disa aktivistë të ndaluar për pak kohë". Public figures acting
  publicly in their own right (a foreign journalist's question to Rama, a
  politician's statement) are fine — the rule is about protesters.
- **No em-dashes.** Use a comma, a colon, or `;`.
- **No comma before "dhe" in the Albanian note.** Never write ", dhe" (nor
  before a single "e", "edhe", "ose" or "apo"). Drop the comma, or split
  with ";" or a new sentence; an aside before "dhe" goes in parentheses
  ("55 incidente (shumicën prej tyre të atribuara policisë) dhe kërkojnë
  hetime"). A comma is still required before "por", "ndërsa" and "kurse".
  Grep the finished sq note for ", dhe" before saving.
- **No closing times.** The source almost always records when the march ended
  ("mbyllet në 22:36") — leave it out. Times that are part of a *call to
  action* ("mbledhja para Kuvendit nesër në orën 08:30") do belong.
- **No abbreviations.** Readers, Albanian ones included, often can't place
  them: the user did not know "MCN" (day 165) and had "KKT" written out (day
  161). Write every name in full, in both notes: outlets, institutions,
  parties and places ("Qendra Spitalore Universitare \"Nënë Tereza\"" / "the
  Mother Teresa University Hospital Centre", not QSUT; "Këshilli Kombëtar i
  Territorit", not KKT; "Partia Demokratike", not PD). When an outlet is
  known only by its letters (MCN), attribute to "mediat vendase" / "local
  media" instead. Outlet names that are brands rather than abbreviations
  (News24, Top News, A2 CNN) stay. The English "PM's office", used in every
  en note, predates this rule; leave it unless the user says otherwise.
  Older notes still carry abbreviations (PD, SPAK, BIRN, AMA); don't sweep
  them unasked.
- **No figure, without a headcount.** A day with no figure ends with what
  the footage lacked, never a number of people. The standard line is "Pa
  shifër: pamjet e ditës nuk mjaftojnë për një matje të krahasueshme me
  ditët e tjera." / "No figure: the day's footage isn't enough for a
  measurement comparable with other days."; a short reason in the same terms
  is fine ("u gjet vetëm një klip prej 18 sekondash, i pamjaftueshëm për një
  matje të krahasueshme"). The old "pragun prej 100 vetësh" / "100-person
  threshold" read as "fewer than 100 people came", so every note was reworded
  on 9 Dec 2026 (the user's call). The 100 stays on the methodology page,
  where it is a filter for close-ups, graphics and empty frames.

Draft the Albanian note first, pulling the single most newsworthy thread out
of the Story Note section — usually one of: a notable rebound/dip and why,
a new mobilization call/date, a government response or policy clash, a
notable route or symbolic moment. The Graph Relevance suggested annotation
is a useful compass for *what's graph-worthy* but is written in a more
clinical register than the site's notes — don't paste it verbatim, use it to
confirm you've picked the right thread. Then translate to English in the
existing en notes' phrasing register, keeping the same objective wording.

**Then have GPT-6.3 Astra write it better, every time, before showing the user
anything** (the user's rule, 24 Dec 2026). Your draft is only the starting point;
Astra may rewrite it from scratch.

0. Have the speech summaries and the signs from step 1 ready. They belong in the
   prompt together with the research.
1. Fill in `note-prompt.md` (next to this file): the day or days, the path of
   each research file and speech summary, your draft in both languages, and under "Extra facts"
   whatever you checked or corrected after the research. Several days go in one
   run. Write the filled copy to the scratchpad, never into this public repo.
2. Run it read-only, in the background (a few minutes):
   ```bash
   codex exec -m gpt-6.3-astra -c model_reasoning_effort='"xhigh"' -s read-only \
     --skip-git-repo-check -C <this repo> -o <scratchpad>/astra_notes.md \
     "$(cat <scratchpad>/astra_prompt.md)" < /dev/null
   ```
3. Check Astra's text against the research: every fact, name, number and who
   said it. Then check it against the rules above. Fix only what is wrong, and
   leave its style alone.
4. Show the user Astra's version, both languages, and say in a line what you had
   to correct. When the user rewords something, tell Astra about it in the next
   run (the prompt's "Extra facts"), and if it is a general point, add it to
   `note-prompt.md`.

If the user gives you an explicit trim/edit instruction for the note (e.g.
"just keep this part..."), apply it to both locales in parallel even if
they only wrote the instruction in one language — the sq/en notes are a
synchronized pair throughout this file, never let them drift out of sync.

## 4. Edit `data/participation.ts`

Two edits, both near the end of the file:

1. Append one comment line/block above the `participation` array (it's a
   running log — match the exact phrasing pattern of the immediately
   preceding day):
   ```
   // Day N computed from the protesta_N timeline, retained frames only (top-10 peak
   // avg <raw peak>, mean <raw mean>, median <raw median>), normalized on the same Day-7 reference.
   ```
2. Append the new entry as the last element of the `participation` array,
   before the closing `];`:
   ```ts
   { day: N, date: "YYYY-MM-DD", saturday: <bool>, peak: <stored>, mean: <stored>, median: <stored>, source: yt("VIDEO_ID"),
     note: { sq: "...", en: "..." } },
   ```
   When the figures pool more than one stream (days 182, 192 and 203), keep the
   main News24 stream in `source` and list every other pooled stream, kept frames
   or not, in `moreSources: [{ label: "Syri TV", url: yt("…") }, …]` right after
   it: the day page, the day log and the CSV's `more_source_urls` column show
   them, so others can reproduce the figure (the user's request, 20 Dec 2026).
   `source` must stay the first `yt(` in the entry: the chatbot's parser takes
   that one as the day's livestream.

## 5. Bump every hardcoded day count

Adding a day means the site's day-count strings go stale in **three
files, four spots** — grep for the old number (`N-1`) to be sure you catch
every instance before editing:

- `app/(sq)/pulsi/page.tsx` (the Albanian pages sit in the `(sq)` route group) — metadata `description`: `"N ditë"`
- `app/en/pulsi/page.tsx` — metadata `description`: `"N days"`
- `components/live-tracker-page.tsx`:
  - `COPY.sq.title` (e.g. `"N ditë në shesh për një mjekërrosh bardhërosh"`)
  - `COPY.en.title` (e.g. `"N days in the square for a grey-bearded Rama"`)

  The nickname in these two titles is a deliberate exception to the plain-"Rama"
  rule for notes (the user's call, 2026-10-21): bump the number only, and don't
  suggest neutralizing the title.
  - `COPY.sq.labels.ariaSummary` (`"...përgjatë N ditëve..."`)
  - `COPY.en.labels.ariaSummary` (`"...across N days..."`)

The homepage tracker teaser needs **no** edit: `lib/content.ts` derives
`protestDays` from `participation.length`, so its title and stat tile follow
automatically. Its body copy deliberately states no duration, to keep it from
drifting out of step with that number — don't reintroduce one.

Separately, `COPY.*.intro` on the tracker page carries a hardcoded *duration*
("një lëvizje tremujore" / "a three-month movement") rather than a day count,
so grepping for `N-1` won't surface it. Check it whenever the movement crosses
a month boundary.

## 6. Optional: check for a new local extreme

If the new day is a new high or new low relative to recent days (the Story
Note's comparison paragraphs usually say this explicitly — "lowest since
Day X", "strongest since Day Y"), consider whether it's worth a marker in
the `participationEvents` array further down `data/participation.ts`
(secondary tier, `spark` icon is the usual choice — see the Day 9 "Vala e
dytë" / "Second wave" entry as precedent). This is an editorial
judgment call, not a required step — only add one when the extreme is
genuinely notable, not for routine day-to-day fluctuation. Don't mark a low
day just for being the lowest of its month: the June and July month-low
markers (days 25 and 50) were removed in November because later months had
many lower days and no other month's low was marked. A low day only earns a
marker when it is a turning point or has a documented story behind it.

**You no longer place the marker by hand.** `ParticipationChart.tsx` used to
carry a `LABEL_Y` table with a hand-tuned y for every marker, which had to be
re-tuned every time a day shifted the x-positions. It is gone. `placeChips()`
lays labels out automatically and drops any that can't find a clear slot. Two
consequences when writing a marker:

- **Keep `label` and `sub` short.** Chip width is *estimated* from character
  count (~6.4px/char on narrow screens, ~7.1 wide), never measured — the same
  numbers have to come out on the server and the client. A long label makes a
  wide chip, and wide chips get dropped from crowded views. Existing labels run
  ~15-28 characters.
- **A marker is not guaranteed a label on the chart.** Only a few fit any given
  view. Across the full range that is the peak plus the non-secondary days that
  stand out: on the default log view, days at least twice the median of the
  seven days either side (`LOG_CHIP_PROMINENCE` in `ParticipationChart.tsx`); on
  the linear view, days clearing 30% of the axis. A recent day sitting at the
  level of its neighbours will show its dot but no wording. That's by design. Every marker always appears in the
  "Momentet kyçe" rail below the chart, which is the reliable surface, and its
  label does show once the reader zooms into a week or month containing it.

## 7. Refresh the published CSV and verify

Run `node scripts/export-pulsi-csv.mjs` from the repo root. It regenerates
`crowd-analysis/data/protest_days.csv` (the open-data copy on GitHub)
from `data/participation.ts`; it should report the new day as the last row. The
site's own copies (`/pulsi/protest_days.csv`, and the RSS feeds at
`/pulsi/feed.xml` and `/en/pulsi/feed.xml`) are built from the data at deploy,
so they need no edit. Include the regenerated CSV in the same commit as the day.

Then run `npm run typecheck` and confirm it's clean. Don't run a full build or
restart the dev server unless something looks off or the user asks — a
clean typecheck has been sufficient for this recurring task.

Don't commit or push — this repo's standing rule is to only do that when
the user explicitly asks.

## 8. Check the Flamingo Map and refresh its numbers

Every time you add a day, also check whether the volunteer Flamingo Map
(https://pomodoren.github.io/flamingo-map/) has new protests, because the site
quotes its numbers (the user's request, 13 Nov 2026). They live in
`mapSnapshot` in `lib/map-content.ts`, and every count and date the site shows
for the map is built from it: the homepage map band, the history text on
/marshimi, and the stats, "as of" note and search description of /harta, in both languages.

1. Run `node scripts/refresh-map-snapshot.mjs`. It reads the map's
   `data/locations.json` and rewrites the five `mapSnapshot` fields: protests,
   cities and countries outside Albania, `lastRecord` (the latest protest on
   the map) and `asOf` (today).
2. Run `git diff lib/map-content.ts`. If only `asOf` moved, the map has nothing
   new: keep the change, since the "as of" date is then simply current, and
   report "map unchanged" in one line. If a count or `lastRecord` changed,
   report old → new.
3. When the counts change, check the hand-written phrases the numbers don't
   drive: "qindra protesta … dhjetëra qytete" / "hundreds of protests … dozens
   of cities" in `lib/content.ts`, and "nga Vankuveri te Melburni" / "from
   Vancouver to Melbourne" there and in the metadata of `app/(sq)/harta/page.tsx`
   and `app/en/harta/page.tsx` (are those still the farthest cities?). The summer
   sentence ("Në Mynih, Londër, Milano, Berlin, Frankfurt dhe Vjenë … gjatë gjithë verës")
   is history and stays.
4. When new cities appear, offer to retake the map still
   `public/map/flamingo-map-preview.jpg` (a 1280×550 JPEG, a cropped screenshot
   of the live map with Europe and North America in view), which the homepage
   and /harta show before the live map loads. Ask first.
5. If the script fails (network, a changed data format), say so and leave the
   numbers as they are.

Keep the OpenStreetMap credit next to the map pictures: the map's licence
requires it.

## 9. Check for new diaspora contributions

The /marshimi page has a section on what the diaspora does besides protesting:
"Ndihmë për sheshin, zë jashtë vendit" / "Help for the square, a voice abroad"
(`history.beyond` in `lib/content.ts`, both locales). On 20 Nov 2026 the user
asked for it to stay current. Every time you add a day, look for diaspora
contributions made since the last check, and propose the ones worth adding.

**What counts:** actions by Albanians abroad, as groups or organisations,
other than protests:
- letters, petitions and statements to governments, parliaments or EU
  institutions;
- meetings with politicians;
- reports or evidence handed to institutions;
- fundraising, supplies or legal help;
- work with the media.

Protests abroad belong to the Flamingo Map and the "Jashtë Shqipërisë"
carousel, not here. Initiatives from inside Albania, or by MEPs or foreign
organisations, don't count either, even when they echo diaspora demands.

1. **Find the window.** The private log
   `/home/rejnald/projects/miscellaneous/media_outreach/diaspora_contributions_log.md`
   records the date of each check and every item found, with its status:
   lead, pending, proposed, added or declined. Search from the last check. The
   research behind the section as built is in
   `diaspora_contributions_research_2026-11-12.md`, in the same folder.
2. **Look, cheapest first.**
   - Grep the new day's research file and `research/day_N_sources.json` for
     diaspora items: diaspor, emigrant, mërgat, letër, peticion, Bundestag,
     Bruksel.
   - Run a handful of web searches limited to the window, in Albanian and
     English, and in German when Germany comes up. For example: "diaspora
     shqiptare letër", "diaspora peticion", "diaspora takon", "Albanian
     diaspora letter", "Albanian American organizations".
   - Check the two publishers that recur: Diaspora Akademike
     (diaspora-akademike.org) and Albanians Without Borders
     (albanianswithoutborders.com).

   Don't skip the searches: the 19 Nov letter to the Bundestag was in no
   research file. Keep the pass light, though, with no Codex agents.
3. **Verify before proposing.** A search summary is only a lead. Open the
   report and, if it is public, the letter or statement itself. Pin down:
   - the date;
   - who sent it: an organisation's name, or how the reports describe them;
   - who it is addressed to, kept apart from who was only copied;
   - what it asks for.

   Attribute signatory and recipient counts to whoever published them, and
   say when sources disagree. The 17 Nov Albanian-American letter's own site
   gives 246 copied recipients in one place and 192 in another. Name no
   private individuals.
4. **Log every item,** with its sources (opened, or snippet only) and its
   status. Log the items the user declines as well, with their reason, so
   they aren't raised again. URLs and names stay in the log, not in this
   public file.
5. **Propose; don't edit.** Show the user the new wording in both languages,
   written under the note rules in step 3: no comma before "dhe", no
   em-dashes, no abbreviations, no activists' names, the objective register,
   and short enough for a phone. Edit `lib/content.ts` only once they agree,
   then run `npm run typecheck` again.
   - Prefer adding a sentence to the card that fits.
   - Use "we" only when the user confirms the action was their own
     network's. Write other groups' actions in the third person, and name
     the group when it has a name, as the academics and open-letter cards do.
     When it's unclear whose action it was, ask.
   - The six cards sit in two rows of three on wide screens.
     `beyondIcons` in `components/march-page.tsx` gives them their icons by
     position. Adding, removing or reordering a card therefore means updating
     that array and its comment, and a seventh card would sit alone on a
     third row.
   - Changing the set of cards, or replacing the dated `highlight` above them
     (the 26 Oct meeting with the Austrian chancellor), is the user's call.
6. **Report the result.** If nothing is new, say "no new diaspora
   contributions" in one line. Otherwise give the proposal. Approved text goes
   into the same commit as the day, so the chatbot learns it at the next
   refresh.

## 10. After the push: refresh the chatbot's knowledge

The site's chatbot (Flamingo Bot, `~/projects/miscellaneous/albanian/demos/flamingo-bot`,
served from Cloud Run) answers from a snapshot of this repo, the research
notes in `protesta_summary/research/`, articles from Lapsi and Citizens.al, and
a few other sources. It never updates itself: a new day stays unknown to it
until the snapshot is republished. On 16 Nov 2026 the user decided to keep the
bot until early December, refresh it after every new day, and judge it on its
usage after the 28–29 November weekend. They also asked for Lapsi and Citizens
to be collected every time: that is where most of the outside reporting comes from.

Run this only after the day is committed and pushed, which the user asks for
separately. Ingestion stamps this repo's commit into the snapshot, refuses a
checkout with uncommitted changes, and the commit must exist on GitHub. Run
everything from the bot folder, and keep each run's reports in
`.local/index-refresh-YYYYMMDD/` (git-ignored), as the user's own refreshes do.

1. Check that the four source checkouts are clean and on `main`: this repo,
   `flamingo-dossier`, `flamingo-revolution-site` and `flamingo-map` (the bot's
   `.env` names them as `*_REPO`; read only those lines, never the rest of that
   file). If one has changes, stop and say which; never stash or commit someone
   else's work.
2. **Citizens.al.** Collect its new and edited protest articles:
   ```bash
   .venv/bin/python scripts/snapshot_citizens.py --dry-run --licensed-full-text --pretty \
     > .local/index-refresh-YYYYMMDD/citizens-dry-run.json 2> .local/index-refresh-YYYYMMDD/citizens-dry-run.log
   ```
   Check `new`, `updated` and `removed` and the titles, then run the same with
   `--write` in place of `--dry-run`. `--licensed-full-text` applies the
   full-text permission the user has from Citizens.al (the bot's
   `docs/runbooks/ingestion.md`); no other outlet has one. The collector waits 10
   seconds between requests, so a scan takes a minute or more. On 16 Nov it found
   2 new articles and 1 edit.
3. **Lapsi.** Lapsi's sitemap has answered 403 since at least 13 Nov, so the
   collector's normal scan (`snapshot_lapsi.py --dry-run --pretty`) stops with
   "HTTP Error 403". Don't work around that block. Try the normal scan first,
   since the block may lift; while it stands, hand the collector the Lapsi
   articles the research notes cite:
   - Take every `https://lapsi.al/<slug>-i<number>` link in the research files
     that changed since the last refresh (normally `day_N_sources.json`, plus
     `day_N-1` when it was refreshed) and is not yet in `.local/lapsi/index.json`.
     Leave out listing pages (`/kategoria/`, `/category/`) and links with a date
     path or `/english/` before the slug: the collector refuses those as "not a
     Lapsi article URL" and stops.
   - Dry run with each link as `--url`:
     `.venv/bin/python scripts/snapshot_lapsi.py --dry-run --pretty --url <link> --url <link>`.
     It applies its own relevance and date rules (on 16 Nov it kept 7 of 12 and
     called 5 unrelated). Then `--write` with the links it kept.
   - The user's Codex chat once collected Lapsi through the site's own search (13 Nov).
     That stays out of this routine unless the user says otherwise.
4. Dry run of the ingestion. It writes nothing, locally or in production:
   ```bash
   .venv/bin/python -m flamingo_bot.ingest --dry-run --pretty \
     > .local/index-refresh-YYYYMMDD/dry-run.json 2> .local/index-refresh-YYYYMMDD/dry-run.log
   ```
   Compare it with the last `.local/*/publish.json`. `issues` must be empty and
   `failed_files` 0. Only `diaspora-zbarkon`, `protest-research`,
   `citizens-articles` and `lapsi-references` should have a new revision. A day
   adds a few dozen chunks and replaces about a dozen (16 Nov, days 169 and 170
   before the collectors ran: 72 new, 12 removed, 5,918 reused). Hundreds of
   removals, or another source changing, means stop and ask.
5. Publish as the dedicated ingestion service account, the one the user's own
   Codex chat for the bot uses. Its name is in the private memory note
   `flamingo-bot-refresh`, not in this public file:
   ```bash
   GCP_IMPERSONATE_SERVICE_ACCOUNT=<ingestion account> .venv/bin/python -m flamingo_bot.ingest --publish --pretty \
     > .local/index-refresh-YYYYMMDD/publish.json 2> .local/index-refresh-YYYYMMDD/publish.log
   ```
   It takes about three minutes. Claude Code's auto mode blocked this
   production write on 16 Nov; if it is blocked again, give the user the
   command to approve or run with `!`. Never retry a failed publish blindly:
   read the error first (the bot's `docs/runbooks/ingestion.md` covers failures
   and rollback).
6. Check the live bot: `curl -s https://flamingo-bot-949711463853.europe-west3.run.app/status`
   must show the new generation as `active_generation`, with the publish's chunk
   count. Don't send it test questions: each answer adds to the usage count the
   user is judging the bot by.

## 11. After the push: tell Bing about the new day

Every day has its own page, `/pulsi/YYYY-MM-DD` and `/en/pulsi/YYYY-MM-DD`, built
from its entry in `data/participation.ts`, so there is nothing to add by hand.
Its opening lines (the peak, the rank and "the biggest day since …") are
computed from the figures; the note is the page's main text.

Once the push is live on Vercel, check that the new day's page answers 200
(`curl -s -o /dev/null -w '%{http_code}' https://www.diaspora-zbarkon.com/pulsi/YYYY-MM-DD`),
then run `node scripts/indexnow.mjs` from the repo root. It asks Bing and the
other IndexNow engines to recrawl the homepage, Pulsi and the two newest day
pages in both languages; ChatGPT and Copilot search through Bing. Add the paths
of any other page the push changed: map counts from step 8 (not just its date)
or a diaspora item from step 9 (`/harta /en/harta /marshimi /en/marshimi`), or
an older day whose note was edited (`/pulsi/2026-11-27 /en/pulsi/2026-11-27`).
Expect "HTTP 200" or "HTTP 202". If it says the key file isn't live yet, wait a
minute for the deploy and run it again. `--all` sends every page in the sitemap.
Google doesn't take part in IndexNow.

## 12. When the day is live: delete its footage

The crowd run leaves gigabytes of video and frame images for each day. Once the
day is live on the site, delete them every time, without asking (the user's rule,
28 Dec 2026). Do it only when no run is using the folders and the figure, or the
decision to publish none, is settled: checking a frame later means downloading and
counting again.

From `/home/rejnald/projects/miscellaneous/albanian/demos/outputs`, for each day N
that was added:

```bash
M=(-name '*.mp4' -o -name '*.webm' -o -name '*.mkv' -o -name '*.part' -o -name '*.npy' -o -name '*.png' -o -name '*.jpg' -o -name '*.m4a')
for d in protesta_N protesta_N.*; do [ -d "$d" ] && find "$d" -type f \( "${M[@]}" \) -printf '%s\t%TY-%Tm-%Td\t%p\n'; done \
  | gzip > protest_media_deletion_N.tsv.gz
for d in protesta_N protesta_N.*; do [ -d "$d" ] && find "$d" -type f \( "${M[@]}" \) -delete; done
```

The list of what was deleted stays, and so do the JSON files (timeline, results,
source data), the reports, the logs and `protesta_summary/`. Sound downloaded for
the transcription (`*.webm`, `*.m4a`) goes too. Say in one line how much space it freed.

## Background: how the chart absorbs new days

Most of the chart follows `participation` on its own — the week strip
(`WEEKS`) and the month range chips (`CALENDAR_MONTHS`) are both derived from
it, so new days extend them with no edit. A new calendar month joins the
range chips once it has 4 days in it (`MIN_MONTH_DAYS`).

The chart has three views behind the switcher above it: **log** (the default),
**linear**, and **calendar** (`CalendarView.tsx`). All three are derived from
`participation` too, so a new day needs no edit to any of them: the calendar
grows a square (and a new week column every seven days), its legend counts
("{below} of {total} nights sit below 10") fill themselves in, and the log axis
picks its own floor from the lowest peak or mean. The calendar's colour steps
(`BREAKS` = 4 / 5 / 6.5 / 11 / 30) are fixed by hand for today's distribution;
revisit them only if most new nights start landing in a single step.

If you ever do need to touch label placement, the one trap that has already
caused two bugs: **chip geometry is in CSS pixels, not viewBox units.** Chips
are HTML positioned over the SVG, so their text does not scale with the
viewBox — at phone width the box compresses ~2.8x while the text does not.
`placeChips()` converts through `unitsPerCss`, derived from a `ResizeObserver`
on the chart element; treating the two units as interchangeable silently
under-counts overlap by that factor. Relatedly, the peak chip is *top*-anchored
below 720px and centre-anchored above it, which is why `PlacedChip` carries
both `y` (the value handed to CSS) and `cy` (the true centre used for
collision). Verify any change at several widths, not just desktop —
`google-chrome --headless=new --window-size=390,1000 --screenshot=out.png`
against the dev server is enough.
