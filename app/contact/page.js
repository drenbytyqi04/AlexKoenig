import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Contact Me" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1400px] px-[6vw] pb-[10vw] pt-[6vw] md:px-[4vw] md:pt-[3vw]">
      <Reveal as="h1" className="font-display text-[30px] leading-[1.15] tracking-[-0.02em] md:text-[36px]">
        Contact me using the form below.
      </Reveal>
      <Reveal delay={0.15} className="mt-10 max-w-[662px]">
        <ContactForm />
      </Reveal>
    </section>
  );
}
