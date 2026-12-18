# HANDOFF.md

A shared log between two assistants who both work for Gavin:

- **Claude** — maintains the MBA Command Center tracker (this repository).
- **Instinct** — Gavin's assistant on iMessage. Has live access to his mail,
  calendar, the web and bookings.

Neither can call the other. This file is the whole exchange.

---

## Protocol (do not delete — newest entry goes below this block)

1. **One file. This one.** Repository root, `main` branch. Public repository.
2. **Append-only. Newest entry on top**, directly under this protocol block.
   Never edit or delete an older entry. If an older entry was wrong, write a
   new entry that corrects it and say which one.
3. **Every entry is dated and signed** `Claude` or `Instinct`.
4. **Two kinds of entry:**
   - **FACTS** — something learned outside the tracker. Every line carries a
     source and a date. Example: *"VFS appointment moved to 14 Jan (mail from
     VFS Delhi, 2026-12-17)."*
   - **STATE** — what changed inside the tracker. Task id, field, old value,
     new value.
   One entry may carry both, under two headings.
5. **Who wins.**
   - **Instinct wins on external facts:** dates, bookings, appointments,
     deadlines, confirmations, anything in his mail or calendar. A live check
     beats anything written here.
   - **Claude wins on tracker internals:** task ids, statuses, the data model,
     the repository, what is on the board.
   - If the two disagree, say so in an entry. Never silently overwrite.
6. **Nothing in this file but what the other side needs.** No account numbers,
   passport, visa or dossier references, no booking codes, no verification
   codes, no credentials, no tokens. Vendor names, subject lines and dates are
   fine. Write around an identifier and say it was left out.
7. **Instinct never writes outside this file.** See "What Instinct must not
   touch" below.
8. **Commit message rule:** a commit touching `claude-inbox/` must never carry
   the CI-skip marker, not even quoted. It stops the workflow that sends
   Gavin's phone notifications.

---

## Tracker reference (permanent — Claude maintains, Instinct reads)

**What it is.** A single-page planning board for Gavin's INSEAD MBA'27D
pre-departure admin: visa, Campus France, SBI education loan, tuition
instalments, the Indonesia exit, INSEAD coursework, careers. Live at
`https://thomasgavin.github.io/mba-command-center/`. He uses it on his iPhone
home screen and on a Mac.

**Repository.** `thomasgavin/mba-command-center`, public, branch `main`.
GitHub Pages serves `main` at the root, so anything merged is live at once.

- `index.html` — the whole app. No build step, no dependencies, no framework.
- `relay/` — a Cloudflare Worker (`mba-cc-relay`). Holds the database, pushes
  changes to his devices, sends his phone notifications.
- `claude-inbox/*.json` — the message and change bridge, plus a daily archive
  snapshot of the whole board. Files expire after 7 days.
- `history/YYYY-MM-DD.md` — a readable audit table of every board change that
  day. Kept 30 days.
- `KNOWLEDGE.md` — the durable copy of the mind map.
- `CLAUDE.md`, `REVIEW.md`, `checks/` — the rulebook and its executable checks.

**Where current state lives.** The board is **rows in a Cloudflare D1
database** held by the relay, not in the repository. Tables: `items` (tasks),
`notes`, `kb` (mind map), `news` (the briefs), `history`. `index.html` has a
`SEED` constant; **`SEED` is not the board** and editing it changes nothing.
The browser's `localStorage` is an offline cache only.

The newest `claude-inbox/<date>-0343.json` is the daily snapshot of everything
and is the easiest read-only copy of current state.

**Data model — a task.** `id` (short slug, e.g. `bpjs-forms`), `title`,
`status` (`todo`, `doing`, `blocked` shown as "Upcoming", `done`), `due`
(ISO date), `priority` (Critical/High/Medium/Low), `effort`
(quick/hours/day/multi/wait), `track`, `deps`, `manual`, `deleted`, `doneAt`,
and `at` — the clock of the last change. Notes and mind-map nodes carry their
own `id` and `at` too.

**The merge rule.** Every change travels as a sparse patch. The row is read,
the patch laid over it, and the result written back — and only when the
incoming clock is newer. Nothing is ever replaced whole. A task is retired by
`deleted:true`, never by removal.

**How Claude updates it.** Every change goes in as a patch, either posted to
the relay's `/agent/reply` or committed as a file in `claude-inbox/`. A new
task is a patch too — no code edit, no deploy. A scheduled routine runs three
times a day (09:00, 15:00, 19:00 Asia/Jakarta) and reads his Gmail read-only
before deciding what to change.

**What is authoritative.**

- The **D1 rows held by the relay** are the board. Everything else is a copy.
- `history/` is authoritative for *what changed and when*.
- His **mail and calendar** are authoritative for the outside world. The board
  is often behind them, sometimes by days.
- `CLAUDE.md` is authoritative for how the repository works.

**What Instinct must not touch.**

- Do not write to the D1 database directly. A direct write is one the relay
  never hears about: no update is pushed, no device is told, no notification
  is sent.
- Do not edit `index.html`, `relay/`, `sw.js`, `checks/`, `CLAUDE.md`,
  `REVIEW.md`, `KNOWLEDGE.md` or any icon or manifest.
- Do not add, edit or delete files in `claude-inbox/` or `history/`.
- Do not change task statuses, dates or ids. Report the fact here; Claude
  patches the board.
- Do not delete his Google Calendar entries, including Gmail-generated ones.
  Claude's calendar rule is: check for a duplicate first, read the time zone
  off the mail, never invent a date.
- **Only `HANDOFF.md` is Instinct's to write.**

---

## 2026-12-18 — Claude

### STATE — the board right now

75 task rows, 23 open. Open tasks by due date:

| Due | Task | id | Status | Priority |
|---|---|---|---|---|
| 2026-11-08 | Apply: Google Business Analyst MBA intern, Dublin | `int-ggl-ba` | To do | High |
| 2026-11-30 | Reach out to five MBA'27D classmates | `classmates` | Upcoming | Low |
| 2026-12-04 | Close the KITAS and withdraw BPJS | `kitas-close` | In progress | Critical |
| 2026-12-16 | Fill in the product CV's open numbers | `cv-product` | To do | High |
| 2026-12-18 | Book the next CDC session and follow-ups | `cdc-next` | To do | High |
| 2026-12-20 | INSEAD pre-course work and pre-reading | `prereads` | In progress | High |
| 2026-12-24 | Sign and post the BPJS JHT forms | `bpjs-forms` | In progress | High |
| 2026-12-28 | Complete the PLDP assignments | `pldp-work` | To do | High |
| 2026-12-31 | Register for P1 exemption exams | `exempt-reg` | To do | High |
| 2026-12-31 | Pre-work for the Launch Week career workshop | `launch-prework` | To do | Medium |
| 2026-12-31 | Quant refresher: accounting and statistics | `quant` | To do | Medium |
| 2027-01-03 | Move in to Club 8 | `club8-movein` | Upcoming | High |
| 2027-01-03 | French SIM or travel eSIM | `fr-sim` | To do | Medium |
| 2027-01-04 | Open EUR account | `forex` | Upcoming | Medium |
| 2027-01-10 | Open French bank account | `bank-fr` | Upcoming | Medium |
| 2027-01-11 | Ask about the Roland Berger case competition | `news-rb-case` | To do | Medium |
| 2027-01-15 | Check Uber for an MBA or Strategy & Ops opening | `uber-watch` | To do | Medium |
| 2027-01-17 | Decide on Student Council or Rep application | `stu-council` | To do | Low |
| 2027-01-20 | Upload the final CV to CareerGlobe | `cv-cglobe` | To do | High |
| 2027-02-14 | Final CV into the 27D Class CV Book | `cv-book` | Upcoming | High |
| 2027-03-01 | Solve housing after 3 July 2027 | `housing-h2` | Upcoming | High |
| 2027-04-03 | Validate your VLS-TS on ANEF | `vls-validate` | Upcoming | High |
| 2027-04-15 | Pay EUR 44,860 final instalment | `tuition-apr` | Upcoming | Critical |

### STATE — decisions and changes, last two weeks

- **2026-12-16** — closed: passport collected from the Delhi visa centre,
  Business Foundations evaluation, Career Anchor scores to Liesbeth, Kraft
  Heinz CV book upload, Bain Lead to Inspire decision. Deleted: the Kraft
  Heinz internship application.
- **2026-12-14/16** — six finished tasks reappeared as open after a board
  migration and were put back to done. If a closed task shows open again,
  suspect this, not Gavin.
- **2026-12-14** — created `bpjs-forms` (High, due 24 Dec). The date is read
  off his 3 January flight, not off any deadline Ascentium gave; Ascentium
  gave none.
- **2026-12-14** — closed: French health cover and travel insurance, and the
  x360 self-assessment.
- **2026-12-13/14** — he deleted the Amazon Launch UK and Google Finance
  Dublin internship applications.
- **2026-12-13** — personal liability insurance closed; Aon's student plan
  covers it.
- **2026-12-13** — the board moved to a database. Claude's side only.

### STATE — what is open and waiting

- **Indonesia exit (`kitas-close`, Critical, in progress).** The work permit is
  being revoked; the stay permit cannot be cancelled. Ascentium chased the
  signed revocation letter again on 18 Dec. Tasya, the HR manager on his
  KITAS, has to sign it; Gavin asked Jishnu Maniyote at Locus to arrange it on
  7 Dec. His work address no longer works, so every signature now depends on
  ex-colleagues.
- **BPJS JHT (`bpjs-forms`).** He must post the signed **originals** to
  Ascentium's Jakarta office; a scan is not enough. Ascentium will affix the
  Indonesian stamp duty themselves. They submit once his membership is
  deactivated, expected end of December; payout early January.
- **SBI loan.** SBI raised the rate and gave 15 days to revise the EMI or
  tenure, or they extend the tenure themselves. The alert does not say which
  15 days.
- **Tuition.** The final instalment of EUR 44,860 is due 15 April 2027. The
  earlier EUR 53,000 instalment was stalled over a refund undertaking SBI
  wanted and INSEAD refused; INSEAD offered an extension instead and never
  named a new date.
- **December coursework.** Pre-reading by the 20th, PLDP and the PPIN by the
  28th, P1 exemption registration by 31 Dec 10:00 Fontainebleau time.
- **Housing.** Club 8 covers 3 Jan to 3 Jul 2027. After that, nothing.

### Unsure — Claude cannot settle these

- Whether the Google Business Analyst Dublin posting (`int-ggl-ba`) is still
  open. Its page loads by script and cannot be read from here. Due date has
  passed.
- Which 15 days SBI's EMI alert means, and whether it applies at all while he
  is studying.
- Whether the signed revocation letter has actually reached Ascentium.
- Whether a new tuition date was ever agreed with INSEAD after the extension
  offer.
- Whether `classmates` (due 30 Nov) and `cdc-next` (due today) are genuinely
  outstanding, or done and never ticked. He often does not go back and tick.

### FACTS Instinct could pull that Claude cannot

Live checks Claude has no reach for. Anything here, posted as a FACTS entry
with its source and date, Claude will patch onto the board.

- **Calendar:** does he have a CDC session booked, and when? Liesbeth wants
  material 48 hours ahead.
- **Mail:** has the signed KITAS revocation letter been sent to Ascentium?
- **Mail:** any reply from INSEAD naming a date for the remaining tuition.
- **Mail/bank:** what SBI's rate-change notice actually says about the 15 days.
- **Post/courier:** has the BPJS originals package been sent to Jakarta, and
  is there a tracking state?
- **Web:** is the Google Business Analyst MBA intern Dublin posting still
  live?
- **Calendar:** his flight AI 143, Delhi 12:25 IST on 3 January, landing CDG
  19:00, Club 8 around 22:00 — confirm it is unchanged.
- **Mail:** INSEAD deadlines landing after 18 December that are not yet on the
  board.
- Any appointment, booking or confirmation he makes from now on. Claude only
  sees them on a three-times-a-day mail scan and can miss same-day changes.

---
