"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/site";
import InstagramIcon from "./InstagramIcon";

const ease = [0.22, 1, 0.36, 1];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <header className="relative z-50">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-[6vw] py-[6vw] md:px-[4vw] md:py-[2.5vw]">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-[22px] leading-tight tracking-[-0.02em] md:text-[24.4px]"
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-[18px] md:flex" aria-label="Main">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className="group relative py-1 text-[17px]">
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 bottom-0 h-px bg-black"
                    transition={{ duration: 0.45, ease }}
                  />
                ) : (
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="ml-3 transition-opacity hover:opacity-55"
          >
            <InstagramIcon />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
          className="relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-[7px] md:hidden"
        >
          <motion.span
            className="block h-px w-7 bg-black"
            animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease }}
          />
          <motion.span
            className="block h-px w-7 bg-black"
            animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <nav className="flex flex-col items-center gap-6" aria-label="Mobile">
              {site.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.5, ease }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`font-display text-4xl tracking-[-0.02em] ${
                      pathname === item.href ? "underline underline-offset-8 decoration-1" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="mt-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + site.nav.length * 0.07, duration: 0.5, ease }}
              >
                <InstagramIcon className="h-7 w-7" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
