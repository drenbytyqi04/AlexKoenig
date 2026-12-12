import Image from "next/image";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* Hapja: paragrafe te medhenj ne qender */}
      <section className="mx-auto max-w-[1400px] px-[6vw] pb-[12vw] pt-[18vw] md:px-[4vw] md:pb-[9vw] md:pt-[20vw] lg:pt-[18vw]">
        <div className="mx-auto max-w-[1000px] space-y-[1.4em] font-display text-[22px] leading-[1.15] tracking-[-0.02em] md:text-[26px]">
          {site.intro.map((p, i) => (
            <Reveal key={i} as="p" delay={i * 0.12}>
              {p}
            </Reveal>
          ))}
        </div>
      </section>

      {/* Biografia: foto majtas, tekst djathtas (ose vetem foto kur s'ka CV) */}
      <section className="mx-auto max-w-[1400px] px-[6vw] pb-[8vw] md:px-[4vw]">
        {site.bio.length > 0 ? (
          <div className="grid gap-10 md:grid-cols-[minmax(0,305px)_1fr] md:gap-[34px] lg:grid-cols-[305px_1fr]">
            <Reveal className="md:sticky md:top-10 md:self-start">
              <Portrait />
            </Reveal>
            <div className="space-y-[1em] text-[14.27px] leading-[1.5]">
              {site.bio.map((p, i) => (
                <Reveal key={i} as="p" y={16} delay={Math.min(i * 0.05, 0.2)}>
                  <RichText text={p} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <Reveal className="mx-auto max-w-[1000px]">
            <div className="max-w-[305px]">
              <Portrait />
            </div>
          </Reveal>
        )}
      </section>
    </>
  );
}

function Portrait() {
  return (
    <figure>
      <div className="overflow-hidden">
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          width={1038}
          height={1516}
          sizes="(min-width: 768px) 305px, 88vw"
          priority
          className="h-auto w-full transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
        />
      </div>
      {site.portrait.credit && (
        <figcaption className="mt-5 text-[14px] leading-[1.5]">{site.portrait.credit}</figcaption>
      )}
    </figure>
  );
}
