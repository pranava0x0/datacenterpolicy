#!/usr/bin/env python3
"""Fail when personal or machine details are about to become public.

This repository is public, and tool defaults keep adding session links,
co-author trailers and local paths. Covers:

    python3 tools/check_private_info.py                          # tracked files
    python3 tools/check_private_info.py --commits origin/main..HEAD
    python3 tools/check_private_info.py --text pr-body.md        # or "-" for stdin

Prints the place and the kind of match, never the matched text, so the
output itself is safe to paste.
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Rules that hold for files, commit messages and PR text alike.
PATTERNS: dict[str, re.Pattern[str]] = {
    "local path": re.compile(
        r"/Users/(?!<|\.\.\.)[\w.-]+|(?<![\w./-])/home/(?:user|claude|ubuntu)/"
        r"|/tmp/claude-\d+|-Users-\w+-|~/(?:Projects|Library|Downloads|Desktop|Documents|\.claude|\.codex)/"
    ),
    "computer name": re.compile(r"\b[\w-]+\.mynetworksettings\.com\b|\b\w+s-(?:MacBook|Mac-?mini|Mini)\b", re.I),
    "session link or id": re.compile(
        r"(?:claude\.ai/(?:code/(?:session|project)|chat|project)|chatgpt\.com/(?:c|s|codex/tasks))/?[\w/?=-]*\w"
        r"|\b(?:session|cse|cmsg|chan|env|trig|toolu)_01\w{10,}"
    ),
    "personal email": re.compile(
        r"\b[\w.+-]+@(?:gmail|googlemail|icloud|me|mac|outlook|hotmail|yahoo|proton|protonmail)\.(?:com|me)\b", re.I
    ),
}
# Trailers and footers count only where they would be published as such;
# the rule files have to be able to name them.
MESSAGE_PATTERNS: dict[str, re.Pattern[str]] = {
    "AI trailer or footer": re.compile(
        r"^\s*(?:co-authored-by:.*(?:claude|codex|anthropic|openai)|claude-session:)"
        r"|generated (?:with|by) \[?(?:claude|codex)",
        re.I | re.M,
    ),
}
COMMIT_EMAILS = re.compile(r"[\w.+-]+@users\.noreply\.github\.com|noreply@github\.com")


def find(text: str, *, message: bool = False) -> list[tuple[int, str]]:
    """(line number, kind) for every match in ``text``."""
    rules = {**PATTERNS, **MESSAGE_PATTERNS} if message else PATTERNS
    return sorted(
        (text.count("\n", 0, m.start()) + 1, kind)
        for kind, pattern in rules.items()
        for m in pattern.finditer(text)
    )


def _git(*args: str) -> str:
    return subprocess.run(
        ["git", "-C", str(ROOT), *args], check=True, capture_output=True, text=True, encoding="utf-8"
    ).stdout


def check_files() -> list[str]:
    problems = []
    for name in _git("ls-files", "-z").split("\0"):
        path = ROOT / name
        # The test spells out examples of what must be caught.
        if not name or not path.is_file() or name == "tests/test_private_info.py":
            continue
        problems += [f"file name {name}: {kind}" for _, kind in find(name)]
        text = path.read_bytes().decode("utf-8", "ignore")
        problems += [f"{name}:{line}: {kind}" for line, kind in find(text)]
    return problems


def check_commits(rev_range: str) -> list[str]:
    problems = []
    log = _git("log", "--format=%h%x1f%ae%x1f%ce%x1f%B%x1e", rev_range)
    for entry in filter(str.strip, log.split("\x1e")):
        sha, author, committer, body = entry.strip("\n").split("\x1f")
        if not all(COMMIT_EMAILS.fullmatch(e) for e in (author, committer)):
            problems.append(f"commit {sha}: author or committer is not a GitHub no-reply address")
        problems += [f"commit {sha}: {kind}" for _, kind in find(body, message=True)]
    return problems


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--commits", metavar="RANGE", help="check commit messages and identities in this range")
    ap.add_argument("--text", metavar="FILE", help='check PR or comment text from a file, or "-" for stdin')
    args = ap.parse_args()

    if args.text:
        text = sys.stdin.read() if args.text == "-" else Path(args.text).read_text(encoding="utf-8")
        problems = [f"text:{line}: {kind}" for line, kind in find(text, message=True)]
    elif args.commits:
        problems = check_commits(args.commits)
    else:
        problems = check_files()
    for p in problems:
        print(p)
    print(f"{len(problems)} private detail(s) found" if problems else "clean")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
