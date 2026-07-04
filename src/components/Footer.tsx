import { ArrowUpRight, Mail, FileText } from "lucide-react";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2 className="max-w-2xl text-xl sm:text-2xl font-semibold tracking-tight">
            Looking for a finance professional who can bridge markets,
            regulation and data?
          </h2>
          <p className="mt-4 max-w-xl text-base text-zinc-400">
            I&apos;m happy to talk about roles in financial analysis,
            regulation, investments or advisory — or just to compare notes on
            European financial markets.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:beshivam@gmail.com"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 text-base font-medium text-white transition-colors duration-150 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              <Mail size={20} aria-hidden />
              beshivam@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/shivam7198"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-zinc-600 px-6 text-base font-medium text-zinc-50 transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              LinkedIn
              <ArrowUpRight size={20} aria-hidden />
            </a>
            <a
              href="/Shivam_Bhatnagar_CV.pdf"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-zinc-600 px-6 text-base font-medium text-zinc-50 transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              <FileText size={20} aria-hidden />
              Download CV
            </a>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-zinc-800 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-400">
            © 2026 Shivam Bhatnagar · Frankfurt am Main
          </p>
          <p className="text-sm text-zinc-400">
            Built with Next.js, Tailwind CSS and Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
