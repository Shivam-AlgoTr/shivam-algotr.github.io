"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonPrimarySm } from "./buttonStyles";

const links = [
  { href: "#expertise", label: "Expertise" },
  { href: "#track-record", label: "Track record" },
  { href: "#experience", label: "Experience" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 bg-zinc-50/95 backdrop-blur-sm border-b border-zinc-200">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 rounded"
        >
          Shivam Bhatnagar
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 rounded"
            >
              {link.label}
            </a>
          ))}
          <a href="mailto:beshivam@gmail.com" className={buttonPrimarySm}>
            Get in touch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-zinc-200 bg-zinc-50 px-4 pb-4 md:hidden"
          >
            <div className="flex flex-col gap-1 pt-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="mailto:beshivam@gmail.com"
                onClick={() => setOpen(false)}
                className={`${buttonPrimarySm} mt-2`}
              >
                Get in touch
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
