"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    q: "What kind of roles are you looking for?",
    a: "Financial analysis, regulatory affairs, investment monitoring or advisory roles across banking, asset management, market infrastructure and consulting — ideally in the Frankfurt Rhine-Main area.",
  },
  {
    q: "Which tools and frameworks do you work with?",
    a: "Advanced Excel, Power BI, Python (modelling), SQL (reconciliation and data validation), R, Bloomberg and Regnology A360 — applied to Basel-aligned reviews, IFRS/HGB reporting and FINREP/COREP/AnaCredit workflows.",
  },
  {
    q: "Which languages do you speak?",
    a: "English (fluent, C1–C2), Hindi (native), German (working proficiency, B1–B2) and basic French.",
  },
  {
    q: "What is your educational background?",
    a: "M.Sc. Money and Finance at Goethe University Frankfurt with a semester at Warwick Business School, supported by the Deutschlandstipendium and an Erasmus+ scholarship, on top of a B.A. in Economics from the University of Delhi.",
  },
  {
    q: "How do I get in touch?",
    a: "Email beshivam@gmail.com or connect on LinkedIn (linkedin.com/in/shivam7198). I usually reply within a day.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-xl border border-zinc-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 rounded-xl px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
      >
        <span className="text-base font-medium text-zinc-900">{q}</span>
        <m.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="shrink-0 text-zinc-600"
        >
          <ChevronDown size={20} aria-hidden />
        </m.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={{ height: reduceMotion ? "auto" : 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: reduceMotion ? "auto" : 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-zinc-600">{a}</p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  return (
    <section
      id="faq"
      className="border-t border-zinc-200 bg-zinc-100"
    >
      <div className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-900">
            Frequently asked questions
          </h2>
        </Reveal>
        <div className="mt-10 max-w-3xl space-y-3">
          {items.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.04}>
              <FaqItem q={item.q} a={item.a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
