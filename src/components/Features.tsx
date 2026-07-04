"use client";

import { m, useReducedMotion } from "framer-motion";
import { ShieldCheck, BarChart3, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  {
    icon: ShieldCheck,
    title: "Credit risk & regulatory analysis",
    body: "Basel-aligned reviews and supervisory reporting: LCR, TCR, LR and Large Exposure validation, plus break analysis across FINREP, COREP, IRRBB, MSMR and AnaCredit — with 100% on-time Bundesbank/ECB submissions.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & data analytics",
    body: "Executive dashboards in Power BI translating regulatory metrics into clear insights for senior stakeholders, backed by Python modelling, SQL reconciliation and R — built to speed up variance analysis and credit reviews.",
  },
  {
    icon: TrendingUp,
    title: "Fund & portfolio monitoring",
    body: "Performance, liquidity and risk assessment across 120+ VC funds and 2,500+ portfolio companies at KfW Capital — modelling capital calls, NAVs and distributions to sharpen liquidity forecasting and exposure evaluation.",
  },
];

export default function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="expertise" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900">
          What I do
        </h2>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          Three areas of focus, built across financial market infrastructure,
          development finance and executive advisory.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.08}>
            <m.article
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="h-full rounded-xl border border-zinc-200 bg-white p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100">
                <feature.icon size={20} className="text-primary-600" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-600">{feature.body}</p>
            </m.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
