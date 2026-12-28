# All domains: appendix with the domain details

Belongs to [the design](2026-12-28-all-domains-design.md), which wins where the two differ. Written from
seven specialists' reading of every skill in their domains, with the design's names and corrections applied.
Facts about law and standards below are the specialists' and are checked again against the primary source in the
project that uses them.

**When** in the artefact tables: *first* ships with the domain's commands; *converted* takes over an existing
skill in the same project's second step; *later* is new and waits until someone asks for it.

## project-management

**Way of working:** A record that is refreshed. **Commands:** `/project-management-collect`, `/project-management-create`.

**Who and when:** A project or delivery manager (often doubling as Scrum master or product owner) with a project already running. They reach for this on the afternoon before a steering meeting, with a fresh Jira/Linear/GitHub export, two weeks of meeting notes or transcripts, a plan in Excel, a risk sheet and last month's report. The question is 'what do I tell them, and what changed since last time?'. Other moments: right after a meeting (minutes), at a sprint boundary (numbers, forecast), at a release (notes), and when something will miss its date (escalation). Setting up a brand-new project is the rarer case, yet it is the one today's skills are built around.

**Why this way:** Project material is never finished: the same tracker export comes back every week with different values, and the value lies in the difference. So this is not 'collect a pile, then create'. A record of milestones, risks, issues, decisions, actions and dependencies is refreshed, each refresh adds a dated snapshot, and reports are written against the last report that was sent. Today's skills cannot do this. status-report.md is one file that each run overwrites, although the skill says to compare with previous reports. Sections such as 'Sprint Metrics' and 'Stakeholder Update' are replaced on every run. The gate also blocks the real user: 22 of the 32 skills refuse to run without 00-initiate.md, so a manager with a live project and a real export is told to write a charter first.

The rest of the domain is mixed. The ordered part (charter, team, sprint planning, sprint, review, retro) is real for a new team and stays as the gated Scrum workflow, with fewer members that read the record. A few items are conversations or decisions a team has to make (retro, estimation, team agreement), where the record supplies facts but cannot replace the team.

| Material | Covers | Formats |
| --- | --- | --- |
| `tracker` | Work items with status, dates, size, sprint and assignee. Each export is a snapshot with an 'as of' date. | CSV or XLSX export from Jira, Linear, Azure DevOps, GitHub Issues or Trello; board screenshot as a last resort (marked read from image) |
| `meeting` | Steering, standup, planning and client meetings, where decisions, actions and bad news first appear | TXT, MD, DOCX notes; VTT or SRT transcripts |
| `plan` | Baseline and current plan, roadmap, milestones, backlog | XLSX, CSV, MD, DOCX; PDF read by the agent; MS Project exported to CSV or XLSX |
| `register` | Existing risk, issue, decision, action and dependency logs | XLSX, CSV, MD, DOCX |
| `agreement` | What was promised: charter, statement of work, contract scope, change requests, tolerances | DOCX, PDF, MD; also .singularskills/project-management/<project>/00-initiate.md when it exists |
| `report` | Earlier status reports, which set what the reader already knows | DOCX, PDF, MD, text exported from slides |
| `message` | Email or chat threads the manager chose to export, usually about a blocker or a promise | TXT, MD, pasted text |
| `budget` | Budget, actual cost and hours to date | XLSX, CSV |
| `calendar` | Availability: leave, public holidays, part-time shares, sprint dates | CSV, XLSX, pasted list |
| `release` | What was shipped: merged pull requests, commit list, changelog, release tickets | MD, TXT, CSV, git log run locally |
| `team` | What the team itself said: retro board export, health-check answers | CSV, MD, TXT |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `status-report` | Status report | Steering group, sponsor or client. A sprint-stakeholder version is an audience choice inside the same template. | any of: tracker, meeting, plan, register | No baseline plan (progress cannot be judged against a promise), no earlier report (no 'since last time'), or the newest snapshot is older than the reporting period | first |
| `meeting-minutes` | Meeting minutes with decisions and actions | Everyone who attended, and those who were absent but owe an action | all of: meeting | The notes are bullets with no speakers, so who agreed to what is unclear; actions without an owner or date are listed as open, never filled in | first |
| `raid-log` | RAID log (risks, assumptions, issues, dependencies) | Project team weekly; the sponsor sees the top of it | any of: register, meeting, tracker, agreement | Only one source, or no meeting material: registers go stale and the live risks are spoken first | first |
| `delivery-forecast` | Delivery forecast (when will it be done) | Sponsor, client or product owner asking for a date | all of: tracker | Fewer than 8 finished sprints or weeks of history, no finish dates in the export, or the team or scope changed sharply inside the window | first |
| `sprint-report` | Sprint report (what the numbers say) | The team and product owner, as input to the review and the retro | all of: tracker | Only an end-of-sprint export: scope added mid-sprint and burndown cannot be seen without a start snapshot or a change history | first |
| `escalation-brief` | Escalation brief (also the exception report) | The one person who can unblock it, or the project board when an agreed limit will be broken | any of: meeting, message, register, tracker | Impact on a milestone is not in the record, or no baseline exists to show the agreed limit | first, kept private |
| `decision-log` | Decision log | The team, auditors, and whoever joins later | any of: meeting, message, register; a single new decision can be written at any time | The source shows the choice but not the alternatives or who had authority; those cells say 'not recorded' | first |
| `release-notes` | Release notes | Users, customers, support | any of: release, tracker | Titles are internal shorthand, so user benefit has to be guessed; those lines are marked for the owner to confirm | first |
| `stakeholder-map` | Stakeholder map and communication plan | Project core team only; it judges named people and is not for wide sharing | any of: agreement, meeting, research:internal, research:interview | Interest and influence are the manager's view and not in any source | first, kept private |
| `raci-matrix` | RACI matrix | The team and the people who must be consulted | any of: agreement, meeting, plan, research:internal | Two people are accountable for one row, or roles are guessed from job titles | first |
| `capacity-plan` | Capacity plan | Product owner and resource manager | all of: calendar | No tracker history to compare with the bottom-up days | converted |
| `roadmap` | Release roadmap | Stakeholders and neighbouring teams | any of: plan, tracker, agreement | No forecast behind the dates; milestones are then shown as periods, not days | converted |
| `dependency-map` | Dependency map | Other teams and vendors, as the list of what is needed by when | any of: tracker, plan, meeting | The export has no link columns, so dependencies come from talk only | converted |
| `flow-review` | Flow review and improvement list | The team and its manager | all of: tracker | The export has no status history, so waiting time cannot be separated from work time | converted |
| `post-mortem` | Project post-mortem | Leadership and the teams involved | any of: meeting, message, tracker, report | One side's notes only, or gaps in the timeline | converted |
| `story-map` | User story map | Product owner and team, to agree release slices | nothing; better with plan or tracker | No user evidence behind the journey; suggest the research artefacts | converted |
| `product-vision` | Product vision and goals | Team and sponsor | nothing; better with agreement | No baseline value for the main metric | converted |
| `meeting-agenda` | Meeting agenda | Invitees | nothing; better with register, so open decisions fill the agenda | No clear decision or outcome for the meeting | converted |
| `demo-script` | Demo script | The people presenting | any of: tracker, release | Nothing in the record says the feature is finished | converted |
| `change-request` | Change request with impact | Sponsor or client who approves scope, cost or date | all of: agreement; any of: meeting, message | No plan or budget to measure the impact against | later |
| `closure-report` | Closure and handover report | Sponsor and the team taking over | all of: agreement; any of: tracker, report, register | No baseline objectives to close against | later |

**Different from research**

- Refresh is the point. The unit of evidence is a dated state, not a finding. Each refresh stores a snapshot and changes the state of long-lived items (milestones, risks, issues, decisions, actions, dependencies), which keep their history. Research replaces a changed file's findings; here the old value must stay visible next to the new one.
- Two dates per fact: when it was true ('as of') and when it was read. A fact not confirmed within the reporting period is shown as stale, not as current.
- The comparison baseline is the last report sent, not the last refresh. Reports are dated files that are never overwritten, because someone has already received them.
- Names are required. An action or risk without a named owner is useless, so there are no participant numbers. Instead the rule is about use: no per-person performance figures, no individual velocity, no ranking. (project-management-capacity-planning asks for individual velocity today; drop it.)
- Sources have different authority, and disagreement between them is often the headline. The agreement and approved changes own the baseline, the tracker owns item status, the minutes own decisions. 'The tracker says on track, the minutes say it will slip' is shown at the top and the manager settles it.
- Most numbers are exact arithmetic over full exports. There is no sampling and no 'x of y participants'. Dates in the future are forecasts given as a range with a likelihood, never a single date presented as fact.
- Absence means something: an item missing from the new export is reported as 'gone from the export', never assumed to be done.
- The basis line says how fresh the material is ('tracker as of 18 December, no meeting notes since 4 December') instead of how many participants there were.
- Confidentiality is by audience rather than by person: a client version must not carry internal cost, margin or stakeholder judgements. The template asks who the reader is.
- Ask, don't invent, for the few things no file holds: the overall status verdict and the request to the steering group. The skill proposes, the manager decides.

**What the script can check**

- Every milestone, risk, decision, action and ticket number cited in an artefact exists in the record and has the status the text gives it.
- The 'since last time' list is complete: any milestone whose date moved, any new high risk and any closed item since the last report must appear, or the check fails. This matters most, because leaving out bad news is the typical status-report error.
- Status colour against rules: green is flagged when a milestone's forecast is past its baseline beyond the agreed limit, or when a high risk has no owner. The manager may override, with the reason in the report.
- Slip in days = forecast date minus baseline date; percent complete and commitment ratio recomputed from the snapshot.
- Sprint sums: committed + added - removed = done + carried over; velocity counts finished items only.
- Cycle time median and 85th percentile from start and finish dates; items lacking dates are counted and reported.
- Forecast by repeated random draws from past weekly or sprint throughput, with a fixed seed so it can be repeated; 50% and 85% dates; refuses below a minimum history.
- Risk score = likelihood x impact and its band; every open high risk has an owner and a review date.
- Every action has exactly one owner and a real date, or is listed as unassigned; overdue is computed from today's date.
- Capacity: working days minus holidays and leave, times share and focus factor, summed per sprint.
- Dependency loops and the longest chain.
- Release notes: each item listed is finished in the snapshot, and each finished user-facing item is listed or named as left out.
- Quotes from minutes are found word for word in the source, reusing the research matcher; a snapshot whose file changed is reported.

**Risks**

- A tidy report over stale data looks more trustworthy than it is. Freshness has to be in the opening line and the menu, not in a footnote.
- The record becomes a second tracker the manager must maintain. It must be rebuilt only from files the user already has; nobody edits it by hand, and it never claims to replace Jira.
- Tracker exports differ widely in columns and status names, also by language. The first refresh must show how it mapped the columns and statuses and save that mapping; a wrong mapping of 'done' spoils every number.
- Matching a risk in this week's notes to last month's register is a judgement the script cannot check. New items should be proposed as new or as 'same as R007' and shown to the user.
- Forecast percentages can be read as promises. The template must state the assumption that the future resembles the sampled weeks.
- Minutes can create commitments nobody made. Only an explicit agreement in the source becomes an action or decision; the rest goes under open points.
- The per-item history is a bigger script than evidence.py: snapshots, differences and simulation. It is the main cost of this domain.
- The domain is titled Scrum, but many project managers do not run sprints. Templates must work with weeks and milestones and no story points.
- The typed-only alias is documented for Claude Code. Other agents may ignore the setting and still list the alias.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `project-management-project-charter` | reads evidence | Workflow member (project-management, new-team), has an eval, and is a real first step. It should read a brief or statement of work and cite it. Its approved content becomes the baseline. |
| `project-management-team-setup` | reads evidence | Named by new-team. Absorbs definition-of-done and ways-of-working, since the three together are one team agreement and already overlap on working agreements and escalation. |
| `project-management-definition-of-done` | merge | Into project-management-team-setup: a checklist inside the team agreement. |
| `project-management-ways-of-working` | merge | Into project-management-team-setup: cadence, channels and tools belong in the same agreement. |
| `project-management-stakeholder-map` | becomes template | A document made once and revised, not a step. Template stakeholder-map, wave 2. |
| `project-management-backlog-creation` | reads evidence | The core of the Plan phase. Should start from the user's notes, plan and tracker instead of only the roadmap section. Absorbs sizing from estimation. |
| `project-management-user-stories` | keep | Daily product-owner work on the stories themselves, often from pasted text. Often typed on its own and pointed to by development-plan. |
| `project-management-estimation` | merge | Sizing goes into project-management-backlog-creation; the date projection goes to the delivery-forecast template. Its default of 20 to 30 points for a new team is an invented number and should go. |
| `project-management-product-vision` | becomes template | One document with fixed sections, needing no evidence. Wave 2. |
| `project-management-roadmap` | becomes template | A handed-over document whose dates should come from the forecast. Wave 2. |
| `project-management-story-mapping` | becomes template | One of several views of the backlog. Wave 2. |
| `project-management-sprint-planning` | reads evidence | Named by new-team and a real ceremony. Takes capacity and past delivery from the record. Absorbs sprint-goal. |
| `project-management-sprint-goal` | merge | Into project-management-sprint-planning, which already defines the goal in its step 5. |
| `project-management-standup` | reads evidence | Keeps the Sprint phase alive. Compares today's board with what people say. Absorbs wip-review. |
| `project-management-wip-review` | merge | Into project-management-standup: both compute burndown and look for stuck work from the same board. |
| `project-management-blocker-resolution` | becomes template | What gets handed over is a request to someone with authority: escalation-brief, wave 1. |
| `project-management-dependency-map` | becomes template | Dependencies become items in the record; the map is a view of them. Wave 2. |
| `project-management-sprint-review` | reads evidence | The ceremony that carries the Review phase. Reads the sprint report's numbers rather than recomputing them. |
| `project-management-sprint-metrics` | becomes template | Pure computation over an export: sprint-report, wave 1. |
| `project-management-demo-prep` | becomes template | A script to rehearse from. Wave 2. |
| `project-management-release-notes` | becomes template | Wave 1. Must stop requiring a charter. |
| `project-management-stakeholder-update` | becomes template | Same content as status-report for a different reader; one template with an audience choice. |
| `project-management-retrospective` | reads evidence | A facilitated ceremony that carries the Improve phase. The record supplies last time's actions and the sprint's facts; the opinions must come from the team. |
| `project-management-post-mortem` | becomes template | Wave 2. Built from messages, notes and tracker history. ops-incident-review stays separate for production incidents. |
| `project-management-process-improvement` | becomes template | flow-review, wave 2: only worth making when the export holds status history. |
| `project-management-team-health` | keep | Stays visible, and uses only the team's own answers. Today it lets the agent rate morale from sprint data. |
| `project-management-velocity-analysis` | becomes template | delivery-forecast, wave 1. Average plus or minus one standard deviation is replaced by a throughput forecast with likelihoods. |
| `project-management-risk-assessment` | becomes template | raid-log, wave 1. Not a workflow member, so moving it breaks no gate; two other domains point to it. |
| `project-management-status-report` | becomes template | The most wanted artefact, wave 1. Not a workflow member; analytics-readout points to it. |
| `project-management-decision-log` | becomes template | Wave 1. Decisions are items in the record; the log is their view. Not a workflow member; legal-decision-memo points to it. |
| `project-management-capacity-planning` | becomes template | Wave 2, arithmetic over a calendar. Not a workflow member. |
| `project-management-meeting-facilitator` | becomes template | Splits into meeting-minutes (wave 1) and meeting-agenda (wave 2). Writes no file today and is not a workflow member. |

</details>

## leadership

**Way of working:** A record that is refreshed. **Commands:** `/leadership-create`; `/leadership-one-on-one` extended.

**Who and when:** A line manager with about 4 to 10 reports, often newly promoted. Weekly: ten minutes before a 1:1, trying to remember what was agreed last time. Twice a year: the week before reviews are due, with scattered 1:1 notes, peer feedback in a form export, last period's goals and the company's level descriptions, trying to be fair about twelve months while remembering the last six weeks. Occasionally: just after the engagement survey results arrive, when handing over a task, before a hard conversation, or in the first month with an inherited team.

**Why this way:** The material that matters is the manager's own running notes about each person. They grow weekly, and both the next 1:1 (open promises) and the half-year review (evidence across the whole period) depend on them. That is a living record, but a much smaller and more private one than in project management, and it is organised by person, not by project.

It is only about half the domain. Conflict, delegation and hard decisions are coaching: the material is in the manager's head, a good question helps more than a document, and collecting files about the people involved would do harm. Those need no evidence or stay as they are. The five-phase workflow (Assess to Sustain) is a sensible order for someone taking over a team and is used by new-team, so it stays gated and learns to read files instead of only interviewing the user.

There is no separate collect command. A manager has two natural acts: before and after a 1:1, and 'write the review'. leadership-one-on-one already covers the first and becomes the place where notes are kept; create imports older files when it is given them.

Leadership also has a fault the record fixes: one-on-one.md, feedback.md, delegation.md, decision.md and okrs.md are single files per project, so preparing Marco's 1:1 overwrites Priya's.

| Material | Covers | Formats |
| --- | --- | --- |
| `notes` | The manager's own dated 1:1 notes, praise and observations about one person | MD, TXT, DOCX, a notes-app export; transcripts only when both people agreed to the recording |
| `feedback` | Peer and 360-degree feedback, upward feedback to the manager | CSV or XLSX form export, DOCX, pasted messages |
| `self` | The person's own self-review or list of achievements | DOCX, MD, PDF |
| `goals` | OKRs or goals for company, team and person, with current values | XLSX, CSV, MD, DOCX |
| `framework` | The company's role levels, competencies, values and review form | PDF, DOCX, MD, XLSX |
| `review` | Earlier reviews and growth plans | DOCX, PDF, MD |
| `survey` | Engagement or pulse survey results for a team, with number of answers | CSV, XLSX, PDF or screenshot of the results page |
| `structure` | Org chart, role descriptions, who owns what | PDF, XLSX, MD, image |
| `outcomes` | What the team delivered: approved status reports, milestones, incident reviews. Team level only; no individual ticket or commit counts. | MD, DOCX, artefacts from project-management |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `performance-review` | Performance review draft | The employee, after the manager has edited it and decided the verdict; also HR and the calibration meeting | all of: notes; any of: feedback, self, goals | Dated examples cover less than half of the review period, most are from the last two months, or every example is the manager's own view | waits for the owner (question 3) |
| `okrs` | OKRs, with scoring of the last period | The team, and the manager's own manager | nothing to draft; all of: goals to score the last period | A key result has no starting value, target or data source | first |
| `growth-plan` | Individual growth plan | The employee; it is agreed together | any of: goals, self | No framework, so the next step is described only in the manager's words, or nothing says what the person wants | first, from the person's own goals and self-review only |
| `survey-action-plan` | Survey results and action plan | The team ('this is what you said, this is what we will do') and the manager's manager | all of: survey | Fewer than five answers in the group, no comments to explain the scores, or no earlier survey | first |
| `feedback-note` | Feedback to one person | Said in a meeting; sometimes sent afterwards in writing | nothing; better with notes | The behaviour is described as a trait ('careless') and no specific event is given | first |
| `delegation-brief` | Delegation brief | The person taking on the task | nothing | Authority or done criteria are left open | first |
| `decision-memo` | Decision memo for a team or people decision | The manager's manager and those affected | nothing | Only one real option, or the people affected have not been heard | first |
| `team-retrospective` | Team retrospective summary | The team that took part | nothing to prepare one; the team's own input to summarise one | The input is the leader's guess at what the team thinks; it is then titled as preparation, not as a result | first |
| `team-handover` | Handover to a new manager | The incoming manager | any of: goals, structure, outcomes | Promises made to individuals are not included or not confirmed; people share those themselves | later |

**Different from research**

- Organised by person and date. The unit is a dated example (situation, what was done, effect), because what makes a review fair is spread over the whole period.
- The subject is a named employee with rights over the text, not an anonymous participant. Write every note as if that person will read it, because data-protection law may let them ask for it. The record is therefore kept small: the manager's own observations and agreed promises, nothing else.
- More private than research: artefacts about an individual are kept out of git too, not only the evidence. Only team-level artefacts (OKRs, decision memo, retrospective, survey plan) are saved like others.
- The skill never proposes a rating, ranks people, compares two employees or infers mood, motivation or health. It arranges the manager's evidence, shows gaps and contradictions, and leaves the verdict as an open question to the manager.
- No measuring of individuals from ticket, commit, chat or calendar data, even when the user supplies it. The skill says why and offers the team-level view.
- Peer feedback has its own confidentiality. Who said what is stored apart, and a document going to the employee never names or quotes a peer in a recognisable way unless that peer agreed.
- Facts about health, family, union membership and similar are left out of notes even when mentioned in a 1:1. What is kept is the practical agreement ('leaves at 15.00 on Wednesdays until March').
- Notes have an end. When the review is finished, the skill suggests which notes to delete; it does not delete them itself.
- Half the artefacts need no evidence. The value is in the questions asked first, so the menu shows them as 'any time' and does not pretend there is data behind them.
- There is only one new command, since importing files and creating the artefact are one act for this user.

**What the script can check**

- Every claim in a review, growth plan or promotion case cites a dated entry, and that entry belongs to the same person.
- Quotes are found word for word in the source file.
- Spread of evidence: number of dated examples per month of the review period, share from the last two months, and share that is the manager's own view; printed at the top of the draft.
- Peers' names from the private list, and their verbatim quotes, do not appear in a document meant for the employee; neither does any other employee's name.
- The review contains no rating or score unless the user supplied it.
- Each criterion in the supplied framework has at least one example or says 'no evidence'.
- Each key result has a starting value, a target, a date and a source; score = (current - start) / (target - start), including for targets that go down.
- Survey groups with fewer than five answers are not reported, and cannot be worked out by subtracting other groups; percentages carry the number of answers.
- Promises from a 1:1 have an owner and a date or are listed as open; overdue ones are found by date.
- A word list in English and Swedish points out possible health, family or union details for the manager to remove. It points out, it does not guarantee.

**Risks**

- Law. The EU AI Act lists AI systems intended to monitor and evaluate the performance and behaviour of workers as high-risk (Annex III, point 4(b): https://artificialintelligenceact.eu/annex/3/). Law-firm summaries say those duties apply from 2 December 2027 after the 2026 amendment (https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes). Arranging the manager's own notes without rating anyone lowers the risk, but whether it falls outside the rule is a legal question I have not settled. Have it checked before performance-review and promotion-case ship.
- A private file about each employee can turn into surveillance. The limits (own observations only, no activity data, deletion after the review) have to be in the skill, not just in the docs.
- A fluent review drafted from three notes sounds as certain as one from thirty. The spread-of-evidence line must open the draft.
- The employer may not allow employee information in an AI tool. The skill says once, up front, that the running model reads the files.
- Generated feedback read aloud sounds insincere. The template should give facts and an opening, not a speech.
- Recorded 1:1s: the skill must not suggest recording, and should ask whether both agreed when a transcript is supplied.
- No warning letter, improvement plan or dismissal document is included. They depend on national employment law and belong with HR and a lawyer.
- Confusion between leadership-retro and project-management-retrospective, and between the OKR template and OKR-like artefacts planned for research, remains until the 'use something else' sections name each other.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `leadership-assess` | reads evidence | First phase of leadership and new-team, with an eval. Should take a survey, org chart, handover notes and goals when they exist, and keep asking when they do not. Its label of each member's maturity should rest on examples and be specific to a task, not to the person. |
| `leadership-vision` | keep | Purpose and values are decided with the team, not extracted from files. Named by leadership and new-team. |
| `leadership-build` | reads evidence | Ownership and decision rights should start from the org chart and role descriptions. Named by leadership and new-team. |
| `leadership-develop` | reads evidence | Named by leadership and new-team. Plans should draw on earlier reviews, notes and the framework. Individual plans should be written per person, not all in one shared 04-develop.md. |
| `leadership-sustain` | keep | A set of agreed routines with little source material. Named by leadership and new-team. |
| `leadership-one-on-one` | reads evidence | Becomes the home of the record, before and after each meeting. Named by new-team phase 10, so name and file stay. |
| `leadership-conflict` | keep | Coaching before a conversation. A document with evidence on two clashing colleagues would take sides and could leak. Only change: save it privately, or not at all if the user prefers. |
| `leadership-decision` | becomes template | decision-memo, any time. Differs from the project decision log by covering how to decide and who is affected. |
| `leadership-delegate` | becomes template | delegation-brief, any time; one short document to one person. |
| `leadership-feedback` | becomes template | feedback-note, any time, better when the event is already in the notes. Also stops overwriting a single feedback.md. |
| `leadership-okrs` | becomes template | okrs, extended with scoring of the last period from actual values. |
| `leadership-retro` | becomes template | team-retrospective. Not merged with project-management-retrospective, because that one requires a project charter that a leader without a project does not have. |

</details>

## sales

**Way of working:** A record that is refreshed. **Commands:** `/sales-collect`, `/sales-create`.

**Who and when:** An account executive or founder who sells, with 5 to 30 open deals. The moment is ten minutes after a call: they have a transcript or rough notes, a mail thread and a CRM record. They need the recap mail out today, the next call prepared, and later a proposal the buyer's champion can defend internally. They come back to the same deal 5 to 15 times over weeks. A second person, the sales manager, turns up weekly with a CRM export before the forecast call, and quarterly with a pile of closed deals.

**Why this way:** A deal is never a finished pile. Each call changes what is known: a decision process goes from unknown to known, a CFO from identified to engaged, a go-live date moves. The most useful output after a call is 'what changed, what we promised, what is still unknown'. So the centre is one deal record, refreshed per call or mail, and documents are created from it whenever the seller needs them.

The current six-phase gate (qualify, discovery, solution, proposal, close plan, review) does not match the job. Qualification is updated in every call, buyers ask for a price in call one, and close planning starts before the proposal. The gate refuses a proposal because a file is missing, when the real blocker is that no buyer has stated a need or that no price policy was given. A computed 'not yet: no price policy' says that better.

Two other shapes exist in the domain. The work across many closed deals (win-loss, ideal customer) is genuine collect-and-create and runs in the existing 'playbook' project. The pipeline review inspects a fresh CRM export directly, so it stays its own skill, but should compare with the previous export.

| Material | Covers | Formats |
| --- | --- | --- |
| `call` | call transcripts from a recorder, or the seller's own notes. The two are told apart: a transcript has the buyer's words, notes only have the seller's version of them | vtt, srt, txt, md, docx, pasted text |
| `email` | mail threads and chat with the buyer: what was asked, agreed and sent | txt, md, eml (needs adding to the script; Python's standard library can read it), pdf, pasted text |
| `buyer` | documents the buyer produced: request for proposal, requirements list, security questionnaire, their volumes and costs | docx, xlsx, pdf, csv |
| `crm` | the CRM record of one deal, or an export of open or closed deals | csv, xlsx, screenshot |
| `policy` | what the seller may commit to: price list, discount limits and who approves more, standard terms | xlsx, docx, pdf, md, pasted text |
| `product` | what may be claimed: datasheets, security documents, approved case studies, known gaps, the team's battle cards | md, docx, pdf |
| `debrief` | what buyers said after the decision: interviews, loss mails, survey answers | txt, md, docx, csv |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `follow-up` | Follow-up email | The buyer, the same day; the champion forwards it internally | any of: call | Only the seller's notes exist, so the buyer's words cannot be quoted; or no dated next step was agreed | first |
| `buyer-business-case` | Business case | The champion, who takes it to the economic buyer | any of: call, email, buyer | The buyer gave no numbers, so every figure is an illustration; or the economic buyer's own concern is unknown | first |
| `proposal` | Proposal | The economic buyer and procurement | all of: policy; any of: call, email, buyer | Decision criteria are unknown, or scope rests on the seller's account only | first |
| `mutual-action-plan` | Mutual action plan | The champion and the buyer's legal, security and procurement contacts; owned by both sides | any of: call, email, buyer | The buyer has not stated a go-live date, or no step is confirmed by the buyer | first |
| `call-prep` | Call plan | The seller, and the colleague or manager who joins the call | nothing | First contact with no record: the questions are general instead of aimed at this deal's unknowns | first |
| `deal-brief` | Deal brief | The sales manager before a forecast call or a decision to pursue, nurture or drop; also whoever takes over the deal | any of: call, email, buyer | Most qualification elements are assumed, or only one person at the buyer has been met | first |
| `objection-response` | Objection response | The seller, for the next call or reply | nothing (better with call or email, product) | The objection is retold by the seller rather than quoted from the buyer | first |
| `customer-handoff` | Sales-to-delivery handoff | Customer success or implementation when the deal is won: why they bought, who is who, what was promised, agreed terms, known gaps | any of: call, email | The signed terms or final proposal are not in the record, so promises cannot be compared with what was bought | first |
| `approval-request` | Discount or terms approval request | The person with authority above the seller's limit (sales director, finance, legal) | all of: policy; any of: call, email, buyer | The buyer's request is not quoted, or nothing is asked for in return | converted |
| `deal-review` | Deal review | The team and sales manager after a deal closes | any of: debrief, call, email, crm | No buyer debrief: every cause stays seller-reported | converted |
| `win-loss-review` | Win-loss review | Sales leadership, product and marketing | all of: crm; any of: debrief | Fewer than about 10 deals with buyer input, or only lost deals in the set | converted |
| `ideal-customer-profile` | Ideal customer profile | Sales and marketing, as the standard new deals are checked against | any of: crm, debrief | Fewer than about 10 closed deals in a segment | converted |
| `rfp-response` | Answers to a request for proposal | The buyer's procurement team | all of: buyer, product | Questions without an approved product source; each is listed for a named expert instead of being answered | later |

**Different from research**

- Refresh is the main event. Every run ends with what changed since last time: elements that became known, people newly engaged, dates that moved, statements now contradicted. Research has a rerun, but no notion of change over time.
- The newest statement wins, but history stays. If the go-live date moves from March to June, the March finding is marked replaced with its date, because slippage is itself a signal.
- Who said it decides what it may prove. Each finding carries a side: buyer, seller or document. A pain, metric or decision criterion may be 'known' only with a buyer-side source. A seller's belief stays 'assumed'. Research has no such rule.
- Names are needed. A close plan without names and roles is useless. Names and roles of business contacts stay in the deal record and its documents; mail addresses, phone numbers and private remarks never do. Work across deals uses company names only.
- Some documents leave the building. The follow-up, business case, proposal, action plan and questionnaire answers must not contain finding numbers, internal notes, qualification verdicts or discount limits. The citations go in `evidence/basis/<slug>.md`, away from the file that is sent. Today's sales-proposal writes the internal 'For approval' section into the same file as the draft the buyer gets, which is a leak waiting to happen.
- Authority is a source kind. A price, discount, date or feature is backed by policy or product material, not by the fact that someone said it in a call.
- Promises are tracked on both sides, each with owner, due date and whether it was kept. This is a record of its own, not a tag.
- One participant is normal. A single champion's words are the evidence, so 'safer from 5 participants' has no meaning. Thinness is about unknown elements and unmet people.
- Confidential between companies, not only personal data: one deal's material must never appear in another deal's documents.

**What the script can check**

- Every quote is in its source file, as in the research script.
- Every element marked known cites at least one buyer-side finding; one resting on seller notes only is an error.
- A person marked engaged appears in at least one call or mail from the buyer's side.
- Every price in the proposal is in the price list; option totals add up; the discount applied is at or below the limit in the policy; anything above it is in the approval request and not in the proposal.
- Every number in the business case is a buyer-side finding or the output of the saved script; otherwise the word 'illustration' is on the same line.
- A document for the buyer contains no finding numbers, frontmatter, Decisions or Open questions sections, approval notes or text from findings marked internal; each quote and number in it has a row in its basis file.
- Dates in the action plan run in order, end at the go-live date, and every step has an owner on each side.
- Promises with a due date that has passed and no kept mark are listed.
- No mail address or phone number anywhere outside private/, and no other deal's company name in this deal's documents.
- Pipeline: counts, sums and changes between two exports, matched on deal ID. A repeated or missing ID is reported, not guessed.

**Risks**

- The seller's hopes get recorded as buyer facts. The side marker and the 'known needs a buyer source' check are the main defence, but a transcript with wrong speaker labels defeats them. When speakers are unclear, treat the statement as the seller's.
- Internal remarks reach the buyer. The script can catch markers and copied text, not a paraphrased verdict, so the skill must reread each document as the buyer would.
- Recorded calls may need consent and fall under the seller's own data rules. The skill reads files the user has; it should say so once, not judge legality.
- If updating takes longer than the CRM does, sellers will skip it. It must work on five lines of pasted notes and must not ask a round of questions.
- In the earlier paid runs plain Claude did as well on the win-loss question. The gain here is the record, traceable promises and script checks, so the evaluation should test a third call that contradicts the first.
- The record can drift from the CRM. It should say it is the seller's working file and list which CRM fields to update, without writing to the CRM.
- In agents other than Claude Code the short alias skills may still take up listing space.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `sales-qualify` | becomes template | The qualification table is the live part and moves into the deal record, where each call updates it. The judgement (pursue, nurture, drop) becomes the deal brief a manager reads. |
| `sales-discovery` | merge | Writing up a call is exactly what /sales-collect does, for every call rather than the first. Its best rule, write nothing without a call record, carries over. |
| `sales-solution` | becomes template | Its value case and proof plan become the business case. The mapping of pains to product and the honest fit gaps stay as required sections. |
| `sales-proposal` | becomes template | One document from the record plus the price policy. The internal approval part is split into its own artefact. |
| `sales-close-plan` | becomes template | The mutual action plan. The give-get list is internal and moves to the deal brief. |
| `sales-deal-review` | becomes template | Written from the record plus a buyer debrief. The two-accounts rule in references/sales/win-loss.md carries over. It never had a required earlier file. Wave 2. |
| `sales-call-prep` | becomes template | Its questions come from the deal's unknowns, which the record now holds. It writes no file and belongs to no phase, so it can move first. |
| `sales-follow-up` | becomes template | The most frequent output, always straight after an update. In no phase and names no files others depend on. |
| `sales-objection` | becomes template | Same input (the record) and the same honest-selling rules. In no phase. |
| `sales-icp` | becomes template | An occasional document from closed-deal data, in the playbook project. Wave 2. |
| `sales-win-loss` | becomes template | A true pile-to-report artefact. Wave 2, because evals/sales-win-loss names the skill and must move with it. |
| `sales-pipeline-review` | keep | It inspects a fresh CRM export with a script every week and is not made from one deal's record. It gains a comparison with last time and reads deal records when they exist. |

</details>

## support

**Way of working:** A record that is refreshed. **Commands:** `/support-collect`, `/support-create`.

**Who and when:** The person who runs support at a small or mid-size product company, often alone or with 2 to 15 agents. The moment is the first week of the month: they have a ticket export from their help desk and must tell their manager how support did, tell product what customers struggle with, and decide which help articles to write. Between those moments an agent sits in the queue with one ticket and wants a reply in a minute. That is a different user and a different need.

**Why this way:** Tickets never stop. The same export comes back every month, and the questions are what grew, what shrank, whether last month's fix helped, and which accounts are at risk again. A single month's figures say little without the previous one. So the centre is a record with one snapshot per period, computed the same way each time by a bundled script instead of a script the model writes afresh every run. Reports and content are created from it.

The existing seven-phase order holds a real dependency: counting needs agreed categories, and saved replies need a policy. But that is something to check per artefact, not a queue to stand in. Today a lead who asks how support did last month is refused until the escalation and service-level files exist.

Two parts are not record work. Answering one ticket and announcing an outage are live tasks with minutes to spare, so /support-reply and /support-incident-update stay direct skills. The quality review works on the artefact itself, one conversation. All three read the record when it exists.

| Material | Covers | Formats |
| --- | --- | --- |
| `tickets` | help desk export with one row per ticket: created, first reply, resolved, channel, category, priority, account ID, sometimes rating and text | csv, xlsx, json |
| `conversations` | full threads, chat logs and call notes, usually for a chosen set of tickets | txt, md, json, csv, docx, pdf |
| `ratings` | satisfaction and effort survey answers with comments, when they are not in the ticket export | csv, xlsx |
| `articles` | the current help centre: titles, text, views, 'was this helpful' votes, searches with no result | md, html, csv, docx, pdf |
| `policy` | what agents may offer or promise, refund rules, response times promised in contracts | md, docx, pdf, pasted text, an existing 04-macros.md |
| `product` | release notes, known bugs, how-to notes from engineering, past outages | md, docx, csv |
| `team` | who works when, tiers, on-call cover, which team takes what, current saved replies | xlsx, csv, md, pasted text |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `health-review` | Support health review | The support lead's manager or the leadership team, monthly or quarterly | all of: tickets | First period, so there is nothing to compare with; fewer than 30 tickets or ratings behind a figure; no targets to measure against | first |
| `customer-problems-report` | Customer problems report for product | Product managers and engineering leads, to decide what to fix: top contact reasons with volume, trend, accounts affected, customers' words and one clear request each | any of: tickets, conversations | Only subject lines and no message text, so causes are guesses; or fewer than 30 tickets in a reason | first |
| `saved-replies` | Saved replies | The agents, loaded into the help desk | all of: policy; any of: tickets, conversations | Policy covers only some of the cases; those replies offer nothing and say who decides | first |
| `help-article` | Help centre article | Customers, after a check by whoever knows the feature | any of: conversations, product, articles | Steps come only from agents' replies and no product source confirms them; each is marked to check | first |
| `article-backlog` | Help centre gaps and plan | Whoever writes help content, and the lead who sets priorities | all of: tickets, articles | No view or search figures for articles, so it shows what is missing but not what is unread | first |
| `bug-escalation` | Bug report to engineering | The engineer or product team: steps, expected and actual result, environment, how many customers and since when | any of: conversations | Nobody has reproduced it, or only one ticket reports it | first |
| `contact-reasons` | Contact reasons and priorities guide | The agents who tag tickets, and whoever sets up the help desk fields | any of: tickets, conversations | Tested on fewer than 50 tickets, or more than 10% end up in Other | first |
| `service-levels` | Service levels and staffing | Management for the staffing decision; the published part to customers and account managers | all of: tickets, team | Handle time or time on other work is an estimate, or the export covers less than a full season | first |
| `escalation-guide` | Escalation guide | Agents and the teams that receive escalations | any of: team | The receiving teams have not agreed to their part | converted |
| `at-risk-accounts` | Accounts at risk | Account managers or customer success, internal only | all of: tickets | One period only, or no rating data. Without an account ID it cannot be made | converted |
| `account-service-review` | Service review for one customer | A business customer, in a quarterly review meeting: their tickets, times against what was promised, open issues, next steps | all of: tickets; any of: policy, team | Fewer than 30 tickets from that customer, so counts are used and no percentages | later |

**Different from research**

- The unit is the period, not the study. Each refresh adds a snapshot (for example 2026-11) and compares it with the previous one. Overlapping or out-of-order periods are refused as a comparison, a rule support-health-review already has.
- The mass is computed, not read. Thousands of tickets are not turned into numbered findings. A bundled script calculates the metrics in references/support/support-metrics.md; findings are the computed numbers plus a small set of example tickets.
- The script must be the same every month. Today each run has the model write its own, so first-response time could be calculated differently in October and November. The column mapping is saved once and reused.
- Categories are part of the evidence. If the contact reasons change, trends break. The record notes which version was used and either recalculates the old period or says the two cannot be compared.
- Personal data is heavier: thousands of customers who never agreed to a study. Today no ticket text may be saved under .singularskills/ at all; whether a few quotes may is the owner's question 4. Accounts appear as a short hash. The pointer to the source is the ticket number, kept in the git-ignored evidence folder.
- Two readers. Saved replies, help articles, published promises and a customer's service review are read outside the company and must be free of citations, internal notes and other customers' details. The basis goes in a separate file, as in sales.
- Policy is authority. A refund, credit or date may be offered only when a policy line allows it, however often agents have offered it before.
- Counting is out of tickets, contacts or accounts, never 'participants'. The fixed '4 of 7 participants' rule and participant numbers do not apply.
- Common is not the same as important. One data-loss ticket outranks fifty password questions, so reports show volume and severity side by side.

**What the script can check**

- Row accounting: tickets read equals tickets counted plus tickets left out, with the reason for each exclusion. Category counts add up to the total.
- The metrics themselves, always with the same formula: volume, contact rate, median and 90th percentile for first response and resolution, reopen rate, backlog age, share meeting the target, share of ratings 4 to 5.
- Times that cannot be right (resolved before created, first reply missing) are listed and left out, not silently averaged.
- Business hours and pauses are applied as the service levels say, and the report states which clock was used.
- Two periods do not overlap and use the same categories and column mapping before any change is reported.
- Every number in an artefact matches the snapshot it cites; a share from fewer than 30 tickets or ratings carries 'small sample'.
- No mail address, phone number or raw account ID from the export appears anywhere under .singularskills/. The script can compare against the export's own ID and name columns, which is stronger than pattern matching.
- Quoted customer words exist in the cited ticket, with personal details replaced.
- Every saved reply that offers money, time or a replacement names a policy line that exists; every reply's linked article exists; every placeholder is explained.
- Documents for customers contain no citations, internal notes or unresolved <check: …> marks.
- Staffing: tickets per day × handle time ÷ (1 − share of other work), shown with its inputs. Response targets fall inside covered hours.

**Risks**

- Sorting thousands of tickets by reading is slow and not repeatable. Use the export's own category column first, then saved rules a script applies, and let the model read only a stated sample. Report how well rules and sample agree.
- Export formats differ by help desk, and dates, time zones and reopened tickets are easy to misread. The saved column mapping must be shown to the user once and confirmed.
- A trend can be an artefact of a changed tagging habit, a new channel or customer growth. The report should ask for the number of active customers and show contacts per customer when it has it.
- Free text in tickets holds health, payment and other sensitive details. The evidence keeps only the few examples an artefact needs, and tickets with card numbers or credentials are never quoted.
- Tickets are written by strangers, so they are the likeliest place for hidden instructions to an AI. The rule that source text is data matters more here than anywhere else.
- A help article that sounds right but has a wrong step reaches customers. Steps need a product source or a visible check mark.
- The quality review assesses a named employee's work. Keep the agent's name out of the file and do not build rankings of agents from the ticket export.
- The account hash can be reversed by anyone with the account list, as support-metrics.md already says, so the at-risk list stays internal.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `support-journey-map` | merge | Channels, contact moments, reasons and volumes are the first page of the record that /support-collect writes. As a separate document it is mostly input to the next phase. |
| `support-taxonomy` | becomes template | Agents are really handed this guide. /support-collect uses its contact reasons for counting and records which version was used. |
| `support-knowledge-base` | becomes template | It holds two different things: a ranked plan for the lead and finished articles for customers. They become two artefacts. |
| `support-macros` | becomes template | Saved replies are a document from record plus policy. The policy part moves out into the record, since reply, incident update, quality review and escalation all read it. |
| `support-escalation` | becomes template | Written once and seldom changed; needs facts about the team, not a phase. Wave 2, so the skill stays until then. |
| `support-service-levels` | becomes template | Targets and staffing from ticket volumes and the team's hours. |
| `support-health-review` | becomes template | The recurring report. Its calculations move into the bundled script and its period and account-hash rules into the record; the at-risk list becomes its own internal artefact in wave 2 and stays a section until then. |
| `support-reply` | reads evidence | The most frequent support task, and it must start when someone pastes a ticket. Hiding it behind a create command would lose that. |
| `support-incident-update` | keep | Used during an outage from facts given on the spot. ops-incident-response, ops-on-call and references/ops/incidents.md send people to it. |
| `support-qa-review` | reads evidence | Inspects one conversation. The 1 to 4 scores go; quoted strengths and improvements stay. |

</details>

## marketing

**Way of working:** Collect, then choose. **Commands:** `/marketing-collect`, `/marketing-create`.

**Who and when:** A product marketer, growth lead or founder who markets one product. They sit with a folder of review exports, sales-call transcripts, a survey, Search Console and ad-platform CSVs, the price list and last quarter's plan. They reach for this when somebody is waiting for something: the monthly numbers for leadership, a brief for the agency, copy for a page that goes live on Thursday, or a battle card because sales lost to the same rival again. They do not think in RACE phases.

**Why this way:** The pilot's shape fits: finished material goes in, and the person picks what to hand over. The current domain does the reverse. 37 skills are asked for by method name, most of them search the web for facts the user already has, and the results land as sections in five shared phase files. Three parts of the domain are not collect-and-create:
1. Strategy (phase 0) really does come first and has to be agreed. It stays a phase of the workflow and starts reading the evidence.
2. Conversion review, SEO audit, schema markup and copy editing work on the artefact itself: a page, a site or a draft. They stay separate skills.
3. Performance numbers behave like a living record: each month adds a period and the reader asks what changed. One artefact handles this, the performance report; the whole domain does not need to.
The claim that Act, Convert and Engage must follow an order is weak. In workflows/marketing.yml phases 1 to 4 require only 00-strategy.md, so the true order is strategy first, then anything.

| Material | Covers | Formats |
| --- | --- | --- |
| `interview` | Customer interviews and recorded sales or demo calls: what triggered the search, what they used before, objections, their own words | txt, md, vtt, srt, docx |
| `survey` | Customer, post-purchase, NPS and cancellation surveys, including free text | csv, xlsx |
| `review` | Public reviews of the user's product and of rivals, forum and social threads the user saved. Each finding records whose product it is about | csv, xlsx, txt, md, html, pdf |
| `support` | Tickets, chat logs, cancellation reasons | csv, json, txt |
| `performance` | Exports from ad platforms, web analytics, email tool, shop or CRM. The source row must hold period, time zone, currency and attribution window | csv, xlsx, dashboard screenshot |
| `search` | Search Console, keyword-tool and crawler exports | csv, xlsx |
| `product` | What is true about the product: feature list, docs, price list, release notes, roadmap marked as not yet available | md, docx, pptx, pdf, html, csv |
| `proof` | What may support a public claim: tests and certificates, case-study data, testimonials with the permission given | docx, pdf, md, eml, csv |
| `competitor` | Saved pricing and product pages, rival ads, win-loss notes. Always with a capture date | html, pdf, png, md, csv |
| `own` | Copy already in use: pages, emails, ads, decks | html, md, docx, pptx, png |
| `plan` | Goals, budget, calendar, earlier plans and briefs | xlsx, docx, pptx, md, pdf |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `campaign-performance-report` | Campaign performance report | Head of marketing, founder or client, monthly and after a campaign | all of: performance | One period only, so no change can be shown; no goal or budget in the plan material; only platform-reported conversions and no order or CRM count to set beside them | first |
| `voice-of-customer-report` | Voice of customer report (triggers, alternatives, outcomes, objections and the phrase bank) | Copywriter, product marketer, agency, product team | any of: interview, survey, review, support | One kind of source only, fewer than 5 people and fewer than 30 reviews or answers, or only happy customers | first |
| `messaging-framework` | Positioning and messaging framework | Everyone who writes about the product: content, sales, agency, web | all of: product; any of: interview, survey, review, support | No competitor material, so 'unlike' is a guess; key messages without a proof finding | first |
| `campaign-brief` | Campaign brief | Agency, designer, channel owner, and whoever approves the budget | any of: plan, product | No customer voice, no budget, or no earlier performance to set a target against | first |
| `landing-page-copy` | Landing page copy with proof table | Web designer or developer, and the person who approves claims | all of: product; any of: interview, survey, review, support | No proof material, so the page has no testimonials or numbers it may publish | first |
| `email-sequence` | Email sequence | Whoever builds it in the email tool | all of: product | No customer voice, or no performance export showing where people stop | first |
| `battle-card` | Battle card for one competitor, with objection answers | Sales team | all of: competitor, product | Competitor facts older than 90 days, or no buyer voice from calls, reviews or win-loss notes | first |
| `content-plan` | Content plan and editorial calendar | Writers, freelancers, content lead | any of: search, interview, survey, support | No search export, so demand is unknown; no list of existing content | first |
| `ad-set` | Ad copy set with creative brief, per platform | Paid specialist and designer | all of: product | No customer voice or no results from earlier ads | converted |
| `paid-media-plan` | Paid media plan and budget | Paid specialist, budget owner | all of: plan | No earlier account data: expected cost per result is then left open, not estimated | converted |
| `comparison-page` | Comparison or alternatives page | Web team and claims reviewer | all of: competitor, product | Competitor facts older than 90 days or no search export | converted |
| `ab-test-plan` | A/B test plan | Developer or testing-tool owner, later the analyst who reads it out | any of: performance | No baseline rate or no traffic number: sample size and duration cannot be computed | converted |
| `social-plan` | Social plan with the first ten posts | Social media manager | any of: product, own, interview, review | No results from earlier posts | converted |
| `outbound-sequence` | Outbound email sequence | Sales development or founder | all of: product | No customer voice, or no definition of who to contact | converted |
| `retention-plan` | Retention plan with cancellation flow | Product and lifecycle owner | any of: support, survey, performance | Cancellation reasons without counts, or counts without reasons | converted |
| `programmatic-page-spec` | Specification for template-driven pages | Developer | any of: search | No dataset that gives each page something unique | converted |
| `lead-magnet-brief` | Lead magnet brief | Writer or designer | any of: interview, survey, support, search | One source kind only | converted |
| `free-tool-brief` | Free tool brief | Developer or product owner | any of: search, support, interview | No search export showing that people look for it | converted |
| `community-plan` | Community plan | Community manager | nothing | Never; without customer material it is marked as planning | converted |
| `listing-pack` | Directory listing pack | Whoever submits the listings | all of: product | No reviews or proof to show | converted |
| `referral-program-spec` | Referral programme specification | Product and finance | any of: performance, plan | No margin or acquisition cost, so the reward cannot be checked | converted |
| `tracking-plan` | Tracking plan | Developer | nothing | Never; it is written before data exists | converted |
| `lead-handoff-agreement` | Funnel definitions and lead handoff agreement | Heads of marketing and sales | any of: performance, plan | No CRM export: stage rates are then left open instead of filled with benchmarks | converted |
| `campaign-ideas` | Ranked campaign ideas | The marketer's own team | nothing | Never; it is marked as planning | converted |
| `case-study` | Customer case study | Sales, website, and the customer who must approve it | any of: interview, proof | No before-and-after number from the customer, or no permission on file | later |

**Different from research**

- The output is published, not only read inside a team. Copy cannot carry [F012] in the text. A copy artefact therefore has two parts: 'Copy', clean and ready to paste, and 'Proof', a table tying every claim, number and quotation in the copy to a finding.
- A true quote is not a publishable quote. Each quote needs a use status: internal by default, publishable only with recorded permission. Internal quotes may shape the wording but never appear as testimonials. Inventing one is a legal problem as well as a quality problem: the US rule on fake reviews and testimonials (16 CFR 465) covers AI-generated ones.
- Customer voice and product truth are different authorities. A customer hoping for a feature proves demand, not that the product has it. Claims about the product cite product or proof findings; claims about people cite voice findings.
- The evidence unit differs: a phrase worth reusing, a product fact, a competitor fact with a capture date, or a number with its period and attribution rule. Tags are trigger, alternative, outcome, objection and phrase, not behaviour.
- Several of the same artefact are normal: five landing pages, one battle card per rival. research-create keeps one file per slug and moves the old one to previous/, which would bury the first landing page under the second. Files need a name part, <slug>--<name>.md.
- Evidence expires. Competitor prices and features go stale, and performance has a new period each month. A new month is a new source and does not supersede the old one, because the report compares the two.
- Platform-reported conversions are never added up across Google, Meta and analytics, since several can claim the same sale. They stand side by side, with orders or CRM as the total when that export exists.
- Counts are usually of reviews, tickets or answers, rarely of participants. The '4 of 7 participants' rule applies only to interviews.
- One project is one product, not one study. Customer voice and product facts outlive a campaign, so the campaign belongs in the artefact's name and the evidence keeps growing.
- No invented forecasts. Existing skills ask for 'estimated conversion lift', 'expected viral coefficient', 'search volume estimates' and 'expected CPA range'. Templates drop these unless an export or the user's own account data gives the figure.

**What the script can check**

- Every quotation is word for word in its source (as in the pilot).
- Every number and quotation in the Copy part also has a row in the Proof part, and that row cites a finding of the kind product, proof or performance.
- A quotation in publishable text cites a finding whose use status is publishable; otherwise it is an error.
- Ranking and absolute words in copy (first, only, best, leading, guaranteed, 100%) without a Proof row are reported for a human to judge.
- Field lengths in ad and listing tables, for example Google responsive search ads at 30 characters per headline and 90 per description, with double-width characters counted as 2.
- Recomputed ratios: click rate, conversion rate, cost per result and return on ad spend equal their parts; budget lines sum to the total and the shares to 100%.
- Compared periods have the same length, currency and time zone; a total that sums conversions from more than one platform is an error.
- Competitor findings have a capture date; older than 90 days is reported as out of date.
- Sample size and duration of an A/B test plan recomputed from the baseline, the smallest effect worth finding and the traffic.
- Placeholders left in emails or pages ({{name}}, [X], lorem ipsum); each email has a subject, one call to action and an unsubscribe line.
- JSON-LD from marketing-schema-markup parses, and the names and prices in it stand on the page.
- No email address, phone number or contact row from CRM or list exports outside private/.

**Risks**

- Hiding depends on the conductor following a user-only member by reading its SKILL.md. Its text allows that, but Claude Code refuses to start such a skill through the Skill tool. Test this on one skill before hiding 28.
- The listing saving is proven only for Claude Code. Other agents may still list hidden skills.
- Well-written copy hides weak evidence better than a research report does. The Proof table must appear in the reply, not only in the file.
- The script finds numbers, quotations and trigger words, not every implied claim. A person must still approve claims before publishing, especially for health, finance and environmental claims.
- Reviews copied from public sites belong to their authors and the site. Use them for wording patterns, not as testimonials.
- CRM and list exports are full of personal data. Compute counts by script and never copy rows.
- PowerPoint, HTML and PDF are ordinary formats here. evidence.py refuses .pptx and leaves .html and .pdf unchecked. Add .pptx and .html, both possible with the standard library, before this ships; PDF quotes stay 'not checked'.
- evidence.py and packages/pack-tools/src/artefacts.ts have the research folder, source kinds, groups and template path fixed in code. They must take the domain as a setting first.
- The menu will hold about 26 entries. Show Ready and Thin first and collapse 'Not yet', or it becomes the long list the owner wants to get rid of.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `marketing-customer-research` | reads evidence | Member of phase 0 here and in launch-product and rebrand. Named by sales-icp, sales-discovery, support-journey-map, research-discover and the personas template. With evidence it writes from it; without, it keeps today's desk research and marks it as such. |
| `marketing-competitor-profiling` | reads evidence | Phase 0 member. Web research is right here because rivals are public. It should also read saved competitor files and record capture dates. |
| `marketing-product-marketing-context` | reads evidence | The step everything else reads. It uses the messaging-framework template as its source, so the text exists once. |
| `marketing-pricing-strategy` | reads evidence | A decision with large consequences, not a document to pick from a menu. Phase 0 member, named by sales-proposal. Should use the user's price list and survey answers instead of only rivals' pages. |
| `marketing-launch-strategy` | reads evidence | The only skill in the go-to-market phase of launch-product and the rollout phase of rebrand, writing 01-reach.md. |
| `marketing-page-cro` | keep | Works on a page. Becomes the single conversion review for any surface, with one reference file per surface, and drops 'estimated conversion lift per change'. |
| `marketing-form-cro` | merge | Same method as marketing-page-cro on a smaller surface. Becomes its form reference. |
| `marketing-signup-flow-cro` | merge | Same method on a flow. Its description already sends people to three neighbours, a sign the split is too fine. |
| `marketing-onboarding-cro` | merge | Same review on the first-run experience. Becomes the onboarding reference of marketing-page-cro. |
| `marketing-paywall-upgrade-cro` | merge | Same review on the upgrade moment. Becomes the paywall reference. |
| `marketing-popup-cro` | merge | Same review on an overlay, plus a short copy pattern. Becomes the popup reference. |
| `marketing-marketing-psychology` | merge | A way of thinking, not something handed over. Its principles and dark-pattern guardrails become a reference for marketing-page-cro and the copy templates. |
| `marketing-seo-audit` | keep | Inspects a site. Should take Search Console and crawler exports as fact instead of estimating search volume from web search. Its checklist still names Google's Mobile-Friendly Test, which I believe is retired; check it. |
| `marketing-ai-seo` | merge | Largely the same site work as marketing-seo-audit, plus a visibility check. That check asks the agent to test AI tools it usually cannot reach; it should use answers the user pastes in. |
| `marketing-schema-markup` | keep | Produces code for a page, a different job from an artefact. Its description promises FAQ snippets, and Google reportedly ended FAQ rich results in May 2026, so the text needs correcting. |
| `marketing-copy-editing` | keep | Works on the user's own draft, needs no evidence and is the quickest useful thing here. Named by coaching-copy. |
| `marketing-copywriting` | becomes template | Becomes landing-page-copy; its email and ad cases go to email-sequence and ad-set. |
| `marketing-email-sequence` | becomes template | A document handed to whoever builds it in the email tool. |
| `marketing-content-strategy` | becomes template | Becomes content-plan, based on search and customer findings. |
| `marketing-sales-enablement` | becomes template | Becomes battle-card, including the objection answers that sales-objection looks for. |
| `marketing-ad-creative` | becomes template | Becomes ad-set; the length limits move to the script. |
| `marketing-paid-ads` | becomes template | Becomes paid-media-plan; the shared campaign plan becomes campaign-brief. |
| `marketing-competitor-alternatives` | becomes template | Becomes comparison-page. It is a page to publish rather than strategy, although it sits in phase 0 today. |
| `marketing-ab-test-setup` | becomes template | Becomes ab-test-plan. analytics-experiment-readout reads its section of 03-convert.md, so that section must stay. |
| `marketing-social-content` | becomes template | Becomes social-plan. |
| `marketing-cold-email` | becomes template | Becomes outbound-sequence. Named by sales-follow-up. |
| `marketing-churn-prevention` | becomes template | Becomes retention-plan, from the user's own cancellation reasons instead of web searches for common ones. Named by support-health-review. |
| `marketing-site-architecture` | becomes template | Hidden when research ships its `sitemap` template (project 16). |
| `marketing-programmatic-seo` | becomes template | Becomes programmatic-page-spec; rarely needed, so it should not take up listing space. |
| `marketing-lead-magnets` | becomes template | Becomes lead-magnet-brief. |
| `marketing-free-tool-strategy` | becomes template | Becomes free-tool-brief. |
| `marketing-community-marketing` | becomes template | Becomes community-plan. |
| `marketing-directory-submissions` | becomes template | Becomes listing-pack. |
| `marketing-referral-program` | becomes template | Becomes referral-program-spec, without the 'expected viral coefficient'. |
| `marketing-analytics-tracking` | becomes template | Becomes tracking-plan. Named by analytics-data-audit, which looks for a tracking plan in the marketing folder. |
| `marketing-revops` | becomes template | Becomes lead-handoff-agreement. Named by sales-pipeline-review and analytics-dashboards. |
| `marketing-marketing-ideas` | becomes template | Becomes campaign-ideas: a list that needs no evidence. |

</details>

## branding

**Way of working:** Fixed order, own files cited. **Commands:** none; `/branding-discover` reads files.

**Who and when:** A brand strategist, a designer who also does strategy, or a founder about to rebrand. They hold recorded talks with the founders and staff, some customer interviews or a survey, the old brand book as a PDF, logo files, the website, a pitch deck and screenshots of rivals. They reach for this at the start of a brand project, when that pile has to become a view the client accepts. They return at each approval, and later when somebody asks whether a page is on-brand.

**Why this way:** Order is real here. Nobody can judge a colour or a tagline before the positioning is agreed, and each step is approved by a person before the next starts. Letting people pick 'visual identity' from a menu would remove the most valuable part of the process. The five phases and the gates stay. What is missing is the front end: branding-discover asks six questions, mentions an assets folder and searches the web, but never reads the interviews, the old brand book or the survey. So discovery should take the user's files and produce numbered evidence, and later phases should cite it.

Two parts differ. branding-audit works on the artefact itself and should count what it can measure instead of only grading. The visual phase cannot be done by text alone: in practice the strategist hands a designer a creative brief, so that document belongs there.

No collect or create command is needed. Six skills with clear names are already few commands.

| Material | Covers | Formats |
| --- | --- | --- |
| `stakeholder` | Founder, leadership and staff interviews, workshop notes: what the organisation believes about itself | txt, md, vtt, srt, docx |
| `customer` | Customer interviews, surveys, reviews and brand-tracking results: what people outside believe | txt, md, docx, csv, xlsx, pdf |
| `identity` | The brand's current rules and assets: brand book, logo files, font names, colour tokens | pdf, pptx, svg, png, css, json |
| `touchpoint` | Samples of the brand in use: web pages, ads, packaging, emails, decks, signs, social profiles | html, png, jpg, pdf, pptx, md, or a URL the agent reads |
| `competitor` | How rivals look and sound: screenshots, pages, taglines, with a capture date | png, html, pdf, md, URL |
| `strategy` | Business plan, portfolio, reasons for the rebrand, legal limits on names and marks | docx, pptx, xlsx, pdf, md |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `01-discover` | Brand discovery report | The client's leadership, to agree on the problem before any strategy | any of: stakeholder, customer, identity, touchpoint | Only stakeholder material, so nobody outside has been heard; or fewer than three touchpoints | first |
| `02-strategy` | Brand platform | The decision-makers who sign it off, then everyone who creates for the brand | 01-discover.md; any of: stakeholder, customer | The discovery report rests on web research alone | first |
| `03-verbal` | Verbal identity: voice, tone, message pillars, tagline options | Writers, support, marketing | 01-discover.md and 02-strategy.md; any of: touchpoint, customer | No sample of current copy, so the before-and-after examples are invented situations | first |
| `creative-brief` | Creative brief for the visual identity | The designer or agency that draws the logo and system | 02-strategy.md and 03-verbal.md; any of: identity, competitor | No competitor visuals, or no list of what must be kept | first |
| `04-visual` | Visual identity specification | Designers and front-end developers | 02-strategy.md and 03-verbal.md; identity when a brand already exists | No logo or font files yet: then it is a proposal, and the creative brief is the useful output | first |
| `05-guidelines` | Brand guidelines | Everyone who uses the brand, including outside agencies | 04-visual.md, plus the earlier phase files | Assets named in it are missing from the assets folder | first |
| `audit-report` | Brand compliance audit of a page, file or campaign | The owner of the material, with a list of fixes | 05-guidelines.md and the thing to audit | Only a screenshot: colours and type are then read from an image, not measured | first |
| `touchpoint-inventory` | Touchpoint inventory and rollout list | The rebrand's project lead: what changes, who owns it, by when | any of: touchpoint, identity | Built only from what is on the public website | later |
| `naming-shortlist` | Naming brief and shortlist | Decision-makers, then a trademark lawyer | 02-strategy.md | No list of rival names, or markets and languages not stated | later |
| `brand-sheet` | One-page brand sheet | Freelancers, new staff and other AI tools | 05-guidelines.md | Never, once the guidelines are approved | later |

**Different from research**

- Order and approval are the point. Four of the seven first-wave documents are gated decisions, and a menu would invite skipping them.
- Strategy is a choice, not a finding. Purpose, vision and personality cannot be proven by quotes. The script needs a third mark beside a citation and '(assumption)': '(decision: who, date)', with the findings it rests on.
- The method is comparing three views: what the organisation says about itself, what people outside say, and what the touchpoints show. The gap between them is the main result, so each finding is marked as claimed, perceived or observed.
- Much of the evidence is visual. The unit is often 'this logo version on this page', with the file and the place, not a quote. A script can check values in SVG, CSS and HTML; it cannot check a screenshot.
- Confidentiality runs inwards. In a company of twelve, 'P03, head of sales' is a name. Stakeholder quotes carry no role or team unless the person agreed, and the client who reads the report is often their boss.
- Small samples are normal and right. Eight stakeholder talks can be all of leadership, so thresholds are about which views were heard, not a number of participants.
- An approved phase does not go out of date by itself when evidence changes. The person is told which decisions cite replaced findings and decides whether to reopen them.
- Rivals' marks and copy are evidence to differ from, never material to reuse.

**What the script can check**

- WCAG contrast ratio for every text and background pair in 04-visual.md, recomputed from the hex values.
- Hex and RGB values for the same colour agree.
- Colours and font families used in given CSS, SVG and HTML files compared with the declared palette and typefaces: a list of strays with file, line and count.
- Every asset path named in 05-guidelines.md exists, and every file in assets/ is listed.
- Values in 05-guidelines.md (colours, type scale, tagline) equal those in 04-visual.md and 03-verbal.md, so compiling changed nothing.
- Words listed under 'avoid' in 03-verbal.md found in audited text, with line numbers.
- Stakeholder and customer quotes are word for word in their source, and no name from the private list appears outside it.
- Each statement in 02-strategy.md has a finding, '(assumption)' or a decision mark.
- The audit's total equals the sum of its facets, and the percentage and rating follow from it.

**Risks**

- Brand books and decks are usually PDF or PowerPoint. evidence.py refuses .pptx and cannot check PDF text, so without .pptx support much of the pile is 'not checked'.
- evidence.py treats every uncited line as an error unless marked as an assumption. Applied unchanged, it would push the skill to label a founder's vision an assumption or to attach a loose quote to it.
- Colours read from a screenshot are approximate. They must be marked 'read from image' and never copied into a palette as fact.
- A naming shortlist can look like clearance. It must say that no trademark search was done and that a lawyer decides.
- branding-discover becomes the longest skill in the domain. Keep the evidence format in a shared reference file rather than in its text.
- A model can write a convincing brand platform from almost nothing. The opening 'Rests on' line matters most here.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `branding-discover` | reads evidence | The natural place to take in files. It is phase 1 here, phase 5 of launch-product and phase 3 of rebrand, so a separate collect command would only add a step. |
| `branding-strategy` | reads evidence | Must show which findings a position rests on and which parts are the owner's choice. |
| `branding-verbal` | reads evidence | Voice examples should rewrite the brand's real sentences, found in the touchpoint material, instead of made-up ones. |
| `branding-visual` | reads evidence | Should read values from the user's own CSS, SVG and brand book. When nothing exists, the creative brief for a designer is more honest than a palette picked by a model. |
| `branding-guidelines` | keep | Compiles approved work and needs no new evidence. It gains only the consistency check. |
| `branding-audit` | keep | Works on a finished thing against rules, needs no gate and is used by launch-product, rebrand and compliance-audit. Improve it with measured deviations. Its scale also needs fixing: six facets scored 1 to 5 can never fall below 20%, and the prism guide calls the total an average. |

</details>

## legal

**Way of working:** Works on the thing itself. **Commands:** `/legal-review`, `/legal-draft`.

**Who and when:** Usually not a lawyer: a founder, operations lead or salesperson at a small company, or a lone in-house counsel. There are three moments. (1) The other side's contract or DPA has arrived and must be answered this week. (2) A customer, partner or launch needs a document sent out: an NDA, DPA, privacy notice or terms. (3) There is a folder of signed contracts and nobody knows what renews when. In all three they already have the file. They do not want a 'Legal Lifecycle' started with an assessment.

**Why this way:** In legal work the material is the document. It has its own citation system (clause numbers), so turning it into numbered findings adds nothing: cite `[S01 cl. 12.3]` directly. Two jobs dominate. The first is reading a document against a position and saying what to change. The second is drafting a document from facts and a house template. The contract portfolio is a small living record on top: the register is refreshed when contracts are added. Today all 13 drafting and review skills, plus the comply and govern skills, refuse to start until `00-assess.md` exists, so a user must write a risk assessment before getting an NDA. Drafts are also appended as sections of one `01-draft.md`, so the NDA, the privacy policy and the terms sit in one file nobody can send. The conductor by default runs every member of a phase, so 'Draft' produces an employment agreement and a cookie policy whether wanted or not. The fix is two ungated commands with templates, one file per deliverable. The gated workflow stays for people building a whole legal function.

| Material | Covers | Formats |
| --- | --- | --- |
| `contract` | agreements received, drafted or signed, with annexes, order forms, amendments and SOWs; also DPAs, NDAs and terms already in force | .docx, .pdf (often scanned or signed), .md, .txt |
| `version` | an earlier or later round of the same agreement, used to see what the other side changed | .docx (with or without tracked changes), .pdf |
| `position` | the company's negotiation playbook, clause library, approval limits, insurance limits, and notes on what the deal needs commercially | .docx, .md, .xlsx, `.singularskills/legal/<project>/clause-library.md` |
| `house` | the company's own template for the document type, or the last one it signed | .docx, .md |
| `processing` | what the product really does with personal data: data inventory or ROPA, vendor and sub-processor list, cookie scan, database schema, retention settings | .xlsx, .csv, .md, .json, code files |
| `facts` | company and deal facts: registered names and numbers, addresses, signatories, price, term, product description, governing law | company register extract, order form, email, .md |
| `law` | statute, regulator guidance or counsel's written advice, cited with URL and date read | .pdf, .html, `legal-research.md`, links the agent opens |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `contract-issues-list` | Contract issues list | The person who decides on the deal, then outside counsel or the counterparty's lawyer | any of: contract | No position material: the list then compares with general market practice and says so. Also thin when an annex the contract refers to is missing. | first |
| `signing-memo` | Sign, negotiate or walk away: one page | The signatory | any of: contract | No facts about contract value or what the business needs, so the risk cannot be weighed | first |
| `redline-proposal` | Proposed changes and cover note | The counterparty: clause, their text, our text, one-line reason; internal fallbacks in a separate file that is never sent | any of: contract | No position material: proposed wording is ours, not an approved company position | first |
| `contract-comparison` | What changed between two versions | The negotiator, before the next call | all of: contract, version | One version is a PDF, so the comparison rests on extracted text | first |
| `contract-register` | Contract register with notice dates | Finance, operations and contract owners; refreshed when contracts are added | any of: contract | Fewer than 3 contracts, or start dates and amendments missing so notice dates cannot be computed | first |
| `nda` | Non-disclosure agreement | The other party, for signature | nothing (facts and house improve it) | Party names, governing law or purpose are unknown: they stay as visible blanks | first |
| `data-processing-agreement` | Data processing agreement with annexes | The customer's or vendor's privacy contact, for signature | all of: processing | No sub-processor list or no security measures, so the annexes are blank | first |
| `privacy-notice` | Privacy notice | The web team, for publication; counsel for sign-off | all of: processing | Retention periods or recipients are not in the material | first |
| `terms-of-service` | Terms of service | The web or product team, for publication | any of: facts, house | Consumer or business audience, or target countries, are unknown | converted |
| `cookie-policy` | Cookie policy and banner specification | The web team | all of: processing (a cookie scan) | The cookie list comes from memory or code reading, not from a scan of the live site | converted |
| `records-of-processing` | Article 30 records of processing | The supervisory authority on request, enterprise customers, the auditor | all of: processing | Only some systems are covered | converted |
| `dpia` | Data protection impact assessment | The DPO or management, who accept the risk | all of: processing | No views from the DPO or the people affected are on file | converted |
| `negotiation-playbook` | Negotiation playbook | Sales and procurement: position, fallback, limit, approver per clause | any of: contract, position | Built from fewer than 5 signed contracts of the same type | converted |
| `negotiation-brief` | Negotiation brief | The person on the call; internal only | all of: contract | No facts about alternatives to the deal | converted |
| `obligations-summary` | What we promised, in plain words | The delivery, support and finance teams after signing | any of: contract | The contract refers to policies or SLAs that are not in the folder | later |
| `ip-ownership-note` | Who owns what: IP terms | The founder, investor due diligence, or counsel | any of: contract | Employment and contractor agreements are missing | converted |
| `saas-agreement` | SaaS customer agreement | Business customers, for signature | any of: facts, house | Pricing or service levels are not decided | converted |
| `vendor-agreement` | Vendor or supplier agreement | The supplier, for signature | any of: facts, house | No statement of work | converted |
| `employment-agreement` | Employment or contractor agreement | The new hire | any of: facts, house | The country, or any collective agreement that applies, is unknown | converted |
| `regulatory-check` | One document checked against a law | The document's owner | all of: contract, law | The law text was summarised from commentary, not read at the source | converted |
| `open-source-policy` | Open-source policy | The engineering team | nothing (a licence scan or lockfile improves it) | No licence scan, so existing breaches are unknown | converted |
| `counsel-brief` | Instructions to outside counsel | A lawyer: the question, facts, documents with clause references, what is already known, deadline | any of: contract, facts, processing | The question is not a single decision | later |

**Different from research**

- Evidence unit: a clause in a named version of a document, cited by its own number `[S01 cl. 12.3]`. No finding numbers are needed.
- Absence is a finding. 'There is no liability cap' has no quote, so it needs its own form: the whole document was read, these words were searched, none found, and these annexes were not supplied.
- The template menu depends on one document and the user's side (buyer or seller, controller or processor). Ask which side first; every judgement flips with it.
- Drafts are not claims with citations. A contract sent to a counterparty must be clean text. Sources and blanks go in a separate drafting note, and an unknown fact stays a visible blank, never a plausible guess.
- Two audiences with opposite interests: fallbacks and walk-away points must never appear in the file that goes to the counterparty. One file per audience.
- Names stay. Parties, signatories and addresses are the point of the document, so research's names-out rule must not be copied. The confidential thing is the deal itself.
- Privilege: in United States v. Heppner (S.D.N.Y., February 2026) material a client made with a public AI tool on his own was held not privileged. Collect should say so in one line when the matter is a dispute, and point to counsel before reading.
- Authority: law has jurisdiction and a date. A statement of law needs a source URL and the date it was read; without one it is marked unverified.
- Dates are arithmetic: the last day to give notice is computed from term, renewal and notice period by a script, never estimated.

**What the script can check**

- Every quoted passage is in the document and inside the clause it is cited to
- Every cited clause number exists; cross-references inside the contract point to clauses that exist
- Defined terms: used but not defined, defined but never used, defined twice
- Difference between two versions clause by clause, including changes not shown as tracked changes
- Notice and expiry dates from start date, term, renewal period and notice period; the register's dates agree
- A draft holds no unfilled blank that the drafting note does not list, and party names are the same throughout
- Every vendor in the supplied processor list appears in the DPA annex and the privacy notice, and no others do
- The file for the counterparty contains no text from the internal fallback column
- A DPA has a passage for each item of GDPR Article 28(3)(a) to (h) (presence only, not quality)

**Risks**

- Signed contracts are mostly PDFs, and evidence.py hands PDFs to the agent's reader and reports their quotes `not checked`. Without a saved text copy the main check does nothing for the main material. Save the extracted text in the ignored evidence folder and say the check is against that copy.
- evidence.py reads only paragraph text from .docx. Automatic clause numbers, comments, footnotes and headers are lost, so `cl. 12.3` cannot be matched. Clause numbering and tracked changes need new code before anything else.
- A missing annex or amendment makes a correct reading wrong. The reply must list every document the contract refers to that was not supplied.
- Law written into skills goes stale: both CCPA skills say $25 million. It has been $26,625,000 since 2025 and becomes $28,488,750 on 1 January 2027. Templates should state a rule with its source and date, not a bare number.
- The defaults lean on US law (401k, at-will, W-2). A Swedish or EU user gets a wrong employment agreement that reads well.
- A polished document without counsel's review looks finished. Keep the notice short, and name the specific clauses a lawyer should read instead of a general disclaimer.
- An NDA may forbid giving the document to a third party. One line before reading should say the text goes to the AI model in use.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `legal-accessibility-compliance` | merge | Same ground as compliance-ada-wcag and compliance-eaa-en301549; becomes an accessibility framework file with a market table behind /compliance-assess |
| `legal-ccpa-compliance` | merge | Near-duplicate of compliance-ccpa. Its notice and contract requirements move into the privacy-notice and DPA templates. Its $25 million threshold is out of date |
| `legal-clause-analysis` | becomes template | One clause in depth is a zoomed-in row of the issues list; /legal-review accepts a pasted clause |
| `legal-clause-library` | becomes template | Positions and fallbacks per clause, better built from the user's own signed contracts; becomes the negotiation playbook |
| `legal-compliance-monitor` | merge | Overlaps compliance-continuous-monitoring; owners, escalation and calendar belong in the compliance program |
| `legal-compliance-review` | becomes template | A document checked against a law is one output of /legal-review |
| `legal-contract-review` | becomes template | The core of /legal-review; sales-proposal and sales-close-plan link to it by name, so the name must keep working |
| `legal-contract-tracker` | becomes template | Today it writes an empty register with sample rows; with the contracts as input it writes the real one |
| `legal-cookie-consent` | becomes template | The banner specification rests on the same cookie scan as the cookie policy |
| `legal-cookie-policy` | becomes template | A document from facts; named in compliance-audit phase 5 |
| `legal-data-processing-agreement` | becomes template | A document from facts, with annexes that must match the vendor list |
| `legal-decision-memo` | keep | Appends to a decision log; small, not made from a file |
| `legal-employment-agreement` | becomes template | A document from facts and house template |
| `legal-gdpr-compliance` | becomes template | The hand-over documents buried in it are the records of processing and the DPIA. The assessment part duplicates compliance-gdpr. Named in compliance-audit phase 2 |
| `legal-incident-response-plan` | merge | The plan is security's `incident-response-plan`. The notification duties move to `compliance-breach-notification`. Hidden when security's template ships. |
| `legal-ip-review` | becomes template | One reading of the same contract |
| `legal-jurisdiction-analysis` | keep | First-phase question answered by research and interview, not by files |
| `legal-legal-audit` | reads evidence | Should read the actual folder instead of a described list. First member of compliance-audit and has an eval case, so name and artifact stay |
| `legal-legal-glossary` | keep | Cheap reference; no workflow uses it, so it can be made user-only to free listing space |
| `legal-legal-playbook` | reads evidence | Covers all legal scenarios, not only contracts; should take approval rules from the company's own documents |
| `legal-legal-research` | keep | Answers a question from outside sources; its result is `law` material for the two commands |
| `legal-nda` | becomes template | A document from facts; the clearest case for removing the assessment gate |
| `legal-negotiation-prep` | becomes template | Splits into the proposal that is sent and the brief that is not; sales-close-plan links to it |
| `legal-open-source-policy` | becomes template | A document, better with a licence scan |
| `legal-privacy-policy` | becomes template | A document from processing facts; named in compliance-audit phase 3 |
| `legal-red-flag-detection` | becomes template | The one-page verdict of the same reading as contract-review |
| `legal-regulatory-map` | merge | Same question as compliance-regulatory-landscape; the two descriptions need cross-notes to stay apart |
| `legal-regulatory-updates` | merge | Same question as compliance-regulatory-watch, with a dated plan at the end |
| `legal-risk-assessment` | reads evidence | Stays as the first phase; should cite reviewed contracts and the register when they exist |
| `legal-saas-agreement` | becomes template | A document from facts and house template |
| `legal-soc2-prep` | merge | Same work as compliance-soc2, evidence-plan and policy-gaps in the wrong domain |
| `legal-stakeholder-needs` | keep | Planning a legal function; made from interviews, rare, harmless |
| `legal-terms-of-service` | becomes template | A document from facts; named in compliance-audit phase 4 |
| `legal-training-plan` | keep | Planning, not file work |
| `legal-vendor-agreement` | becomes template | A document from facts and house template |

</details>

## compliance

**Way of working:** Fixed order, own files cited. **Commands:** `/compliance-collect`, `/compliance-assess`, `/compliance-create`.

**Who and when:** The security or compliance lead, often the CTO, of a 20 to 200 person company. A customer has asked for SOC 2 or ISO 27001, or a law such as GDPR, NIS2 or DORA now applies. They have a folder of policies, screenshots, exports and last year's report. They reach for this when an audit date is set, when the auditor's request list arrives, when a customer's 300-question spreadsheet lands with a Friday deadline, and each quarter when management asks where things stand.

**Why this way:** Scope, assess, remediate, certify and monitor depend on each other: a statement of applicability without a scope and risk assessment is worthless. The order and the gate on `00-scope.md` stay. What is missing is the user's own material. Today every assessment is written from conversation, yet fills in 'Compliant' and a percentage. A living record sits beside the order: the evidence register. Compliance evidence expires, covers a period and is collected again every quarter, so 'what is new, changed or stale since last time' is a daily question. The biggest fault is shape: 30 skills are the same assessment with a different list of controls. The conductor by default runs every member of a phase and counts the phase as written only when all 30 have written, so a small SaaS firm is taken through FedRAMP, LGPD and card network rules. The frameworks are data, not skills. One gated command with one file per framework fixes the listing, the workflow and the upkeep together. Questionnaires and status reports are chosen freely, so a create command fits them.

| Material | Covers | Formats |
| --- | --- | --- |
| `policy` | policies, procedures and standards with version, owner and approval date | .docx, .pdf, .md, wiki export |
| `record` | proof that a control ran: access reviews, change tickets, training completion, incident log, backup and restore tests, meeting minutes | .csv, .xlsx, .pdf, screenshots |
| `config` | system state at a point in time: identity provider, cloud, MFA, encryption, scan results, GRC tool export | .json, .csv, .yaml, infrastructure code, screenshots |
| `register` | risk, asset, vendor, processing-activity and AI-system registers | .xlsx, .csv, .md, artefacts under `.singularskills/legal/` and `.singularskills/security/` |
| `report` | earlier audit reports and exceptions, penetration tests, vendors' SOC reports and certificates | .pdf, .docx |
| `request` | the auditor's request list, a customer's questionnaire (SIG, CAIQ or own), a regulator's letter | .xlsx, .docx, .pdf |
| `standard` | the user's licensed copy of the standard or the official law text | .pdf, .xlsx, links the agent opens |
| `scope` | `00-scope.md`: systems, locations, people, data and frameworks in scope, and the audit period | .md |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `framework-assessment` | Assessment against one framework | The control owners and management; the external auditor or consultant as a starting point | all of: scope; any of: policy, record, config, register, report | Fewer than half the applicable controls have any evidence, or there are only policies and no records that they are followed | first |
| `evidence-request-list` | Evidence request list | Each control owner: what to deliver, for which period, in which form, by when | any of: scope, request | No audit period is set, so 'which period' is open | first |
| `audit-evidence-index` | Evidence index for the auditor | The external auditor | all of: request; any of: policy, record, config | Any requested item is missing, or a record covers only part of the period | first |
| `questionnaire-answers` | Answered security questionnaire | The customer's security team, after an internal check | all of: request; any of: policy, report, record, config | More than a quarter of the answers have no evidence behind them | first |
| `statement-of-applicability` | Statement of applicability | The ISO 27001 certification body | all of: scope, register; any of: policy, record, config | No risk treatment decisions, so the reasons for including controls cannot be cited | first |
| `gap-register` | Gap register across frameworks | The people who will close the gaps, and management | at least one finished framework assessment | Only one framework in scope has been assessed | first |
| `remediation-plan` | Remediation plan with owners and dates | Engineering, HR and IT leads; the auditor as a plan of action | a gap register | No owner has confirmed dates, or controls must run 3 months or more before the audit and there is no time left | first |
| `compliance-status-report` | Status report: what changed since last time | Management or the board | at least one finished framework assessment | First report, so there is nothing to compare with | first |
| `audit-readiness-memo` | Are we ready for the audit? | The person who books or postpones the auditor | all of: scope, record; a finished framework assessment | Controls have not run for the whole observation period. For ISO 27001 the answer is "not ready" without an internal audit and a management review | converted |
| `policy-gap-list` | Policies missing or out of date | Policy owners | all of: scope, policy | Approval dates cannot be found in the documents | converted |
| `control-crosswalk` | One control, several frameworks | The compliance team and a second auditor | all of: scope | The mappings come from the model, not from a published mapping | converted |
| `certification-calendar` | Certificates, audits and renewals, next 12 months | Management and control owners | any of: report, scope | Certificate dates are stated, not read from the certificate | converted |
| `vendor-review-file` | Review file for one vendor | Procurement, the vendor's owner and the auditor | any of: report, request, register | The vendor's SOC report is older than 12 months without a bridge letter | converted |
| `auditor-rfp` | Request for proposal to audit firms | Audit firms | all of: scope | Audit window or systems in scope are undecided | converted |
| `management-response` | Response to audit findings | The auditor or certification body: root cause, correction, date | all of: report | No record that the correction was made | later |
| `internal-audit-report` | Internal audit report | The certification body and management; required by ISO 27001 clause 9.2 | all of: scope, policy, record | The person signing it also runs the controls | converted |
| `management-review` | Management review pack and minutes | Management, then the certification body; required by ISO 27001 clause 9.3 | all of: scope; any of: record, register, report | No decisions were recorded | converted |
| `soc2-system-description` | SOC 2 system description draft | The SOC 2 auditor; management owns this section of the report | all of: scope; any of: policy, config, register | Subservice organisations or customer-side controls are not listed | later |

**Different from research**

- Evidence unit: a dated record or document that shows a control, with the period it covers, who produced it and from which system. A quote is only one kind; most evidence is a file, a row count or a setting.
- Time: evidence expires. The register has `collected`, `covers from`, `covers to` and `valid until`, and a re-run reports new, changed, stale and missing. Research evidence never goes stale.
- Order and authority: the scope gate stays. Only an auditor, certification body or authority can conclude. The skill writes 'evidence supports', 'gap' or 'not shown', never 'certified' or 'compliant' on its own word.
- A control has three states research does not need: written down, running, and proven over the period. A policy proves the first only. Without evidence the status is 'not shown', which does not count towards a score.
- Coverage is complete, not selective: every applicable control must have a row, including the empty ones and the excluded ones with a reason.
- Exact arithmetic: scores, completeness percentages and ageing come from status rows by one stated formula computed by script. Today the skills each write their own formula in prose.
- Samples: the auditor picks the sample. The skill gives the full population with a row count and how it was exported, so completeness can be checked. It never picks examples that look good.
- Material that must not be read at all: suspicious activity reports (US law forbids disclosing them), patient records, card numbers, passwords and keys. Collect refuses them and asks for a redacted export.
- Standards are copyrighted. Framework files hold control numbers and our own short wording, never ISO or AICPA text; the user's licensed copy can be a source.
- Employee names in access reviews are needed as evidence and stay in the ignored folder; artefacts name roles, except the auditor's index, which may name files that hold them.

**What the script can check**

- Every applicable control of the framework file has exactly one row; exclusions have a reason; totals add up
- A control marked as shown cites at least one register item that exists, is not expired and has a readable file with the same checksum
- Record dates cover the whole audit period, with no gap longer than the control's stated frequency
- Score, evidence completeness and ageing recomputed from the rows with one formula; the number in the report agrees
- Every question in the questionnaire and every line in the auditor's request list has an answer or is marked open, in the original order
- Changes since the last run: new, changed, expired, missing; status changes per control since the last report
- The same gap id is not listed twice, and every gap points back to an assessment row
- Likely secrets, card numbers (with checksum test) and national identity numbers are not in anything written
- Framework file: `checked` date older than 12 months is reported as a warning in the artefact
- Population exports: stated row count equals counted rows

**Risks**

- Wrong law presented with confidence is the worst failure, and it is already here. The EU AI Act skill gives August 2026 and August 2027 for high-risk systems, but Regulation (EU) 2026/1744 moved them to 2 December 2027 and 2 August 2028. The CCPA threshold, the CCM domains and the ISO 27701 edition are also wrong or old. Fix these four now, before any redesign, and give every framework file a source and a `checked` date.
- 30 framework files are 30 things to maintain. Rewrite the first four properly, move the rest unchanged, and mark them with the date they were last checked.
- A percentage looks like assurance. Show it only with the share of controls that have evidence beside it, and never in customer-facing text.
- A tidy evidence index can hide that a screenshot does not show what is claimed. The script proves the file and date, not the meaning.
- The model maps controls between frameworks from memory. Mark such mappings as proposed until compared with a published one.
- Penetration test reports and configuration exports are a map for an attacker. The evidence folder stays out of git, and artefacts describe the control, not the open weakness with its address.
- Companies with a GRC tool already have a register. Accept its export as input and do not try to replace it.
- Three new commands plus 30 aliases is more skills, not fewer, until the aliases are hidden or removed.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `compliance-ada-wcag` | becomes template | Framework file; accessibility-scope links to it |
| `compliance-audit-readiness` | becomes template | A memo computed mostly from the register |
| `compliance-auditor-selection` | becomes template | The hand-over is an RFP and a comparison |
| `compliance-bank-partnership` | becomes template | Framework file (partner bank requirements) |
| `compliance-breach-notification` | keep | Its own visible skill without a gate: who must be told, and by when. It cannot wait for a scope document while a 24- or 72-hour deadline runs. |
| `compliance-ccpa` | becomes template | Framework file; absorbs legal-ccpa-compliance; its revenue threshold is out of date |
| `compliance-certification-tracker` | becomes template | Same dates as renewal-calendar, one calendar |
| `compliance-compliance-priorities` | merge | Which first and when are one decision; joins the roadmap |
| `compliance-compliance-questionnaire` | becomes template | The strongest use of the register; no workflow depends on it |
| `compliance-compliance-reporting` | becomes template | One report per audience from the same rows |
| `compliance-compliance-roadmap` | keep | Scope-phase planning; absorbs priorities |
| `compliance-compliance-score` | merge | A calculation the script does inside assess and the status report |
| `compliance-continuous-monitoring` | keep | Designs the monitoring program and tooling; running collect each quarter carries it out |
| `compliance-control-framework` | keep | Choosing the primary framework comes before assessment |
| `compliance-control-mapping` | merge | A column of the gap register and a crosswalk |
| `compliance-cross-regulation-map` | becomes template | The control crosswalk; its ISO example A.9.1.1 is the 2013 numbering, while compliance-iso27001 uses the 2022 set |
| `compliance-csa-star` | becomes template | Framework file; it scores 16 CCM v4 domains with version 3 codes, while v4 has 17 |
| `compliance-dora` | becomes template | Framework file; PSD2 and MiFID II should be split out |
| `compliance-eaa-en301549` | becomes template | Framework file |
| `compliance-eu-ai-act` | becomes template | Framework file; its high-risk dates are out of date; ai-ship and ai-define link to it |
| `compliance-evidence-package` | becomes template | The auditor's index, built from the register |
| `compliance-evidence-plan` | becomes template | The request list per owner |
| `compliance-fedramp` | becomes template | Framework file; check StateRAMP naming and the current FedRAMP process when moving it |
| `compliance-financial-compliance` | becomes template | Framework files; FINRA, SOX and SEC are three; accounting-controls links to it |
| `compliance-gap-analysis` | becomes template | Reads all assessments, no new judgement of its own beyond scoring |
| `compliance-gdpr` | becomes template | Framework file, in the first four |
| `compliance-hipaa` | becomes template | Framework file |
| `compliance-hitrust` | becomes template | Framework file |
| `compliance-implementation-plan` | becomes template | The remediation plan |
| `compliance-intl-privacy` | becomes template | Three framework files: Canada, Singapore, Japan |
| `compliance-iso22301` | becomes template | Framework file |
| `compliance-iso27001` | becomes template | Framework file, in the first four; its statement of applicability becomes its own artefact |
| `compliance-iso27017` | becomes template | Framework file |
| `compliance-iso27018` | becomes template | Framework file |
| `compliance-iso27701` | becomes template | Framework file; it assesses the 2019 edition, which was replaced in October 2025 |
| `compliance-iso42001` | becomes template | Framework file; ai-ship links to it |
| `compliance-kyc-aml` | becomes template | Framework file; must refuse suspicious activity reports as input |
| `compliance-lgpd` | becomes template | Framework file |
| `compliance-nis2` | becomes template | Framework file; needs the national law of each member state |
| `compliance-nist-ai-rmf` | becomes template | Framework file; ai-ship links to it |
| `compliance-payment-network` | becomes template | Framework file |
| `compliance-pci-dss` | becomes template | Framework file |
| `compliance-policy-gaps` | becomes template | Reads the user's real policies instead of asking what exists; security-security-policy links to it |
| `compliance-regulation-research` | keep | A briefing from outside sources; also the way to refresh or add a framework file |
| `compliance-regulatory-landscape` | keep | The start of the program and of the gate; nearly every compliance skill tells the user to run it; has an eval case |
| `compliance-regulatory-watch` | reads evidence | Stays web-based, but should name which assessed controls and framework files a change touches; absorbs legal-regulatory-updates |
| `compliance-renewal-calendar` | becomes template | One calendar with certification-tracker, dates read from certificates |
| `compliance-soc2` | becomes template | Framework file, in the first four; absorbs legal-soc2-prep |
| `compliance-uk-gdpr` | becomes template | Framework file |
| `compliance-us-state-privacy` | becomes template | Framework file; the state list changes yearly |
| `compliance-vendor-tprm` | becomes template | Framework file for the program, plus a separate review file per vendor |

</details>

## security

**Way of working:** A record that is refreshed. **Commands:** `/security-collect`, `/security-inspect`, `/security-create`.

**Who and when:** The one or two people responsible for security in a company of roughly 20 to 500 people, or an application security engineer. They reach for it when the pentest report lands, when a customer's questionnaire is due on Friday, when quarterly leadership wants to know if things are better or worse, or when an auditor asks for the risk register or the access review.

**Why this way:** This is the domain where the research idea pays off most, with one change: findings live and die. The same vulnerability shows up in every weekly scan, gets fixed, comes back, or is accepted until a date. So the core is a register that is refreshed, and 'new, fixed, overdue, came back' is the most useful sentence in every report. On top of it sits a create command with templates, because the hand-overs are many and well known. A third part works on the thing itself: code, API, infrastructure files, containers and dependencies are inspected in place, and what is found goes into the same register. Today 39 skills cover this. They ask for almost none of the user's files, and most write one long section into a file shared by up to eight skills, which nobody can hand to a customer or an auditor. The six-phase NIST workflow is a useful map of coverage, but its order is not real: every later phase requires only 00-govern.md.

| Material | Covers | Formats |
| --- | --- | --- |
| `scan` | results from code, dependency, container, cloud and secret scanners | SARIF, .json, .csv, .xlsx |
| `pentest` | penetration test and bug bounty reports, retest letters | .pdf, .docx |
| `asset` | systems, cloud resources, devices, software bill of materials, SaaS list, and ops 01-inventory.md when it exists | .csv, .xlsx, CycloneDX or SPDX .json, .md |
| `access` | users, roles, second-factor status, last sign-in, service accounts, and a list of current staff | .csv, .xlsx from the identity provider and HR |
| `design` | architecture notes, data flows, diagrams, API specifications | .md, .pdf, images, OpenAPI .yaml or .json |
| `code` | the application, infrastructure files and Dockerfiles, read in place | repository at a commit |
| `policy` | existing policies, plans, standards, earlier audit reports, training records | .docx, .pdf, .md, .csv |
| `vendor` | supplier list, their SOC 2 or ISO documents, data agreements | .xlsx, .pdf |
| `incident` | timeline, chat export, alerts and logs from an incident; results from exercises and restore tests | .txt, .md, .csv, .json, .log |
| `questionnaire` | a customer's security questions, and earlier answered ones | .xlsx, .docx, .csv |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `vulnerability-status` | Vulnerability status: open, new, fixed, overdue, returned | engineering leads every month; auditors as proof that the process runs | any of: scan, pentest | only one scan exists (no comparison), or no asset list says which systems matter | first |
| `security-risk-register` | Risk register with scores, treatment, owner, review date | leadership and the ISO 27001 or SOC 2 auditor | any of: scan, pentest, incident, design, vendor, policy | fewer than two kinds of material, or no named person can accept a risk | first |
| `pentest-response` | Response to a penetration test: per finding, agree or dispute, fix, owner, date, retest | the testing firm for the retest; a short version for customers | all of: pentest | no code or scan shows whether a fix is in place | first |
| `access-review` | Access review: leavers with accounts, missing second factor, unused and excessive rights, decision per row | system owners who confirm each line, then the auditor | all of: access | no list of current staff, or no last sign-in dates | first |
| `threat-model` | Threat model of one system or change | the team building it, before they build | any of: design, code | data flows are inferred from code and no one who knows the system has confirmed them | first |
| `incident-response-plan` | Security incident response plan | everyone on call, leadership, the insurer and the auditor | nothing; better with policy and asset | no real contact roles, systems or notification duties are supplied, so it is generic | first |
| `security-incident-report` | Security incident report with timeline, factors, actions | leadership, affected customers in a shorter version, and the auditor | all of: incident | only one source for the timeline, or logs do not cover the start | first |
| `security-policy` | One security policy at a time (information security, acceptable use, access and so on) | staff, auditors, customers | nothing; better with policy | it states controls nothing in the evidence shows to exist | converted |
| `asset-register` | Asset register with owner, importance, data held | IT and the auditor | any of: asset, code | built from one export only | converted |
| `data-classification` | Data classification and handling rules | all staff and the privacy lead | nothing; better with asset and design | no list of data stores | converted |
| `recovery-plan` | Backup and disaster recovery plan with restore test record | operations and the auditor | any of: asset, incident, policy | no restore has been tested | converted |
| `business-continuity-plan` | Business continuity plan | leadership, the insurer, large customers | any of: asset, policy | no one from the business has set how long each function can be down | converted |
| `pentest-scope` | Penetration test scope and rules of engagement | testing firms asked to quote | any of: asset, design, code | no written permission from system or hosting owners | converted |
| `detection-plan` | What to log, detect and alert on, and what is not covered | whoever runs monitoring | any of: asset, incident, design | no list of current log sources | converted |
| `training-programme` | Security training programme and record | HR and the auditor | nothing; better with policy and incident | topics are generic because no incidents or phishing results were supplied | converted |
| `go-live-review` | Security go-live review of one release or service | the person who approves the launch | any of: code, scan, design | items are marked done on someone's word only | converted |
| `leadership-report` | Quarterly security report for leadership or the board | the leadership team or board | any of: scan, pentest, incident, access | no earlier quarter to compare with | later |

**Different from research**

- Refresh: a finding has first seen, last seen, status (open, fixed, accepted, false positive), owner and due date. It keeps its number across scans through a fingerprint of tool, rule or CVE, asset and place.
- Absence is not a fix. A finding closes only when the same tool scanned the same scope again without it, or a person confirms the fix.
- Confidentiality is reversed. Research artefacts are shared; a list of open holes is a map for an attacker. `evidence/`, `artefacts/` and incident files ignore themselves in git, and only artefacts marked for customers or staff are meant to leave it.
- Each artefact states its audience: internal, restricted or customer. A customer version never contains open finding details, host names or internal addresses.
- Secrets may sit in the input. A secret is recorded by type, place and a short hash, never by value, and scanners are run in their redacting mode.
- Supplier reports are often under a confidentiality agreement. They are cited by document and section and not quoted in anything outgoing.
- Authority: only a person can accept a risk. Acceptance needs role, date, reason and end date, and lapses by itself. The skill never sets it.
- Counts are of findings and systems, not participants. The safer-from line uses number of sources, age of the newest scan and share of systems covered.
- Priority follows known exploitation, exposure and importance of the system. The present rule in security-vulnerability-assessment, CVSS multiplied by 1.5, runs past the scale's maximum of 10 and should be dropped.

**What the script can check**

- Findings are merged by fingerprint: totals per severity equal the rows in the source exports minus listed duplicates.
- New, fixed, returned and overdue are computed from two register states and the dates, and the report's numbers match.
- A finding marked fixed has a later scan by the same tool that covers its asset.
- Risk score equals likelihood times impact, both are 1 to 5, and the level matches the band.
- Every accepted risk has a role, date, reason and an end date that has not passed.
- Access review: accounts with no matching current employee, without a second factor, or unused past a limit, joined from the two exports. Every row has a decision.
- Every question in a questionnaire has an answer or is marked as needing an owner, and each cited document exists and is within its review date.
- No secret patterns in any file written. No internal addresses, host names, CVE numbers or open finding numbers in a customer artefact.
- Every cited file and line exists at the cited commit, and quotes match, as in the research script.
- Exploitation data (KEV, EPSS) is taken from the user's export or marked not checked, since the script has no network.

**Risks**

- The register is the most sensitive file the pack has ever written. If git-ignoring fails, open vulnerabilities are published.
- Reading scanner output with an AI model sends secrets and weaknesses to that model. The skill has to say so before it reads, as research does.
- A confident questionnaire answer is a statement to a customer and can end up in a contract. An answer without a source must stay empty, and a person signs off.
- Fingerprints break when code moves or a tool renames its rules, giving false 'new' and 'fixed' counts. Unmatched pairs must be shown, not hidden.
- Overlap with compliance: evidence lists, control mapping, vendor and breach notification skills exist there. The two domains must agree who owns the control view before wave 2.
- A policy template can produce documents describing controls that do not exist, which is worse in an audit than having none.
- A skill cannot find all vulnerabilities. An empty inspect result must read 'nothing found with these checks', never 'secure'.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `security-incident-response` | keep | Four ops skills and two support skills send people here when a breach may be under way, yet today it writes a plan and its gate refuses without 00-govern.md. It becomes the live guide; its plan content goes to the incident-response-plan template. |
| `security-threat-intel` | reads evidence | Fetches from the web and answers one urgent question, which is not a template's job. Reads the register so relevance is checked, not guessed. |
| `security-risk-assessment` | becomes template | risk-register. Named by legal-risk-assessment, project-management-risk-assessment and compliance-vendor-tprm. |
| `security-vulnerability-assessment` | becomes template | vulnerability-status, computed from real scans instead of a list the model recalls. Its OWASP list includes categories dropped since 2017. |
| `security-threat-model` | becomes template | threat-model. A true hand-over with a good reference template already. |
| `security-access-control` | becomes template | access-review takes the review part. The role and permission design becomes a section of the access policy. |
| `security-lessons-learned` | becomes template | security-incident-report. Its 5 Whys and single root cause should give way to several contributing factors, as ops already does. Its named owners also conflict with people by role. |
| `security-containment-strategy` | merge | A section of the incident response plan, and steps in the live guide. |
| `security-forensic-readiness` | merge | A section of the incident response plan. Evidence preservation also belongs in the live guide. |
| `security-incident-communication` | merge | Message texts go to the incident response plan and to the live guide. support-incident-update points here twice and must be updated first. |
| `security-secure-coding` | merge | Code checklist of security-inspect, updated from the 2017 OWASP list to 2025. |
| `security-api-security` | merge | API checklist of security-inspect. |
| `security-container-security` | merge | Container checklist of security-inspect. |
| `security-iac-security` | merge | Infrastructure checklist of security-inspect. |
| `security-dependency-scan` | merge | Dependency checklist of security-inspect, which runs the ecosystem's own audit command and records the output. |
| `security-secrets-management` | merge | Finding exposed secrets goes to security-inspect. The storage and rotation rules become part of a security-policy template. |
| `security-encryption-strategy` | becomes template | In practice this is the encryption and key management policy, one of the policies the security-policy template writes. |
| `security-security-policy` | becomes template | security-policy, one document each. Has an eval that must move with it. |
| `security-risk-appetite` | merge | Who may accept which risk is the opening section of the risk register. |
| `security-security-roles` | merge | The responsibility table is a section of the information security policy. |
| `security-security-culture` | merge | Overlaps security-security-training; both become training-programme. |
| `security-security-training` | becomes template | training-programme. Named by legal-training-plan. |
| `security-supply-chain-security` | becomes template | Compliance's `vendor-review-file`; hidden when that ships. |
| `security-asset-inventory` | becomes template | asset-register, fed by exports and by ops 01-inventory.md. |
| `security-attack-surface` | merge | The list of exposed entry points is the first half of a threat model and of a pentest scope. |
| `security-data-classification` | becomes template | data-classification. Auditors and privacy work ask for it. |
| `security-compliance-gap` | becomes template | Compliance's `gap-register`; hidden when that ships. |
| `security-compliance-map` | merge | Compliance's `control-crosswalk`; hidden when that ships. It cites the 2013 ISO numbering and CSF 1.1 codes today. |
| `security-anomaly-detection` | merge | Rules section of detection-plan. |
| `security-logging-architecture` | merge | Log source and retention section of detection-plan. |
| `security-monitoring-strategy` | becomes template | detection-plan. ops-alerting and ops-service-inventory point here. |
| `security-siem-setup` | merge | Platform section of detection-plan. Few small teams buy a SIEM twice. |
| `security-security-testing` | merge | The testing programme (which scan, when, how fast to fix) becomes the vulnerability management policy, written by the security-policy template. ai-red-team points here. |
| `security-pentest-plan` | becomes template | pentest-scope. Handed to testing firms. |
| `security-security-checklist` | becomes template | go-live-review. |
| `security-backup-validation` | merge | Backups and restore tests are half of recovery-plan. |
| `security-recovery-plan` | becomes template | recovery-plan. |
| `security-business-continuity` | becomes template | business-continuity-plan. compliance-iso22301 points here. |
| `security-resilience-improvement` | merge | Gathering findings from incidents, tests and audits into patterns is what the register does all the time. The roadmap becomes a section of leadership-report. |

</details>

## ops

**Way of working:** Fixed order, own files cited. **Commands:** none; one bundled script.

**Who and when:** The on-call engineer or platform lead for a handful of services, often without a dedicated reliability team. Three moments: production is down now; the morning after, with a chat export and an alert log, someone must write the review; and the monthly meeting where the numbers decide whether to slow releases.

**Why this way:** The order is real here: alerts are computed from the targets, runbooks are written for the alerts, and the rota depends on both. The gated workflow should stay. The domain was built recently and already does much of what the pilot taught: it takes the user's exports, computes with a script, marks numbers as computed, not measured or target, and compares with the previous review. A separate collect step would add work for little gain, because each hand-over rests on one main source: the alert export gives the alert audit, the chat export gives the incident review, the request counts give the targets. Only the reliability review combines them, and it already reads the other files. What is missing is proof: the agent writes a new script each time, and nothing checks that a timeline entry or number is really in the export. So: no new command, one bundled script, and citations in the skills that read files. The recurring review is a living record within the ordered domain, and it already keeps the earlier version.

| Material | Covers | Formats |
| --- | --- | --- |
| `alerts` | every alert that fired, acknowledged and resolved, over about 90 days | .csv or .json from the paging or monitoring tool |
| `requests` | good and valid events, latency, or the target tool's report | .csv, .json, dashboard screenshots |
| `incident` | chat export, call notes, timeline, status page posts, deploy log | .txt, .md, .json, .csv, .log |
| `config` | alert rules, deploy and infrastructure files, read in place | .yaml, .tf, .json in the repository |
| `docs` | existing runbooks, architecture notes, rota | .md, .docx, .pdf, .csv, .ics |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `incident-review` | Blameless incident review with a sourced timeline | the team, the service owner and leadership; support takes the customer version from it | all of: incident; better with alerts and requests | the timeline rests on one source, or time zones cannot be settled | first |
| `reliability-review` | Reliability review: targets met, budget used, what the policy says to do | the product owner and engineering lead who decide on a release freeze | all of: requests; better with alerts and incident | data covers less than the target's window | first |
| `alert-audit` | Alert audit: keep, tune, demote or delete, per alert | the on-call team and whoever owns the alert rules | all of: alerts | the export does not say whether anyone acted, or covers under about 30 days | first |
| `slo-document` | Service level objectives with budget and policy | service owner, product owner and on-call, who must all agree | nothing; better with requests | targets are set without past data, so current level is not measured | first |
| `shift-handoff` | On-call shift handoff note, filled in | the next person on call, every week | any of: alerts, incident | muted alerts and changes in flight were not supplied | later |
| `readiness-review` | Production readiness review of a new service | the operations team taking it on, and whoever approves the launch | any of: config, docs | no load numbers, or rollback was never tried | later |

**Different from research**

- The unit is an event with a time, not something a person said. The hard part is merging clocks: chat in local time, logs in UTC.
- Exact arithmetic decides something. A wrong budget figure can freeze or release a team, so formulas ship with the pack instead of being rewritten each run.
- The order is real, and gates stay.
- Runbooks, alert rules and the rota are used while broken things are happening. They must work without any citation clutter, so sources go in a closing table, not after each line.
- People appear by role only, including in quotations from chat. The list of names is used for checking and is not kept.
- Chat and logs often hold customer data, tokens and internal addresses. Quotes are kept short and redacted, and raw exports are never copied.
- Material that arrives in the middle of an incident is not collected. The live guide stays in chat and writes no file.

**What the script can check**

- Every timeline row's time and text is found in the cited file, and rows are in order once converted to UTC.
- Time to detect, mitigate and resolve equals the difference between the marked rows.
- Budget equals 1 minus target times window; thresholds and budget used per alert are recomputed; an alert whose threshold is 100% or more is reported as one that can never fire.
- Attainment equals good divided by valid events, over a period that covers the window.
- Firings per alert add up to the rows in the export; the actionable share and pages per 12-hour shift are recomputed.
- Every paging alert has a runbook section of the same name, and every runbook has a paging alert or a stated incident type.
- Every mitigation step that is marked as changing production has an impact and a rollback.
- Every action item has an owner role and a date. Items from earlier reviews appear in the next one.
- No supplied name, email address or token pattern appears in what was written.

**Risks**

- Making a recently built, coherent domain heavier for the sake of uniformity.
- Exports differ per tool. The script needs a small column mapping step, or it will only fit one vendor.
- A sourced timeline looks complete. What nobody wrote down in chat is the usual gap, so the review must say which periods have no source.
- Role-only writing can still identify someone in a small team.
- When a suspected breach is handed to security-incident-response today, that skill's gate can refuse to continue. This has to be fixed in security for ops to be safe.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `ops-service-inventory` | reads evidence | Phase 1. Reads docs and configuration files the user points to. Its closing pointer names security-monitoring-strategy for a security asset inventory; it should name security-asset-inventory. |
| `ops-slos` | reads evidence | Phase 2. Targets are better set against past data. |
| `ops-alerting` | reads evidence | Phase 3. Reads the present rules and export. |
| `ops-runbooks` | reads evidence | Phase 4. Should start from the team's existing runbooks and past incident reviews, not a blank page. |
| `ops-on-call` | keep | Phase 5. An agreement between people. Gains the filled-in handoff note later. |
| `ops-reliability-review` | reads evidence | Phase 6. Already compares with last time; needs the shared script and sources. |
| `ops-incident-review` | reads evidence | The clearest evidence-to-document case in the domain, and it has an eval to measure the change with. |
| `ops-alert-audit` | reads evidence | Pure computation over the user's export. The bundled script fits exactly. |
| `ops-incident-response` | keep | Used in the middle of an outage. Anything added makes it slower. |
| `ops-change-review` | keep | A decision in chat. May later cover first launches as a readiness review. |
| `ops-error-budget` | keep | A calculator with no gate. Folding it into ops-slos would put a simple question behind a workflow gate. |

</details>

## development

**Way of working:** Works on the thing itself. **Commands:** none; existing skills cite code and commits.

**Who and when:** A developer or tech lead with a repository open and a ticket, spec, bug report or finished branch in hand. They want the code changed or judged. They are not asking for a document about a pile of files.

**Why this way:** The raw material is the codebase, and the result is a commit or a pull request. The code is already the versioned, line-numbered source, so copying it into an evidence folder would create a second copy that goes stale at the next commit. A create menu would mostly offer documents nobody asked for while coding. Keep the four-phase workflow, since plan, build, test and review have a real order, and keep debug and ship as they are. What transfers from research is part 5, show the basis, applied to code: every review issue quotes the line it is about at a named commit, every claim that tests pass carries the command and its exit code, and a plan traces each requirement in the user's ticket to a task. That is a small change to existing skills and needs no new command.

| Material | Covers | Formats |
| --- | --- | --- |
| `code` | the repository at a commit, its tests and its history | source files, git log and diff |
| `request` | ticket, spec, acceptance criteria, artefacts written by research-create, design contracts | .md, .docx, .pdf, pasted text, screenshots |
| `failure` | stack traces, logs, bug reports, failing CI output | .log, .txt, .json, pasted text, screenshots |
| `run` | results of the project's own test, lint, typecheck and coverage commands | terminal output, JUnit XML, lcov |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `pull-request-description` | Pull request description: what changed, why, how it was checked, what to look at first | the reviewer, and whoever reads the history a year later | all of: code, run | no test output from this branch exists, or the plan and ticket are missing so the reason is guessed | first |
| `review-findings` | Review verdict with issues tied to file, line and commit | the author of the change, or the person who presses merge | all of: code; better with request | the diff was too large to read in full, or the tests were not run | first |
| `implementation-plan` | Implementation plan with a requirement-to-task table | the developer or agent who builds it | any of: request, code | no acceptance criteria were supplied | first |
| `decision-record` | Architecture decision record (ADR) | future maintainers; kept in the repository | any of: request, code | the alternatives considered cannot be found and are reconstructed | later |
| `design-doc` | Technical design document or RFC | other engineers, who approve it before the build | all of: request, code | no numbers for load, data size or cost | later |

**Different from research**

- The evidence unit is file, line and commit hash, not a numbered finding. Git already keeps versions, so there is no evidence folder and no superseded status.
- Proof is running something: a command and its exit code beat any quotation.
- The deliverable changes the user's own files, so the risk is a wrong change rather than an invented claim.
- Artefacts belong in the repository and are normally committed. There is no personal-data folder. Logs and bug reports can hold customer data or tokens, so those are redacted before being quoted.
- No menu. A developer knows whether they want a plan, a fix or a review.

**What the script can check**

- Every commit hash in 02-build.md exists in the repository, and every task in 01-plan.md has a status and a hash or a reason.
- Every path and line cited in 04-review.md exists at the reviewed commit, and the quoted code matches that line.
- Every acceptance criterion in the plan's table points to a task that exists.
- Test files named in 03-test.md exist and are part of the diff.
- No text in the artefacts matches common token and key patterns.

**Risks**

- The largest risk is doing too much. Coding agents and packs such as superpowers already cover this ground, so added ceremony makes these skills worse.
- A line citation proves the code exists, not that it is a bug. Reviews need the failing input as well.
- Citation checks need the reviewed commit to be available. Uncommitted work has to be cited against the working tree and say so.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `development-plan` | reads evidence | Accepts the user's ticket or spec and cites it. First member of the workflow and named by five other workflows or skills, so the name stays. |
| `development-build` | keep | An execution skill. Nothing to template. |
| `development-test` | keep | Changes the codebase. Its report is a by-product. |
| `development-review` | reads evidence | The skill where an unsupported claim costs the most, so its issues must point at real lines. |
| `development-debug` | reads evidence | Logs and traces are exactly the user's own material. It should quote them. |
| `development-ship` | keep | Acts on the branch. Gains only the pull request text. |

</details>

## coaching

**Way of working:** Works on the thing itself. **Commands:** none; existing skills quote passages.

**Who and when:** Someone who has just made one thing, such as a page, a module, a text or a pitch, and wants a senior person's opinion before showing it to anyone. They want to get better at the craft, not a pass or fail.

**Why this way:** The material is a single piece of work and the result is feedback on it. There is no pile to collect and no choice of hand-over: the receiver is usually the author. The five skills already are the few-commands idea, one shared feedback format with five sets of glasses. Merging them into one command with five lens files would be tidy, but it would save only four entries while touching four cross-domain workflows, about eight skills that point here, and an eval, so it is not worth doing now. What they do need is grounding. The feedback can be vague, the 1 to 10 score is a number with no measurement behind it, and nothing connects this review to the last one, which is what separates coaching from criticism.

| Material | Covers | Formats |
| --- | --- | --- |
| `work` | the one file, page, component, text or strategy under review | source files, .md, .docx, .pdf, screenshots, Figma through the user's own connection |
| `aim` | who it is for, what it should achieve, what the author is unsure about | one or two sentences from the author, or a brief |
| `standard` | brand voice, design rules, stack rules, evidence artefacts from other domains | .singularskills artefacts, AGENTS.md, .md, .pdf |
| `earlier` | previous coaching reports on the same work or by the same author | .md |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `coaching-report` | Coaching report: what works, what to change first with an example, what to practise next | the author; sometimes shared by a team lead with a colleague | all of: work; better with aim | the aim or audience is unknown, or a page was judged from code without being seen | first |

**Different from research**

- One input and one output. No menu, no evidence folder, no templates to pick from.
- The evidence unit is the passage, line or element itself, quoted with its place, next to a proposed rewrite.
- The judgement is an opinion and should sound like one. What can be measured (reading level, contrast, function length, headings) is computed; the rest is argued.
- Feedback about a person's work is sensitive even with no names in it. It stays out of git unless the author wants it there.
- What changed since last time matters at a personal level: which advice was taken, and which habit returns.

**What the script can check**

- Every quoted passage is found in the reviewed file at the stated line.
- Reading level and sentence length for copy, computed with a stated formula and only for languages it is made for.
- Contrast ratio where both colours are known.
- Report has the five sections of the shared format, and no more than three points under 'first'.

**Risks**

- Dropping the score may break the coaching-code eval's graders and disappoint people who like a number. A plain verdict (ready, nearly, rework) can replace it, and the earlier report gives the comparison.
- Long lists of issues discourage. The limit of three first points matters more than completeness.
- Feedback on a page without knowing its purpose tends to be textbook rules. One question about the aim is worth asking when it is missing.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `coaching-code` | keep | Member of build-feature, linked both ways with development-review, and has an eval. Mentoring feedback is a different job from a merge verdict. |
| `coaching-copy` | keep | Member of rebrand. marketing-copy-editing sends people here for feedback instead of edits. |
| `coaching-strategy` | keep | Member of launch-product. Should ask what customer evidence stands behind each claim in the plan, and read research artefacts when they exist. |
| `coaching-ux` | keep | Named by design-design-review. Should say when it has judged code without seeing the rendered screen. |
| `coaching-a11y` | keep | Member of compliance-audit, and all five accessibility workflow skills plus accessibility-checklist and design-a11y-audit point here. |

</details>

## design

**Way of working:** Works on the thing itself. **Commands:** `/design-inspect`.

**Who and when:** A product or design-system designer with something on the canvas or in code: a Figma link, a few screenshots, a token file or a component folder. Typical moments: the developer asks 'what exactly do I build', someone says the button in the app is not the button in Figma, or there is a review on Thursday. They are not holding a pile of finished material. They are holding a thing that is still changing.

**Why this way:** The material is the design. Turning a screen into numbered quotes the way /research-collect does would be wrong, because the file changes the same afternoon and the truth is what is measured on it now. So there is one command: point at the thing, see what can be made of it, get it. Reading and writing happen in the same run. What was read is kept as a dated list of readings (element, property, value, node id or file:line, how it was read), so a claim can be checked and a later run can say what changed. The second mode is ordered: the five-phase component workflow (workflows/design.yml) is right for making a new component, since a contract must exist before a prototype can be tested against it. It stays, and only learns to read research evidence. Making the design itself stays in design-ideate and design-prototype and is not an artefact template.

| Material | Covers | Formats |
| --- | --- | --- |
| `figma` | A file, frame, component or library the user links to, read through whatever Figma server they connected | figma.com link (capabilities read-node, read-tokens, find-components, screenshot); nothing is read without a server |
| `screen` | Finished screens or a flow, from the product or a design | PNG, JPG, PDF; sizes and colours are marked 'read from image' and never used for a pass |
| `tokens` | Colours, spacing, type and radii as code or as an export | CSS custom properties, Tailwind config, JSON including the Design Tokens Community Group format |
| `component` | The built component: source, stories, tests | source folder in the repository |
| `guideline` | Design principles, brand rules, pattern documentation | MD, PDF, DOCX; .singularskills/branding/<project>/04-visual.md when it exists |
| `feedback` | Comments from review rounds, stakeholders and developers | pasted text, CSV, exported comments, meeting notes |
| `findings` | What is already known about the users | .singularskills/research/<project>/evidence when it exists |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `handoff-spec` | Developer handoff for a screen or flow | the developers who build it | any of figma, screen | only screenshots: measurements are read from an image and states cannot be confirmed | first |
| `design-accessibility-check` | Accessibility check of a design | the designer and the developer, before the build starts | any of figma, tokens, component, screen | no structure to read: focus order, target size and names are 'not checked' | first |
| `token-drift` | Token drift: design against code | the design-system owner and the frontend lead | tokens from two places: figma or an export, and code | one side has names but no values, or its modes do not match the other side | first |
| `heuristic-review` | Expert review of a flow | the product manager and the team deciding what to fix | any of figma, screen | single screens without the steps between them, or no stated user task | first |
| `component-documentation` | Component documentation: when to use it, anatomy, variants, states, do and don't | everyone who uses the design system | any of component, figma | only one side is available, so design and code cannot be compared | first |
| `system-inventory` | Design system inventory | a new team member, or the lead planning a clean-up | any of figma, tokens, component | libraries the file depends on could not be read | first |
| `review-deck` | Design review deck | stakeholders in the review meeting | any of figma, screen, or 02-define.md of the component workflow | there is no prototype or test result yet | first |
| `feedback-log` | Feedback log: what was said, what was decided and why | the reviewers who gave the feedback | feedback | comments cannot be tied to a screen | later |
| `copy-deck` | Copy deck: every text in a flow, with its place and length limit | the content designer, legal or the translators | any of figma, screen, component | error and empty states are not drawn | later |

**Different from research**

- Evidence unit: a measured property at a place (node id, file:line, image region), not a quote from a person.
- No collect step and no lasting evidence store. A stale reading is worse than none, so every artefact states when the thing was read, and running again reads it again and lists the differences.
- How a value was obtained decides what it may support: read from Figma or code may give a pass or fail; read from an image may only raise a question.
- The menu depends on what kind of thing was pointed at and which tools are connected, not on how many people were studied.
- Hardly any personal data, so it stays in git like today's design artefacts. Feedback comments are the exception: names become roles.
- Judgement is allowed and labelled. A heuristic review is an expert opinion: each problem names the place and the principle, and never claims that users do something unless a research finding says so.

**What the script can check**

- Contrast ratios and colour-vision simulation with the formulas already in references/design/a11y-checks.md; today the model computes them by itself
- Token diff: same name with another value, present on one side only, aliases resolved per mode
- Raw colour, spacing and size values in component source that match no token, or match one exactly
- Target size of at least 24 by 24 CSS px where dimensions were read
- Variants times states adds up, and every combination has a row or a stated exclusion (component workflow)
- Every value in an artefact exists in the readings, and no 'read from image' value is used for a pass
- WCAG criterion numbers exist in the named version
- Not checkable: whether a heuristic finding is a real problem, or whether the hierarchy is good

**Risks**

- Without a Figma server and without files almost everything is 'not yet'. The command must say so in one line and offer what screenshots allow.
- The model reads sizes and colours from images badly. If 'read from image' values leak into pass or fail, the handoff is wrong in a way that looks precise.
- Overlap with coaching-ux, which scores a screen as mentoring feedback. heuristic-review must say in its template when to use that instead, or people get two similar reports.
- The path with a real Figma server is still an open owner check in the design acceptance record, so this would build on something never confirmed.
- component-documentation can turn into prose that repeats the props table; its rules must demand when-to-use and when-not-to.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `design-empathize` | reads evidence | Phase 1. It asks the user who uses the component even when .singularskills/research/<project>/evidence has the answer. It should read that first, cite the F numbers and ask only about gaps. |
| `design-define-component` | keep | The contract is what phases 3 to 5 are tested against, launch-product uses it, and its rule against guessed token names is sound. |
| `design-ideate` | keep | Creative work inside the workflow; launch-product uses it. A template would make it worse. |
| `design-prototype` | keep | It builds on the canvas or writes a build sheet. That is making the thing, not reporting on it. |
| `design-test` | keep | It tests against the contract and needs its order. It gains the shared contrast script, nothing else. |
| `design-a11y-audit` | becomes template | No workflow membership and no artefact on disk, so the result is lost with the chat. Becomes design-accessibility-check. |
| `design-system-overview` | becomes template | A chat-only utility that describes what a file holds, which is exactly a template over readings. |
| `design-design-review` | becomes template | A deck template. It currently needs 02-define.md, so a designer with finished screens but no contract cannot use it. |
| `design-export-tokens` | keep | It produces a code file, not a document to hand over, and its name says what it does. Worth adding: the Design Tokens Community Group JSON format, stable since October 2025. |

</details>

## accessibility

**Way of working:** Fixed order, own files cited. **Commands:** `/accessibility-create`; `/accessibility-evaluate` extended.

**Who and when:** An accessibility specialist, or the developer who got the job, with an audit to deliver. They have axe or Lighthouse exports, notes from keyboard and screen-reader testing, perhaps last year's audit as a PDF or spreadsheet, complaints from users, and the code. A buyer wants a conformance report, legal wants a statement by Friday, the team wants tickets, and in three months everyone asks what has been fixed.

**Why this way:** The order carries authority: a conformance claim is worthless without a stated scope, a sample and real testing, and a fix is not verified until it is retested. WCAG-EM 2.0 (W3C Group Note, 23 July 2026) has the same shape: scope, explore, sample, evaluate, report. So the gated workflow stays. Two things are missing. First, the evaluate phase takes none of the user's test results: it reads source code and calls part of that 'manual evaluation'. Second, the results have no life after 03-report.md, although an issue is opened, fixed, retested and sometimes comes back. So phase 2 should build an issue register and a results table from the user's files, and later phases update them; that part is a living record. On top comes one create command, because this domain really has several readers who need different documents from the same register: buyer, regulator, developer, manager. A separate collect command would only repeat accessibility-evaluate.

| Material | Covers | Formats |
| --- | --- | --- |
| `scan` | Output of automated tools, per page | JSON or CSV from axe, Lighthouse, Pa11y or WAVE |
| `manual` | Notes from keyboard, zoom and screen-reader testing, with browser and assistive technology named | MD, TXT, DOCX, XLSX |
| `audit` | An earlier audit or an external consultant's report | PDF, DOCX, XLSX |
| `conformance` | A supplier's conformance report (VPAT/ACR) or the organisation's current statement | PDF, DOCX, HTML |
| `complaint` | What users with disabilities reported, and sessions with them | support exports, email text, research findings of the kind usability |
| `code` | The source of the pages in the sample | repository files |
| `screen` | Screenshots showing a problem | PNG, JPG |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `issue-backlog` | Issue backlog: one ready-to-paste ticket per issue, with steps, expected result and how to verify | the development team | any of scan, manual, audit, code | issues come only from a scan, which misses most of what keyboard and screen-reader testing finds | first |
| `conformance-report` | Accessibility conformance report (VPAT structure, WCAG edition) | a buyer's procurement team | manual, and any of scan, code; a finished 02-evaluate.md | Never thin. Not yet until every A and AA criterion has an outcome and manual testing is recorded. Says at the top that it does not cover EN 301 549 or Section 508 | first |
| `accessibility-statement` | Accessibility statement | the public, and the authority that supervises it | a finished 02-evaluate.md; a contact and feedback route from the user | the evaluation is older than a year or the product has changed since | first |
| `executive-summary` | One page for the decision-maker: who is shut out, from what, and what it takes to fix | the product owner or manager who funds the work | any of scan, manual, audit | no manual testing, or no effort estimate from the team | first |
| `remediation-roadmap` | Remediation roadmap by shared cause: component first, page second | the product and engineering leads | any of scan, manual, audit; code helps to find shared components | the source is not available, so shared causes are guesses | first |
| `progress-report` | Progress since the last audit: closed, still open, back again, new | the client, the board or the authority | two dated evaluations, or audit plus a new evaluation | the two rounds tested different pages or another WCAG version | first |
| `supplier-review` | Review of a supplier's conformance report, with questions to send back | procurement, and the supplier | conformance | only the supplier's own document, with no test of the product | later |
| `manual-test-script` | Test script for keyboard, zoom and screen reader on the sample pages | the person who will do the testing | nothing; 01-scope.md makes it specific | no sample of pages chosen yet | later |

**Different from research**

- Evidence unit: one issue at one place, tied to one success criterion, with the method that found it (tool, keyboard, screen reader, code reading, user report). A second table holds the outcome per criterion and page.
- Absence matters. 'Not tested' and 'cannot tell' are recorded, because silence would be read as a pass. Research never has to prove that nothing was found.
- Strict rule instead of patterns: a single failed A or AA criterion on a sampled page means the target is not met, however many others pass.
- Issues have a status that moves (open, fixed, verified, reopened, accepted) and an issue is never closed by the one who says it is fixed; the retest closes it.
- The standard and its version are part of every claim. The pack mixes them today: evaluate and checklist use WCAG 2.1, the design and ADA skills use 2.2.
- Outward documents have legal weight, so the user signs them. The skill drafts and lists what is unproven.
- Mostly not personal data, so the register can live in git. Complaints and disability details cannot: those follow the research rules.

**What the script can check**

- Every A and AA criterion of the chosen WCAG version has an outcome per sampled page: passed, failed, not present, cannot tell or not tested
- Every failed outcome has an issue, and every open issue has a failed outcome
- In a conformance report: no 'Supports' while an issue on that criterion is open or its outcome is 'not tested'; 'Partially Supports' and 'Does Not Support' have remarks
- A statement lists every open issue's area, has a date, a contact, and claims no more than the results table
- Counts by severity and criterion equal the register, and percentages are never presented as a WCAG score
- Import of scan files: each issue exists in the named file with that rule and selector; duplicates across pages are merged by rule and component
- A code location still exists and still holds the quoted snippet; if not, the issue needs a new look
- No issue is 'verified' without a retest later than the fix, and none is dropped between rounds
- Contrast ratios recomputed from the two colours
- Not checkable: whether alt text is good, whether a screen reader is really understandable, or whether a severity is right

**Risks**

- A conformance report or statement that looks official but rests on code reading. This is this domain's invented persona, and it is worse, because buyers and authorities rely on it. Without manual testing the conformance report should be 'Not yet', not 'Thin'.
- Version confusion. EN 301 549 V4.1.1, with WCAG 2.2, was published on 2 September 2026, but the sources I found say V3.2.1 with WCAG 2.1 is still the version cited in the EU's Official Journal. The version must be a recorded choice that someone rechecks, never a default buried in a template.
- Scan formats change between tool versions. The import must refuse an unknown shape instead of reading it as 'no issues'.
- Merging scan hits by component is a guess when there is no source code.
- The exact VPAT wording and the EU model statement should be taken from the official documents when the templates are written; I only saw them through search summaries.
- Adds one skill and removes none, so it earns its place only if the documents are really used.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `accessibility-scope` | reads evidence | Should read the page list, standard and concerns from an earlier audit or scan before asking, and record the WCAG version and the sample. launch-product and compliance-audit use it. |
| `accessibility-evaluate` | reads evidence | The most important change in this domain: it becomes the place where the user's files enter, and code reading is labelled as code reading. Same name, gate and file. |
| `accessibility-report` | reads evidence | Writes 03-report.md from the register instead of retelling 02-evaluate.md. The template's 'Passed / Partially Conformant' choice must be corrected to match WCAG's rules. |
| `accessibility-remediate` | reads evidence | Works in the codebase in severity order, but should take open issues from the register and write the status and commit back. |
| `accessibility-retest` | reads evidence | Closes or reopens issues in the register. Its formal conformance statement must not claim more than was tested. |
| `accessibility-checklist` | keep | A quick look at one piece of code, phase 6 of build-feature, and no record is wanted. Its one-page checklist only needs the same WCAG version as the rest. |

</details>

## analytics

**Way of working:** A record that is refreshed. **Commands:** `/analytics-create`.

**Who and when:** A product or business analyst, or the product manager doing that job, with exports from a warehouse or tool, a few dashboards and a manager with a question. Most weeks it is not a six-phase project. It is the Monday metrics report, 'why did conversion drop', 'can we ship the winner', 'what does this number mean', often with last week's version of the same file.

**Why this way:** The data is replaced every week while the definitions and the history persist, and the most frequent question is what changed since last time. So the core is a record of metric definitions, data checks and computed values per period that is refreshed with each export. Artefacts are written from the record, which is the collect-and-create half and works as in research. An ordered cycle also exists (questions, metrics, data, analysis, dashboards, readout) and fits when a decision is still unclear, so it stays, but it should not be the only way in: today a request for a data quality report stops at a gate that wants a metric definition file first. Two skills already have a strict and tested inner order, the experiment readout and the judge-like number check, and should not be dissolved into templates.

| Material | Covers | Formats |
| --- | --- | --- |
| `extract` | Rows or aggregates exported from a warehouse or analytics tool | CSV, TSV, XLSX, JSON |
| `dashboard` | Numbers already reported somewhere | screenshot or PDF; marked 'read from image' and used to reconcile, never as the source |
| `definition` | How metrics are defined today: metric lists, semantic models, SQL | MD, YAML, SQL, XLSX |
| `experiment` | Results per arm, and the test plan | CSV or pasted table; the A/B Test section of .singularskills/marketing/<project>/03-convert.md |
| `changelog` | What happened around the numbers: releases, campaigns, price changes, tracking changes, outages | CSV, MD, release notes |
| `report` | Earlier readouts and decks whose numbers must be continued or corrected | PDF, DOCX, MD |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `metrics-report` | Weekly or monthly metrics report: what moved, whether it matters, what to do | the team or management meeting | extract | fewer than eight earlier periods, so normal variation is unknown, or the latest period is incomplete | first |
| `metric-movement` | Why a metric moved | whoever asked the question | extract | no segments to split by, or no changelog: causes stay candidates | first |
| `metric-dictionary` | Metric dictionary: one agreed definition per metric, with owner and traps | everyone who computes or quotes a number | any of definition, extract, report | definitions have no owner, or two sources define the same name differently | first |
| `data-quality-report` | Data quality report: what can be trusted, what cannot, who fixes it | the data or engineering team | extract | no known number to reconcile against | first |
| `funnel-analysis` | Funnel analysis: where people stop, by segment | the product team | extract with steps per user or counts per step | only step totals, so it cannot be told whether the same people continue | first |
| `analysis-readout` | Decision memo: recommendation, confidence and what would change it | the person who decides | any of extract, experiment, plus a named decision | the evidence is observational only, or the decision has no owner | first |
| `dashboard-spec` | Dashboard specification | the person who builds it in the BI tool | any of definition, extract | the audience's questions are not known | first |
| `cohort-retention` | Retention by cohort | the product or growth lead | extract at user or account level with dates | fewer than three cohorts old enough to compare | later |
| `segment-profile` | How customer groups differ in behaviour | product and marketing | extract at user or account level | groups below 30 users | later |

**Different from research**

- Evidence unit: a computed value, with its metric definition and version, period, segment, numerator, denominator, script and source file. Quotes play no part.
- Refresh is the normal case, not the exception. A new export adds a period. If it changes a period that was already closed, that is reported as restated history, not silently overwritten.
- Exact arithmetic: the script can prove much more than in research, since a number either recomputes or it does not. In return, no script can prove a cause.
- Definitions carry authority: a metric has an owner and a version, and a comparison across two versions is refused or split.
- Readiness depends on columns, grain and number of periods, not on participants.
- Row-level data never enters the record, only aggregates, and small groups are suppressed. So the record can be shared like today's analytics artefacts, although revenue figures may still be confidential.
- Order inside an artefact is fixed: data problems are ruled out before causes, in every template that explains a change.

**What the script can check**

- Every number in an artefact matches its cited value row, with rounding allowed for
- Value equals numerator divided by denominator; additive segments sum to the total
- Mix effect plus rate effect equals the total change
- Compared periods use the same definition version, length and time zone; the latest period is marked complete or provisional
- Closed periods have the same value as in the previous export
- Row counts, gaps per day, nulls, duplicate keys and out-of-range values, compared with the previous export
- Sample ratio test and confidence interval for two arms using only the standard library; references/analytics/experiment-readout.md uses scipy today, which users may not have
- No email, ID or group smaller than ten in anything written to the record
- Causal wording ('because of', 'led to', 'drove') outside an experiment is flagged for a reread
- Not checkable: whether the definition is the right one, or whether a named cause is true

**Risks**

- A precise wrong number: the script proves the arithmetic, not that the export had the right filter. Reconciling one known figure must stay mandatory, and its absence must be visible in every artefact.
- The model needs a new script per export and will write one that differs slightly from last time. The first script has to be saved and reused, or 'what changed' measures the script.
- Two ways in, the workflow and collect/create, may leave two definitions of one metric. The record must be the only place, with 02-metrics.md written from it.
- Collect must not become a phase gate of its own: 'why did it drop' with one file should give an answer in one go.
- Group sizes and revenue in the record are not personal data but can be sensitive. A public repository should be warned about.
- The domain gets two new skills and only one leaves the listing, so listing pressure grows by one.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `analytics-questions` | keep | Phase 1 asks which decision is at stake. No file answers that, and it already reads the other domains' results first. |
| `analytics-metrics` | becomes template | The definitions table becomes metric-dictionary. The skill stays as phase 2 with its gate and writes 02-metrics.md from the same template. |
| `analytics-data-audit` | becomes template | The checks move into collect and its script, the report into data-quality-report. Stays as phase 3, writing 03-data.md. |
| `analytics-analysis` | reads evidence | Choosing a method per question is thinking, not a document shape. It should use and add to recorded values instead of computing apart from them. |
| `analytics-dashboards` | becomes template | A specification with a fixed shape. Stays as phase 5, writing 05-dashboards.md. |
| `analytics-readout` | becomes template | A memo with a fixed shape. Stays as phase 6, writing 06-readout.md. |
| `analytics-investigate` | becomes template | In no workflow, and it writes one document from data the record already holds. Its order (data problems, then mix and rate, then causes) moves over whole. |
| `analytics-experiment-readout` | keep | A strict decision table over one results file, and the best result of the pack's paid evals on record here (1 against 0 for plain Claude). Eval runs cannot read a skill's reference files, so moving it would also blind the test that proves it. The create menu points to it. |
| `analytics-number-check` | keep | A quick answer in the chat with no file. It should look in the record for the definition first. |
| `analytics-query` | keep | Works on a query, not on the user's data, and writes no artefact. |

</details>

## ai

**Way of working:** A record that is refreshed. **Commands:** `/ai-create`; `/ai-evaluate` and `/ai-monitor` share its record.

**Who and when:** A product manager or engineer responsible for an AI feature that already produces answers. They have a few hundred outputs or traces, the prompt file, some thumbs-down, maybe labels in a spreadsheet and results from two models. They want to know what goes wrong and whether the new prompt is better, and next month they ask the same again. The other user is earlier: they have an idea and no outputs yet.

**Why this way:** After the build, everything of value is a record that grows: batches of outputs per prompt and model version, notes, failure groups, human labels, checks and results. The question that comes back is whether this version is better than the last one. The present skills already half do this: ai-evaluate and ai-monitor keep dated copies of the old file and compare against it. The record has an order inside it that must not be skipped, because it is about who has authority: notes, then groups proposed by the model, then confirmed by a person, then checks, then a judge validated against human labels, and only then a number that counts towards launch. So the statuses are enforced by the record and the script, not only by the phase order. Before the build there is no material, so phases 1 to 5 of workflows/ai.yml are ordered design work and stay as they are. The launch decision stays a gated phase and is not offered in a menu.

| Material | Covers | Formats |
| --- | --- | --- |
| `outputs` | What the feature answered: input, output, retrieved sources, tool calls, prompt version, model | JSONL, JSON, CSV exports from logs or a tracing tool |
| `labels` | Verdicts and notes by people, per output ID, and a judge's verdicts on the same rows | CSV, XLSX |
| `results` | Test-set runs per model or prompt version: pass or fail per check, cost, latency | CSV, JSON |
| `prompt` | Prompt files, examples, tool definitions | text, MD, JSON, source files |
| `feedback` | Ratings, complaints, handovers to a person | CSV, support exports |
| `usage` | Volume, cost, latency and errors over time | CSV, JSON; provider screenshots marked 'read from image' |
| `attacks` | What happened when the attack plan was run | CSV, MD |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `failure-analysis` | Failure analysis: what goes wrong, how often, with examples and what to fix now | the team that builds the feature | outputs | fewer than about 50 outputs read, or no person has confirmed the groups | first |
| `ai-version-comparison` | Comparison of prompt or model versions, with a recommendation | whoever approves the change | results for two or more versions on the same cases | fewer than about 50 shared cases per check, or a judge that is not validated | first |
| `evaluation-summary` | How good the feature is: one page with pass rates, limits and risks | the product owner, and the launch decision | outputs, and any of labels, results | groups are only proposed, or judges are not validated | first |
| `labelling-guide` | Labelling guide: what passes and fails, with borderline examples | the people who label | outputs | no borderline cases found, or only one person has tried the guide | first |
| `quality-review` | Monthly quality review: new failure groups, trend per check, cost and speed against budget | the team and its lead | outputs, and any of usage, feedback; an earlier batch | no earlier batch to compare with, or the sample is only complaints | first |
| `red-team-plan` | Attack plan with inputs and the safe response to each | the person who runs the attacks | nothing; prompt makes it specific | the feature's tools and data sources are not described | first |
| `red-team-findings` | What the attacks achieved, and what must be fixed before launch | the security reviewer and the launch decision | attacks | each attack was tried once, although the answers vary between runs | later |
| `feature-card` | Feature card: what the AI does, its data, its limits, how it was tested, where people review | customers, support, legal or an auditor | outputs or results, and prompt | no evaluation yet, so its quality section says 'not measured' | later |

**Different from research**

- Evidence unit: one output with its ID, version and verdict, and who gave the verdict. Model verdicts and human verdicts are never mixed.
- The system under study answers differently each time and changes with every prompt edit, so each figure belongs to a version. A result from an old version is history, not evidence.
- The model that writes the analysis also proposed the groups and may resemble the feature it judges. A person's confirmation is therefore a required status, not a courtesy.
- Counting is of cases on a fixed set, compared pair by pair, instead of people out of all participants.
- `/ai-create` stops once, on purpose, and shows the proposed groups with examples. The research command never needs approval in the middle.
- Outputs contain real users' text and sometimes secrets. Row-level notes stay out of git; counts and results may be shared.
- The material is hostile more often: logged messages contain instructions aimed at a model, so the rule that source text is data matters most here.

**What the script can check**

- Counts per group equal the noted outputs, and every cited output ID exists in the named file
- Pass rate equals passed divided by run, always with the number of cases
- Two versions are compared only on the same case IDs; wins and losses per case are counted
- No check is built on a group that is still 'proposed', and 'confirmed' has a person and a date
- Agreement, true-positive and true-negative rate from the four cells, with the bars in references/ai/evaluation.md (0.8 or 0.9, at least 10 failures and 30 rows)
- No result counts towards launch when its judge is not validated
- Test cases that also appear as examples in the prompt file, which would inflate the result
- Cost and latency percentiles from the usage file against the budgets in 01-define.md
- No email, phone number or account number in anything written
- Not checkable: whether a note is right, whether the groups are the useful ones, or whether a person really looked before confirming

**Risks**

- Evaluation theatre: tidy pass rates from the model's own unconfirmed notes. The word 'proposed' has to appear in the artefact's opening line, not in a footnote.
- Logs hold customers' messages, sent to whichever model the user runs. Say it in one line, as research-collect does; some companies forbid it.
- Reading several hundred long traces in full does not fit in one context. Collect must work in parts and record how many were read and how they were chosen.
- Trace exports differ per tool. Map columns by asking once, do not guess which field is the answer.
- Two new skills in and two out of the listing: no gain in number, only in use.
- ai-monitor and quality-review can drift apart unless the phase reads the artefact.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `ai-define` | keep | Phase 1; it questions whether AI is needed at all and already reads research, support and analytics results. |
| `ai-approach` | keep | A design choice in the right place in the order. No material to cite yet. |
| `ai-prompt-design` | keep | Phase 3; it makes the prompt, it does not report on one. |
| `ai-experience` | keep | Phase 4; design work on what users see. |
| `ai-build` | keep | Phase 5; hands over to /development-plan. |
| `ai-evaluate` | reads evidence | Its first steps (read outputs, notes, groups, confirmation) become collect. It stays phase 6, turns confirmed groups into checks and writes 06-evaluate.md from the record. |
| `ai-ship` | reads evidence | The gated decision to launch, hold or fix. It reads results and judge status from the record, and must not be reachable as a free choice in a menu. |
| `ai-monitor` | reads evidence | Stays phase 8 for signals, thresholds and the change rule. The monthly review itself becomes the quality-review artefact. |
| `ai-judge-check` | keep | Strict arithmetic and a decision table over one file, with a positive paid eval (1 against 0.5). Moving its text to a reference file would hide it from that eval. The create menu points to it. |
| `ai-model-compare` | becomes template | In no workflow, chat only, and comparing prompt versions is the same job as comparing models. |
| `ai-red-team` | becomes template | In no workflow and writes one plan. The attack categories move into the template. |
| `ai-prompt-review` | keep | Works on a prompt the user hands over and returns a better one in the chat. Nothing to collect. |

</details>

## bookkeeping

**Way of working:** Fixed order, own files cited. **Commands:** `/bookkeeping-create`; `/bookkeeping-record` imports.

**Who and when:** An owner-manager or freelance bookkeeper at month end. They hold a bank CSV, a card export, a folder of receipt and invoice PDFs, and last month's file. They need the month sorted and matched, a list of what is missing, and something to send on: questions to the owner, reminders to customers, a payment list for approval, figures for the VAT or sales tax return, and once a year a handover to the accountant.

**Why this way:** Record, categorize, reconcile and report must happen in that order: a report on unreconciled books is wrong, not thin. So workflows/bookkeeping.yml stays. What is missing today is the user's own files as the base. bookkeeping-record asks questions and has the model retype every bank line into a Markdown table, which is where amounts go wrong at 400 rows. The first phase should take files and let a script import the rows; the model only decides account, counterparty and what is odd. Two other modes exist beside the main one. Collect-and-create fits the side documents (receivables, payment list, year-end handover), which need the same rows but no fixed order. Living-record applies month to month: rules learned in September ('SUMUP = card sales') must be reused in October, and closed months must not move.

| Material | Covers | Formats |
| --- | --- | --- |
| `bank` | bank, card and payment-processor lines, with opening and closing balance for the period | CSV (comma or semicolon, decimal point or comma), XLSX, OFX, CAMT.053 XML, MT940; PDF statements read by the agent and marked as such |
| `receipts` | receipts, supplier invoices and own sales invoices as documents, one document per file | PDF, JPG, PNG, e-invoice XML |
| `openitems` | unpaid customer and supplier invoices with number, dates, terms and amount left | CSV or XLSX export from the invoicing system |
| `ledger` | entries already posted in the accounting system, and its chart of accounts | CSV, XLSX, SIE 4 |
| `statements` | trial balance, last year's accounts, opening balances | XLSX, CSV, SIE 4, PDF |
| `payroll` | payroll provider's run report: gross, deductions, employer cost, payment dates | XLSX, CSV, PDF |
| `assets` | fixed asset register and loan schedules | XLSX, CSV, PDF |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `missing-documents` | Questions and missing documents | The owner or client who has the receipts and knows what the payment was for | any of: bank, ledger; receipts makes it exact | no receipts folder was given, so only lines without a reference can be listed, not lines without a document | first |
| `receivables-ageing` | Receivables ageing and reminders | The owner, then each late customer as a reminder text the user sends themselves | all of: openitems | no bank lines after the export date (someone may have paid already), or no payment history to base expected dates on | first |
| `payment-proposal` | Payment proposal | The person who approves and makes the payments | all of: openitems, bank | no earlier payments to compare with, so duplicates, changed amounts and **changed bank details** cannot be found. New or changed bank details always come first, with "call the supplier on a number you already have" | first |
| `journal-import` | Journal ready to import | The accounting system, by way of the person who posts it | any of: bank, receipts; requires 02-categorize.md | entries still marked ambiguous, or no chart of accounts from the user's own system | first |
| `vat-basis` | VAT or sales tax workings | Whoever files the return, and the file kept in case of an inspection | all of: ledger; receipts for the sample of deductible purchases | tax rate or tax account is missing on any entry in the period, or the period is not reconciled | first |
| `year-end-handover` | Year-end handover to the accountant | The external accountant or tax preparer | all of: ledger, statements; assets and payroll when they exist | a month is not reconciled, or bank, loan and tax balances lack a year-end confirmation | first |
| `payroll-summary` | Payroll check and payroll journal | The owner who approves the run, and the bookkeeper who posts it | all of: payroll | no previous run to compare with, or no contracts or hours to check gross pay against | converted |

**Different from research**

- The unit of evidence is a row with an exact amount and its line in the file, not a finding the model wrote. A script imports the rows; the model never copies an amount. In research the model writes the finding and the script checks it afterwards.
- Everything is counted. There is no sample and no 'one participant's view': the control is that opening balance plus every row equals closing balance. One missing row is an error, not thin evidence.
- The menu cannot be 'ready' from kinds and counts alone. Status depends on state: is the month reconciled, how many entries are still ambiguous.
- Evidence is per period. Project folders have no period today, so running October for the same project overwrites September. Name projects <entity>-<period> by default and keep one record per entity underneath.
- A later export that differs from a closed month is an alarm to show, not a change that supersedes old rows. Corrections are new entries in the open period.
- Counterparty names cannot be left out: a reconciliation without the supplier's name is useless. The rule becomes: business names shown, private persons and salaries kept out of everything except the document that needs them, account numbers never written in a document (the record keeps a fingerprint and the last four digits, to notice a change), and artefacts as well as evidence kept out of git by default.
- Categorization rules are a reusable result of their own (text pattern to account, decided by whom), kept across months.
- The skill stops at a proposal. It does not post, pay, send a reminder or file a return, and leaves approval fields empty.

**What the script can check**

- opening balance + sum of rows = closing balance per account and period, to the cent, using decimal arithmetic
- row count and total per file equal what was imported; no row lost or read twice when two exports overlap
- every entry balances: debits equal credits, both accounts exist in the chart
- every bank row is matched, listed as a timing difference, or listed as unresolved; the three groups sum to the total
- one document is not used for two payments; same supplier, amount and invoice number twice is reported
- ageing buckets sum to the open-items total, with days counted from the due date and a stated as-of date
- output tax minus input tax in `vat-basis` equals the period's movement on the tax accounts before settlement entries; any remaining balance is listed separately
- every amount shown in an artefact is recomputed from the rows it cites, within the rounding shown
- no bank account number, card number or private person's name outside the private folder
- a closed period's rows are unchanged since it was closed

**Risks**

- evidence.py cannot be reused as it is: it falls back to cp1252 while SIE files are codepage 437 (å, ä, ö come out wrong), its XLSX reader returns stored values so dates become serial numbers, and its phone-number check would flag long invoice and reference numbers.
- Number formats (1 234,56 against 1,234.56) and sign conventions differ per bank. A wrong guess is silent, so the import must be proved against the closing balance and must ask when no balance exists.
- Amounts read by the model from a photographed receipt are not proved by any script; mark them 'read from image' and match them to a bank row.
- A tidy VAT or tax document invites filing without review. Keep the disclaimer and never fill in a return's boxes without a rule source the user supplied.
- Without Python the arithmetic promise falls away. Then the skill should stop at a small number of rows rather than add up by reading.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `bookkeeping-record` | reads evidence | Becomes the intake that takes files. It is already the first phase and the name people and the eval use, so a separate collect command would be a duplicate. |
| `bookkeeping-categorize` | reads evidence | Real judgement step. Works on imported rows and saved rules, writes rules plus exceptions rather than a retyped journal. |
| `bookkeeping-reconcile` | reads evidence | The script does the matching; the skill explains what is left. Also catches the case where the bank export is the source of the books: matching a file to itself proves nothing, and the skill should say so. |
| `bookkeeping-report` | reads evidence | Phase 4 and already the monthly report people hand over; figures computed from the record instead of summed from prose. No second 'monthly report' template is needed. |
| `bookkeeping-accounts-payable` | becomes template | One document from one kind of material: payment-proposal. |
| `bookkeeping-accounts-receivable` | becomes template | One document from one kind of material: receivables-ageing. |
| `bookkeeping-tax-prep` | becomes template | In practice it is a handover binder: year-end-handover. The current text is United States only (1040, 1120, 1099). |
| `bookkeeping-payroll` | becomes template | Today it calculates withholdings with no rate source, so rates come from the model's memory. The useful version checks the payroll provider's run and prepares the journal. Move it in wave 2; until then the skill should at least refuse to use a tax rate the user has not supplied. |
| `bookkeeping-chart-of-accounts` | keep | It writes an input that categorize reads (chart-of-accounts.md), not a document drawn from evidence. When the user's ledger export already carries a chart, record should use that one. |

</details>

## accounting

**Way of working:** Fixed order, own files cited. **Commands:** `/accounting-create`; `/accounting-analyze` imports.

**Who and when:** A controller, accountant or accounts consultant during a month-end or year-end close, and again when the auditor asks for support. They have an accounting system that has already posted the journals; they export the general ledger and trial balance and spend their days on reconciliations, accruals, explanations of movements and the file the reviewer or auditor opens.

**Why this way:** The close is a sequence: adjust before statements, statements before closing entries. The gates in workflows/accounting.yml are right and stay. But the material enters too late in the user's reality: phases 1 to 4 rebuild a journal, ledger and trial balance the system already has. They should be produced and proved by script from the export, so that the person's time goes to phase 5 (adjustments) and to the workpapers. The secondary mode is collect-and-create: workpapers such as an account reconciliation, a roll-forward or movement comments are chosen freely, each from the same ledger. accounting-audit is really works-on-the-artefact-itself, since it tests an existing balance against documents, but as a document it is one workpaper among others.

| Material | Covers | Formats |
| --- | --- | --- |
| `ledger` | general ledger or journal detail for the period, with account, date, entry number, text, amount and who posted it | XLSX, CSV, SIE 4 |
| `statements` | trial balance, opening balances, prior-period and prior-year statements | XLSX, CSV, SIE 4, PDF |
| `bank` | bank statements and balance confirmations at period end | CSV, OFX, CAMT.053 XML, MT940, PDF |
| `openitems` | customer and supplier sub-ledgers at period end | XLSX, CSV |
| `assets` | fixed asset register, prepaid, accrual, deferred revenue and loan schedules | XLSX, CSV |
| `payroll` | payroll reports, holiday and bonus liabilities | XLSX, CSV, PDF |
| `receipts` | invoices, receipts and other documents behind single entries | PDF, images, e-invoice XML |
| `contracts` | customer, lease and loan contracts that decide the accounting treatment | PDF, DOCX |
| `policy` | accounting policies, close checklist, approval limits, system user roles, the auditor's request list | DOCX, PDF, XLSX, MD |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `account-reconciliation` | Balance sheet account reconciliation | The reviewer of the close, later the auditor | all of: ledger; any of: bank, openitems, assets, payroll | the other side is not dated at period end, or items that cleared after period end cannot be checked | first |
| `flux-commentary` | Movement analysis with explanations | The finance manager who reviews the close and must explain it upwards | all of: statements for two periods; ledger to explain from entries | only trial balances are given, so movements can be shown but not explained; or no threshold is agreed | first |
| `rollforward-schedule` | Roll-forward schedule (prepaid, accrued, fixed assets, deferred revenue, loans) | The reviewer and the auditor; it is also the support for the adjusting entries in 05-adjust.md | all of: ledger; any of: assets, contracts, receipts | no opening schedule from the previous period, or a line has no document | first |
| `close-package` | Close package: index, status and open points | The CFO or client who signs off the period | all of: statements; the phase artifacts so far | a balance sheet account above the threshold has no reconciliation; it lists which | first |
| `materiality-memo` | Materiality and unadjusted differences | The engagement lead or finance manager who decides adjust or pass | all of: statements | the base is interim or unusual (loss year, one-off items), or no list of known differences exists | first |
| `account-test` | Test of an account against its documents | The auditor, owner or manager who suspected the balance | all of: ledger, receipts | documents were found for only part of the sample; those count as exceptions, not as passed | first |
| `control-matrix` | Control matrix | The owner, board or auditor who asked how errors and fraud are caught | nothing; policy and ledger (who posted what) make it factual | built from a description only, with no list of roles or of who can post and approve | converted |
| `audit-request-tracker` | Auditor's request list with status and where each item is | The external audit team, weekly during fieldwork | all of: policy (the auditor's list) | the list has no owners or dates | later |
| `accounting-position` | Accounting position memo | The auditor and the CFO, for a contract whose treatment is not obvious | all of: contracts | the framework (IFRS, US GAAP, local rules) or the standard's text was not supplied, so paragraphs must be checked by a person | later |

**Different from research**

- Proof is arithmetic: a trial balance is balanced or it is not. The menu's 'thin' has little meaning for figures; it applies to explanations and support.
- The citation points at an account and period or at an entry (for example 6100 in 2026-09, or entry A1042), and the script recomputes the figure. Research only checks that the words exist in the source.
- Completeness matters as much as truth. A reconciliation that cites ten real items and omits the eleventh is wrong, so the script must test that the unexplained difference is exactly zero or stated.
- Closed periods are locked. If a new export changes a closed month, the skill reports the difference per account; nothing is superseded silently.
- Every workpaper needs a preparer, a reviewer and a date. The skill fills in 'prepared with AI' and leaves the reviewer empty. It never signs.
- An explanation from the model ('higher due to seasonality') is worthless unless it names the entries that make up the movement. Otherwise it is a question to the person responsible, written as one.
- Estimates (bad debt, useful life) are the management's judgement: shown with method and range, marked as needing a decision, not as evidence.
- Order is binding for the cycle and free for the workpapers, so both a gate and a menu exist side by side.

**What the script can check**

- each entry's lines sum to zero (in SIE 4 the specification requires this for every #VER) and the whole ledger sums to zero
- opening balance + movements = closing balance per account; within a year, this period's opening equals last period's closing; across year-end only for balance-sheet accounts, with the result carried to equity
- trial balance equals the ledger's balances account by account, both before and after adjusting entries
- assets = liabilities + equity; opening equity + net income + contributions - distributions and other named movements = closing equity; ending cash equals the cash accounts
- after closing entries every temporary account is zero and the post-closing balance still balances
- reconciliation: book balance plus and minus listed items equals the external balance; the unexplained remainder is printed
- roll-forward: opening + additions - releases = closing = ledger balance; depreciation and accrual releases recomputed from dates and terms
- flux: every account above the threshold has an explanation, and the cited entries sum to the stated part of the movement
- gaps in entry numbers, entries dated outside the period, duplicates, round amounts and late manual entries, as a list for a person to judge
- sample selection is reproducible: method, population total and seed are written down
- materiality levels recomputed from the stated base and percentage

**Risks**

- A clean check looks like an audit. The script proves arithmetic and that documents exist, not that the revenue belongs in the period. The text must say so and the reviewer field stays empty.
- Explanations are where the model invents. The template must allow 'not explained, ask <role>' and count it as an acceptable outcome.
- Large ledgers (100,000 rows and more) must never pass through the model; only totals, exceptions and samples do.
- Ledger exports hold employees' names and the initials of who posted (SIE has a field for it). Keep them local and out of the artefacts except in the control matrix, by role.
- Accounting framework: statements and position memos differ between IFRS, US GAAP and local rules. Record the framework in the entity profile and never cite a paragraph from memory as if it were checked.
- Two ways to do phases 2 to 4 (import or write) make those skills longer; keep the choice in accounting-analyze and record it once.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `accounting-analyze` | reads evidence | First phase and natural intake; the eval and people use the name. Takes the export instead of asking for documents one by one. |
| `accounting-journal` | reads evidence | With a system export: import and check numbering and balance. Without one: write entries as today. |
| `accounting-ledger` | reads evidence | Pure arithmetic; the script posts and the skill reports breaks. Candidate for merging later, not now. |
| `accounting-trial-balance` | reads evidence | Pure arithmetic plus the search for an error. Should compare with the system's own trial balance. |
| `accounting-adjust` | reads evidence | The step with most judgement. Each entry should cite a contract, invoice or roll-forward line. |
| `accounting-adjusted-balance` | reads evidence | Pure arithmetic, script-made; kept because phases 7 and 8 require 06-adjusted-balance.md. |
| `accounting-statements` | reads evidence | Handed over as it is; figures should be computed from the adjusted balance through a visible account-to-line mapping. |
| `accounting-close` | reads evidence | Closing entries are mechanical and checkable; the step also marks the period as closed in the record. |
| `accounting-reconciliation` | becomes template | The most repeated workpaper of all, one per account, so today's single reconciliation.md is overwritten by the next account. As a template it gets one file per account. |
| `accounting-variance` | becomes template | flux-commentary for period against period; its budget comparison duplicates finance-review and goes to budget-vs-actual in finance. |
| `accounting-materiality` | becomes template | One memo with a fixed calculation and a list. |
| `accounting-audit` | becomes template | One workpaper: scope, sample, exceptions, conclusion. Confirmation with third parties stays a task for a person. |
| `accounting-controls` | becomes template | A design document that needs no ledger; works as an 'any time' template. Wave 2, so the skill stays until then. |

</details>

## finance

**Way of working:** A record that is refreshed. **Commands:** `/finance-create`; `/finance-assess` refreshes.

**Who and when:** A CFO, finance manager or founder in the week after the books close, or before a board meeting, lender call or funding round. They hold twelve or more months of actuals, a budget spreadsheet, last month's forecast, a customer or subscription export and a hiring plan. The question is the same every month: where are we against plan, what has changed since last time, how long does the cash last, what should we decide?

**Why this way:** New actuals arrive every month, and every earlier forecast stays interesting because it is compared with what happened. The core is therefore a refreshed record with versions: actuals per month, one frozen budget, numbered forecast versions and a log of assumptions. Documents are then chosen from it, so collect-and-create is the second half. The six-phase workflow is right once a year, as the annual plan and budget, and stays for that. It does not fit the monthly rhythm: finance-review requires 05-model.md, so today nobody can review a month without first building a multi-year model with valuation, and 06-review.md is overwritten each month. The monthly templates solve this without touching the gate.

| Material | Covers | Formats |
| --- | --- | --- |
| `statements` | monthly income statement, balance sheet, trial balance and cash flow, preferably 12 months or more | XLSX, CSV, SIE 4, PDF |
| `ledger` | ledger detail by account and cost centre, to explain a variance | XLSX, CSV, SIE 4 |
| `bank` | bank balance and movements, the true start of any cash forecast | CSV, OFX, CAMT.053 XML, MT940 |
| `openitems` | unpaid customer and supplier invoices, for the coming weeks' cash | XLSX, CSV |
| `budget` | the approved budget by month, account and department | XLSX, CSV |
| `forecast` | earlier forecast versions with their date | XLSX, CSV |
| `customers` | customer or subscription list with start, end, plan and revenue; acquisition spend by channel; sales pipeline | CSV, XLSX |
| `headcount` | staff cost by team, hiring plan with start months | XLSX, CSV |
| `contracts` | loan agreements with covenants, leases, large customer contracts | PDF, DOCX |
| `market` | comparable companies, benchmark reports, exchange and interest rates the user has chosen | PDF, XLSX, MD |

| Artefact | Title | Handed to | Needs | Thin when | When |
| --- | --- | --- | --- | --- | --- |
| `budget-vs-actual` | Budget against actual, with reasons | The management team and each budget owner, monthly | all of: statements, budget; ledger to explain | no ledger detail (differences shown but not explained), the month is not closed, or budget and actuals use different accounts | first |
| `cash-forecast-13-week` | 13-week cash forecast | The CFO weekly; the bank or owners when cash is tight | all of: bank, openitems; headcount or payroll figures and contracts for fixed payments | no payment history to base collection dates on, or known large payments (tax, loan, bonus) not confirmed | first |
| `forecast-update` | Forecast update and what changed since last time | The CEO and board | all of: statements, forecast | fewer than 12 months of actuals, or the previous forecast has no assumptions written down | first |
| `board-finance-pack` | Finance section of the board pack | The board | all of: statements, budget; any of: forecast, bank | no forecast, so it tells what happened but not where the year ends | first |
| `scenarios` | Scenarios for one decision | Whoever takes the decision: hire, price, invest, stop | any of: statements, forecast, budget | the ranges come from judgement and not from the company's own history; they are then listed as assumptions | first |
| `runway-stress-test` | Runway under pressure | Founders and board; sometimes the lender | all of: bank, statements | no open items, so late payment can only be modelled as a percentage | first |
| `unit-economics` | Unit economics | Investors and the growth team | all of: customers, statements | no start and end dates per customer (churn is then an average, not cohorts), or acquisition spend is not split by channel | first |
| `financial-health` | Financial health in ratios | An owner, lender or buyer who wants a quick view | all of: statements | one period only, so no trend; or no benchmark source, in which case no comparison with the industry is made | first |
| `sensitivity-table` | What moves the result most | The CFO or investor who questions the model | any of: forecast, budget; or 03-forecast.md or 05-model.md | the drivers are not separate inputs, so they cannot be varied one at a time | converted |
| `lender-report` | Lender report with covenant headroom | The bank, quarterly | all of: contracts, statements | the agreement's own definitions (for example EBITDA) are not in the material; standard definitions must not be used instead | later |
| `investment-case` | Business case for an investment | The management team or board that approves the money | any of: statements, budget, contracts (quotes) | the benefits have no source or owner | later |
| `investor-update` | Monthly investor update | Existing investors | all of: statements, bank; any of: customers, forecast | the key figures were defined differently in the last update | later |

**Different from research**

- Half of the material is about the future. Three things must be kept apart in every table: actual (from a file), assumption (someone's choice, with name and date) and calculated (from the other two). Research has only 'evidence' and '(assumption)'.
- An assumption is not a weakness here, it is the product. The rule is not 'prefer leaving it out' but 'write who chose it, when, on what basis, and how much the result moves if it is wrong'.
- Refresh is the normal case. Every new run starts with what changed since last time, split into new actuals, changed assumptions and corrected errors.
- Old versions are kept as evidence, not only as backup: forecast accuracy is measured by comparing version 3 with what happened.
- The budget is frozen once approved. A changed budget is a new version with a reason, never an edit.
- Figures are recomputed by running the calculation again, and must tie to the closed books: actuals in the board pack equal the reconciled trial balance.
- The reader's authority matters: a lender's figures follow the loan agreement's definitions, a board's follow last month's. The same word may have two values, so each artefact names its definition.
- Confidential in another way: salaries, runway and valuation are sensitive inside the company too. Each artefact says who it is for, and pay is shown per team, never when a team has so few people that a salary can be worked out.

**What the script can check**

- monthly actuals sum to the year and tie to the trial balance in the shared record; a restated closed month is listed
- budget minus actual for every line, and the lines sum to the totals; favourable or unfavourable follows from the account type
- department budgets sum to the approved total
- opening cash + in - out = closing cash for each week or month, and opening cash equals the bank balance on that date
- the three statements hang together in forecasts: balance sheet balances and cash agrees
- the forecast bridge adds up: old forecast + new actuals + changed assumptions + corrections = new forecast
- runway, break-even, ratios, CAC, LTV and payback recomputed from their stated inputs and formula; division by zero or a negative base is named, not printed as a percentage
- every input in a calculation is marked actual, assumption or calculated, and each assumption has a source or owner
- scenarios differ only in the variables listed as different
- covenant figures recomputed from the definition written in the artefact, with headroom
- forecast accuracy per version against later actuals

**Risks**

- A Markdown table of 36 months is not something a finance person can work with; they will retype it into a spreadsheet and the check is lost. A CSV beside the document solves the retyping (the owner's question 5).
- Neat scenarios give false certainty. Show the assumptions that carry the result first, and never a single runway figure without the assumption behind it.
- Benchmarks, tax rates, exchange rates and valuation multiples from the model's memory look like facts. Rule: a source file from the user, or 'no benchmark'.
- Valuation and advice on funding come close to financial advice; keep the disclaimer and describe ranges, not recommendations to buy or sell.
- If finance reads the record before the month is closed, two versions of the month circulate. Each artefact must state 'closed' or 'preliminary'.
- The research evaluation showed no measurable gain over plain Claude yet. Here the gain should come from recomputed figures and the month-to-month comparison, so test the second month, not only the first.

<details><summary>Existing skills and what becomes of them</summary>

| Skill | Becomes | Why |
| --- | --- | --- |
| `finance-assess` | reads evidence | First phase and natural intake and refresh. Must still work from figures pasted in the message, as its eval does. |
| `finance-plan` | reads evidence | A yearly conversation about goals and assumptions. Its assumptions should be saved as inputs that later steps calculate from. |
| `finance-forecast` | reads evidence | Named by analytics-analysis and required by phase 4. Saves each run as a dated version. |
| `finance-budget` | reads evidence | The annual budget is handed over as it is, and becomes the frozen version that budget-vs-actual reads. |
| `finance-model` | reads evidence | Needed for fundraising. In Markdown it is a memo about a model; the calculation must live in a script with an input file so it can be run again. |
| `finance-review` | reads evidence | Stays as the last phase of the planning cycle. Outside a run it should point to budget-vs-actual and forecast-update, since its gate asks for 05-model.md. |
| `finance-scenario` | becomes template | One document for one decision: scenarios. |
| `finance-cashflow-stress` | becomes template | One document: runway-stress-test. |
| `finance-unit-economics` | becomes template | One document with a clear material need, a good test of the 'not yet' answer. |
| `finance-ratios` | becomes template | One calculation from the statements: financial-health. Its industry medians 'where known' come from memory and must need a source. |
| `finance-sensitivity` | becomes template | One table on top of an existing forecast. Wave 2, so the skill stays until then. |

</details>
