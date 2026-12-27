// Generated from community-plans.js by tools/build_preview.py.
window.__PLANNING_GUIDE__ = (() => {
// Authored examples, separate from the curated policy registry. Loaded on demand.
const SOURCES = {
  nj: {title: "New Jersey: municipal CBA guidance, Aug. 25, 2026 (pp. 3–5)", url: "https://www.nj.gov/dca/dlgs/lfns/2026/2026-13.pdf"},
  jupiter: {title: "Doña Ana County: executed Project Jupiter CBA, Nov. 12, 2025 (Exhibits A/B and remedies)", url: "https://cms2.revize.com/revize/donaanacounty/Documents/About%20Us/Economic%20Development%20Projects/Community%20Benefits%20Agreement%20(CBA)%20Executed.pdf"},
  maryland: {title: "Maryland: official review framework, Sept. 23, 2026 (Sections D–G)", url: "https://regs.maryland.gov/us/md/exec/comar/01.01.2026.16"},
  queretaro: {title: "Universidad Autónoma de Querétaro: academic collaboration agreement, February 2025", url: "https://noticias.uaq.mx/index.php/41-uncategorised/5918-se-suma-uaq-al-fortalecimiento-del-sector-tecnologico-y-la-formacion-en-innovacion-digital"},
  canelones: {title: "Uruguay: Los Teros environmental authorization, section 1(d), June 2024 (PDF)", url: "https://www.ambiente.gub.uy/oan/wp-content/uploads/2023/11/Resolucion-Ministerial-644-2024.pdf"},
  rooted: {title: "Rooted Futures Lab", url: "https://www.rootedfutureslab.io/programs-projects/data-centers-ej"},
  dashboard: {title: "Data Center Impact Dashboard: Querétaro story", url: "https://datacenterimpactdashboard.com/?introTutorial=skip&story=queretaro&country=mex"},
  tramas: {title: "TRAMAS: Querétaro community investigation", url: "https://www.tramas.digital/en/cases/queretaro/"},
  concession: {title: "Dashboard-linked concession registry screenshot (mirror inspected)", url: "https://interpolack.github.io/datacenterdata/mex/conagua-Microsoft-concession.png"},
  generators: {title: "QRO-02 Bridging Power assessment, June 2023 (mirror, pp. 5, 12, 14)", url: "https://interpolack.github.io/datacenterdata/mex/EIA-generator-Microsoft.pdf"},
  conagua: {title: "CONAGUA: groundwater availability by aquifer", url: "https://sigagis.conagua.gob.mx/gas1/sections/Edos/queretaro/queretaro.html"},
};
const NOTICE = "These are sample terms. The amounts, limits and deadlines are examples. Replace them with local figures and have counsel check who can enforce them. Signing does not waive permit requirements.";
const SIGNING = "Attach the impact study, payment schedule, test methods, guarantees and closure plan. Name each signer. Say who can enforce each term, when notice is due and how long the operator has to fix a breach.";
const SOURCE_NOTE = "New Jersey’s guidance and Maryland’s review framework cover questions for public agencies. Doña Ana County’s signed Project Jupiter agreement shows how one county set payment dates and a drinking-water cap. Its remedies are limited to the leases and guarantee. The figures in these drafts are examples, not terms taken from those sources.";

const PLANS = {
  county: {
    title: "County plan: a proposed 100 MW campus",
    scenario: "In this example, a 100 MW campus would share a water supply with nearby homes. The county reviews land use and a proposed tax incentive. The utility regulator sets electricity rates.",
    decision: "Before the county votes on a tax break, residents should be able to see the site study, the bill for public improvements and the guarantees that will cover it. Release the incentive only after the parties sign and provide the guarantees.",
    sources: ["nj", "jupiter", "maryland"],
    sections: [
      {title: "Public review before the vote", clause: "Hold two accessible meetings and leave the draft open for comment for 30 days. Publish the site study and answer the issues residents raise. The developer deposits $100,000 to pay for interpretation, childcare and participation. Invite residents to apply for the oversight committee; publish its rules on conflicts and when members must step aside.", owner: "County clerk and resident committee", due: "Before agreement approval", evidence: "Meeting notices, attendance, comments, responses and escrow invoices", remedy: "Defer the agreement vote if the disclosure or consultation requirements are incomplete."},
      {title: "Community fund payments", clause: "The developer pays the county fund $2 million before construction, then $500,000 each year for ten operating years, adjusted for inflation using CPI-U. Of each annual payment, half goes to projects residents choose, 30% to training and 20% to independent monitoring. The developer pays separately for roads, water, fire service and grid upgrades. Taxes and donations do not count toward the fund.", owner: "Developer pays; county treasurer accounts; resident committee recommends grants", due: "Initial payment before construction; annual payments on the operation anniversary", evidence: "Public payment ledger, grant awards, invoices and annual audit", remedy: "Late-payment interest and a draw on agreed financial security after notice and a 30-day cure period, subject to counsel-approved terms."},
      {title: "Water limits and drought restrictions", clause: "Before approval, the water utility checks existing supply and estimates full-buildout demand. Show peak-day and annual use by source, separating drinking water from other supplies. For negotiation, start with 50,000 gallons of potable water a day and 12 million a year; use the supply study to set actual limits. Install separate meters. Report withdrawals, consumption and discharges monthly. Follow the utility’s drought stages and identify work the campus can suspend without running more generators.", owner: "Water utility sets supply conditions; developer meters and reports", due: "Supply study before approval; meters before operation; reports within 30 days of month-end", evidence: "Meter readings, annual balance, cooling design, drought-stage notices and audit", remedy: "Utility uses its lawful service-agreement remedies for exceedances. County applies authorized permit remedies. Restoration projects do not offset an exceedance."},
      {title: "Roads, pipes and the electricity bill", clause: "The developer pays for engineering estimates for roads, water, sewer and fire response. For each improvement, name the owner, cost and completion date. Obtain the approved utility contract: who pays to connect, the minimum bill, when demand steps up, and what the operator owes if it leaves. Publish the terms that can be disclosed. The utility regulator, not the county, approves the tariff.", owner: "County engineer for local assets; utility and regulator for electric service", due: "Cost schedule and service contract before the applicable approval; works before operation", evidence: "Engineering study, approved tariff, service agreement and completion certificates", remedy: "Draw infrastructure security for unpaid county obligations where authorized; utility enforces its approved collateral and exit provisions."},
      {title: "Noise, generators and fire response", clause: "Measure daytime and nighttime noise at nearby homes before construction. Put limits, low-frequency measurements, test locations and methods in the permit. List the generators, fuels, permitted hours and air permits. Log tests separately from emergencies. The developer pays for training and equipment the fire chief identifies for battery and fuel-storage risks.", owner: "Qualified acoustician, air regulator and fire chief", due: "Baseline before construction; commissioning test before operation; public quarterly logs", evidence: "Calibration certificates, receptor readings, generator runtime logs and fire sign-off", remedy: "Document exceedances, require a corrective plan, and use authorized permit enforcement. A recording alone does not prove a legal noise violation."},
      {title: "Jobs, wages and apprenticeships", example: "In Querétaro, Mexico, public universities signed a training agreement with the Mexican Data Center Association. The university announced the signing but gave no figures for paid places or hires. Have the college record each separately.", caseSource: "queretaro", clause: "Count years of construction work separately from permanent jobs. The sample targets are 40 permanent jobs within two operating years and 20 paid apprenticeships a year for three years. Specify wages, benefits and how the county will check completion and placement. Advertise openings publicly and check the law before giving local applicants preference. Publish payroll totals without employee names.", owner: "Developer and community college; county workforce office verifies", due: "Training contract before construction; quarterly reports after hiring starts", evidence: "Anonymized payroll, apprenticeship completion and 6-month placement reports", remedy: "Use a proportionate incentive recapture schedule approved in advance; do not recover earned wages or withhold trainee support."},
      {title: "Guarantees and a change of owner", clause: "Name the developer entities and a guarantor that can cover their debts. The sample guarantee is a $3 million irrevocable letter of credit. Replenish it after a draw and compare it with unpaid obligations each year. A buyer must assume the duties in writing and supply approved replacement security before the original signer is released. For each breach, state who gets notice, how long the developer has to fix it and who can collect. Specify any right residents have to enforce the agreement.", owner: "County counsel and treasurer", due: "Signed instruments and security before construction; annual credit review", evidence: "Executed agreement, guarantee, letter of credit, assignments and breach log", remedy: "Specify collection, draws and available incentive recapture. Do not assume a lease remedy also permits damages or specific performance."},
      {title: "Annual audit and site restoration", clause: "The county chooses an independent auditor and pays the bill from the developer’s escrow account. Each year, publish which obligations were met, late, missed or not yet due, and hold a resident review. Publish responses to complaints within 30 days. Before construction, price the work to close and restore the site. Secure that amount and revise the estimate every three years.", owner: "Independent auditor, county administrator and planning department", due: "Annual public review; closure security before construction", evidence: "Audit, complaint register, restoration estimate and current security", remedy: "Apply the signed cure and enforcement schedule; draw closure security only under its agreed triggers."},
    ],
  },
  state: {
    title: "State plan: tax incentives and electricity costs",
    scenario: "Several counties expect new campuses. The legislature may need to grant authority before state agencies can attach conditions to tax incentives or utility service.",
    decision: "Give host communities money for legal and engineering advice before the first hearing. A developer seeking a state incentive must publish a site study, a signed local agreement and approved terms for electricity service.",
    sources: ["nj", "jupiter", "maryland"],
    sections: [
      {title: "Which campuses qualify", clause: "The sample threshold is more than 25 MW of contracted peak demand. Count new capacity in phases or on adjacent parcels under common control. Give the effective date, explain how existing contracts are treated and provide an appeal. Identify the law behind each requirement. Local hearings and land-use, water and air permits still apply.", owner: "Legislature and state economic-development agency", due: "Authority and implementing rules before accepting applications", evidence: "Coverage rules, authority map, project-phase register and written decisions", remedy: "Deny or defer only the approval or incentive the agency is legally authorized to condition."},
      {title: "Legal and engineering advice for host communities", clause: "Set up a state assistance office. Developers pay into a review account that the agency controls. A host community could receive up to $250,000 for lawyers, engineers, translation and resident participation. Publish how advisers are chosen and any conflicts. Before awarding an incentive, require a signed host agreement that names each payer, amount, deadline, way to verify delivery and remedy. Include neighboring counties and water suppliers when impacts cross borders.", owner: "State assistance office and host governments", due: "Support available before the first local hearing", evidence: "Assistance awards, public draft, consultation record and executed host agreement", remedy: "Withhold the proposed state incentive until required submissions are complete; offer an appeal and clear cure process."},
      {title: "Who pays for new grid capacity", clause: "Have the utility commission examine a rate for large customers. Test what other customers would pay if a campus opens late, uses less power than planned or leaves. Review the cost of new capacity, minimum bills, deposits and cancellation charges. A voluntary clean-power purchase does not decide who pays for grid upgrades. Publish the cost analysis before promising residents their bills will stay the same.", owner: "Utility commission and serving utilities", due: "Approved service terms before energization", evidence: "Docket studies, approved tariff, collateral, forecast versus actual load and annual cost review", remedy: "Commission and utility enforce approved service conditions; legislators supply authority where needed."},
      {title: "Water, generator emissions and noise", example: "Uruguay required the developer of Los Teros to submit noise results to the regulator within 45 days of each module starting operation. For a campus that opens in stages, set a deadline for neighbors to see each round of readings. They should not have to wait for the last phase.", caseSource: "canelones", clause: "For each basin, compare measured use with withdrawals that permits allow or developers request. Publish water sources, annual and peak-day demand, cooling design and drought restrictions. Register on-site generators and require air permits where applicable. Label emissions estimates separately from measurements. The sample schedule calls for monthly site reports and an independent annual check. Publish totals and permit compliance even when protected details must be withheld. The permitting agency sets test locations with neighbors before construction. Within 45 days after each phase opens, it publishes the noise readings, any required repairs and the retest date.", owner: "Environment and water agencies, basin authorities and developers", due: "Regional assessment before permits; ongoing reports after operation starts", evidence: "Permit register, meter data, generator logs, noise readings and retests, model assumptions and audit", remedy: "The responsible agency enforces its permit limits, orders repairs and retests where authorized, and applies drought restrictions."},
      {title: "Cost of tax incentives", clause: "Show what the state and host community would collect and spend with and without the project. Include the cost of public services. This example offers up to ten years of tax relief, with a check each year against agreed permanent jobs, wages and investment. List infrastructure payments, community benefits and taxes separately. Say who covers costs if construction stalls or the campus closes.", owner: "Revenue department and incentive agency", due: "Fiscal analysis before award; certification before each annual benefit", evidence: "Award contract, fiscal model, verified jobs and net annual public revenue", remedy: "Use a disclosed, proportionate clawback tied to missed milestones and authorized in the award contract."},
      {title: "Public records, complaints and enforcement", clause: "Keep a public register of signed and proposed obligations. For each one, show the agency responsible, the due date, payments and unresolved disputes. Protect personal information. Require a guarantee, funds for closure and a written transfer of duties to any buyer. Give residents a place to file complaints, a 30-day response target and an annual hearing. Fund the staff who will check the agreement until the site closes.", owner: "Designated state coordinator; each regulator retains its own powers", due: "Registry before incentive award; quarterly updates; annual audit", evidence: "Public register, audit, complaint dispositions, security and assignment documents", remedy: "Publish a remedy map linking each breach to the authorized agency, notice, cure period and appeal. Avoid a promise of resident veto or enforcement rights unless law provides them."},
    ],
  },
};

const CHECKS = [

  {title: "Water permission and water use", answer: "Actual water consumption is not established.", claim: "The Querétaro story reports a Microsoft water concession of 25 million liters per year over 13 years and a municipal percentage comparison.", status: "Mirrored registry screenshot inspected; actual use, concession duration and municipal percentage unverified.", limit: "The linked image names Microsoft 6394 Mexico, concession 855979, registered October 23, 2023, with 25,000 m³/year of groundwater in Colón, aquifer 2203. The live registry entry and 13-year term were not authenticated here. A concession authorizes extraction. It does not show actual withdrawal or consumption. The slide's municipal comparison needs the same geography, year and denominator; we do not repeat it as a verified statistic.", request: "Request concession identifier, holder, aquifer, validity, annual entitlement, meter records and the municipal calculation. Separate withdrawals from consumption and potable from non-potable water.", sources: ["dashboard", "concession", "conagua"]},
  {title: "Generator emissions and operating hours", answer: "The emissions figure is an estimate, not a measurement.", claim: "The dashboard-linked June 2023 assessment names Microsoft 6394 Mexico and seven natural-gas generators. Table 4 (printed p. 14) estimates 9,314,530.14 kg CO₂, about 9,315 metric tonnes, for four months.", status: "Assessment estimate inspected; actual emissions, current authorization and compliance unverified.", limit: "This mirrored impact assessment describes a design scenario, not measured operation or proof of an issued permit. It is dated June 2023; do not combine it silently with later reporting. Results depend on runtime, equipment, fuel and the document's boundary. Imagery can raise a question; it cannot establish a permit breach alone.", request: "Request the dated permit and assessment, unit list, fuel and runtime logs, calculation factors, and whether the estimate covers testing, construction or ordinary operation.", sources: ["dashboard", "generators"]},
  {title: "Facility identity and map-layer dates", answer: "Proximity does not establish tenancy or ownership.", claim: "The story uses a nearby concession to infer a Microsoft relationship with an Ascenty site. Map layers also use different source years and methods.", status: "Operating relationships are inferred; map layers are not a current facility census.", limit: "Proximity does not prove ownership, tenancy or control. Historical water-stress inputs, modeled emissions and announced capacity describe different things; a recent interface does not make every input current.", request: "Confirm the permit holder, developer, tenant, site coordinates and operating status. Record each layer's source year, geography, units and estimation method before comparing facilities.", sources: ["dashboard"]},
  {title: "Noise and household water impacts", answer: "A recording does not establish a regulatory exceedance.", claim: "Rooted's story combines historical imagery, mapping, fieldwork, interviews and recordings; TRAMAS describes community concerns about water availability.", status: "Community testimony and site observations; causal attribution requires more evidence.", limit: "Recordings are not calibrated decibel measurements. The assessment's 72 dB equipment specification (printed p. 12) is not a reading at a nearby home. Regional drought, aquifer pressure and household outages do not quantify one facility's contribution. Preserve testimony while separating it from metered attribution.", request: "Request receptor-based calibrated noise surveys, pump and outage records, drought-stage history, aquifer balance and facility meter data. Compare dates and competing industrial demands.", sources: ["dashboard", "generators", "tramas", "conagua"]},
];

function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
}
function links(keys) {
  return keys.map(k => `<a href="${esc(SOURCES[k].url)}" target="_blank" rel="noopener noreferrer">${esc(SOURCES[k].title)}</a>`).join(" · ");
}
function markdown(plan) {
  const sections = plan.sections.map(s => `## ${s.title}\n\n${s.clause}${s.example ? `\n\n${s.example} [${SOURCES[s.caseSource].title}](${SOURCES[s.caseSource].url})` : ""}\n\n- Owner: ${s.owner}\n- Due: ${s.due}\n- Evidence: ${s.evidence}\n- Remedy: ${s.remedy}`).join("\n\n");
  return `# ${plan.title}\n\n${NOTICE}\n\n${plan.scenario}\n\n${plan.decision}\n\n${sections}\n\n## Before signing\n\n${SIGNING}\n\n## Sources\n\n${SOURCE_NOTE}\n\n${plan.sources.map(k => `- [${SOURCES[k].title}](${SOURCES[k].url})`).join("\n")}\n`;
}
function renderPlans(root, initialKind = "county", onKindChange = () => {}) {
  root.innerHTML = `<h3>Agreement templates</h3><p>Sample terms for county and state agreements.</p><p><a href="community-benefits.html">Plans for rural counties, towns, urban neighborhoods and multi-campus corridors</a></p>
    <div class="guide-controls"><label for="draft-plan-kind">Choose a draft</label>
    <select id="draft-plan-kind"><option value="county">County: 100 MW campus</option><option value="state">State: incentives and large loads</option></select>
    <button type="button" id="draft-plan-download">Download draft (.md)</button>
    <a id="draft-plan-pdf" download>Download draft (PDF)</a></div>
    <article id="draft-plan-content"></article>`;
  const select = root.querySelector("select");
  select.value = initialKind;
  function show() {
    const plan = PLANS[select.value];
    root.querySelector("#draft-plan-pdf").href = 'plans/' + select.value + '-community-benefits.pdf';
    root.querySelector("article").innerHTML = `<h3>${esc(plan.title)}</h3>
      <p class="guide-notice">${esc(NOTICE)}</p>
      <p id="draft-plan-decision" class="guide-decision">${esc(plan.decision)}</p>
      <details class="guide-clause"><summary>About this example</summary><p>${esc(plan.scenario)}</p></details>
      ${plan.sections.map(s => `<details class="guide-clause"><summary>${esc(s.title)}</summary>
      <p>${esc(s.clause)}</p>${s.example ? `<p>${esc(s.example)} ${links([s.caseSource])}</p>` : ""}<dl><dt>Owner</dt><dd>${esc(s.owner)}</dd><dt>Due</dt><dd>${esc(s.due)}</dd>
      <dt>Evidence</dt><dd>${esc(s.evidence)}</dd><dt>Remedy</dt><dd>${esc(s.remedy)}</dd></dl></details>`).join("")}
      <details class="guide-clause"><summary>Before signing</summary>
      <p>${esc(SIGNING)}</p>
      <p>${esc(SOURCE_NOTE)}</p>
      <p>${links(plan.sources)}</p></details>`;
  }
  select.addEventListener("change", () => { show(); onKindChange(select.value); });
  root.querySelector("button").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([markdown(PLANS[select.value])], {type: "text/markdown;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${select.value}-community-benefits-draft.md`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  show();
}
function renderEvidence(root) {
  root.innerHTML = `<h3>Impact case study: Querétaro</h3>
    <p id="impact-evidence-rule" class="guide-decision">Querétaro: water permits, electricity supply and generator records.</p>
    <p>Rooted Futures Lab develops public-interest technology with communities. Its Data Center Impact Dashboard maps environmental and community impacts. The Querétaro story offers questions to investigate; it is not an independent measurement of every facility's impact. Reviewed October 14, 2026.</p>
    <p>${links(["rooted", "dashboard"])}</p>
    <p>CONAGUA's official table lists negative average annual groundwater availability in Valle de San Juan del Río (aquifer 2203), the aquifer named in the linked concession image. That supports concern about basin supply; it does not identify a data center's share of the deficit. ${links(["conagua"])}</p>
    ${CHECKS.map(c => `<details class="guide-clause"><summary>${esc(c.title)}</summary>
      <p data-evidence-answer><strong>${esc(c.answer)}</strong></p><p><strong>Story claim:</strong> ${esc(c.claim)}</p><p data-evidence-status><strong>Evidence status:</strong> ${esc(c.status)}</p>
      <p data-evidence-limit>${esc(c.limit)}</p><p><strong>Records to request:</strong> ${esc(c.request)}</p><p>${links(c.sources)}</p></details>`).join("")}
    <details class="guide-clause"><summary>Use these findings in a U.S. plan</summary>
      <p>Require monthly water meters, peak-day limits, drought actions, generator runtime logs, calibrated noise readings and an independent audit. Name the agency and remedy for each obligation. The draft plans propose these requirements; they do not claim that every existing agreement includes them.</p>
      <p>Mexico's concession system differs from U.S. water and utility law. Use the story to identify evidence requests, then check local authority. These external investigations are not added to the U.S. project totals, scored as delivery, or presented as company quotations.</p>
      <p>We link to the dashboard rather than copying its map, imagery or records. No redistribution license or independent facility-level audit was verified for this integration.</p></details>`;
}

// Reading guide for existing tracker records. Each cell describes the cited
// instrument alone. A missing record is never a delivery or compliance grade.
const PROOF_SOURCES = {
  cba: SOURCES.jupiter.url,
  ledger: "https://www.donaana.gov/about_us/economic_development_projects.php",
  pa: "https://files.dep.state.pa.us/RegionalResources/NERO/NEROPortalFiles/CommunityInformation/DataCenters/AmazonDCKlineTwp/Final_Signed_AWS_Kline_Township_COA.pdf",
  pledge: "https://openai.com/index/building-ai-infrastructure-with-the-effingham-county-community/",
  district: "https://www.effinghamschools.com/post-details/~board/district-homepage-news/post/openai-announces-48-million-grant-to-cover-effingham-county-student-meals-under-project-camellia",
  county: "https://www.effinghamcounty.org/902/Project-Camellia-OpenAI-Data-Center",
  psc: "https://services.psc.ga.gov/api/v1/External/Public/Get/Document/DownloadFile/222325/103476",
};

function cite(source, label, page) {
  const url = PROOF_SOURCES[source] + (page ? `#page=${page}` : "");
  return { url, label };
}

function proofLinks(sources) {
  return sources.map(({ url, label }) => `<a href="${esc(url)}">${esc(label)}</a>`).join(" · ");
}

const PROOF_STEPS = {
  pledge: "Promise", signed: "Signed", duty: "Duty", paid: "Paid", outcome: "Outcome",
};
const PROOF_CASES = {
  jupiter: {
    label: "Jupiter", level: "local", title: "Project Jupiter · Doña Ana County, NM",
    record: "#policy/dona-ana-county-nm-project-jupiter-cba-2025",
    pledge: ["$1.5m", "Who benefits?",
      "The county community fund designates $1.5 million for the first phase of a Boys and Girls Club in Las Cruces. The separate $4 million workforce commitment has a different purpose.",
      cite("cba", "Exhibit B · p. 10", 10)],
    signed: ["CBA", "Who signed?",
      "On Nov 12, 2025, Doña Ana County, four Red Chiles companies and Yucca Growth Infrastructure executed the community benefits agreement. It names residents as beneficiaries. The county holds the remedies described here.",
      cite("cba", "Parties · p. 1", 1), cite("cba", "Signatures · pp. 5–7", 5)],
    duty: ["County", "What can the county enforce?",
      "The companies owe the county the scheduled payments. After notice and a chance to cure, the county’s remedies run through the leases. It can also seek unpaid Exhibit B sums under a separate guaranty. The companies can terminate if all abandon the incentives by Dec 31, 2026.",
      cite("cba", "§§I–III · pp. 2–3", 2), cite("cba", "Payment schedule", 10)],
    paid: ["$1.5m", "What reached the county?",
      "The county reports $1.5 million paid Jan 6, 2026 for the Boys and Girls Club. It lists $4 million for workforce education as due Dec 31, 2026. No bank reconciliation reviewed.",
      cite("ledger", "County payment table"), cite("cba", "Exhibit B · p. 10", 10)],
    outcome: ["Gap", "Did the club open?",
      "The county records a payment for construction. To establish delivery, check a completion certificate and opening date. To measure access, compare enrollment and waitlists before and after opening. Neither result appears in the payment table.",
      cite("ledger", "County payment table")],
    option: ["Remedies and financial backing",
      "Jupiter ties county remedies to leases and identifies a guarantor for unpaid amounts.",
      "Publish the guaranty, covered sums, claim deadline and responsible official. A guarantee can cover a missed transfer while leaving construction delays outside its scope.",
      cite("cba", "§III · pp. 2–3", 2)],
  },
  kline: {
    label: "Kline", level: "local", title: "Amazon · Kline Township, PA",
    record: "#policy/kline-township-pa-amazon-cba-2026",
    pledge: ["Cap", "What does the ceiling mean?",
      "The township approved up to $12.5 million on Nov 9, 2026. The attached terms tie $5.5 million to the development agreement and seven $1 million installments to separate buildings. A building that never opens may never trigger its installment.",
      cite("pa", "Order ¶Z · p. 6", 6), cite("pa", "Schedule · p. 50", 50), cite("pa", "Contingencies · p. 44", 44)],
    signed: ["Blank", "Which document is signed?",
      "Amazon and Pennsylvania signed the Dec 4, 2026 consent order. Paragraph Z explicitly calls the attached township agreement unsigned. Its signature lines are blank. A dated township counterpart would establish execution.",
      cite("pa", "¶Z · p. 6", 6), cite("pa", "State signatures · pp. 37–38", 37), cite("pa", "Township · p. 48", 48)],
    duty: ["If signed", "Who could act on a missed payment?",
      "Under the unsigned copy, the township could enforce an undisputed missed payment after written notice and 30 days without cure. Section 8 allows termination for nondevelopment. The state’s signed reporting duties are separate.",
      cite("pa", "Township §§7–8 · p. 44", 44), cite("pa", "State ¶7 · pp. 24–25", 24)],
    paid: ["Gap", "Was escrow funded?",
      "The attached terms allow 60 days from execution of the second amended and restated development agreement for the initial deposit. Late account creation can shift the deadline. Look for the signed trigger, bank deposit and release ledger separately. None is established by the schedule.",
      cite("pa", "Township §§3–5 · pp. 42–43", 42)],
    outcome: ["Gap", "What must be verified?",
      "The signed state order requires a third-party-verified report by May 1, 2031 on material performance changes, including any added costs to other ratepayers. That future report cannot establish household impacts today.",
      cite("pa", "State ¶7(b) · pp. 24–25", 24), cite("pa", "State enforcement · pp. 28–29", 28)],
    option: ["Milestones and escrow",
      "Kline’s unsigned terms allow 60 days after each temporary occupancy certificate for a $1 million installment. Escrow releases are restricted to public purposes.",
      "Compare up-front funding with per-building deposits. Early funding can cover early costs. Later deposits depend on buildout. Publish the trigger date, account balance and permitted withdrawals.",
      cite("pa", "§§3–5 · p. 43", 43), cite("pa", "Schedule · p. 50", 50)],
  },
  meals: {
    label: "Meals", level: "local", title: "Project Camellia · Effingham County, GA",
    record: "#policy/effingham-county-ga-openai-camellia-community-benefits-2026",
    pledge: ["$80m", "What did OpenAI announce?",
      "On July 22, 2026, OpenAI announced $80 million over the project’s life, separate from taxes and software credits. Effingham County places the school meal grant inside that commitment. Counting both would double count the grant.",
      cite("pledge", "Company announcement"), cite("county", "County overview")],
    signed: ["Gap", "What did the district sign?",
      "The school district announced support for breakfast and lunch from Sept 8 in the 2026–27 school year. The announcement does not show signed grant terms. Check the award, amendments and authorized signatures.",
      cite("district", "District · Sept 2, 2026")],
    duty: ["Pledge", "Who can require an audit?",
      "OpenAI promised an annual public audit by an independent firm. Its announcement gives no grant enforcement procedure. Check who appoints the auditor, when findings are due and who can require corrections.",
      cite("pledge", "Company · commitment 4")],
    paid: ["Conflict", "How large was the meal grant?",
      "The district announced $4.8 million on Sept 2, 2026. The county lists $4.3 million for the same school year. Neither figure is a verified transfer. Check the final grant and district cash receipts before using either figure.",
      cite("district", "School district"), cite("county", "County overview")],
    outcome: ["Gap", "What changed for families?",
      "Check monthly breakfasts and lunches served against the same months a year earlier. Separate students already receiving free meals from those previously paying. Meal counts alone cannot measure family savings.",
      cite("district", "District program scope")],
    option: ["Reporting and independent checks",
      "The sponsor promises annual audits. The county and school district give different grant amounts.",
      "Pair a quarterly receipt ledger with an independent annual reconciliation. Publish corrections and participation by prior eligibility group. Annual review alone can leave errors unresolved during the school year.",
      cite("pledge", "Audit pledge"), cite("district", "District"), cite("county", "County")],
  },
  power: {
    label: "Power", level: "state", title: "Georgia Power · Docket 44280",
    record: "#tariff/georgia-power-large-load-rules",
    pledge: ["Rule", "Who is protected?",
      "The commission directs Georgia Power to protect existing customers from costs of adding large loads of at least 100 MW on one tract or contiguous tracts. This is a utility rule. It offers no specific household credit.",
      cite("psc", "Order · pp. 4–5", 4)],
    signed: ["Order", "What did the regulator sign?",
      "The commission voted April 15, 2025 and signed the order April 17. The order requires filing executed contracts. An individual customer’s signed contract and negotiated minimum bill need separate evidence.",
      cite("psc", "Order · p. 5", 5)],
    duty: ["PSC", "Who reviews the bill?",
      "Georgia Power must submit qualifying contracts at least 30 days before signing. Commission staff may object to an insufficient minimum bill. The utility must update model inputs at least annually and provide staff the updated model.",
      cite("psc", "Review and updates · pp. 4–5", 4)],
    paid: ["Gap", "Did the customer pay?",
      "A minimum bill can require payment for unused capacity. The order shows neither an invoice nor collections. Match a customer’s contract to billed minimums, amounts collected and any outstanding balance.",
      cite("psc", "Minimum bill · p. 4", 4)],
    outcome: ["Gap", "Did other bills fall?",
      "The order specifies safeguards. Measuring a household effect requires actual project costs, collections and the resulting residential rate allocation compared with a no-project baseline. No household savings are established here.",
      cite("psc", "Cost protection · p. 5", 5)],
    option: ["Who bears incremental costs?",
      "Georgia requires annual model updates and allows staff to question minimum bills.",
      "Compare the minimum bill with an annual reconciliation of project-specific upgrades and collections. Separate shared upgrades, identify who bears shortfalls and show residential rates with and without the project. Results depend on that baseline.",
      cite("psc", "Order · pp. 4–5", 4)],
  },
};

function saveCaseBrief(id) {
  const c = PROOF_CASES[id];
  const lines = [c.title, "Community benefit evidence · Reviewed Dec 27, 2026",
    "Missing evidence in these sources leaves the question open."];
  const refs = new Map();
  for (const [key, step] of Object.entries(PROOF_STEPS)) {
    const [, question, finding, ...sources] = c[key];
    for (const ref of sources) refs.set(ref.url, ref.label);
    lines.push("", step + " · " + question, finding);
  }
  const [title, example, choice, ...sources] = c.option;
  for (const ref of sources) refs.set(ref.url, ref.label);
  lines.push("", title, example, "Illustrative option · " + choice, "", "Primary sources");
  for (const [url, label] of refs) lines.push(label, url);
  const link = document.createElement("a");
  link.download = `community-benefits-${id}.txt`;
  link.href = URL.createObjectURL(new Blob([lines.join("\n") + "\n"], {type: "text/plain;charset=utf-8"}));
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function renderProof(root, level, selection, onSelect, showAll) {
  const cases = Object.entries(PROOF_CASES).filter(([, c]) => !level || c.level === level);
  if (!cases.length) {
    root.innerHTML = '<p>No federal case in this comparison. <button class="linkish" type="button">Show all levels</button></p>';
    root.querySelector("button").onclick = showAll;
    return;
  }
  const steps = Object.entries(PROOF_STEPS);
  root.innerHTML = `<div class="proof-layout">
    <table aria-label="Community benefit evidence ladder">
      <thead><tr><th scope="col">Evidence</th>${cases.map(([, c]) =>
        `<th scope="col" title="${c.title}">${c.label}</th>`).join("")}</tr></thead>
      <tbody>${steps.map(([step, label]) => `<tr><th scope="row">${label}</th>${cases.map(([id, c]) =>
        `<td><button type="button" data-proof="${id}.${step}" aria-label="${c.label}, ${label}, ${c[step][0]}" aria-controls="proof-reading">${c[step][0] === "Gap" ? "—" : c[step][0]}</button></td>`).join("")}</tr>`).join("")}</tbody>
    </table>
    <div>
      <div id="proof-reading" aria-live="polite" aria-atomic="true"></div>
      <button id="proof-save" class="linkish" type="button">Save case brief</button>
      <details id="proof-options"><summary>Policy choices</summary>
        <p>Illustrative options for discussion. Local authority and contract terms vary.</p>
        ${cases.map(([, { option: [title, example, choice, ...sources] }]) =>
          `<details><summary>${title}</summary><p>${example} ${proofLinks(sources)}</p><p><b>Option</b> · ${choice}</p></details>`).join("")}
      </details>
    </div>
  </div>`;
  const buttons = [...root.querySelectorAll("[data-proof]")];
  function read(button) {
    for (const cell of buttons) cell.setAttribute("aria-pressed", String(cell === button));
    const [id, step] = button.dataset.proof.split(".");
    const c = PROOF_CASES[id];
    const [, question, finding, ...sources] = c[step];
    root.querySelector("#proof-reading").innerHTML = `
      <h3>${question}</h3>
      <p class="proof-place">${c.title}</p>
      <p>${finding}</p>
      <p class="proof-links">${proofLinks(sources)} · <a href="${c.record}">Tracker record</a></p>`;
    root.querySelector("#proof-save").onclick = () => saveCaseBrief(id);
  }
  for (const button of buttons) button.onclick = () => {
    read(button);
    onSelect(button.dataset.proof);
  };
  const current = buttons.find(b => b.dataset.proof === selection)
    || buttons.find(b => b.dataset.proof === "jupiter.paid") || buttons[0];
  read(current);
  if (selection && current.dataset.proof !== selection) onSelect(current.dataset.proof);
}

return {renderPlans, renderEvidence, renderProof};
})();
