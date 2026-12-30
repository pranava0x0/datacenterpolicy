"""Landing refuses anything short of a finished, passing CI run and a clean commit."""

from __future__ import annotations

import json
import subprocess

import pytest

from tools import land_pr


def _check(id_: int, name: str, conclusion: str | None = "success") -> dict:
    return {"id": id_, "name": name, "status": "completed" if conclusion else "in_progress", "conclusion": conclusion}


@pytest.mark.parametrize(
    "checks, clean",
    [
        ([_check(1, "test"), _check(2, "check")], True),
        ([_check(1, "check", "cancelled"), _check(2, "test"), _check(3, "check")], True),
        ([], False),
        ([_check(2, "check")], False),
        ([_check(1, "test", None), _check(2, "check")], False),
        ([_check(1, "test", "failure"), _check(2, "check")], False),
        ([_check(1, "test"), _check(2, "check"), _check(3, "check", "failure")], False),
    ],
)
def test_ci_counts_only_when_finished_and_passed(checks: list[dict], clean: bool) -> None:
    assert (land_pr.ci_problems(checks) == []) is clean


@pytest.fixture
def repo(tmp_path, monkeypatch):
    """A checkout with a pushed two-commit branch, one commit under another name."""

    def git(*args: str, name: str = "pranava0x0") -> str:
        ident = ["-c", f"user.name={name}", "-c", f"user.email={land_pr.EMAIL}"]
        return subprocess.run(
            ["git", *ident, *args], cwd=work, check=True, capture_output=True, text=True
        ).stdout.strip()

    work = tmp_path / "work"
    subprocess.run(["git", "init", "-q", "--bare", str(tmp_path / "origin.git")], check=True)
    subprocess.run(["git", "init", "-q", "-b", "main", str(work)], check=True)
    git("remote", "add", "origin", str(tmp_path / "origin.git"))
    git("commit", "-q", "--allow-empty", "-m", "start")
    git("push", "-q", "origin", "main")
    git("switch", "-q", "-c", "topic")
    for i, name in enumerate(("pranava0x0", "Someone Else")):
        (work / f"{i}.txt").write_text(str(i))
        git("add", "-A")
        git("commit", "-q", "-m", f"step {i}", name=name)
    git("push", "-q", "origin", "topic")
    monkeypatch.setattr(land_pr, "ROOT", work)
    monkeypatch.setattr(land_pr.cpi, "ROOT", work)
    real_run = land_pr.run
    checks = {"check_runs": [_check(1, "test"), _check(2, "check")]}
    monkeypatch.setattr(land_pr, "run", lambda *a: json.dumps(checks) if a[0] == "gh" else real_run(*a))
    return git, checks


def _land(monkeypatch, *args: str) -> int:
    monkeypatch.setattr("sys.argv", ["land_pr", *args])
    return land_pr.main()


def test_squash_then_land_leaves_one_commit_under_the_username(repo, monkeypatch) -> None:
    git, _ = repo
    with pytest.raises(SystemExit, match="not the username"):
        _land(monkeypatch)
    assert _land(monkeypatch, "--squash", "One change") == 0
    assert _land(monkeypatch) == 0
    git("fetch", "-q", "origin")
    assert git("log", "--format=%an|%cn|%s", "origin/main").splitlines()[0] == "pranava0x0|pranava0x0|One change"
    assert git("rev-list", "--count", "origin/main") == "2"
    assert git("rev-parse", "origin/main") == git("rev-parse", "origin/topic")


def test_refuses_failed_ci_and_a_moved_main(repo, monkeypatch) -> None:
    git, checks = repo
    _land(monkeypatch, "--squash", "One change")
    checks["check_runs"] = [_check(1, "test", "failure"), _check(2, "check")]
    with pytest.raises(SystemExit, match="test: failure"):
        _land(monkeypatch)
    checks["check_runs"] = [_check(1, "test"), _check(2, "check")]
    git("switch", "-q", "main")
    git("commit", "-q", "--allow-empty", "-m", "someone else")
    git("push", "-q", "origin", "main")
    git("switch", "-q", "topic")
    with pytest.raises(SystemExit, match="main has moved"):
        _land(monkeypatch)
    with pytest.raises(SystemExit, match="main has moved"):
        _land(monkeypatch, "--squash", "Again")
