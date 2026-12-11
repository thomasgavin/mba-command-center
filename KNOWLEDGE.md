# What this board knows

This is the durable copy of the **Mind map** view. He asked for it in these
words: *"create and maintain one or more .md files in the git repo so the
context and information is never lost even if this session is gone."*

The map itself lives in his browser and travels between his devices as `kb[]`
in the sync payload. That is the copy he reads. **This file is the copy the
next Claude reads** — no session, no browser and no Durable Object required,
just `git clone`.

## How it is kept

- `.claude/skills/answer-notes/SKILL.md` §3c is the procedure. A run that adds
  or changes a node in `kb[]` updates this file in the same commit.
- **One `##` per group, and a group names what a thing is** — Webinars and
  sessions, Deadlines, Platforms and tools. Not Academics / Career / Student
  Life: he threw that version out in those words, and the groups here are the
  same strings the `group` field carries, so the two copies read alike. The
  heading also names the group's `shape`, which is how it draws.
- One bullet per node: the label, then the date, then the paragraph. The node's
  id is in backticks, which is what makes a correction possible: same id, new
  text, in both places. A node tied to a task names the task and its `SEED` id,
  so a future session can find it in `index.html`.
- **The body is a paragraph, not a clause.** *"Don't be so brief on the details
  sub-text."* Two or three sentences that say what the thing is, when it bites
  and what it changes. A line that only restates the title is not a body.
- **Only what he actually told us, or what a document he gave us says.**
  Inventing a fact here is worse than inventing one anywhere else on this
  board, because he will come back to it in six months and trust it.
- **Nothing that is already done, and nothing with nothing to act on.** Eight
  nodes went on 2026-10-05 for exactly that: MyINSEAD and the newsletters (both
  tasks Done), "P0 tells you to start early on visa and housing" (he is already
  doing it), and the framing nodes that restated INSEAD's own motivation.
- **This repository is public.** No account, passport, visa, loan or reference
  numbers, ever.

## How a group draws itself

`shape` is a field on the node and the group takes it from its first node. He
asked for this directly: *"each block might be best displayed in a completely
different way. The academic schedule might be better displayed as a mini
simplied calender infographic. The timelines might be better depicted as a
vertical timeline with dots representing each items."*

- **`calendar`** — a month axis with a bar per span. Every `rows[]` in the
  group is pooled onto one axis, so periods, breaks and single dates share a
  scale. A row is `{t,a,b,k}`: `t` the label, `a`/`b` ISO dates, `k` one of
  `period`, `break`, `point`. The prose still reads under the chart, because a
  bar says when and never why.
- **`timeline`** — a vertical rail with a dot per item, in date order. A dot
  whose date has passed is hollow, so where he is in the sequence is derived
  rather than stored.
- **`cards`** — a grid, for peers where nothing is a sequence.
- **`list`** — the default, for prose facts.

An unrecognised shape falls back to `list`, so a future Claude can name one
before the view has learned it.

## Where this came from

Seeded on 2026-10-05 from two decks he shared, and nothing else:

- **P0 intro 27D** — the 24 September 2026 P0 introduction session: the
  programme calendar, the P0 checklist with its Must do / Highly recommended /
  Optional ratings, and the Academics, Careers and Student Life tables.
- **P0 Webinar 1 — Your Career Journey 27D** — the 2 October 2026 CDC webinar:
  how CDC works, the coaching model, the three-stage journey, the P0 career
  checklist and CDC's own key takeaways.

He added one thing himself, and the decks agree with it: the summer internship
is optional and sits in the 8-week break after P3, and his plan is to start
looking from the day the course starts. A couple of web sources describe that
internship as obligatory for the January intake; the 27D decks do not, and they
are the authority for his cohort, so the map follows them.

Added on 2026-12-09 from a third source: an unofficial *Fonty Starters 27D*
guide compiled by a classmate from INSEAD newsletters, emails and the LMS, and
shared with the class. It is not an INSEAD document, so every dated claim taken
from it was checked against his own INSEAD mail before it was written down --
the exemption registration deadline, the PPIN deadline, the Launch Week
schedule and the Student Council dates all confirmed. Its practical half (home
insurance, SIM shops, doctors, the campus) is the part nothing official had
covered, and it is filed as *Arriving in Fontainebleau*.


## Webinars and sessions  
*Draws as: `timeline`*

- **IAA Alumni Meet & Greet** — 28 October 2026 — The INSEAD Alumni Association's own introduction to the network: who they are, what the regional chapters do, and how alumni actually get used during and after the MBA. Optional in INSEAD's own rating, and the one P0 session that is about the twenty years after the degree rather than the year of it. `k-iaa`
- **PLDP intro webinar** — 05 November 2026 — On Zoom. Walks through the Personal Leadership Development Programme: what the P0 assignments ask for, how individual and group coaching fit together across the year, and what your coach does with what you write. INSEAD marks this MUST DO, and it is the session that makes the assignment window make sense rather than feel like homework. — task: PLDP webinar `pldp-webinar` `k-pldp-web` (see also: `k-pldp`, `k-pldp-p0`)
- **AMA on student platforms** — 10 November 2026 — An open question session on the tools you are about to live in: the LMS, CareerGlobe, and the rest of the stack. Optional, and worth it only if something in the platforms is already confusing you by then. `k-ama` (see also: `k-lms`, `k-careerglobe`)
- **INSEAD CV & Cover Letter webinar** — 13 November 2026 — 13:00 Paris / 20:00 Singapore. What belongs in the INSEAD CV format and what gets cut, how recruiters read it, and where the CV work sits in the year: a first draft through VMock before a human sees it, then review with your coach, and the CV Book after that. Must-do for career switchers. — task: INSEAD CV and cover letter webinar `cv-webinar` `k-cvweb` (see also: `k-cvbook`, `k-vmock`)
- **Academics overview webinar** — 26 November 2026 — On Zoom, with the MBA Programme Management Director and current students. The curriculum end to end, how the core and electives fit, exemptions, and what people wish they had done before arriving. Highly recommended rather than required, and the one place to ask a second-hand question about workload. — task: Academics overview webinar `acad-webinar` `k-acadweb` (see also: `k-p1cores`, `k-exempt`)
- **Your Summer Experience & Prep for Arrival** — 04 December 2026 — The three honest ways to spend the eight-week break after P3: a short-term summer project with a company, a startup tour, or deliberate time off to prepare for full-time recruitment. Also covers arrival logistics. This is the session that decides what you spend P2 recruiting for. — task: Summer experience webinar `summer-webinar` `k-sumweb` (see also: `k-intern`, `k-interntiming`)
- **Tata Group internship session** — 10 December 2026 — A regional info session for Asia, online, where Tata Group talks about its internship and you can speak to the representatives directly. Registration closes 7 December at 4pm IST and the joining link only comes after you register, so missing the cutoff means missing the session rather than joining late. It lands the day after your last working day at Locus. The registration link is in Pre-MBA Newsletter #12 and on the calendar entry; it is left out here because this repository is public. `k-tataintern` (see also: `k-intern`, `k-interntiming`)

## Deadlines  
*Draws as: `timeline`*

- **Business Foundations: register by 30 October** — Register by 30 October 2026 — The course itself runs one week online, 16-20 November: an intensive introduction to Financial Accounting, Finance and Quantitative Methods aimed at people arriving without a quant background. Optional, registered through MyINSEAD, and the decision has to be made three weeks before it runs. — task: Decide on Business Foundations and register `bizfound` `k-bizfound` (see also: `k-p1cores`)
- **CareerLeader and Career Anchors, before the first coaching session** — Before November 2026 — Two profiling questionnaires plus the workbook questions that go with them. They are the entire raw material for the first coaching conversation, so the session is only as good as what you put in: arriving without them turns a 45-minute slot into an introduction you could have had by email. The CDC's mail of 12 October carries the mechanism: register at careerleader.com as a new user with your INSEAD address and the registration key that mail holds — the key is deliberately not recorded here, because this repository is public — then complete the profile and the three assessments and keep the report for the session. Career Anchors is an Excel workbook downloaded from INSEAD's own site. Thirty minutes and twenty, so both fit in one evening. Coaching slots open in early November. — task: Do the CareerLeader and Career Anchors questionnaires `cdc-quests` `k-quest` (see also: `k-coach1`, `k-coach-ses`)
- **PLDP assignments window** — 06 Nov - 28 Dec 2026 — Delivered online through the LMS across roughly seven weeks. Your coach reads these before meeting you, so they are what shapes the coaching you get rather than a box to tick. INSEAD marks them MUST DO, and the window deliberately spans the December break because they are not a single sitting. — task: Complete the PLDP assignments `pldp-work` `k-pldp-p0` (see also: `k-pldp`, `k-pldp-web`)
- **Launch Week career pre-work appears on the LMS** — Early December 2026 — Posted in early December, to be completed before Launch Week rather than during it. Launch Week is dense enough that anything left undone gets done badly or not at all, and the career workshop assumes the pre-work is behind you. — task: Pre-work for the Launch Week career workshop `launch-prework` `k-launchprep` (see also: `k-launch`)

## NEWS: industry opportunities  
*Draws as: `cards`*

- **Why the pre-MBA window had already closed** — McKinsey's Make Your Mark, BCG Unlock and Bain's ExperienceBain are all aimed at people who have been admitted and have not started yet, and they run over the northern summer: registration roughly May to July, the programme August to December. That is built around an autumn intake. The January 2027 intake's equivalent window had passed before the admission letter arrived, which is why Make Your Mark was never a thing that could have been applied to from here. What replaces it is the on-campus cycle, which starts in P1. — task: `news-mbb-cal` `k-news-why` (see also: `k-news-mym`, `k-news-unlock`, `k-news-xbain`)
- **McKinsey Make Your Mark** — A pre-MBA mentorship programme for incoming MBA students at a named set of schools, INSEAD among them: one-to-one mentoring, recruiting workshops, networking and interview coaching, late August to end December. Applications have closed in July in recent cycles. `k-news-mym`
- **BCG Unlock** — BCG's pre-MBA virtual event series with BCG leaders and consultants over the summer before the programme starts; registration encouraged by mid-May, rolling after that. `k-news-unlock`
- **ExperienceBain** — Bain's virtual pre-MBA programme for incoming first-years, flexible sessions across the summer; recent cycles closed in early May. `k-news-xbain`
- **Amazon Pathways (MBA Operations LDP)** — A three-year operations leadership development programme for people in an MBA or within 24 months of graduating. No closing date: rolling, and the posting comes down when they have enough people. The closest fit on the Big Tech list to five years of SaaS presales and operations. — task: `news-amzn-path` `k-news-pathways`
- **How the Big Tech and consumer cycles are timed** — Both run on graduation year, not intake. The 2027 postings say "graduating between August 2026 and August 2027", which a December 2027 graduation sits outside, so the autumn 2027 window is the one to be ready for. `k-news-bigtech`
- **What the Sunday brief watches** — The weekly report carries a NEWS section researched against the three target groups; anything worth doing becomes a `[NEWS]` task with Accept and Reject on its card. A week with nothing says so. `k-news-watch`

## Programme calendar  
*Draws as: `calendar`*

- **P0, the pre-programme period** — 26 Oct 2026 - 17 Jan 2027 — Where the board is right now: the twelve weeks between the LMS going live and Launch Week. Three strands run through it at once -- Academics, Careers and Student Life -- and almost everything in the Webinars and Deadlines blocks sits inside this stretch. It ends the day Launch Week begins. Spans: P0 2026-10-26–2027-01-17 (period). `k-p0span` (see also: `k-launch`)
- **Launch Week** — 07 - 17 January 2027 — Fontainebleau, eleven days, and the schedules went up on the LMS on 6 December. 7 January is optional unless he is sitting an exemption exam: early registration and campus tours run 10:00 to 17:00 at Main Reception, with walk-in laptop setup. 8 January is the welcome day -- programme and careers kick-offs, the Dean's welcome and keynote, class photo, cocktail -- and the weekend after it is free. 11 to 15 January is by section, each doing the same sessions in a different order, with The Year Ahead and the PLDP kick-off on the 11th as the one session the whole class attends together. Student-led welcome activities run the evening of the 15th and on the 16th. P1 classes start on the 18th. Spans: Launch Week 2027-01-07–2027-01-17 (period). `k-launch` (see also: `k-exempt`, `k-launchprep`)
- **Period dates, P1 to P5** — 18 Jan - 4 Dec 2027 — Five eight-week periods across eleven months, with a long summer gap in the middle. INSEAD publishes these as provisional and says they can still move, so treat anything booked around the edges as provisional too. Spans: P1 2027-01-18–2027-03-10 (period); P2 2027-03-15–2027-05-04 (period); P3 2027-05-10–2027-06-30 (period); P4 2027-08-23–2027-10-12 (period); P5 2027-10-18–2027-12-04 (period). `k-cal`
- **Campus exchange bidding happens during P1** — Bid during P1, Jan - Mar 2027 — Campus is Fontainebleau or Singapore for P1 and P2; exchange opens from P3 onwards, and the bidding for it runs inside P1 while you are still finding your feet. The rules change year to year, so the P1 briefing is the authority rather than anything written now. `k-exchange`
- **Breaks** — Mar / May / Jul-Aug / Oct 2027 — Three short ones and the long summer. The short breaks are not empty: career treks and club treks run in them, which is most of what people mean when they say the MBA has no holidays. The 1 July to 22 August gap is the one the summer project fits inside. Spans: Break 2027-03-11–2027-03-14 (break); Break 2027-05-05–2027-05-09 (break); Summer 2027-07-01–2027-08-22 (break); Break 2027-10-13–2027-10-17 (break). `k-breaks` (see also: `k-intern`)
- **Graduation, Singapore** — 15 December 2027 — Singapore campus, with the grad trip after it. Twenty-three months from the deposit to the gown. Spans: Graduation 2027-12-15 (point). `k-grad`

## Arriving in Fontainebleau  
*Draws as: `list`*

- **Club 8 includes the home insurance; personal liability it does not** — By 10 January 2027 — His signed Club 8 lease says the rent is all charges included and "The insurance is included": the building's cover carries fire and theft on his contents up to 5 000 euros, valuables excluded, and both the owner SCI Madozz and its insurer waive any claim against the tenant, so no assurance habitation is needed and no certificate is asked for at key handover. The same clause excludes personal liability -- responsabilite civile -- "under no circumstances", so that is the one cover to buy, usually bundled with a French bank account or a student mutuelle. — task: Personal liability insurance `home-ins` `k-arr-habitation`
- **Validate the VLS-TS on ANEF within three months** — By 3 April 2027 — The long-stay student visa has to be validated online on the French government's foreign nationals portal, ANEF, within three months of arriving. Student Life has a step-by-step guide on its LMS tile. Separately, INSEAD emails every student a survey at the start of the programme to collect immigration documents. — task: Validate your VLS-TS on ANEF `vls-validate` `k-arr-anef`
- **Mobile: eSIM before the flight, French plan after** — A travel eSIM for France or Europe, bought online before departure, means data the moment he lands. The operator shops are on rue Grande in Fontainebleau -- Free at 81, SFR at 77 to 79, Bouygues at 69, Orange at 32 rue des Sablons -- and the quickest local SIM is the Free self-service kiosk at the press shop, 101 rue Grande. Take the passport. French monthly plans are mostly sans engagement, so one can be cancelled on leaving. `k-arr-sim`
- **Getting seen by a doctor in Fonty** — Book GPs, dentists and specialists on Doctolib; French social security is not needed to use it. A GP visit, or a specialist on a GP's referral, is reimbursed in full under the Aon cover, claimed through the Aon app with the prescription and invoice; over-the-counter medicine is not covered. The hospital is Centre Hospitalier du Sud Seine-et-Marne, 55 boulevard du Marechal Joffre. The nearest pharmacy is Pharmacie de la Faisanderie, 6 rue de Grande Bretagne; pharmacies shut on Sundays and at night and the duty pharmacy is listed at monpharmacien-idf.fr. The campus nurse is in the library building opposite Security, Monday to Thursday 08:30 to 17:00, and the INSEAD Psychological Service is free and confidential. `k-arr-health`
- **January in Fontainebleau, and what that means for packing** — Highs around 6 degrees and lows around 2, with roughly a third of nights below freezing, plus drizzle, wind and morning frost. Sunrise is about 08:35 and sunset about 17:20, so early classes and evenings are walked or cycled in the dark. PLDP Day 2 of Launch Week is off campus and runs 07:45 to 23:00, which is a full day outside in the cold and possibly the wet: warm layers, a waterproof jacket, warm waterproof shoes, hat and gloves. `k-arr-weather`
- **The free things on campus worth knowing on day one** — The fitness centre is free for students and partners -- register online, then bring the ID card; west wing behind the restaurant, open daily 06:30 to 22:00, with classes and a sauna, and bring a towel. Bikes are borrowed at Main Reception against the ID badge, the squash court books on TimeEdit, and the municipal pool next to campus gives student rates on the INSEAD card. The restaurant serves lunch 11:45 to 14:15 on weekdays, Freddy's Bar does evening meals until 21:30, and the Treehouse Bar at the Ermitage is open 18:00 to midnight. `k-arr-campus`

## Platforms and tools  
*Draws as: `cards`*

- **LMS** — Live 26 October 2026 — Live from 26 October. Every piece of academic content runs through it, a chunk of the CDC curriculum as well, and club registration too. The PLDP assignments are delivered here. — task: Work through the LMS tutorials `lms-start` `k-lms` (see also: `k-pldp-p0`, `k-clubs`)
- **CareerGlobe** — Live 27 October 2026 — Live from 27 October. The CDC platform: appointments, jobs, events. The profile has to be set up before you can book the first coaching appointment, which makes it the gate on everything else CDC. — task: Set up CareerGlobe profile `careerglobe` `k-careerglobe` (see also: `k-coach1`)
- **The INSEAD CV format** — One format, used as a networking and marketing document rather than a record of employment, and the basis for the INSEAD CV Book that goes to recruiters. The process runs on through P1, so the first version is not the last. — task: Rebuild CV in INSEAD format `cv` `k-cvbook` (see also: `k-vmock`, `k-cvweb`)
- **VMock** — Part 1 of the INSEAD CV process. It scores a draft against the format and tells you what to fix, so the version a human finally reads is not the first one you wrote. — task: Activate VMock CV platform access `vmock` `k-vmock` (see also: `k-cvbook`, `k-cvweb`)
- **CaseCoach** — Case interview preparation, free on the INSEAD subscription, which he registered for on 5 October. Their own course opens with what to expect from a case interview and is reading rather than a task; the founder, Enguerran Loos, is a former consultant and headhunter for the top three firms. It is the consulting-and-finance counterpart to Aced's technical track, and the one to work through if consulting stays on the list. — task: Register for Case Coach `casecoach` `k-casecoach` (see also: `k-aced`, `k-cvbook`)
- **Aced, formerly Exponent** — Technical interview preparation, free through an INSEAD invitation that landed on 5 October: courses in software engineering, SQL and data analytics and system design, mock technical interviews, a question bank of recently asked questions, and company-by-company hiring guides. Sign up at aced.io with the INSEAD address the invitation was sent to. It is the one career platform aimed at technical interviews rather than the case track. `k-aced` (see also: `k-casecoach`, `k-mbax`)
- **MBA-Exchange.com** — The CDC's third-party global careers platform, premium access through INSEAD's partnership: vetted postings, industry and country reports, employer profiles with Talent Radar visibility, and Talent Talks with recruiters. The welcome mail arrived on 5 October with a login of his INSEAD address and a password in plain text, so that password wants changing on first login — it is deliberately not recorded here, because this repository is public. Bilal Ojjeh, their founder, offers himself as the direct contact. `k-mbax` (see also: `k-careerglobe`)

- **The 27D job report is the CDC's live list of what is open now** — Reissued with the newsletter — A spreadsheet circulated with the newsletter, listing roles open to the 27D cohort with company, title, location, type and deadline. It mixes full-time graduate roles with summer internships and the type column is not always right -- a Google row tagged full-time is titled MBA intern. It is the source the four application tasks on the board came from, and it is reissued, so it is worth re-reading each time rather than treating the current shortlist as final. Deadlines on it run close: all four chosen roles close on 8 November. `k-jobreport` (see also: `k-visa-intern`, `k-cvbook`)
## Coaching: CDC and PLDP  
*Draws as: `list`*

- **First coaching session, from November** — From November 2026 — Covers how the partnership works, what CareerLeader and Career Anchors said about you, and the three stages of the career journey. CareerGlobe has to be set up before you can book it. — task: Book the first CDC coaching session `cdc-coach1` `k-coach1` (see also: `k-quest`, `k-careerglobe`)
- **Careers Across Geographies & Sectors workshop** — February 2027 — February 2027, for Fontainebleau and Singapore. CDC asks 27Ds not to book Sector Advisor appointments until after it, because most of the sector information is delivered there and a one-to-one before it just repeats the workshop. The one exception is roles with early internship application deadlines. `k-cags` (see also: `k-ee`, `k-interntiming`)
- **CDC's own key takeaways** — Networking is what works: alumni first, then people in the target industry, then classmates. Pick a few priorities rather than defaulting to consulting because it recruits loudest. Take a leadership role in a club. A radical career changer should start before the programme, not in P1. If you are targeting one country with no experience there, explore widely early and aim at roles where local competition is thinner. And only apply where you genuinely fit, because the interview exposes the rest. `k-takeaways` (see also: `k-journey`)
- **Career switcher status decides how much of CDC is must-do** — Most CDC items are marked must-do for people switching Location, Sector or Function, and only highly recommended for everyone else. Which of the three you are switching is therefore the single input that sets your CDC workload, and it is worth writing down early. — task: Write down post-MBA function, industry, geography `postmba` `k-switcher`
- **Coaching sessions are 45 minutes and you set the agenda** — Short enough to fit before class, which is deliberate. You bring the update and the question and agree the next steps; the coach pressure-tests the plan rather than making it. A session you arrive at without having done the last set of next steps is a session spent recapping. `k-coach-ses` (see also: `k-quest`, `k-coach1`)
- **Company events, treks and the Industry Expert Series** — Pre-MBA company event invitations arrive through the Sunday newsletters, which is the practical reason to read them. During the year there are treks, networking forums, the Tech Symposium and the Industry Expert Series. `k-events`
- **Employer Engagement are Sector Advisors** — Subject-matter experts who split their time between advising students and talking to companies, which is what makes their market read current. They give market intelligence, name who to connect with, sharpen a pitch for a specific sector, and help with offer negotiation. `k-ee` (see also: `k-cags`)
- **PLDP runs the whole year, not just P0** — The Personal Leadership Development Programme: individual and group coaching that starts with the P0 assignments and continues across the periods. It is the leadership counterpart to CDC's career coaching, and it is the one INSEAD flags as high-importance alongside CDC. `k-pldp` (see also: `k-pldp-p0`, `k-pldp-web`)
- **The career journey is three stages** — Self Awareness: strengths, interests, values, and what you actually bring. Market Exploration: industry knowledge built through networking, narrowed to two or three target plans rather than one bet or ten. Execution: a value proposition you can say out loud, and recruiting to each sector's real timetable, which differs by months. — task: Write down post-MBA function, industry, geography `postmba` `k-journey` (see also: `k-takeaways`)
- **Two teams behind you: a Career Coach and Employer Engagement** — That is the whole of CDC's structure, and it is worth knowing which one to ask. The coach is your primary contact for strategy, materials and accountability. Employer Engagement are the sector specialists who know what a given industry is actually hiring for this year. `k-cdc` (see also: `k-coach-ses`, `k-ee`)
- **Your coach is allocated on P1 location and never changes** — Deliberately coach-agnostic: they are allocated by where you start, follow you the whole MBA including exchange, and there are no coach changes. So the relationship is worth investing in early rather than shopping around. `k-coach-alloc`

## The summer internship  
*Draws as: `timeline`*

- **Internship recruiting runs through P2** — Mar - May 2027 — March to May 2027. Some internships start as early as June, before P3 finishes. Roles with early application deadlines are the one reason to approach Employer Engagement before the February workshop. `k-interntiming` (see also: `k-cags`)
- **The summer project itself: optional, 8 weeks** — 01 Jul - 22 Aug 2027 — A Short-Term Summer Project in the break after P3. The alternatives INSEAD names are a startup tour or deliberate time off to prepare for full-time recruitment, and it does not treat the internship as obligatory for this cohort. Gavin's own plan is to start looking from the day the course starts rather than waiting for P2. `k-intern` (see also: `k-interntiming`, `k-sumweb`, `k-breaks`, `k-internwin`)
- **Your internship window starts 1 July, not 24 June** — 01 Jul - 22 Aug 2027 — INSEAD's P0 recap puts the official 27D summer break at 1 July to 22 August 2027, with classes back on 23 August. In Singapore P3 core and electives both end on 23 June, so students there can start an internship on 24 June; in Fontainebleau P3 core also ends on 23 June but the electives run to 30 June, so his own earliest start is 1 July unless he drops them. The CDC added that tech internships often need longer than the official eight weeks, which is a conversation to have with the employer rather than with the school. `k-internwin` (see also: `k-intern`, `k-breaks`, `k-cal`)

## Working abroad: visas and markets  
*Draws as: `cards`*

- **The French APS is France-only, and it is the thing that removes sponsorship** — Graduating at Fontainebleau makes him a French master's graduate, which entitles him to the APS (autorisation provisoire de sejour, also called the RECE) -- a residence permit that lets him work in France without an employer sponsoring anything. That is the answer to the barrier he hit when job-hunting: outside France an employer has to sponsor from scratch, in France it only has to convert a permit he already holds. The permit is national, so it carries no right to work in Germany, Spain or the Netherlands, and the usual quoted length is 12 months with sources disagreeing about a longer window for Indian nationals. Its real value is as a bridge: a year of legal French employment is what makes the next two routes available. `k-aps` (see also: `k-bluecard`, `k-targetgeo`)
- **How a French job becomes a job anywhere in the EU** — Two mechanisms, both on a clock that only starts once he is employed. The EU Blue Card is issued for a graduate-level job above a salary threshold, and after roughly twelve months in the first country it allows a move to another EU state on a simplified application rather than a fresh sponsorship. EU long-term residence arrives at five years of legal residence and carries broad mobility with it. So the sequence that actually works is France first on the APS, convert to a Blue Card, then move -- not applying cold into the Netherlands or Spain from outside. `k-bluecard` (see also: `k-aps`, `k-targetgeo`)
- **The top five cities, ranked -- and why Paris is no longer the base** — Reranked on 2 November 2026 after he said he does not speak French and has no intention of learning it. That changes what Paris is worth, because the APS only pays off on roles he could actually take in France. 1. Dublin -- the Critical Skills Employment Permit qualifies on salary alone with no labour market test, it works in English, and Google, Meta, Microsoft, Stripe and Workday run EMEA from there; rent and weather are the cost. 2. Amsterdam -- English-language workplaces are normal and it is the best of these to live in, but the zoekjaar probably does not cover an INSEAD degree, so the offer has to come first. 3. Paris -- narrow rather than out. Consulting in France is French-speaking and MBB Paris will not take him for French client work without it; consumer goods is the same at LVMH, Danone and L'Oreal. What survives is Big Tech EMEA offices, which genuinely operate in English, and that happens to be his first-choice industry. 4. Singapore -- an INSEAD campus and a deep alumni base, English, the APAC seat for most Big Tech, a manageable Employment Pass, and the one market where his five years in South-East Asia read as an asset. 5. Barcelona or Madrid -- in on the Spanish he is building and on leisure, out on Big Tech density and pay. Just outside: Brussels, lowest salary bar of the group. Ruled out: Switzerland on the labour market test and quota; Germany, the UK and the UAE by his own choice; Copenhagen is a company target rather than a city target. The consequence that matters more than the order: with the APS usable only on English-speaking tech roles in France, the post-graduation search year is no longer a safety net, so the plan is offer-first and the recruiting has to happen in P1 and P2. `k-targetgeo` (see also: `k-aps`, `k-bluecard`, `k-nl-zoekjaar`)
- **A summer internship abroad needs its own permission, and it is not the student visa** — His French student residence permit covers work in France and nothing outside it, so each of the internship markets has its own route. Ireland uses the Atypical Working Scheme, which must be applied for from outside Ireland and wants at least twelve weeks' notice -- that lead time is the one that bites, since the applications close in November for a July start. Luxembourg requires a trainee authorisation arranged by the host company. The UK route is Temporary Work -- Government Authorised Exchange, again employer-led. The United States is possible rather than closed: the J-1 Intern category explicitly covers students enrolled at a university outside the US, but a State Department designated sponsor has to issue the DS-2019, so it depends entirely on whether the employer already runs that programme. The practical rule is to ask the recruiter which route they use before assuming an offer is workable. — task: `int-amzn-lux` `k-visa-intern` (see also: `k-jobreport`, `k-aps`)
- **The Dutch orientation year, and the ranking rule it turns on** — The zoekjaar is the Netherlands' post-study search year. It is open to graduates of a Dutch institution, or to graduates of an institution in the top 200 of the accepted rankings -- and the detail that matters is which rankings those are. IND accepts Times Higher Education, QS and ShanghaiRanking/ARWU, counting both their general lists and their by-subject lists where the subject matches what you studied. The QS Global MBA Ranking, where INSEAD places first or second, is a different product and is not one of them. The rule was also tightened: top 200 in at least TWO of the three publishers is now required, not one. INSEAD plausibly appears in QS by subject for Business and Management, but THE and ARWU rank research-and-teaching institutions and a standalone business school typically does not enter them, so one of three is the likely answer and that does not clear the bar. Worth checking rather than assuming, because if two come back yes then Amsterdam is a landing point rather than a second move. Until then the Dutch route runs through an employer and a Blue Card, so the offer has to come first -- which is the whole reason Paris is the base and Amsterdam is not. `k-nl-zoekjaar` (see also: `k-targetgeo`, `k-bluecard`)

## Courses and exemptions  
*Draws as: `cards`*

- **Core exemption exams** — Register by 31 Dec 2026 — Registration closes 31 December at 10:00 Fontainebleau time, through the survey on the Programme Management tile. The P1 exams -- Financial Markets & Valuation, Financial Accounting, Uncertainty Data & Judgment -- are sat on campus on 7 January, closed book with no cheat sheet; the P2 exams and the P3 macroeconomics exam are sat during P1. At most three exemptions across the programme and no more than two in one period, and INSEAD recommends one per period. One sitting, no make-up outside a documented medical emergency, and no asking afterwards. Results are pass/fail within five to ten working days, a fail is not recorded on the transcript, and a pass can be taken as credit or swapped for an elective in P3 to P5. — task: Register for P1 exemption exams `exempt-reg` `k-exempt` (see also: `k-launch`, `k-p1cores`)
- **P1 pre-readings** — For Financial Accounting and Prices & Markets specifically, with book recommendations on the MBA Journey pages. Highly recommended rather than required, which in practice means the people who do them have an easier first three weeks. — task: INSEAD pre-course work and pre-reading `prereads` `k-prereads` (see also: `k-p1cores`)
- **Six P1 core courses** — Financial Accounting, Financial Markets & Valuation, Organisational Behaviour I, Prices & Markets, Uncertainty Data & Judgment, and Introduction to Strategy. Three of the six are quantitative, which is what Business Foundations exists for. `k-p1cores` (see also: `k-bizfound`, `k-prereads`)
- **Sections, study groups and the seating plan** — Late December 2026 — The Fontainebleau starters are split into four sections, E6 to E9, each with its own amphitheatre and assigned seats. Everyone is also in a study group of four to seven people, picked for a spread of nationality, background, experience and gender. Sections and groups hold for P1 and P2 and are reshuffled for P3 after the campus exchange process. INSEAD said in newsletter #14 that the allocation lands later in December; the lists and the P1 seating plan go up on the Programme Management tile. `k-sections`
- **Attendance is a credit rule, not a courtesy** — Attendance at every session of his own section is compulsory. Miss more than three sessions of a full-credit course, or more than two of a half-credit course, for any reason at all, and the course carries no credit; a double session counts as two. PLDP is stricter: missing more than one mandatory session fails the programme, reviewed case by case even with a medical certificate, and a coaching session not cancelled 24 hours ahead is simply lost. Each period's class schedule comes out about two weeks before it starts and classes can fall on evenings, Saturdays or public holidays, so travel booked earlier than that is booked blind. `k-attend`

## Clubs and elections  
*Draws as: `timeline`*

- **Club introduction and registration** — From 26 October 2026 — Runs through the LMS from 26 October. Club leadership elections and the handover to the 27D cohort come in P1 and P2, so the clubs you join now are the ones you can take a leadership role in later, which CDC names as one of its key takeaways. `k-clubs` (see also: `k-lms`, `k-takeaways`)
- **27D Student Council and Student Rep elections** — 08 - 27 January 2027 — Nominations open Friday 8 January. Teams form and applications close Sunday 17 January for Student Council roles and 27 January for Student Representative roles, so the Council date is the one that binds. Team diversity is a stated requirement for the slates, which is why the teams form before the election rather than after it. The role deck and the election rules are on the Student Life tile. — task: Decide on Student Council or Rep application `stu-council` `k-council`

## Who to contact  
*Draws as: `cards`*

- **Career questions** — careerdevelopmentcentre@insead.edu for CDC: coaching, CareerGlobe, Employer Engagement, anything career. `k-contact-cdc` (see also: `k-cdc`)
- **Programme questions** — degree.programmes@insead.edu for anything about the programme itself: dates, registration, admin, documents. The December class officer for the Europe Campus is Stephanie Gabriel, stephanie.gabriel@insead.edu or +33 1 60 72 93 55, and she is the first stop for classes, absences and schedules; dclassofficers@insead.edu reaches both class officers. French visas and immigration is Amanda Heurteau at visas.fb@insead.edu. Student Life Fontainebleau, studentlife.fb@insead.edu, writes the supporting letters a French bank asks for. `k-contacts`
