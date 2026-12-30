#!/usr/bin/env python3
"""Land the current branch on main under the username alone.

GitHub's merge button and merge API write the account's display name on the
commit they create. This moves main forward to a commit that is already
clean and tested, and GitHub then marks the pull request merged.

    python3 tools/land_pr.py --squash "Commit message"   # one clean commit on current main, pushed to the PR branch
    python3 tools/land_pr.py                             # once CI has passed on it, land it

Landing refuses unless the branch is pushed, sits on top of current main,
passes the private-details check, and every CI check on it has passed.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from tools import check_private_info as cpi  # noqa: E402

EMAIL = f"2497510+{cpi.OWNER}@users.noreply.github.com"
IDENTITY = {
    f"GIT_{role}_{field}": value
    for role in ("AUTHOR", "COMMITTER")
    for field, value in (("NAME", cpi.OWNER), ("EMAIL", EMAIL))
}
# CI must have reported; an empty list of checks is not a pass.
REQUIRED = {"test", "check"}


def run(*args: str) -> str:
    done = subprocess.run(
        args, cwd=ROOT, env={**os.environ, **IDENTITY}, capture_output=True, text=True, encoding="utf-8"
    )
    if done.returncode:
        sys.exit(f"{' '.join(args[:3])} failed:\n{done.stderr.strip()}")
    return done.stdout.strip()


def ci_problems(checks: list[dict]) -> list[str]:
    """Why these check runs do not amount to a pass; the newest run of each name counts."""
    latest: dict[str, dict] = {}
    for check in sorted(checks, key=lambda c: c["id"]):
        latest[check["name"]] = check
    problems = [f"{name}: has not run" for name in sorted(REQUIRED - latest.keys())]
    for name, check in latest.items():
        if check["status"] != "completed":
            problems.append(f"{name}: still running")
        elif check["conclusion"] not in ("success", "skipped", "neutral"):
            problems.append(f"{name}: {check['conclusion']}")
    return problems


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--squash", metavar="MESSAGE", help="rebuild the branch as one commit on main and push it")
    args = ap.parse_args()

    branch = run("git", "branch", "--show-current")
    if branch in ("", "main"):
        sys.exit("Check out the pull request's branch first.")
    if run("git", "status", "--porcelain", "--untracked-files=no"):
        sys.exit("Commit or set aside the uncommitted changes first.")
    run("git", "fetch", "origin", "main", branch)
    main_tip = run("git", "rev-parse", "origin/main")
    pushed = run("git", "rev-parse", f"origin/{branch}")

    if args.squash:
        if run("git", "merge-base", "HEAD", pushed) != pushed:
            sys.exit("The pushed branch has commits this checkout lacks. Merge them first.")
        if run("git", "merge-base", "HEAD", main_tip) != main_tip:
            sys.exit("main has moved. Run `git merge origin/main`, rebuild and test, then try again.")
        run("git", "reset", "--soft", main_tip)
        run("git", "commit", "-m", args.squash)
        if problems := cpi.check_commits(f"{main_tip}..HEAD"):
            sys.exit("Not pushed:\n" + "\n".join(problems))
        run("git", "push", f"--force-with-lease=refs/heads/{branch}:{pushed}", "origin", f"HEAD:refs/heads/{branch}")
        print("Pushed one commit. Run this again without --squash once CI has passed.")
        return 0

    head = run("git", "rev-parse", "HEAD")
    problems = []
    if head != pushed:
        problems.append("the branch and its pushed copy differ")
    if head == main_tip:
        problems.append("nothing to land")
    if run("git", "merge-base", head, main_tip) != main_tip:
        problems.append("main has moved: merge it in, then run --squash again")
    problems += cpi.check_commits(f"{main_tip}..{head}")
    repo = f"{cpi.OWNER}/{Path(run('git', 'remote', 'get-url', 'origin')).name.removesuffix('.git')}"
    checks = json.loads(run("gh", "api", f"repos/{repo}/commits/{head}/check-runs?per_page=100"))["check_runs"]
    problems += ci_problems(checks)
    if problems:
        sys.exit("Not landed:\n" + "\n".join(problems))
    # No force: if main moves in the meantime, the push is refused.
    run("git", "push", "origin", f"{head}:refs/heads/main")
    print(f"Landed {head[:7]} on main.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
