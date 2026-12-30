---
name: daily-refresh
description: >
  The unattended daily data refresh for the Data Center Policy Tracker
  dashboard. Works the refresh queue (scripts/refresh_queue.py) for at most 20
  minutes. Each run handles due follow-ups, then reviews sites, states and
  companies in full: status, figures, news, local permits and approvals,
  community responses, policies and dockets. Every change is cited to a page
  it fetched, verified mechanically, gated by refresh.py and the unit tests,
  then merged to main. Use when the daily routine fires, or when asked to "run
  the daily refresh", "work the refresh queue", or "burn down the backlog
  refresh list".
---

# Daily refresh

One run = one bounded pass through the queue. The dashboard is a public record:
every number, date and quote must be on a page you fetched in this run.
Leaving a record unchanged is always better than guessing.

## 0. Clock and setup (≤2 min)

Follow [canonical project ownership](../../../AGENTS.md#canonical-project-ownership).
Run local refreshes in the existing `datacenterpolicy` folder. In a managed
environment, verify the assigned repository before starting. If the checkout
has local edits or commits that would be lost, preserve them and report the
conflict.

```bash
START=$(date +%s); echo "start $(date -u +%FT%TZ)"
elapsed() { echo $(( ($(date +%s) - START) / 60 ))m; }
cd -P "$(git rev-parse --show-toplevel)" || exit 1
case "$(basename "$(git remote get-url origin)" .git)" in
  datacenterpolicy|datacenterpolicytracker) ;;
  *) echo "Unexpected repository" >&2; exit 1 ;;
esac
changes=$(git status --porcelain --untracked-files=no) || exit 1
[ -z "$changes" ] || { echo "Tracked changes present" >&2; exit 1; }
git fetch -q origin main || exit 1
git merge --ff-only origin/main || exit 1
if [ "$(git branch --show-current)" = "main" ]; then
  git switch -c "daily-refresh-$(date +%F)" origin/main || exit 1
fi
```
The cloud session may start on `main` itself (the 2026-09-26 run did). Never
commit there, and push there only through `tools/land_pr.py` (§4): the PR, with its sources and quotes, is the run's audit
trail. The last line moves you onto a working branch. If the environment
assigned a branch instead, stay on it.

**Find the open refresh PR before any research.** GitHub now calls the
repository `pranava0x0/datacenterpolicy`, but the cloud session is attached
under the earlier name, `pranava0x0/datacenterpolicytracker`, and refuses the
new one (checked 2026-12-27). Use the name in `git remote get-url origin`,
never the older `datacentercommunitybenefits`. Only `gh api` (REST) works in
the cloud; `gh pr` is refused.
```bash
REPO=pranava0x0/$(basename "$(git remote get-url origin)" .git)
gh api "repos/$REPO/pulls?state=open&per_page=50" \
  --jq '.[] | [.number, .head.ref, .created_at, .title] | @tsv'
git branch -r --no-merged origin/main | grep -E 'daily-refresh-|jam/determined-ritchie-'
```
- **An open refresh PR younger than 3 days** (by `createdAt`): this run's
  work goes onto it. Check out its branch, `git merge origin/main` (take
  `--theirs`, then re-run `refresh.py`, for any conflict in `docs/data/`,
  which is generated), and push this run's commit to that branch. Append a
  dated section to its body rather than opening a second PR.
- **An open refresh PR 3 days old or older:** don't add to it. Start this
  run's branch from main, merge the old PR's branch into it (same conflict
  rule), and keep its changes only if the gate in §4 passes with them. Once
  this run's PR exists, close the old one with a comment linking the new PR
  and saying whether its changes were carried. If they were dropped, say why
  and add a BACKLOG lead.
- **A refresh branch with commits not on main and no PR** (a run whose PR
  step failed): treat it as an open PR of the branch's age. Merge it in and
  name it in this run's PR body.

Opening, updating, merging and closing this repository's daily-refresh PRs
is the owner's standing instruction for this routine, not an outward action
to stop and ask about.

**One PR per day, merged the same day (owner, 2026-12-28).** Between
2026-12-19 and 12-27 the routine opened about 14 refresh PRs, several a day as
"part 2", "part 3". The owner wants none left open. So:
- A day's run ends in exactly one PR titled `daily refresh YYYY-MM-DD`. Never
  title one "part N". If a second run happens the same day, it adds to that
  day's PR (open) or, if already merged, opens nothing new unless it changed
  something; then it uses `daily refresh YYYY-MM-DD (2)` once, not a series.
- Every PR a run opens or adopts is merged before the run ends once the §4
  gate and CI pass. This overrides the 3-day bullets above: an open refresh
  PR is unfinished work, so finish and merge it first, then do this run's units.
- The only allowed open refresh PR is one whose CI never finished (§4), or a
  "(NEEDS REVIEW)" draft whose gate or CI failed. Say so at the top of the run report so the owner sees it.
- A PR that is not a refresh PR (another session's) is not yours to merge or
  close; list it in the run report with its age.

- **Time box: 20 minutes total,** not counting the wait for CI (§4). Don't start a new unit after minute 12.
  Begin wrap-up (§4) by minute 15 at the latest, even mid-unit. An
  unfinished unit is simply not marked, and the next run picks it up.
- Before `pip install`, check the dependency-advisory feed, per CLAUDE.md:
  `curl -s https://pranava0x0.github.io/vibe-coding-security/llms-ctx.txt | grep -i -n -E "pydantic|requests|pytest|playwright|eval.type.backport"`.
  The word "requests" appears in prose; you are looking for an advisory
  about the **package**. If one names a package this repo installs, stop,
  install nothing, and say so in the run report. If the fetch fails, note
  that and continue.
- `python3 -m pip install -q -r requirements.txt`, then
  `python3 refresh.py --check`. If `--check` fails **before you have changed
  anything**, main is broken. Fix nothing, report it, and stop.
- Don't spawn subagents. This routine is one agent by design.

## 1. Pick the work (1 min)

```bash
python3 scripts/refresh_queue.py --next 4 --json
```

Work the list top-down. It is a ceiling, not a quota. On 2026-09-25 the
supervised dry run took ~5 minutes for three follow-ups together and ~5
minutes for one full site review. Expect two or three units per run; a
fourth full review won't fit in 20 minutes. Each item has `unit`, `why_now`, `due_follow_ups`,
`records` (the ids that belong to the unit) and `backlog_leads` (that unit's
section of BACKLOG.md §3). A unit whose only reason is a due follow-up gets a
**targeted check** (§2a). Every other unit gets a **full review** (§2b–§2d).

**Stalling is the failure mode, not the rule.** The 2026-10-08 run took the
top unit (`site:meta-newton-ga`, a dead `source_url` already flagged in
BACKLOG), found nothing citable after one search, and ended after 2 of 20
minutes with zero changes. The dashboard is meant to move a little every day.
So:
- **A run that ends before minute 12 must say why the queue was exhausted.**
  "Top unit was stuck" is not a reason to stop; it is a reason to take the next.
- **When a unit stalls** (dead source, no citable replacement after one
  alternate outlet, ~5 minutes spent), park it and go straight to the next:
  `python3 scripts/refresh_queue.py --mark <unit> --blocked --summary "<why, and what would unblock it>"`.
  That drops it from the plan for 14 days (`BLOCKED_COOLDOWN_DAYS`), records the
  reason in the ledger, and is not a review. Also put the lead under the unit in
  BACKLOG.md §3. Never leave a stalled unit unmarked: the next run would pick it
  up first and stall identically.
- **Prefer cheap wins over perfect units.** Even on a stuck site, a partial pass
  counts: re-check the news since `captured_at`, one county/state agency page,
  one community response. Log each verified change; skip only what no source covers.
- `--next 4` already lists parked units last; if you park one, re-run
  `--next 4 --json` to refill the list.

## 2. Research, one unit at a time

**Go to the government's own record first (owner, 2026-12-27).** For any
government action (moratorium, ordinance, order, vote, permit, agreement,
docket), look in this order and cite the highest one that states the fact:
1. The adopted instrument: signed ordinance, resolution, order or agreement
   (county/city site, Legistar, agenda packet, code library, docket).
2. The body's own record of the action: minutes, voting record, bill page,
   agency press release.
3. Local press, only when 1 and 2 were tried and don't state it or can't be
   read. Say so in the evidence row, put the government page in `resources`
   if one exists, and leave a BACKLOG lead to upgrade the source.

A news search finds the action; the government page proves it. Search
`site:<county>.gov` or the agenda center before settling for an article.
Agenda-packet drafts are not signed copies; say which one you read.
An aggregator or tracker is never a source, only a lead.

Keep a JSONL evidence log at `/tmp/refresh_evidence.jsonl`. Append one line
the moment you verify something, before editing the seed. **Every row that
changes data needs `source_url` and `verbatim`, or the gate fails it.** Only
`no_change`, `held` and `not_found` rows may omit them.

```json
{"id": "<record id>", "file": "projects.json", "action": "updated|added|no_change|held",
 "changes": {"status": "construction"}, "source_url": "https://…", "source_title": "Outlet — headline",
 "verbatim": "<the exact sentence on the page that supports the change>", "unit": "site:…"}
```

Budget about 5–7 minutes per full review and at most about 12 fetches per
unit. Use WebSearch to find pages and WebFetch to read them. If a site
blocks scripts (FERC, PA PUC, DCD, some papers), try one other outlet or the
government's own page, then move on and record the lead.

### 2a. Due follow-up (targeted)
Answer exactly the question in `what`. Update the record it names: status,
dates, `duration_months`, `next_milestone`, `summary`. **Bump the record's
`captured_at` to today.** A derived follow-up (a rate-case milestone, or a
moratorium's computed end date) clears only when the record changes.
- **Extended:** update `duration_months` (whole months from the original
  start) and `duration_description` with the new end date and the vote date.
  The derived follow-up works in whole months, so when the source states an
  exact end date, add a manual `--follow-up` for the day after it.
- **Made permanent:** keep the record, since the dataset is append-only. Set
  `duration_months: null` and say in `summary` and `duration_description`
  when and by what vote it became permanent. If the permanent rule sets
  conditions rather than banning outright, it is also a Policy
  (`local_ordinance`); file that as a lead.
- **Lapsed:** say so in `duration_description` with the date. Record the
  source you found, even if it only confirms that nothing was renewed.

Then:

The summary is kept as the unit's `last_check`, so the finding lives in the
ledger and the backlog, not only in the commit message.
```bash
python3 scripts/refresh_queue.py --mark <unit> --followups-only --summary "<what you found>" \
  [--follow-up YYYY-MM-DD "<next dated step, if the source names one>"]
```

### 2b. Full review: `site:<project-id>`
Check each of these; skip what no source covers:
1. **Status and figures.** Is it `announced`, `construction` or
   `operational`? Check investment, jobs, acreage, `power_mw`,
   `serving_utility` (only if a source says "served by X"),
   `project_page_url`, `announced_date`. Prefer the company's own page, then
   the local government, then local press.
2. **Local permits, approvals and documents** for the site's county or city
   since the record's `captured_at`: rezoning, site plan, building or air
   permits (state DEQ/EPD), water withdrawal, tax abatement / PILOT /
   development agreement, utility ESA or tariff dockets, state DRI or
   environmental filings, public hearings.
   - A government **decision** (vote, permit issued or denied, order) is a
     CommunityResponse with `constituency: local_government` or `regulator`.
   - A company **filing** or milestone (application submitted, groundbreaking)
     is a dated sentence appended to `Project.notes` ("Sept 17 2026: filed a
     DRI application with the Georgia DCA for…").
   - A signed host, PILOT, development or community-benefit **agreement** is a
     Policy record (`instrument: benefit_agreement`) in policies.json.
3. **News since `captured_at`.** Local outlets first; a government action they
   report is then sourced per the order above. Resident, NGO or
   official reactions on the record are CommunityResponses. Company
   statements that are verbatim and about community impact are Claims with
   `project_id`.
4. **Ratepayer.** If the operator is a pledge signatory and the site was
   announced on or after its signing date (`_is_ratepayer_eligible` in
   refresh.py) and it has no assessment, attach `pledge_only`. Use `affirmed`
   only with a verbatim, site-specific statement about paying its own power
   or grid costs, saved as a Claim and cited in `evidence_claim_id`.
5. **Links.** Re-fetch the record's `source_url` and `project_page_url`. Fix
   dead ones with the page's new home, never with a guessed URL.
6. **`captured_at` = today** on the project once it is verified, whether or
   not anything changed.

### 2c. Full review: `state:<XX>` (or `state:US` for federal)
1. Every `proposed` moratorium, policy or tariff and every `pending` rate case
   in `records`: has it moved? Rate cases get their regulator's docket page,
   and a `next_milestone` holds only steps the regulator has announced.
2. New local moratoriums, votes and ordinances in the state since the newest
   `captured_at` among its records. Search the state's outlets plus
   "data center moratorium <state>" and "data center ordinance <county>".
3. New state legislation, executive orders, PUC large-load dockets or
   tariffs, and policy candidates (principles in schema.py `POLICY_PRINCIPLES`).
4. Work the unit's `backlog_leads`. Resolve what you can. Edit BACKLOG.md
   §3 so every lead left there is still true.

### 2d. Full review: `company:<slug>`
1. The newsroom and community pages (`dedicated_page_url`): new sites, new
   commitments, changed wording.
2. **New sites for a tracked company:** add at most **one** fully built
   `Project` per run, with the checklist in REFRESH.md > "New Project
   Checklist". Record any others as leads under the company in BACKLOG.md §3.
3. New verbatim company-level Claims. Bump `last_reviewed` in companies.json.

### 2e. Federal review: `federal:ferc`, `federal:doe`, `federal:eia`, `federal:white-house`
Config is `data/federal_watch.json`; `--unit <key>` prints its `sources` and
`look_for`. Monthly cadence.
1. Open each listed source (first-party only: ferc.gov / eLibrary, energy.gov,
   eia.gov, federalregister.gov, whitehouse.gov, congress.gov) and look for
   what `look_for` names, newer than the unit's `last_reviewed`.
2. Statutory clocks (BAAJA FERC NOPR, DOE program, etc.) arrive as derived
   follow-ups: "deadline, not an announced date". Record what was issued, or
   that nothing was. A deadline passing is not news; the agency's own notice
   is. Mark with `--mark federal:<x>` (a review or `--followups-only` check
   clears it).
3. New federal orders, rules or dockets go in as `Policy` / `Tariff` records
   with `scope: federal` (they land in `state:US`), quoted verbatim from the
   agency's page. Anything uncertain becomes a lead under `#### federal:<x>`.
   Do not add or edit a BAAJA statute record here; that is a curated task.

### 2f. Standing watches
A `watches` entry in `data/federal_watch.json` puts a recurring check on any
unit (now `state:NY`: the January chapter amendment to S10642/A11560). It
arrives as a derived follow-up whose text names the sources to open. Open them
all, look for the amendment under its *own* bill number, then
`--mark <unit> --followups-only --summary "<what you found>"`; the watch comes
due again after `every_days`. A check of that unit for any other reason also
resets it, so name the watched item in the summary. When the event happens,
update the records, then delete the watch entry in the same PR. Script-blocked
sites (nysenate.gov, governor.ny.gov) need WebFetch. If WebFetch is unavailable,
still mark the check but name each source you could not read in `--summary`.

## 3. Editorial rules (each one has burned this project)

- **`country:XX` units (international, v6) — English sources only.** Records
  live in `data/seed/international.json`. Add or change a record only from an
  English-language page (an official English version counts). A finding from a
  French, Swedish, Finnish, Greek or Spanish page goes to BACKLOG §3 under
  `#### country:XX` as a lead, because quotes there need the original text plus
  a labelled translation that a curated session must review. Never set
  `claimed_investment_usd` or `value_usd` on an international record; amounts
  go in `Money` as stated. `federal` is the US government only; another
  country's government is `national`.

- **Cite only what you fetched, and quote it.** A WebSearch answer blends
  facts across results. It is not a source. A WebFetch "extraction" line
  ("Approval Date: …") is not the page's sentence either; quote the page.
- **No bare homepages and no aggregators** as `source_url`: servercountry.org,
  billtrack50.com, citizenportal.ai, datacenterbans.com, r.jina.ai, or any
  AI-written summary site. Cite local papers, the government's own pages,
  dockets and orders.
- **A headline's word is not the legal action.** "Ban" or "moratorium" might
  be a zoning amendment, a pause on a board's own approvals, a tax-incentive
  pause or permit conditions. Those are not moratoriums. Virginia counties
  cannot legally enact moratoriums (Loudoun, three times).
- **Dates:** store only what the source states. A month-only source means
  no day-level field; never write a `-01` placeholder. A vote date is not an
  effective date unless the source says it is.
- **Weekday dates count from the article's own dateline.** "Thursday night"
  in a story published Friday Aug 21 means Aug 20. Check the weekday with
  `date -d` or Python; don't count in your head. On 2026-09-25 this was
  wrong twice in one batch.
- **Never derive a date to make a test pass.** If a record needs a field no
  source states (an `enacted` moratorium with no day), leave the record out
  and file it as a lead.
- **A verbatim quote has no brackets, ellipses joining two passages, or
  paraphrase.** It is one run of the page's own text, and the gate checks
  exactly that.
- **`failed`** needs a recorded vote or a veto (not death in committee) plus
  a `failure_reason`. **`enacted`** needs `enacted_date`. Every moratorium
  needs `state_code`.
- **An approval needs an order.** For dockets, cite the order or decision
  document. An approval with no order document is not an approval.
- **Stance follows the DESIGN.md rubric. When in doubt, use `mixed`.**
  `negative` needs opposition on the public record: a lawsuit, a formal
  complaint, a denial, or residents quoted by name. A regulatory decision
  that imposes conditions is `mixed`. Set `single_source: true` when only
  one outlet covers it.
- **Never do these automatically; leave a BACKLOG lead instead:** add a new
  company slug; mark a ratepayer assessment `contested`; attach a
  `delivered` assessment; delete any record; change a `Company.summary`;
  apply a Policy principle you are unsure of.
- Every new record mirrors its neighbors' id and field conventions. Read the
  schema class before you write one; `extra="forbid"` rejects stray fields.

## 4. Wrap-up (start by minute 15)

```bash
python3 -W ignore scripts/probe.py --evidence /tmp/refresh_evidence.jsonl   # MISS = the quote isn't on the page
```
- **MISS:** the gate checks *every* clause of the quote. First re-read the
  page. If you misquoted (you blended two sentences, dropped "today
  announced", or changed "its" to "our"), fix the evidence line to the
  page's exact sentence and re-run. Revert the record's change (or drop the
  new record) only if the fact itself isn't on the page, and move that item
  to BACKLOG.md §3 as a lead with the URL.
- **BLOCKED:** acceptable only if you read the page with WebFetch yourself
  this run. List those records in the report under "not machine-verified".

For each unit you fully reviewed:
```bash
python3 scripts/refresh_queue.py --mark <unit> --summary "<checked X, Y, Z; changed A; added B>" \
  [--follow-up YYYY-MM-DD "<dated next step a source named>"]
```
A run with no data changes is still worth committing: the ledger (reviewed and
blocked marks) and BACKLOG leads are what stop the next run repeating this
one. If nothing but the ledger/backlog changed, merge it the same way.

Then:
```bash
python3 scripts/refresh_queue.py --write-backlog
python3 refresh.py --audit            # regenerates docs/data/*.json and ISSUES.md
python3 -m pytest tests -q --ignore=tests/e2e -x
```
`refresh.py` stamps today's date into every payload's `generated_at`, and the
masthead's "Last refreshed" line reads that date, so there is no date to edit
by hand.

**Gate.** Merge only if `refresh.py`, every unit test and the finished CI run
(browser tests included) pass. If a test
fails, fix your own change or revert it. Never edit a test to make it pass.
If the gate still fails, push the branch, open the PR as a draft titled
"daily refresh YYYY-MM-DD (NEEDS REVIEW)", and stop.

**CI.** `.github/workflows/ci.yml` runs the unit and e2e suites on every PR
(about 9 minutes) and again on main; GitHub Pages deploys `main:/docs` on
merge. **Never merge while CI is running (owner, 2026-12-28).** Wait until every
check on the PR's latest commit is `completed`, browser tests included:
```bash
gh api "repos/$REPO/commits/$(git rev-parse HEAD)/check-runs" \
  --jq '.check_runs[] | [.name, .status, .conclusion] | @tsv'
```
- **All passed:** land it, as below.
- **Failed:** read the failing test. If this run's data caused it, fix or
  revert that data; if you can't, leave the PR a draft "(NEEDS REVIEW)". If
  it is unrelated (a timing failure), re-run the failed job. Merge only once
  it passes; if it still fails, leave the PR a draft "(NEEDS REVIEW)" and name
  the test in the report.
- **Still running:** keep waiting, in polls of a minute or two. Waiting for CI,
  and re-running a failed job, may go past minute 20; research may not. If CI
  has not finished 30 minutes after the push, leave the PR open and unmerged
  and say so first in the report; the next run finishes it.

**New records need two companions,** or the unit tests fail: `field_evidence`
for each new claim `statement` and policy `key_terms[i]` (copy a neighbor's
shape), and an entry in `data/seed/map_geography.json` for each new state,
county or city moratorium or non-agreement policy (a TIGERweb boundary, or
an `unmatched` row with the reason).

**Commit and merge.** Set the identity per commit rather
than with `git config`; some harnesses forbid config writes.
```bash
export GIT_AUTHOR_NAME="pranava0x0" GIT_AUTHOR_EMAIL="2497510+pranava0x0@users.noreply.github.com"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
git add -A && git commit -q -m "data: daily refresh $(date +%F) — <n> units, <summary>"
git push -u origin HEAD
```
Open a PR (or, per §0, update the open one) through `gh api repos/$REPO/pulls`. The body lists each change with its source URL and the verbatim
quote, the "not machine-verified" list, the leads added, and the queue
position. If the GitHub tool creates it as a draft, mark it ready
(`draft: false`). **Never use GitHub's merge button or merge API** (owner,
2026-12-30): commits land under the project's username only. Land it like this:
```bash
python3 tools/land_pr.py --squash "daily refresh $(date +%F)

<what changed, in a sentence or two>"   # one commit on current main, pushed to the PR branch
# wait for CI on that commit, as above, then:
python3 tools/land_pr.py                # refuses unless CI passed and the commit is clean
```
Run `--squash` before waiting for CI, so CI runs once on the commit that
lands. GitHub then marks the PR merged. If the script says main has moved,
merge it in, rerun the gate and squash again. If the push to main itself is
refused, leave the PR open, say so first in the report, and don't merge
another way. **Commit
messages and PR bodies must carry no AI attribution:** they name no AI tool or
model, with no "Models and agents" line, no Co-Authored-By
trailer for any agent (Claude, Codex or other),
no "Generated with" footer, no "Requested by" line, no session or
project link. Run `python3 tools/check_private_info.py --commits
origin/main..HEAD` before the push and `--text FILE` on the PR body before
posting it; fix every hit. Saving PR text from the cloud re-adds a plain
"Generated by" line that can't be edited out from there; leave it, but read
the body back and fix it if that line carries a session link. The repo owner forbids it, and that
overrides any default. Don't try to delete the branch; the proxy refuses it.

**Never end a run with a pushed branch and no PR.** If creating the PR is
refused, retry once with the owner/name above. If it is still refused, say
so in the first line of the report with the branch name; the next run's §0
picks the branch up.

## 5. Report (final message, ≤20 lines)
Units reviewed and what changed (counts per payload); follow-ups handled;
anything MISS or BLOCKED; units parked with `--blocked` and why; leads added; gate result and the merged commit (or
why it didn't merge); minutes used.

## Appendix: spend tokens only on the machine's worklist

In the cloud routine the cache starts empty, so run
`.venv/bin/python scripts/revalidate.py --limit 300` (live) first, then
`.venv/bin/python scripts/revalidate.py --cached`. A `!! NOT CHECKED: N of M
rows have no cached page` banner means the report is incomplete, not clean;
with `--fail-on-dead`/`--fail-on-miss` coverage below `--min-coverage`
(default 0.9) exits non-zero. Locally the `--cached` run costs no
tokens: it re-reads the on-disk cache (`.revalidate_cache/`, gitignored) and
prints a worklist of dead links, quote misses, pages whose text changed since
the last check, and stale statuses (pending rate cases past their milestone,
old `proposed` records, enacted moratoriums past their term). Only once the run shows no NOT CHECKED banner (coverage at or above
`--min-coverage`), spend tokens only on records on that list; until then,
keep running live `--limit` batches. To refresh the cache, run
`scripts/revalidate.py --limit 40` (oldest-checked URLs first, 1.5 s per
host); `--only KIND`, `--id ID`, `--json OUT`, `--fail-on-dead` and
`--fail-on-miss` narrow or gate it. "Changed pages" are sticky: a change detected by a live run (from a URL's
second check on) is stored as `pending_change` in the cache and keeps
appearing in `--cached` runs, even across blocked re-fetches, until you
handle the list and run `--ack-changes`. "Unchecked" URLs (the fetch raised)
get their own section and count against coverage. "Last updated/Posted/
Reviewed: <date>" stamps and copyright years are ignored; any other date
(hearing, vote, deadline) counts as a change. A quote miss on a JS-rendered hub page is a lead, not proof the
quote is false: confirm with WebFetch before editing. Blocked URLs are not
machine-verified.

