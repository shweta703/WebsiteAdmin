import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section-y">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h1 className="font-heading text-4xl font-bold text-deep">Page not found</h1>
        <p className="mt-4 text-lg text-deep">That page is not on this site.</p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-6 font-heading text-lg font-bold text-white"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
