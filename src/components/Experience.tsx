import Reveal from "./Reveal";

const roles = [
  {
    org: "Deutsche Börse AG",
    title: "Working Student — Analysis & Regulation, Market Data + Services",
    period: "04/2026 – present · Eschborn",
    body: "Screening EU and UK regulatory developments across market data and the digital economy; presenting findings to MD+S management; research underpinning fact-based position papers shared with EU regulators — and exploring how AI frameworks can improve analytical processes.",
  },
  {
    org: "Clearstream Europe AG",
    title: "Intern — Supervisory Projects & IREF Reporting",
    period: "07/2025 – 03/2026 · Eschborn",
    body: "Monitored daily regulatory ratios (LCR, TCR, Large Exposures) for CEU and CH entities with timely breach escalation; FINREP, COREP, IRRBB, MSMR and AnaCredit submissions under CRR and IFRS; reconciliations and audit trails supporting internal and PwC audits; CRR3 implementation.",
  },
  {
    org: "KfW Capital GmbH",
    title: "Werkstudent — Investment Services & Transaction Management",
    period: "11/2023 – 06/2025 · Frankfurt",
    body: "Assessed performance, liquidity and risk for 120+ VC funds and 2,500+ portfolio companies; modelled capital calls, NAVs and distributions; built KPI dashboards across 45+ indicators.",
  },
  {
    org: "Egon Zehnder International",
    title: "Business Analyst — Financial Services & Private Equity",
    period: "06/2022 – 06/2023 · Mumbai",
    body: "End-to-end project management and business development for financial services clients; managed the annual retainer for Warburg Pincus; leadership due diligence for the M&A of two major Indian private-sector banks; compensation and ESOP benchmarking for CEOs at eClerx, IndiGrid and IndusInd Bank; core team on CEO/CXO succession mandates.",
  },
];

const education = [
  {
    org: "Goethe University Frankfurt",
    detail:
      "M.Sc. Money and Finance (2023–2026) · Deutschlandstipendium · thesis on bank concentration and credit disbursal in European markets",
  },
  {
    org: "Warwick Business School",
    detail: "Semester abroad in Finance (2025) · Erasmus+ scholarship",
  },
  {
    org: "University of Delhi, Kirori Mal College",
    detail: "B.A. Economics (2017–2020) · graduated with distinction",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <Reveal>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900">
          Experience
        </h2>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          Four roles across market infrastructure, supervision, development
          finance and executive advisory.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        <ol className="space-y-10 border-l border-zinc-200 lg:col-span-2">
          {roles.map((role, i) => (
            <li key={role.org} className="relative pl-8">
              <span
                aria-hidden
                className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary-600"
              />
              <Reveal delay={i * 0.05}>
                <p className="text-sm font-medium text-zinc-600">
                  {role.period}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-zinc-900">
                  {role.org}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-zinc-600">
                  {role.title}
                </p>
                <p className="mt-3 text-sm text-zinc-600">{role.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <aside className="rounded-xl border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-zinc-900">Education</h3>
            <ul className="mt-4 space-y-5">
              {education.map((entry) => (
                <li key={entry.org}>
                  <p className="text-sm font-medium text-zinc-900">
                    {entry.org}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">{entry.detail}</p>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
