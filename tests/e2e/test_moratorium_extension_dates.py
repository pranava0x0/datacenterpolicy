"""Two curated extensions stay readable without inferring dates from narrative."""
from datetime import datetime, timezone
import pytest
from playwright.sync_api import expect


@pytest.mark.parametrize('width', [390, 1366])
@pytest.mark.parametrize('record,query,visible', [
    ('tulsa-city-2026-03', 'Tulsa', 'March 31, 2027'),
    ('calvert-county-md-2026-08', 'Calvert', 'August 28, 2028'),
])
def test_extended_date_leads_directory_and_history_stays_in_detail(page, base_url, width, record, query, visible):
    page.set_viewport_size({'width': width, 'height': 900})
    page.clock.set_fixed_time(datetime(2026, 12, 25, tzinfo=timezone.utc))
    page.goto(base_url + '/')
    page.click('#tab-government')
    page.click('#tab-moratoriums')
    page.locator('#moratorium-q').fill(query)
    row = page.locator(f'#moratoriums-tbody tr[data-id="{record}"]')
    expect(row.locator('.mor-col-duration')).to_contain_text(visible)
    expect(row.locator('.mor-col-duration')).not_to_contain_text('Originally')
    row.click()
    expect(page.locator('#md-duration')).to_contain_text('History:')
    if query == 'Tulsa':
        expect(page.locator('#md-duration')).to_contain_text('automatic expiry')
        expect(page.locator('#md-duration')).to_contain_text('blank adoption')
    else:
        expect(page.locator('#md-duration')).to_contain_text('site-plan')
        expect(page.locator('#md-duration')).to_contain_text('earlier by resolution')


@pytest.mark.parametrize('day,status', [('2028-08-27','enacted'), ('2028-08-28','enacted'), ('2028-08-29','expired')])
def test_calvert_expiry_badge_uses_curated_end_date(page, base_url, day, status):
    page.clock.set_fixed_time(datetime.fromisoformat(day).replace(tzinfo=timezone.utc))
    page.goto(base_url + '/#moratoriums')
    page.locator('#moratorium-q').fill('Calvert')
    row = page.locator('#moratoriums-tbody tr[data-id="calvert-county-md-2026-08"]')
    expect(row.locator('.mor-col-status')).to_have_text(status)
    assert page.evaluate('''() => {
      const m = state.moratoriums.find(m => m.id === 'calvert-county-md-2026-08');
      return effectiveStatus({...m, ends_on: null});
    }''') == 'enacted'  # Never infer an expiry from the description's date.


@pytest.mark.parametrize("width", [375, 1366])
def test_options_from_home_and_back(page, base_url, width):
    page.set_viewport_size({"width": width, "height": 844})
    page.goto(base_url + "/")
    page.locator('[data-topic="government"] .ledger-links [data-path-target="moratoriums"]').click()
    page.locator("#subtab-mor-options").click()
    pane = page.locator("#subpane-mor-options")
    expect(pane).to_be_visible()
    assert page.url.endswith("#moratoriums/options")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    pane.locator('a[href="#tariff/georgia-power-large-load-rules"]').click()
    expect(page.locator("#td-docket")).to_have_text("44280")
    page.go_back()
    expect(pane).to_be_visible()
    pane.locator('a[href="#moratorium/charlotte-city-2026-06"]').click()
    expect(page.locator("#md-enacted")).to_have_text("2026-06-08")
    expect(page.locator("#md-end")).to_have_text("2027-10-18")
    expect(page.locator("#md-duration")).to_contain_text("earlier")


def test_schedule_filter_and_export_preserve_dates(page, base_url):
    import csv

    page.clock.set_fixed_time(datetime(2026, 12, 27, tzinfo=timezone.utc))
    page.goto(base_url + "/#moratoriums")
    page.wait_for_selector("#moratoriums-tbody tr[data-id]")
    page.select_option("#moratorium-status-filter", "scheduled")
    page.fill("#moratorium-q", "Charlotte")
    expect(page.locator("#moratoriums-tbody tr[data-id]")).to_have_count(1)
    with page.expect_download() as dl:
        page.click("#moratoriums-csv-btn")
    with dl.value.path().open() as stream:
        row, = csv.DictReader(stream)
    assert row["enacted_date"] == "2026-06-08"
    assert row["ends_on"] == "2027-10-18"
    assert not row["lifted_date"]
    page.select_option("#moratorium-status-filter", "open")
    expect(page.locator("#moratoriums-tbody tr[data-id]")).to_have_count(0)


def test_policy_directory_does_not_infer_effect_from_adoption(page, base_url):
    page.goto(base_url + "/#policies/rules")
    page.wait_for_selector('#policy-status-filter option[value="enacted"]', state="attached")
    page.select_option("#policy-status-filter", "in_effect")
    assert not page.evaluate("filteredPolicies().some(row => row._kind === 'moratorium')")
    page.select_option("#policy-status-filter", "enacted")
    expect(page.locator("#policies-tbody tr.is-moratorium-row").first).to_be_visible()
    assert page.evaluate("filteredPolicies().every(row => row._kind === 'moratorium')")


def test_policy_options_restore_each_agreement_after_back(page, base_url):
    page.goto(base_url + "/#moratoriums/options")
    options = page.locator("#subpane-mor-options")
    page.click('#gov-level [data-level="state"]')
    expect(options.locator('a[href^="#tariff/"]')).to_be_visible()
    expect(options.locator('a[href^="#policy/"]:visible')).to_have_count(0)
    page.click('#gov-level [data-level=""]')
    for record, title in [
        ("dona-ana-county-nm-project-jupiter-cba-2025", "Community Benefits Agreement"),
        ("dona-ana-county-nm-oracle-project-jupiter-pilot-2025", "Industrial Revenue Bond"),
    ]:
        options.locator(f'a[href="#policy/{record}"]').click()
        expect(page.locator("#policy-modal")).to_be_visible()
        expect(page.locator("#pd-title")).to_contain_text(title)
        page.go_back()
        expect(options).to_be_visible()
        expect(page.locator("#policy-modal")).to_be_hidden()


def test_power_thresholds_are_independent_and_inclusive(page, base_url):
    page.set_viewport_size({"width": 375, "height": 844})
    page.goto(base_url + "/#moratoriums/options")
    tool = page.locator("#mw-compare")
    tool.get_by_role("button", name="100 MW", exact=True).click()
    for key, limit in [("ny-law", 20), ("ny-order", 50), ("ga-filing", 100)]:
        field = tool.locator(f"#mw-{key}")
        result = tool.locator(f"#mw-result-{key}")
        expect(field).to_have_value("100")
        field.fill(str(limit - 0.1))
        expect(result).to_have_text("Below threshold.")
        field.fill(str(limit))
        expect(result).to_have_text("At threshold.")
    expect(tool.locator("strong")).to_have_text(["At threshold."] * 3)
    expect(tool).to_contain_text("Household savings remain unverified")
    tool.locator("#mw-ny-law").fill("")
    expect(tool.locator("#mw-result-ny-law")).to_contain_text("Enter")
    page.click('#gov-level [data-level="local"]')
    expect(tool).to_be_hidden()
    expect(page.locator("#subpane-mor-options")).to_contain_text("$1.5 million paid")
    page.click('#gov-level [data-level="state"]')
    expect(tool.locator("#mw-ny-order")).to_have_value("50")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
