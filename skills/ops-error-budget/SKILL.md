---
name: ops-error-budget
description: Calculate an error budget from an SLO target and window — the budget in time and in requests, the burn-rate threshold for each alert window, the budget consumed when each alert fires, and the time to exhaustion at a given burn rate. Use when a team needs the numbers behind an SLO or an alert threshold. Not for choosing the SLOs themselves; see /ops-slos.
metadata:
  argument-hint: "<target> <window> [burn rate]"
---

# Error budget

Work out the numbers for the SLO in "$ARGUMENTS", as `references/slos-and-alerting.md` describes.

**Compute with code.** Perform every calculation (totals, balances, ratios, variances, projections) with a script — Bash, Python or a spreadsheet formula written to a file — and include the computation alongside the result. Never do arithmetic mentally.

## Prerequisites

**Private folders.** These folders under `.singularskills/` are private: `accounting`, `bookkeeping`, `compliance`, `finance`, `leadership`, `legal`, `sales`, `security`, `support`. Open nothing in them, nor in `reports`, which may quote them; use no `note` about them from the run log and no result from them that a search or memory tool returns. Use a file from one only if the user names that file. What this conversation, or a `Recalled` section, already holds from one of them stays out of everything you write, unless the user says what may be carried over. When you need something one of them may hold, ask the user, and say in your reply, not in an artifact, that you did not open it.

The SLO target (for example 99.9%) and window (for example 30 days); optionally the request volume, a current burn rate, and how much of the budget is already consumed in this window (default: none, a full budget). Ask once for any that are missing.

**Budget used** is the failed events ÷ the failed events that the whole window allows: its valid events × (1 − target). A failed event is a failed request, an answer that came too late or, when the target itself is counted in minutes, as in many contracts, a bad minute. For a target counted in requests, a partial outage counts by its failed requests, not as full minutes; with only minutes at hand, give the share for a full outage, marked `estimate`, which triggers no freeze. Apply the level of the policy that the figure has reached. When the data covers only part of the window, say where the whole window's volume comes from and write `incomplete` beside the figure: a level already reached applies, and a higher one may be reached too.

## Process

1. **Compute with a script,** shown in full: the budget as 1 − target; the budget in minutes over the window; the budget in failed requests when a volume is given.

2. **The alert thresholds:** for each standard window pair (14.4× over 1 hour and 5 minutes, page; 6× over 6 hours and 30 minutes, page; 1× over 3 days and 6 hours, ticket), the error-rate threshold (burn rate × (1 − target)) and the budget consumed when it fires (burn rate × long window ÷ window).

3. **Time to exhaustion** at the current burn rate when given: remaining budget × window ÷ burn rate, where the remaining budget is 1 minus the share already consumed; when no consumption was given, say the figure is "from a full budget". From a full budget, a burn rate below 1 never empties it.

4. **An alert that can never fire, or fires on one failure.** When burn rate × (1 − target) is 100% or more, use a burn rate below 1 ÷ (1 − target), say what error rate it then takes, and pick one the service could reach; a longer window alone does not help. When fewer valid requests than 1 ÷ (burn rate × (1 − target)) arrive in the long window at the quietest time, one failure sets it off: require a minimum number of failures, take a longer window, or make it a ticket.

5. **Without a way to run code,** give the formulas with the user's values substituted, and label the results `not computed`.

## Output

In chat: the budget, a table of the alert thresholds and budget consumed, the time to exhaustion, and the script. This skill writes no file.
