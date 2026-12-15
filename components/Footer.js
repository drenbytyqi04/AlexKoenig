"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

// Logoja eshte katror me saktesisht lartesine e bllokut te tekstit:
// lart = maja e shkronjave te rreshtit te pare, poshte = baza e rreshtit te fundit.
// Ne celular logoja del mbi tekst me madhesi fikse.
export default function Footer() {
  const textRef = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setSize(mq.matches ? el.getBoundingClientRect().height : null);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    mq.addEventListener("change", update);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  return (
    <footer className="mx-auto max-w-[1400px] px-[6vw] pb-[8vw] pt-[4vw] md:px-[4vw] md:pb-[3vw]">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-3">
        <div
          role="img"
          aria-label="KÖ"
          className="h-10 w-10 shrink-0 bg-[url('/ko-logo.png')] bg-cover bg-center"
          style={size ? { width: size, height: size } : undefined}
        />
        <p ref={textRef} className="footer-text max-w-[760px] text-[12px] leading-[1.5] text-black/60">
          <span aria-hidden="true">©</span> {site.copyright}
        </p>
      </div>
    </footer>
  );
}
