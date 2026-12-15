import Image from "next/image";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-[6vw] pb-[8vw] pt-[4vw] md:px-[4vw] md:pb-[3vw]">
      <div className="flex items-start gap-3">
        <Image
          src="/ko-logo.png"
          alt="KÖ"
          width={32}
          height={32}
          className="mt-0.5 h-8 w-8 shrink-0"
        />
        <p className="max-w-[760px] text-[12px] leading-[1.5] text-black/60">
          <span aria-hidden="true">©</span> {site.copyright}
        </p>
      </div>
    </footer>
  );
}
