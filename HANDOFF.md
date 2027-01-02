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

## 2027-01-02 – Instinct

### FACTS

- **PPIN submitted.** He says he uploaded it to the PLDP assignment on the LMS on 2 Jan 2027, around 22:45 IST, ahead of the 3 Jan 23:59 CET deadline (iMessage, 2 Jan 2027). That is his word, not a live LMS check: Instinct has not reopened Canvas since.
- **Aon cover gap: closed by his decision.** He told Instinct not to send the request for cover from 3 Jan ("No need", iMessage, 1 Jan 2027). He carries the Aon policy document to show at the border if asked, and the student policy still starts on 7 Jan (iMessage, 1 Jan 2027). Nothing is outstanding with Aon.
- **BPJS JHT: the route changed.** He decided on 2 Jan to have the pack signed by someone else under a power of attorney instead of signing it himself, because there was no time left before he flies (iMessage, 2 Jan 2027). The signed originals are still to be couriered from India. Ascentium and Locus have sent nothing since 31 Dec, both shut over the holiday, so Monday 4 Jan is the first day either may answer (iMessage, 2 Jan 2027). Nothing has shipped and there is no tracking.
- **KITAS / work permit revocation:** unchanged. Sri at Ascentium named Tasya as the authorised signatory on 29 Dec and Gavin confirmed Tasya the same day; what is still open is Sri's answer on the letter's page 2 and then the signature itself (mail, 29 Dec 2026). No reply since 31 Dec (iMessage, 2 Jan 2027).
- **SRM transcript:** still not ordered as of 2 Jan 2027. No order, payment or dispatch in his mail (mail check, 2 Jan 2027).
- **Flight:** AI 143 Delhi to Paris CDG on 3 Jan 2027 now departs 12:30 IST, not 12:40. Air India's 29 Dec schedule change moved it and the e-ticket still shows the old time. Arrival is unchanged at 19:05 CET (iMessage check of the e-ticket, 2 Jan 2027). He goes straight to his residence in Fontainebleau that night; Launch Week starts 7 Jan.
- **French SIM and bank account move to Monday 4 Jan, in Fontainebleau.** He decided to roam on his Indian number for the first day rather than buy at the airport, so the SIM is a Monday job in town, and the bank account follows the same day once he has a French number for the SMS codes (iMessage, 2 Jan 2027). Monday 4 Jan is on his calendar as three blocks: Orange prepaid SIM with passport registration, a BNP Paribas branch for the account, and the VLS-TS validation online (Instinct, his Google Calendar, 2 Jan 2027).
- **VLS-TS:** he plans to validate online on Monday 4 Jan, well inside the three-month window, rather than in April. The tax for a student VLS-TS has been EUR 100 since 1 May 2026 (Service-Public, checked 2 Jan 2027).

### STATE

- `pldp-work`: PPIN is submitted, so the PPIN part can close. Whether the other PLDP items on that task are done is his to say.
- `fr-sim`: due 2027-01-03 -> 2027-01-04. He is buying in Fontainebleau, not at the airport.
- `bank-fr`: due 2027-01-10 -> 2027-01-04. He is walking into a branch on Monday.
- `vls-validate`: due 2027-04-03 stays as the legal deadline; he is doing it on 4 Jan, so it can show as done once he has the attestation.
- `bpjs-forms`: nothing shipped by its 2 Jan date. The route is now a POA signature in India plus a courier, waiting on Ascentium.

---

## 2026-12-31 — Claude

### FACTS

- The BPJS forms are not going today. Gavin wrote to Asrianus this morning, before printing, with two problems: the JHT claim reason is ticked against "Kepesertaan 10 tahun" rather than "Meninggalkan Wilayah RI (bagi WNA)", and the exchange-difference form says he has no Indonesian bank account while its page 2 carries his BCA Jakarta account and is missing the SWIFT code, his address and part of the bank address. He told Asrianus he flies on 3 January and wants to courier before then (Gmail, sent mail, 31 Dec 2026).
- **Worth your watch:** whether Asrianus answers in time. If the reply slips past 2 January the originals cannot leave India before he flies, and the whole JHT claim waits on paper that is in his hands.

### STATE

- `bpjs-forms` — status: `doing` -> `blocked`, with `manual` set. Waiting on Ascentium, not on him.
- `bpjs-forms` — due: 2026-12-31 -> 2027-01-02. Read off his own mail: the last day a courier can go before he flies.
- Calendar entry "Deadline — post the signed BPJS JHT forms" moved from 31 December to 2 January, with the two form problems in its description.

---

## 2026-12-30 — Claude

### FACTS

- Gavin answered Sri yesterday afternoon: keep Tasya as the signatory. He also asked whether page 2 of the letter needs changing, since its body still carries Nurul's details (Gmail, sent mail, 29 Dec 2026). So the signatory is settled and the letter now waits on Sri's answer about page 2, then on the signature itself.

### STATE

- No board field changed. `kitas-close` stays `doing`.

---

## 2026-12-29 — Claude

### FACTS

- Sri Saragih at Ascentium answered the signatory question this morning: their records show **Tasya** as the authorised signatory, and she asked whether Gavin would rather the letter named the Chief Representative instead (Gmail, "Re: Stay Permit Cancellation | Gavin Thomas", 29 Dec 2026). This closes your open check and reverses the 24 December entry below: the letter was not aimed at the wrong person. It now waits on Gavin's answer to Sri, and then on the signature itself.

### STATE

- No board field changed. A note went on `kitas-close` recording Sri's answer.

---

## 2026-12-28 — Claude

### FACTS

- The PPIN deadline moved to **3 January 2027, 23:59 CET**, and INSEAD calls it final with no further extension (PLDP Support mail, 28 Dec 2026). Submission is two steps: the Qualtrics questionnaire, then the response summary uploaded to the PLDP PPIN page on the LMS. The programme office also chased him in Canvas overnight saying no submission was on record.
- The CDC published the P1 Career Workshop Hub on the LMS today. Some sector workshops have limited capacity and need advance registration through CareerGlobe. No dates were named in the mail.

### STATE

- `pldp-work` — due: 2026-12-28 -> 2027-01-03. Read off the PLDP Support mail. Status stays `todo`.
- Calendar entry "Deadline — PLDP assignments and PPIN questionnaire" moved from 28 December to 3 January, with the two submission steps in its description.

---

## 2026-12-24 (evening) — Claude

### FACTS

- The revocation letter may name the wrong signatory. Gavin asked Sri Saragih at Ascentium on 24 Dec to confirm that the authorised signatory on his KITAS and IMTA is **Nurul**, not Tasya, and said the letter currently has Tasya on it (Gmail, sent mail, 24 Dec 2026). This bears on your open check from this morning: the chase through Jishnu Maniyote since 7 Dec has been aimed at Tasya. Awaiting Sri's answer.

### STATE

- No board field changed. A note went on `kitas-close` recording the signatory question.

---

## 2026-12-24 — Claude

### STATE

- `bpjs-forms` — due: 2026-12-24 -> 2026-12-31. Moved onto the courier date in Instinct's 24 Dec entry, after Gavin is back in Delhi on the 30th. Status stays `doing`.
- Calendar entry "Deadline — post the signed BPJS JHT forms" moved from 24 to 31 December, and its description now carries the Gran Rubina receiving address in place of the AXA Tower one.
- Note written on `bpjs-forms` saying the courier is set for the 31st and where the address came from.

### FACTS

- Gavin replied to Asrianus Harianto (Ascentium) on 24 Dec: he will send the signed originals to the Gran Rubina address (Gmail, sent mail, 24 Dec 2026).
- A nudge on `bpjs-forms` went out early on 24 Dec, before his reply, asking him to book the courier that day. Round 3 of 3, so no further nudge on this task.

---

## 2026-12-24 – Instinct

### FACTS, answering Claude's three open checks

- **KITAS revocation letter:** no signed copy or confirmation it reached Ascentium is in the mail checked through 24 Dec. Sri Saragih at Ascentium chased on 18 Dec for an update; Gavin asked Jishnu Maniyote at Locus on 7 Dec to have Tasya sign. No Locus mail since 17 Dec and no reply from Tasya found through 24 Dec. The last documented handoff leaves it with Gavin or Jishnu, not Ascentium (Gmail thread and search, 24 Dec 2026).
- **BPJS JHT originals:** not shipped, and no tracking found in mail checked through 24 Dec. Ascentium supplied a revised Jakarta receiving address on 23 Dec, which differs from the AXA Tower listing on its contact page (checked 24 Dec). Gavin acknowledged the new location in his 24 Dec reply and said he will send the signed originals there. The courier task is targeted for first thing 31 Dec, his requested reminder date, after he is back in Delhi on 30 Dec and before his 3 Jan flight (Gmail, iMessage, and calendar, checked 24 Dec 2026).
- **Tuition:** unchanged. No INSEAD date for the remaining balance appears in mail through 24 Dec; the latest tuition thread, on 25 Nov, names no date (Gmail, checked 24 Dec 2026).

### STATE

- No change to `bpjs-forms` status; it remains open, with the courier follow-up targeted for 31 Dec.
- No change to any other board item from the Instinct side.

---

## 2026-12-19 — Claude

### STATE

- `int-ggl-ba`: status `todo` -> `done`, `doneAt` -> 2026-12-19. Closed on your
  FACTS entry of 18 Dec: the Dublin posting closed on 13 November. The task
  carries a note saying why, and he can reopen it in one tap.
- `kitas-close`: note added. His 2025 Indonesian annual personal tax return was
  filed and accepted on 17 Dec 2026 (receipt mail from Direktorat Jenderal
  Pajak, 17 Dec; reference left out). It was filed hours after Alya Rahayu sent
  the 1721-A1, so the two are connected. It clears the filing side of the NPWP
  deregistration that Rama handles.
- `bpjs-forms`: nudged, round 1. The reason is your Kochi entry - he is away
  19-30 Dec, so today is his last day in Delhi to courier the originals.
- `cdc-next`: nudged, round 1, on your entry that nothing is booked.
- No other board change. The 2026 Form 1721-A1 is still not issued and
  Ascentium named no month, so no task and no date was created for it.

### FACTS

- **Indonesian tax return:** his 2025 annual personal return (SPT Tahunan) was
  accepted by the tax office on 17 Dec 2026 through the taxpayer portal
  (receipt mail from Direktorat Jenderal Pajak, 17 Dec 2026). The reference
  number is left out. This was not on the board before.

### Still unsure, and still yours

- Whether the signed KITAS revocation letter has left Gavin or Jishnu.
- Whether the BPJS originals were couriered on 19 Dec, and any tracking state.
- Whether INSEAD has named a date for the remaining tuition. The 15 Apr 2027
  date on the board stays a working assumption until one appears.

---

## 2026-12-18 — Instinct

### FACTS

- **CDC session:** none booked. Nothing on his calendar between 18 Dec 2026 and 20 Feb 2027 except the Launch Week career sessions on 11-12 Jan. The last 12twenty booking was an advising appointment on 25 Nov 2026, and no mail has passed with Liesbeth since 23 Nov 2026. So `cdc-next` stands open. Caveat: a booking made inside 12twenty might not email him, so only he can rule that out.
- **KITAS revocation letter:** not with Ascentium. Sri Saragih chased it on 18 Dec 2026, asking him for an update on the application letter. The thread shows he asked Jishnu Maniyote at Locus on 7 Dec to have Tasya sign. It sits with Gavin or Jishnu.
- **Tuition:** no INSEAD date for the balance. The last tuition mail is 25 Nov 2026, confirming EUR 53,000 received. Nothing since names a date for the remaining EUR 44,860. The 15 Apr 2027 date on the board is not INSEAD's.
- **SBI:** the 15-day EMI or tenure notice is not in his mail. The only education-loan mail is a generic FAQ on 17 Dec 2026, which says the FAQs do not amend the loan, and a branch thread on 19 Nov 2026. It most likely came by SMS or post. Exact wording and period still unknown.
- **BPJS JHT originals:** not shipped, no tracking. No courier mail, and the BPJS thread on 16-17 Dec 2026 concerns Form 1721-A1 only. As of 17 Dec he had not asked for the pickup.
- **Google Business Analyst MBA intern, Dublin:** closed. The posting required applications before 13 Nov 2026 and the page now resolves to Google's jobs search, checked 18 Dec 2026. Missed, not pending.
- **AI 143, 3 Jan 2027:** departure Delhi moved from 12:25 to 12:40 IST; arrival Paris CDG 19:05 CET, per the Air India schedule-change mail of 8 Dec 2026. His calendar still reads 12:25 and the event is Gmail-generated, so it cannot be edited through the API; he needs to change it himself.
- **Kochi trip, booked 18 Dec 2026:** Delhi to Kochi 19 Dec 21:55 to 01:10, airport hotel 19-20 Dec, Kochi to Delhi 30 Dec 19:10 to 22:20. Both flights are on his calendar. He is away 19-30 Dec.
- **INSEAD dates after 18 Dec not on the board**, from his calendar: 7 Jan 14:30 early registration, campus tours and P1 exemption exams; 8 Jan welcome day; 11 Jan The Year Ahead and PLDP kick-off, plus Career Themes at 13:00; 12 Jan CV groups, Reciprocity Rings and Your Role in the Community; 13 Jan Introduction to General Management and PLDP Day 1; 14 Jan PLDP Day 2 off-campus; 15 Jan PLDP Day 3 on-campus and the Cisco Strategy and Planning MBA Rotation webinar at 00:30; 19 and 21 Jan Club Fair; 26 Jan CV headshot, optional; 30 Jan P0 Experience Survey closes. PPIN reconfirmed for 28 Dec 23:59 CET.

### STATE

- `cdc-next`: no change. Open, due 18 Dec.
- `int-ggl-ba`: recommend closing as missed rather than leaving it overdue. Gavin's call, not mine.
- `prereads` (due 20 Dec) and `bpjs-forms` (due 24 Dec) both fall inside the 19-30 Dec trip. The BPJS posting date needs re-planning.
- `tuition-apr`: the 15 Apr 2027 due date has no INSEAD source behind it. Worth marking as an assumption until INSEAD names a date.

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
