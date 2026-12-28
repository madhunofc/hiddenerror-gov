// Writes the "From 10 checks to 2" cards into public/index.html (between the cases markers).
// Each card: 10 checks, 2 of them flagged for a person. Run: node scripts/cases.mjs
import fs from "node:fs";

const cases = [
  { n: "01", area: "Land registration", h: "Deed registration", sub: "Ten checks at the sub-registrar's desk before a deed is registered.",
    doc: ["SALE DEED", "No. 04182 / 2026"], who: "officer",
    checks: [["Parties' photos and IDs verified"], ["Stamp duty matches the market value"], ["Registration fee paid by e-challan"], ["Two witnesses identified"], ["Executants signed every page"], ["Guideline value of the right village applied"], ["Schedule lists all four boundaries"],
      ["Survey no. 142/3 vs land record 142/3A", 1], ["Market value certificate attached"], ["Property on the prohibited-registration list", 1]] },
  { n: "02", area: "Judicial records", h: "Case records linkage", sub: "No committee re-verifying every case: filings are linked automatically and only conflicts reach the registry.",
    doc: ["CASE FILE", "Civil Suit 118 / 2026"], who: "registry",
    checks: [["Case number matches the court register"], ["Parties linked across all filings"], ["Advocate enrolment valid"], ["Court fee paid"], ["Hearing dates consistent"], ["Orders signed and attached"], ["Exhibits numbered and listed"],
      ["Same dispute already decided in O.S. 52/2019", 1], ["Prior cases between the parties linked"], ["Appeal pending in a higher court", 1]] },
  { n: "03", area: "Permits, registration and licences", h: "Approved without the wait", sub: "Permits, registrations and licences checked on arrival. Only exceptions wait for an officer.",
    doc: ["PERMIT APPLICATION", "BP 2291 / 2026"], who: "permit desk",
    checks: [["Applicant ID and address verified"], ["Ownership matches the land record"], ["Zoning allows the proposed use"], ["Plan signed by a licensed architect"], ["Floor area within the permitted limit"], ["Fire safety NOC attached"], ["Shop and establishment registration valid"],
      ["Setback 2.1 m, rule needs 3 m", 1], ["Scrutiny fee paid online"], ["Trade licence for this address lapsed in 2025", 1]] },
];

const card = (c) => `          <article class="case" aria-label="${c.h}: ten checks, eight cleared and two sent to the ${c.who}">
            <header class="case-head">
              <p class="num">${c.n} · ${c.area}</p>
              <h3>${c.h}</h3>
              <p>${c.sub}</p>
            </header>
            <div class="doc" aria-hidden="true">
              <div class="doc-head"><span class="doc-title">${c.doc[0]}</span><span class="doc-no">${c.doc[1]}</span></div>
              <span class="line w90"></span><span class="line w70"></span><span class="line w80"></span><span class="line w60"></span>
              <span class="scan"></span>
            </div>
            <ol class="list" aria-hidden="true">
${c.checks.map(([t, f]) => `              <li${f ? ' class="flagged"' : ""}><span class="box"><i></i></span><span class="what">${t}</span><b class="tag">${f ? c.who : "cleared"}</b></li>`).join("\n")}
            </ol>
            <footer class="case-foot">
              <span class="counter-label">checks left for the ${c.who}</span>
              <span class="counter-num" aria-hidden="true"><span class="n10">10</span><span class="n2">2</span></span>
            </footer>
          </article>`;

// no check may appear on two cards
const seen = new Map();
for (const c of cases) for (const [t] of c.checks) {
  const k = t.toLowerCase();
  if (seen.has(k)) throw new Error(`"${t}" is on card ${seen.get(k)} and card ${c.n}`);
  seen.set(k, c.n);
}

const file = new URL("../public/index.html", import.meta.url);
const html = fs.readFileSync(file, "utf8");
const start = html.indexOf('          <div class="cases">'), end = html.indexOf("        <p class=\"cases-note\">");
if (start < 0 || end < start) throw new Error("cases markers not found");
const block = `          <div class="cases">\n${cases.map(card).join("\n")}\n          </div>\n        </div>\n`;
fs.writeFileSync(file, html.slice(0, start) + block + html.slice(end));
console.log(`${cases.length} cards, ${seen.size} distinct checks`);
