# Research from your own evidence: design

Pilot for a change to the whole pack. On 2026-12-28 the owner described how a
UX researcher works: they hold transcripts, survey exports, spreadsheets,
dashboards and diary notes, want to hand all of it to an AI, and then choose
which artefacts it should create. The owner decided to start with `research`
and to apply a similar concept to the other domains afterwards, so this
document describes both the research design and the pattern it tests (§9).

Decisions marked *(owner)* are the owner's. Every other decision is the
controller's call. A builder check on 2026-12-28 found five open questions and
several checks that could not work as first written; §4 is the corrected
version.

## 1. Intent

Today the `research` domain is the Double Diamond: four skills in a fixed
order, each writing one fixed document. It gathers material from the web. It
never asks for the user's own data, and the user cannot choose the artefact.
Of the owner's 42 example artefacts, about 30 have no skill anywhere.

What the owner wants *(owner)*:

- push all the study's material into the AI;
- choose which artefacts to create from it;
- keep the meta-prompt feel of obra/superpowers and GitHub Spec Kit.

**Why few commands and many templates.** The pack lists 334 skills to the
model, about 121,000 characters of names and descriptions. Claude Code gives
the whole listing about 1% of the context window (roughly 8,000 characters at
200K tokens, 40,000 at 1M) and drops the descriptions that do not fit
(https://code.claude.com/docs/en/skills). Files inside a skill cost nothing
until they are read. Forty-two more skills would make every skill harder to
find; forty-two templates behind one command do not.

## 2. Goals

- Two new commands: `/research-collect` and `/research-create` (§4).
- A user can go from a folder of raw files to a chosen artefact without
  knowing any method names.
- Every claim in an artefact can be traced to a line in the user's files, and
  a script checks that its quotes are real.
- Adding an artefact means adding one template file and regenerating.
- A team can replace any template with its own.
- Twelve artefacts in the first delivery; the owner tries them on a real study
  before the remaining thirty are written (§5).

## 3. Non-goals and anti-goals

**Non-goals**

- **The Double Diamond stays as it is.** Its four skills and `research.yml`
  are used by three cross-domain workflows and named by five skills outside
  the domain. Whether it is folded into the new commands is decided after the
  pilot, not in it.
- No edits to other domains' skills.
- No recording, transcription, or connection to survey, analytics or
  repository tools. The user exports; the skill reads files.
- No visual rendering (FigJam, HTML, slides) in the first delivery. Artefacts
  are Markdown with tables, and Mermaid where a template asks for it.

**Anti-goals** (a failure even if every check is green)

- An invented quote, participant or number.
- A persona or journey map that looks researched but is guesswork.
- Personal details in the files the skill writes.
- A long questionnaire before anything useful happens.

## 4. The three steps

| Step | Command | What the user gets |
| --- | --- | --- |
| Collect | `/research-collect <project> <files or folder>` | an evidence folder, and the menu |
| Choose | `/research-create <project>` | the menu: what this evidence can support |
| Create | `/research-create <project> <artefact> [<artefact>…]` | the artefacts |

Choosing is not a third command. `/research-create` with no artefact named
shows the menu, and Collect ends by showing the same menu.

Both are utilities: no `metadata.workflow`, `phase` or `artifact`. A gated
workflow would refuse a research plan because there is no evidence yet, which
is exactly when one is needed. The check lives in Create instead (§4.2).

### 4.1 Collect

1. **Say what happens to the data, in one line, and continue:** the files are
   read by the AI model the user is running; personal details are left out of
   what is *written*, not out of what is read. Naming the files in the command
   is the go-ahead; no confirmation is asked.
2. **List the files and classify each** as one of the source kinds:
   `interview`, `usability`, `diary`, `survey`, `metrics` (analytics,
   dashboards, spreadsheets), `support` (tickets, reviews), `desk` (articles,
   reports, competitor material, and `01-discover.md` when it exists) or
   `internal` (strategy, org charts, briefs). Show the list. Ask only about
   files that cannot be classified, in one message.
3. **Read the material.**
   - Transcripts, notes, diaries and documents are read in full, in parts when
     long. None is sampled.
   - Tables are computed over every row by a script. Free-text answers are read
     in full up to 500; above that a random 500 are drawn by script, and the
     sample size is stated in `sources.md` and beside every use.
   - A dashboard screenshot may be read; its numbers are marked
     `read from image`.
   - A file that cannot be read is listed as `not read`, with the reason.
4. **Write the evidence** (§4.3), one source at a time, so an interrupted run
   keeps what it finished.
5. **Run the check script** (§4.4) and fix what it reports in the evidence.
6. **Report and show the menu:** sources read and not read, people, findings
   per kind, what surprised, then the menu from §4.2.

**Running Collect again** adds new files. Source, finding and participant
numbers are never reused or renumbered, because artefacts cite them. A source
whose content changed keeps its number: its old findings become `superseded`
and new ones are added. Collect **never edits an artefact**. It lists those
that cite superseded findings as out of date and offers to re-create them.

### 4.2 Create

1. **Work out what was asked.** The first token is the project. If it is an
   artefact name instead and exactly one project has evidence, use that
   project. Artefacts match on slug, title or alias ("HMW", "customer
   journey"); a close match is used and named, an ambiguous one is asked.
2. **Files but no evidence yet?** When the user names files, or asks for an
   artefact "from these interviews", run `research-collect` on them first and
   then continue with the artefact they asked for, without stopping at the
   menu.
3. **With no artefact named, show the menu** (computed, below) and recommend up
   to three, with a reason tied to the evidence. End by asking which to create.
4. **Check the status.** A template that needs no evidence always runs. Ready
   runs. Thin runs, and opens with a line saying what it rests on. Not yet
   stops and says what to collect; it runs only if the user asks for an
   assumption-based version, and is titled that way ("Assumption-based
   persona").
5. **Load the template**, the team's own version first (§4.5).
6. **Write from the evidence only.** Every claim ends with its finding
   numbers, `[F012, F031]`. A claim without a finding is marked
   `(assumption)`. Findings that contradict a claim are shown, not dropped.
7. **Run the check script** and fix what it reports.
8. **Report:** where the file is, the main point, what rests on assumptions,
   and one sensible next artefact.

Several artefacts in one call are written in the order given, each complete
before the next.

**The menu is computed, not judged.** The script compares the kinds and people
in `sources.md` with each template's `needs` (§4.5):

| Status | Rule |
| --- | --- |
| **Not yet** | a kind the template requires is missing; the menu names it |
| **Thin** | the required kinds are there, but the `safer-from` line is not reached; the menu says how far off |
| **Ready** | both are met, or the template needs no evidence |

Only the recommendation is the model's judgement.

**Counting people.**

- `P` numbers are for people met one at a time: `interview`, `usability` and
  `diary` sources. Survey respondents and ticket authors are counted in their
  source (`212 answers`) and get no `P` number.
- "4 of 7" means people out of all `P` participants in the study. Survey
  results are given out of that survey's answers. The two are never added up.
- Percentages are used only for `survey`, `metrics` and `support` figures with
  30 or more answers.

### 4.3 Files

```
.singularskills/research/<project>/
  evidence/               ignores itself in git (see below)
    sources.md            one row per source
    findings/S01.md …     one file per source
    scripts/              the scripts behind computed numbers; no row-level data
    private/              people.csv (which person is P03), files.csv
  artefacts/
    personas.md …
    previous/             earlier versions, never checked
```

- **A source row** holds: number (`S01`), kind, file, date, people or answers,
  sample size if sampled, `read` or `not read` with the reason, and the file's
  SHA-256, which is how a changed file is noticed.
- **A finding row** holds: number (`F001`), status (`current` or
  `superseded`), participant (`P03` or `–`), type (`quote`, `observation` or
  `number`), the text, where it came from, and up to three tags. "Where" is a
  line, timestamp, row or page; for a number, the script's file name or
  `read from image`. A `|` inside the text is written `\|`.
- **A quote** is word for word. Personal details inside it are replaced with a
  placeholder (`<name>`, `<employer>`, `<place>`).
- **Raw files are not copied.** They stay where the user keeps them.
- **`people.csv`** has the columns `participant,name,other_names,sources`. It
  is needed so a second run recognises the same person. A file name that
  contains a person's name appears in `sources.md` as its number only, with the
  path in `private/files.csv`. No other file holds names. Other people
  mentioned in a transcript are replaced with a placeholder and listed nowhere.
- **An artefact** carries the pack's usual frontmatter plus `artefact`,
  `sources`, `participants` and `basis` (`evidence`, `thin`, `assumption`, or
  `planning` for one that needs no evidence), and ends with `## Decisions` and
  `## Open questions`. Re-creating one first moves the old version, with any
  edits people made, to `previous/<slug>.<date>-<time>.md`.
- Both commands write `started` and `finished` lines to the run log.

**Evidence stays out of git by default.** Pseudonymised quotes are still
personal data, and a commit is hard to take back. `evidence/` therefore
carries a `.gitignore`; artefacts do not, so those are shared as usual. A team
that wants to share its evidence deletes that one file; `private/` has its own
and stays local. On a machine without `people.csv`, Collect asks before
matching a new file to an existing participant, and the script reports what it
could not check.

### 4.4 The check script

One script, `evidence.py`, bundled with both skills: Python 3, standard library
only, no network. `menu` prints the menu; `check` reports problems and never
edits.

**Evidence**

- Every current quote is found in its source file. Before comparing, subtitle
  numbering, timestamps and speaker labels are removed, and case, spacing and
  quotation-mark style are ignored. The parts around a placeholder must appear
  in order, at most 60 characters apart.
- It reads `.txt`, `.md`, `.vtt`, `.srt`, `.csv`, `.docx` and `.xlsx`. Quotes
  from any other format are reported `not checked`.
- No email address or phone number, and no name from `people.csv`, appears
  outside `private/`. Names of other people mentioned are not something a
  script can find; the skill rereads for those, and the report says so.

**Artefacts** (skipped for `planning`)

- Every cited finding exists. One that is superseded makes the artefact
  `out of date`, which is reported separately from errors.
- Text in quotation marks followed by a citation matches the text of a cited
  finding.
- "4 of 7" cites findings from at least 4 different participants, and 7 is the
  number of participants in the study.
- Every paragraph, bullet and table row has a finding number or
  `(assumption)`. Left out of this rule: frontmatter, headings, table headers,
  code and Mermaid blocks, the opening "rests on" line, `## Decisions` and
  `## Open questions`. A Mermaid diagram is always followed by a table that
  carries its citations.

The script cannot tell whether a claim follows from the finding it cites. That
is what the template's rules, the reader and the eval are for.

If Python 3 is missing, the skill does the same by reading and says
`checked by reading, not by script`.

### 4.5 Templates

One file per artefact, `references/artefacts/<slug>.md`, in the Create skill:

```yaml
slug: personas
title: Personas
aliases: [user personas, proto-persona]
group: understand            # before | understand | map | decide
needs:
  any: [interview, diary, usability]
safer-from:
  participants: 5
```

- `needs.any`: at least one of these kinds. `needs.all`: every one. Neither
  means the template needs no evidence.
- `safer-from`: one or more of `participants`, `answers` and `kinds` (how many
  different source kinds). It is guidance, worded as such, never a statistical
  claim.
- The body has fixed headings: **What it is for**, **When to use something
  else**, **Sections** (the artefact's own structure), **Rules**, **Common
  mistakes**. Under 120 lines.
- **A team's own template** at `.singularskills/templates/<slug>.md` wins over
  the bundled one. A slug that is not in the pack becomes a new artefact. This
  is how a house style is added without touching the pack. The folder is flat,
  so `singular-status` does not mistake it for a project.
- **The catalogue** `artefact-catalogue.md` (one row per template, with its
  needs) is generated from the templates by pack-tools, with a `--check` mode
  in `check:pack`, and copied to both skills with `evidence.py`. Nobody edits
  it by hand.

## 5. The artefacts

All 42 of the owner's examples *(owner)*, in four groups. **Bold** is the
first delivery: twelve that cover every group, both kinds of data and the
"not yet" case.

| Group | Artefacts |
| --- | --- |
| **Before** you have data | **research plan**, **discussion guide**, research roadmap, screener and consent, survey design, diary study, card sorting |
| **Understand** what you have | **affinity diagram**, **empathy map**, **personas**, **usability test findings**, **UX metrics scorecard**, **research readout**, mental model, JTBD canvas, UX benchmark, insights repository, inclusive design spectrum |
| **Map** how things fit | **user journey map**, experience map, service blueprint, ecosystem map, stakeholder map, storyboard, user flow, sitemap, content inventory, event storming |
| **Decide** what to do | **problem statement and HMW**, **opportunity solution tree**, **SWOT analysis**, prioritisation matrix, assumptions and experiments, design brief, value proposition canvas, business model canvas, product vision board, north star with OKRs and KPIs, RACI matrix, PESTEL analysis, Porter's five forces, perceptual map |

- SWOT is in the first twelve on purpose. It needs `desk` or `internal`
  material, so a study with only interviews shows it as **Not yet**, which
  tests the honest-menu idea.
- Several have a fuller skill elsewhere (stakeholder map, sitemap, OKRs,
  product vision, personas for marketing). The template makes the
  evidence-based version and its **When to use something else** section names
  the other skill.
- The remaining thirty are a second delivery, written after the owner has
  tried the first twelve on real material and the template shape has settled.

## 6. What the owner sees

```
> /research-collect checkout-study ~/studies/checkout

Read 6 of 7 files: 4 interviews, 1 survey (212 answers), 1 dashboard export.
Not read: session-4.mov (video; export a transcript).
93 findings from 4 participants, the survey and the dashboard.

Ready     affinity diagram, empathy map, UX metrics scorecard,
          research readout, problem statement, opportunity solution tree
Thin      personas, user journey map (4 participants; 5 or more is safer)
Not yet   usability test findings (needs task sessions)
          SWOT (needs market or internal material)

I'd start with the affinity diagram: 21 findings are about delivery cost and
nobody asked about it. Which ones should I create?

> affinity diagram and personas
```

## 7. Effects on the pack

- Skills 338 → 340; domains stay 21; no new workflow. README, AGENTS and docs
  totals and the pinned tests follow.
- pack-tools: generate and check the catalogue; carry `evidence.py` to both
  skills through `references/research/`. skill-validator: a rule for the
  template shape (required frontmatter, known group and source kinds, required
  headings, 120 lines), and `.singularskills/templates/` allowed as a path.
- `research-discover` keeps its behaviour. Its `01-discover.md` counts as a
  `desk` source.
- Docs: a page per command, one artefact gallery generated from the catalogue,
  a storage page update, and an example study. The research index presents two
  routes: *you have material* (Collect, Create) and *you have a question*
  (Double Diamond).
- The descriptions of the two commands name the common artefacts, so "make
  personas from these interviews" finds the right skill.

## 8. Proof that it works

- **Tests, free:** `evidence.py` against fixtures: a quote altered in the
  evidence and one altered in the artefact, a quote across two subtitle
  cues, words hidden behind a placeholder, a missing and a superseded finding,
  an uncited claim, a wrong "4 of 7", a leaked name and email, and each menu
  status. The catalogue generator and the template rule.
- **A made-up study** as the shared fixture: five interviews, a survey CSV, a
  metrics export and one unreadable file. It contains a contradiction between
  what people say and what the numbers show, and one tempting theme that only
  a single participant raises.
- **Acceptance by hand:** Collect and Create on that study in a real session,
  recorded like the earlier domains.
- **One paid eval case**, personas from the raw study files (so Collect runs
  too), graded on: no
  invented quotes, counts given as people out of people, the contradiction
  shown, the single-participant theme not presented as a pattern. The eval
  sandbox cannot read a skill's bundled files, so the case supplies the
  template through the team's own template folder (§4.5). Paid runs have no
  Bash, so the case does not exercise the script; the tests and the hand
  acceptance do. Judge: sonnet.
  Two paid runs at most before stopping to read the answers by hand.
- **The real test:** the owner runs it on an actual study.

## 9. The pattern for the other domains

What is being tested, stated so it can be reused *(owner: the same concept
goes to the other domains)*:

1. **Start from what the person already has.** List the raw material of that
   job and give each a source kind.
2. **Collect once.** Turn it into numbered evidence with a link back to the
   source. Personal details stay out of what is written.
3. **Let them choose.** Show what the evidence supports, what is thin and what
   is missing.
4. **Create from a template.** One file per artefact, replaceable by the team.
5. **Show the basis.** Cite the evidence, mark assumptions, check with a
   script.
6. **Few commands, many templates.**

For each later domain, answer three questions before designing: what raw
material does this person already have, which artefacts do they hand to
someone, and which artefact needs which material? A domain where the steps
must happen in order (accounting, compliance) keeps its gated workflow and
may take only parts 2 and 5.

After the pilot this section moves to `AGENTS.md`, corrected by what was
learned. The evidence format, script and template shape are written
without research-specific wording where that costs nothing, but they are not
moved to a shared place until a second domain needs them.
