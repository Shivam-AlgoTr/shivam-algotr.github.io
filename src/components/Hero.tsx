"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import { buttonPrimary, buttonSecondary } from "./buttonStyles";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const item = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: "easeOut" as const, delay },
  });

  // Transform-only for the headline and lead copy: they are LCP candidates,
  // and an opacity-0 start delays the largest paint.
  const lcpSafe = (delay: number) => ({
    initial: { y: reduceMotion ? 0 : 16 },
    animate: { y: 0 },
    transition: { duration: 0.4, ease: "easeOut" as const, delay },
  });

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <m.p
          {...item(0)}
          className="mb-6 inline-flex items-center gap-2 rounded-lg bg-primary-100 px-3 py-1.5 text-sm font-medium text-primary-700"
        >
          Credit & Regulatory Analyst · Frankfurt am Main
        </m.p>

        <m.h1
          {...lcpSafe(0.08)}
          className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900"
        >
          Turning regulatory and portfolio data into decision-ready credit
          insight
        </m.h1>

        <m.p
          {...lcpSafe(0.16)}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-zinc-600"
        >
          I&apos;m Shivam — a finance professional with 2+ years across
          Deutsche Börse, Clearstream and KfW Capital, supporting Basel-aligned
          reviews, supervisory reporting and portfolio monitoring for corporate
          banking and supervisory stakeholders.
        </m.p>

        <m.div
          {...item(0.24)}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a href="mailto:beshivam@gmail.com" className={buttonPrimary}>
            Get in touch
          </a>
          <a href="/Shivam_Bhatnagar_CV.pdf" className={buttonSecondary}>
            <FileText size={20} aria-hidden />
            Download CV
          </a>
        </m.div>

        <m.a
          {...item(0.32)}
          href="#expertise"
          className="mt-16 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors duration-150"
        >
          <ArrowDown size={16} aria-hidden />
          See what I do
        </m.a>
      </div>
    </section>
  );
}
