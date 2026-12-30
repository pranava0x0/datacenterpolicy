"""International records open on the record, not just the country page, and a
country with several levels of government gets a level chip and filter."""

from __future__ import annotations

import json

from playwright.sync_api import expect

from .conftest import DOCS

INTL = json.loads((DOCS / "data/international.json").read_text())


def _level(r):
    v = r.get("scope") or r.get("jurisdiction_level") or r.get("jurisdiction_type")
    return {"state": "regional", "city": "local", "county": "local"}.get(v, v)


def test_policy_link_opens_the_record(page, base_url):
    p = next(x for x in INTL["policies"] if x["country"] != "US")
    page.goto(f"{base_url}/#policy/{p['id']}")
    rec = page.locator(f'#world-country-body [data-id="{p["id"]}"]')
    rec.wait_for(state="attached")
    assert page.locator("#world-country").is_visible()
    assert "is-target" in rec.get_attribute("class")
    assert rec.locator("details").first.get_attribute("open") is not None
    assert page.evaluate("location.hash") == f"#country/{p['country']}/{p['id']}"


def test_rate_case_and_moratorium_links_open_the_record(page, base_url):
    for prefix, pool in (("ratecase", INTL["rate_cases"]), ("moratorium", INTL["moratoriums"])):
        r = pool[0]
        page.goto(f"{base_url}/#{prefix}/{r['id']}")
        page.locator(f'#world-country-body [data-id="{r["id"]}"]').wait_for(state="attached")


def test_country_hash_with_record_id_deep_links(page, base_url):
    p = next(x for x in INTL["policies"] if x["country"] != "US")
    page.goto(f"{base_url}/#country/{p['country']}/{p['id']}")
    page.locator(f'#world-country-body [data-id="{p["id"]}"].is-target').wait_for(state="attached")


def test_level_chip_and_filter(page, base_url):
    by_country: dict[str, set] = {}
    for r in INTL["policies"] + INTL["moratoriums"] + INTL["rate_cases"]:
        by_country.setdefault(r["country"], set()).add(_level(r))
    code = next(c for c, lv in by_country.items() if len(lv) > 1)
    page.goto(f"{base_url}/#country/{code}")
    page.locator("#world-country-body .intl-level").first.wait_for(state="attached")
    bar = page.locator("#world-country-body .intl-level-filter")
    assert bar.count() == 1
    before = page.locator("#world-country-body .world-record").count()
    bar.locator("button").nth(1).click()
    after = page.locator("#world-country-body .world-record").count()
    assert 0 < after < before
    assert bar.locator("button[aria-pressed=true]").count() == 1


def test_ban_and_rejected_proposal_are_not_called_pauses(page, base_url):
    """A standing ban, and a halt that was voted down, each keep their own name."""
    page.goto(f"{base_url}/#country/NL/nl-leiden-data-centre-ban-2026")
    card = page.locator('#world-country-body [data-id="nl-leiden-data-centre-ban-2026"]')
    card.wait_for(state="attached")
    assert "Leiden: data center ban" in card.inner_text()
    assert "Formal ban" in card.inner_text()
    page.goto(f"{base_url}/#country/NO/no-storting-capacity-halt-2026")
    card = page.locator('#world-country-body [data-id="no-storting-capacity-halt-2026"]')
    card.wait_for(state="attached")
    assert "proposed data center pause" in card.inner_text()


def test_us_comparison_shows_and_opens_a_record(page, base_url):
    """The finding shows on arrival; the table is one tap away and links records."""
    cmp = INTL["comparison"]
    share = round(100 * cmp["abroad"]["principles"]["new_power"] / cmp["abroad"]["rules"])
    page.goto(base_url + "/#world")
    expect(page.locator("#world-compare-lead")).to_contain_text(f"power supply more ({share}%")
    table = page.locator("#world-compare-body .world-compare-table")
    expect(table).to_be_hidden()
    page.locator("#world-compare summary").click()
    expect(table).to_be_visible()
    assert table.locator("tbody tr").count() >= 5
    link = table.locator("tbody a").first
    rid = link.get_attribute("href").rsplit("/", 1)[1]
    link.click()
    expect(page.locator(f'#world-country-body [data-id="{rid}"]')).to_be_visible()
