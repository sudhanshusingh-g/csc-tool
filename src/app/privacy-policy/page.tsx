import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | CSC Smart Tools",
  description:
    "Zero-upload privacy policy: CSC Smart Tools processes all images, ID cards, and PDFs 100% locally inside your browser.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          <strong>Zero Server Uploads:</strong> All image resizing, DPI
          patching, document enhancement, ID card layout, and PDF generation on
          CSC Smart Tools happen <strong>100% locally in your browser</strong>.
          We do not upload, transmit, store, or inspect any photos, signatures,
          Aadhaar/PAN scans, or PDF files on any backend server.
        </p>
        <h2 className="pt-2 text-lg font-bold text-slate-900">
          Cookies &amp; Advertising
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          If Google AdSense is enabled on this site, third-party vendors
          (including Google) may use cookies to serve ads based on your prior
          visits to this or other websites. You can opt out of personalized
          advertising in Google Ad Settings.
        </p>
        <h2 className="pt-2 text-lg font-bold text-slate-900">
          Local Browser Memory
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          Files you select are held temporarily in your browser&apos;s RAM only
          while you use the tool and are cleared automatically when you close or
          refresh the tab.
        </p>
      </div>
    </article>
  );
}
