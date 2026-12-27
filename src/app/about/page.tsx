import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | CSC Smart Tools",
  description:
    "Learn about CSC Smart Tools — a 100% browser-side utility suite for document resizing, ID card printing, and PDF formatting.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          About CSC Smart Tools
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          <strong>CSC Smart Tools</strong> is a free, fast, and privacy-first
          utility suite built for applicants, students, and service operators
          who need accurate document formatting every day.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          Every day, cyber cafes handle sensitive customer documents—Aadhaar
          cards, PAN photos, signatures, Ayushman cards, and WhatsApp scans.
          Uploading customer documents to random cloud servers is slow and
          risky. That is why every tool on this platform runs{" "}
          <strong>100% inside your browser</strong> using HTML5 Canvas, Web
          APIs, and <code>pdf-lib</code>.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            Explore All Tools
          </Link>
        </div>
      </div>
    </article>
  );
}
