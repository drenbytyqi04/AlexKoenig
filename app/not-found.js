import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1400px] px-[6vw] py-[10vw] md:px-[4vw]">
      <h1 className="font-display text-[36px] tracking-[-0.02em]">Page not found.</h1>
      <Link href="/" className="prose-link mt-6 inline-block">Back to Home</Link>
    </section>
  );
}
