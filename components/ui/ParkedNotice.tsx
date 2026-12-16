import Link from "next/link";

/** Short public notice for a page whose previous UI is commented out in the same file. */
export function ParkedNotice({ title }: { title: string }) {
  return (
    <section className="wrap py-20 md:py-28">
      <h1 className="display h-lg text-balance">{title}</h1>
      <p className="mt-4 max-w-[42ch] text-soft">This page is parked. It is not part of the public site.</p>
      <Link href="/" className="btn mt-8">Back to home</Link>
    </section>
  );
}
