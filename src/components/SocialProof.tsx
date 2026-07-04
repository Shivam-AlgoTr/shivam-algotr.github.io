import Reveal from "./Reveal";

const employers = [
  "Deutsche Börse",
  "Clearstream",
  "KfW Capital",
  "Egon Zehnder",
];

const stats = [
  { value: "120+", label: "VC funds assessed" },
  { value: "2,500+", label: "Portfolio companies monitored" },
  { value: "100%", label: "On-time Bundesbank/ECB submissions" },
  { value: "45+", label: "Financial and ESG KPIs tracked" },
];

export default function SocialProof() {
  return (
    <section
      id="track-record"
      className="scroll-mt-16 border-y border-zinc-200 bg-zinc-100"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-600">
            Experience built at
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3">
            {employers.map((name) => (
              <li
                key={name}
                className="text-lg font-semibold tracking-tight text-zinc-400"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="rounded-xl border border-zinc-200 bg-white p-6">
                <p className="text-2xl font-semibold text-zinc-900">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-zinc-600">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
