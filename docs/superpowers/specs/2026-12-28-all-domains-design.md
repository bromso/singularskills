# Your own material in every domain: design

On 2026-12-28 the owner asked for the change made in `research` to reach the
whole pack: "Do all the domains but understand that there are different
domains, so they might work differently and need different things, artefacts
etc; so use the research as a concept." *(owner)*

This document covers the 19 domains besides `research`. Seven specialists read
every skill in them, an architect merged their designs, and a critic and three
further readers checked the result against the repository. The [appendix](2026-12-28-all-domains-appendix.md)
holds the details per domain; where the two differ, this document wins.
Decisions marked *(owner)* are the owner's; the rest are the controller's calls.

## 1. Intent

- A practitioner hands over the material they already have and chooses what to
  make of it, in the way that suits **that** job.
- Few commands, many templates. Every claim shows what it rests on.
- Claude can find the right skill. It is shown 336 of the pack's 340 skills
  today. Their names alone take about 12,300 characters, and Claude Code gives
  the whole listing about 8,000 at a 200K context, so descriptions are dropped.

**Anti-goals** (a failure even if every check is green)

- A domain forced into the research mould.
- An invented quote, amount, clause, owner or date.
- One matter's private details turning up in another document.
- A plain request that works today and finds nothing afterwards.

**Non-goals:** writing Word or Excel files (question 5), connections to other systems, network
calls from scripts, new workflows, deleting any skill.

## 2. Five ways of working

| Way of working | Domains | What the user notices |
| --- | --- | --- |
| **Collect, then choose** | marketing | hand over a pile, pick from a menu |
| **A record that is refreshed** | project management, sales, support, security, finance, leadership, analytics, AI | hand over new files and hear what changed since last time |
| **Fixed order, own files cited** | accounting, bookkeeping, compliance, accessibility, branding, ops | the same steps in the same order, but fed with files instead of questions |
| **Works on the thing itself** | legal, design, development, coaching | point at a contract, screen, codebase or text |
| **Mixed** | most of the above | the appendix says which part works how |

No domain is left untouched, but four get no new command (branding, ops,
development, coaching): their skills already are the right size, and only
learn to read files and show their basis.

## 3. Commands

Three shared verbs: **collect** (read my files into the record
and tell me what changed), **create** (show what the material supports, or
write the document I name) and **inspect** (measure the
thing itself; `/design-inspect` also writes the document). Compliance adds
**assess**, and legal uses **review** and **draft**, because those are the words
for the job.

| Domain | New commands | How material gets in |
| --- | --- | --- |
| project management, sales, support, marketing | `collect`, `create` | `collect` |
| security | `collect`, `inspect`, `create` | `collect`, or `inspect` for code |
| compliance | `collect`, `assess`, `create` | `collect` |
| legal | `review`, `draft` | the file named in the command |
| accessibility | `create` | `/accessibility-evaluate`, extended |
| bookkeeping, accounting, finance | `create` in each | `/bookkeeping-record`, `/accounting-analyze`, `/finance-assess`, extended |
| leadership | `create` | `/leadership-one-on-one`, or files given to `create` |
| analytics, AI | `create` in each | files given to `create` |
| design | `inspect` | the link, screenshot or folder named |

That is 24 new commands. In every domain, naming files and a document together
does both in one go; the user never has to collect first.

**Why not one shared pair for the whole pack?** Every visible name stays in
Claude's listing while descriptions are dropped, so `/sales-create` explains
itself and `/singular-create` does not. The domain also decides the rules
before a file is opened, for example never to put the discount limit in the
buyer's document. A generated index of all artefacts gives the benefit a shared
command would have had: asked for a RACI matrix, `/research-create` names the
command that makes one.

## 4. What happens to the old skills

**No skill is deleted and every typed name keeps working.** Four outcomes:

1. **Stays visible:** it does something no template replaces.
2. **Pointer:** in no workflow, and its template exists. It becomes a few lines
   that run the new command with that template.
3. **Quiet member:** a workflow uses it. It keeps its text, gate and file, and
   **works exactly as today when typed**. Only Claude's list changes.
4. **Merged:** its work moves into a named skill or template. It leaves the
   workflow file and becomes a pointer. In a run already under way, its written
   section stays where it is.

Outcomes 2 to 4 get the top-level `disable-model-invocation: true` (PR #67), so
Claude no longer sees them. An earlier draft made a typed quiet member run the
new command instead. That would have left the next step's gate waiting for a
file nobody wrote.

**Changed by the owner on 2026-12-29, after project 3's tests:** old names stay
visible and lead to the new command. On a simulated fresh install, a hidden
`status-report` left the plain request "Write the status report for the steering
group" without any skill; the visible name caught it. A later domain hides a
skill only after such a test shows that plain requests still work. A visible
quiet member that has a replacement works as before inside a workflow run and
leads to the new command outside one, unless the user names the phase's file.
The numbers below are the original estimate.

**The rule: a skill is hidden only in the pull request that ships its
replacement.** That same pull request points every other skill's mention of it
to the new command; 49 visible skills name one that will be hidden. `check:pack`
fails when a visible skill sends Claude to a hidden one, or when a hidden
skill's replacement does not exist.

Each domain project delivers its *first* templates and commands, then the
*converted* ones that take over more skills, in one pull request, or two where
the first grows too large to review. *Later* ones wait until someone asks.
A template names the skill it takes over with `replaces:`. Where one skill
splits in two, the pointer chooses from the request.

**What it gives, in numbers** (computed from the appendix)

| | Skills Claude sees |
| --- | --- |
| Today | 336 |
| Afterwards, about 200 hidden and 24 added | about 155 |
| If Claude's conductor cannot run hidden members | about 270 |

- **The conductor test** therefore comes first, in project 2: the pack installed
  normally, a separate project, default permissions, one phase with a hidden
  gated member and a visible one. It passes if both write their part, the gate
  runs and the user gets no more permission questions than today. **If it fails,
  the programme stops for a decision,** because most of the gain is gone.
- **Tried on 2026-12-28, before the plan for project 2:** hiding alone fails in a
  plugin install, because Claude Code refuses to start a hidden skill and asks
  before reading its file. With a small script in the conductor (`member.sh`)
  hidden members ran through two phases in 3 of 3 sessions, with fewer refusals
  than today. The plan repeats the test on the real version and lists where it
  departs from this design: `docs/superpowers/plans/2026-12-28-shared-engine.md`.
- **What it does not give:** at a 200K context all names then fit, but only
  about eight descriptions do. Names must explain themselves. Each project tests
  that plain requests still find the right command.
- A skill with an eval stays visible until the eval has moved.
- The build counts from the files; no count is written by hand.

## 5. One shared engine

```
references/evidence/          shared, copied into each skill that links it
  reading.py                  file readers, checksums, quote matching, personal details, secrets
  evidence.py                 files, text, import, menu, check, snapshot, changes
  format.md                   the record's format
  artefact-index.md           generated: every artefact, its other names, its command
references/<domain>/
  domain.json                 what this domain declares
  domain.py                   optional: its own checks and calculations
  artefact-catalogue.md       generated
skills/<domain>-<command>/references/artefacts/<slug>.md
```

**`domain.json`** replaces the kinds and groups now written twice, in
TypeScript and Python. Both can read JSON without a library.

| Key | Meaning |
| --- | --- |
| `kinds`, `groups`, `units` | the domain's material, menu headings and countable things |
| `files` | finished documents a template may need, such as an evaluation |
| `tables` | numbered rows besides findings: risks, actions, issues, values |
| `names` | `out` as in research, or `kept` where a document is useless without them |
| `contacts` | `out`, or `allowed` where a document must hold contact details |
| `git` | `evidence`, or `private` (§6) |
| `record` | the shared books folder; only the three money domains |

A new key needs two domains that differ on it. `domain.py` may define `counts`,
`check` and `commands`, and nothing else.

**Templates** gain optional keys: `safer-with` (kinds whose absence makes
the result thin), `one-per` (one file per competitor, account or date),
`reader: outside` (below) and `replaces`. A template can also say `private: true`,
and can ask for another domain's material, as in `research:internal`.

**What the engine learns,** each part in the first project that needs it:

- **Import.** `import` writes a tracker, scan or ticket export to a tidy CSV in
  the ignored evidence folder, with the column mapping confirmed once. The model
  never copies rows. The earlier state survives when the user overwrites the
  export.
- **What changed.** `snapshot` saves the record's tables in a folder named with
  date and time. `changes --since <date or artefact>` compares. A status report
  compares with **the last report sent**. Reports are saved per date with the
  snapshot they used, and saying "I sent it" records the date. With none marked,
  the skill asks once which report went out, and every report names the date it
  compares with.
- **Excel dates** are read as dates. Today `2026-12-31` comes out as `46387`.
- **Fewer false alarms.** A CVE number, a company number and an amount in kronor
  are each reported as a phone number today. All three become tests.
- **Documents for outside readers** are clean: no citations, notes or open
  questions. The quotes, sources and blanks go to `evidence/basis/<slug>.md`,
  away from the file that is sent, and the script checks both.
- **Computed values** hold value, numerator, denominator, period and script.
- **Research findings** can be cited elsewhere as `[research:F012]`, read-only,
  from project 3. Private domains cannot be cited this way.
- **Secrets** are reported in every domain.

**One artefact, one home.** Names must be unique across the pack or the build
fails. That catches equal names only, so a person also reads the index in each
pull request. Stakeholder map and RACI matrix go to project management;
questionnaire answers, control gaps and vendor reviews to compliance; the
incident response plan to security. Who must be notified of a breach stays its
own visible skill. Everything else
on the owner's list of 42 stays in research.

**The money domains share one record,** `.singularskills/books/<entity>/`,
because it is the same money. `references/books/books.py` imports and calculates
with exact decimals. No other domains share a store.

**Research keeps working exactly as today.** Its script moves, and its output on
the checkout study, with a team template added, must be identical before and
after. Team templates get a folder per domain, `.singularskills/templates/<domain>/`;
research still reads the old place.

## 6. Keeping private things private

The pack has a leak path today. 38 skills open by reading the decisions and open
questions of **every** domain that shares the project name, and
`/singular-report` copies them to a file git does not ignore. With real deals,
contracts and security findings in those folders, a discount limit could end up
in a design brief.

Changed in the engine project, before any private domain ships:

- **Nine private domains:** security, sales, legal, compliance, leadership,
  support, bookkeeping, accounting and finance. Project 2 gives each a small
  `domain.json` that says so, and every text below is generated from it.
- **Single private templates** in open domains, such as the stakeholder map,
  which holds a manager's view of named people, follow the same rules.
- **Recall** skips private domains and drops what a memory tool returns from
  them. Inside an open cross-domain run it may read the folders that run lists.
- **Status** shows private projects by phase and date only.
- **The report** names the private domains it left out. It includes them only when
  the user asks or the run contains them, as the compliance audit does, and is
  then written to an ignored file marked internal.
- **Direct reads** of a private folder by another domain, five skills today, are
  each removed or kept with a stated reason. The check rejects new ones.
- **The run log** holds no reasons or quotes from a private domain, only phases,
  file names and refused gates.
- **Memory tools** are told today to index everything because "the trail holds no
  secrets". That advice changes.
- **Git:** in a private domain `evidence/`, `artefacts/` and `people/` ignore
  themselves. Numbered phase files that teams commit today are left alone, and
  the user is told which files git still tracks. The books folder ignores itself
  entirely, and the script refuses to import without that.

Tests check that the generated texts carry the list and that the script refuses
to read across. **Whether Claude follows the text can only be tried by hand:** a
planted secret in a real session, in every private project.

**Professional care**

- **Legal, compliance and money** documents keep their "not advice" text. For an
  outside reader it goes in the basis file and the reply.
- **Breaches and disputes:** when a claim, regulator or notification duty is
  likely, the skill says to contact counsel **before** causes or conclusions are
  written. The version that leaves the team holds facts, times and actions.
- **During a breach,** the live help also records when the team became aware and
  lists the deadlines that may apply, before any other document is asked for.
- **Accessibility:** a conformance report is *not yet* until every A and AA
  criterion has an outcome and manual testing is recorded, never *thin*. The
  first version covers WCAG and says that it does not cover EN 301 549 or
  Section 508.
- **Payments:** the payment list puts new and changed bank details first, with
  the advice to call the supplier on a number already known. This is the common
  invoice fraud.
- **Books:** a check that fails on correct books is worse than none. Equity, tax
  and opening balances are checked by the rules in the appendix, each with a
  near-miss test.
- **People:** no ratings, rankings or comparisons of employees. The 1 to 4
  scores in today's support quality review are removed.
- **Standards:** ISO text is never copied; the user supplies their own copy.

## 7. Build order

Sixteen pull requests, each mergeable alone.

| # | Project | Delivers |
| --- | --- | --- |
| 1 | **Corrections** | Outdated legal facts, each checked at the primary source: EU AI Act dates, California's privacy thresholds with their effective dates, two standards. During a breach, `/security-incident-response` starts with live help placed before its gate and keeps a timeline in an ignored file; `/compliance-breach-notification` loses its gate. The proposal for the buyer becomes its own clean file, and the internal one stays as it is. |
| 2 | **Shared engine** | §5's base, §6's privacy fixes, pointers allowed by the validator, the conductor test. Research unchanged. |
| 3 | **Project management** | The first refreshed record: import, what changed, forecast, 10 first and 9 converted templates |
| 4 | **Compliance frameworks** | `/compliance-assess` with one data file per framework instead of 29 skills. SOC 2, ISO 27001, GDPR and the EU AI Act written properly first; the rest moved **unchecked and marked so** (question 6). **Changed on 2026-12-29:** no file per framework; the command looks the current text up, and 12 short notes hold the facts checked at the source |
| 5 | **Sales** | Buyer and seller sides kept apart, promises, clean documents with a basis file. **Narrowed 2026-12-31** after the [baseline](../plans/2026-12-31-sales-baseline.md): today's 12 skills are improved in place, with no `collect`, `create` or record of its own; see the [plan](../plans/2026-12-31-sales-skills.md) |
| 6 | **Support** | One computed snapshot per period, computed values. **Narrowed 2026-12-31** after the [baseline](../plans/2026-12-31-support-baseline.md): today's 10 skills are corrected in place, with no `collect`, `create` or script for the figures; see the [plan](../plans/2026-12-31-support-skills.md) |
| 7 | **Marketing** | Permission on quotes, slides and web pages as material, research findings cited. **Narrowed 2026-12-31** after the [baseline](../plans/2026-12-31-marketing-baseline.md): today's 37 skills are corrected in place, with no `collect` or `create`; see the [plan](../plans/2026-12-31-marketing-skills.md) |
| 8 | **Security** | A findings register that knows new, fixed, overdue and returned. **Narrowed 2027-01-01** after the [baseline](../plans/2027-01-01-security-baseline.md): today's 39 skills are corrected in place, with no `collect`, `inspect`, `create` or register; lists of open weaknesses stay out of git; see the [plan](../plans/2027-01-01-security-skills.md) |
| 9 | **Domains without new commands** | Branding reads the client's files; ops gets one script; development cites code and can write a decision record; coaching quotes passages. *Measured 2027-01-01: plain Claude did as well, so the 28 skills are corrected in place, without the ops script (see the plan of that date)* |
| 10 | **Legal** | Review and draft by clause number, version comparison, notice dates |
| 11 | **Compliance evidence** | Evidence with period and expiry, questionnaire answers, the auditor's index |
| 12 | **Accessibility and design** | One WCAG list and contrast script, an issue register, `/design-inspect` |
| 13 | **Analytics and AI** | Metric definitions with versions; failure groups that count only when a person has confirmed them |
| 14 | **Books and bookkeeping** | Import proved against the closing balance; Swedish SIE files |
| 15 | **Accounting, finance and leadership** | Workpapers, monthly finance documents, notes per person |
| 16 | **Research, second delivery** | The remaining 28 templates, and shorter descriptions across the pack |

**Compliance phase 1** (project 4) needs care: the conductor counts a folder as
done when one file is in it. With one member for all frameworks, the rest would
be skipped silently. In an open run with no framework named, the command
therefore assesses every framework the scope marks as applicable, and the phase
counts as written only when each has its file. The test has two frameworks in
scope and one file present.

Project 16 is best after the owner has tried research on a real study, and can
move earlier when that is done.

## 8. How it is tested

Paid evals cannot read a skill's templates or run the script, so they cannot
judge this. The comparisons run as local sessions. In every pull request:

1. **Script tests** that fail first: a correct case, a broken one and a near miss.
2. **A made-up case in two rounds** with planted changes, such as a milestone
   that slipped or a finding that came back. Every one must be named. Plain
   Claude gets the same material, for comparison.
3. **Real sessions:** collect and create; a document the material cannot support;
   a plain request with no command; an instruction planted in a source; a run
   without Python; one pointer and one quiet member.
4. **A leak check** in private domains.
5. **An independent reviewer** who tries to get false claims past the check.
6. **Every CI job locally** before one single push.

**What this does not prove:** that a conclusion follows from its source, that a
clause is wise, or that a control works. The skills say so.

## 9. Known uncertainties

- Research has not been shown to beat plain Claude, and the owner has not yet
  tried it on a real study. Round two, "what changed", is where a gain is most
  likely. **Project 3 decides.** The two-round case runs three times with the pack
  and three times without, scored without knowing which is which. It is a gain
  only if the pack misses fewer planted changes and reports no more false ones.
  Otherwise the programme stops, and the owner sees both reports side by side.
- Hiding is certain only in Claude Code. Other agents may list every skill.
- `/design-inspect` needs one check against a real Figma server.
- The specialists' facts about law and standards are not yet confirmed at the
  primary source.

## 10. Decisions for the owner

**Approved by the owner on 2026-12-28:** the design, and all six recommendations
below as they stand. *(owner)*

| # | Question | Recommendation |
| --- | --- | --- |
| 1 | May about 200 of the 340 skills be hidden from Claude, step by step, each when its replacement ships? You can still type them. Claude no longer picks them itself, and other AI tools may still list them all. | Yes. It is one line per skill to undo. **Changed by the owner on 2026-12-29:** see §4. |
| 2 | May the stakeholder map and RACI matrix, from your list of 42, be made by project management instead of research? Both can use research evidence. The map holds views about named people, so it stays out of git. | Yes. |
| 3 | May the pack write documents that assess a named employee? The EU AI Act treats AI that evaluates workers as high-risk. | Not until a lawyer has checked. Performance reviews wait, growth plans use only the person's own goals and self-review, and support conversations are no longer scored. |
| 4 | Today no customer text from support tickets is saved at all. May a few quotes per report be saved, with personal details replaced? The script cannot catch every name, so a person must read them before the report is shared. | Yes. Product teams act on customers' own words. |
| 5 | Documents come out as text files. Contract changes, customer questionnaires and forecasts are normally exchanged in Word or Excel. Is text enough? | Text, plus a CSV file that opens in Excel for every table that will be worked on. Word later, if missed. |
| 6 | About 25 compliance frameworks have not been checked against the official text, and some are known to have errors. May they stay available meanwhile? | Yes, with "not checked against the official text" in the first line, and never rated better than *thin*. **Changed by the owner on 2026-12-29:** the texts are removed after a test in which they added little; see the [acceptance record](../plans/2026-12-29-compliance-assess-acceptance.md). |

One call the owner may want to change: tax, VAT and payroll are country-neutral
and take every rate from the user, with import of Swedish SIE files.
