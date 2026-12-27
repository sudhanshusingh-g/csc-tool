import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | CSC Smart Tools",
  description:
    "Get in touch with CSC Smart Tools for feedback, new tool requests, or bug reports.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Contact Us
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          Have a suggestion for a new CSC/cyber cafe tool, a portal preset
          update (e.g., SSC, UPSC, NSDL, UTIITSL), or found a bug? We would
          love to hear from you.
        </p>
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p>
            <strong>Support Email:</strong>{" "}
            <a
              href="mailto:support@csctools.in"
              className="font-semibold text-blue-700 hover:underline"
            >
              support@csctools.in
            </a>
          </p>
          <p className="mt-2">
            <strong>Response Time:</strong> Usually within 24–48 business hours.
          </p>
        </div>
      </div>
    </article>
  );
}
