import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | CSC Smart Tools",
  description:
    "Official disclaimer: CSC Smart Tools is an independent utility website and is not affiliated with CSC e-Governance, UIDAI, NSDL, or UTIITSL.",
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Disclaimer
        </h1>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          <strong>Independent Utility:</strong> CSC Smart Tools is an
          independent web utility created to assist users with document
          formatting, resizing, and printing tasks.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          We are <strong>not affiliated with, endorsed by, or connected to</strong>{" "}
          CSC e-Governance Services India Limited, UIDAI (Aadhaar), Protean/NSDL,
          UTIITSL, SSC, UPSC, or any government body. All trademarks and portal
          names belong to their respective owners and are used strictly for
          informational compatibility reference.
        </p>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Please verify all dimensions, file sizes, and age eligibility rules on
          the official government portal before final submission.
        </p>
      </div>
    </article>
  );
}
