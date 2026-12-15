import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-[6vw] pb-[8vw] pt-[4vw] md:px-[4vw] md:pb-[3vw]">
      <p className="max-w-[760px] text-[12px] leading-[1.5] text-black/60">
        <span aria-hidden="true">©</span> {site.copyright}
      </p>
    </footer>
  );
}
