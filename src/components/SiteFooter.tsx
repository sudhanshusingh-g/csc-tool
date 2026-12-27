import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-slate-900">
              CSC Smart Tools — 100% Client-Side Utilities
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              All photos, Aadhaar/PAN cards &amp; PDFs are processed locally in
              your browser. Zero server uploads.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm"
          >
            <Link href="/about" className="hover:text-blue-700">
              About
            </Link>
            <Link href="/contact" className="hover:text-blue-700">
              Contact
            </Link>
            <Link href="/privacy-policy" className="hover:text-blue-700">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-blue-700">
              Disclaimer
            </Link>
          </nav>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
          © 2026 CSC Smart Tools. Independent online utility for document
          formatting &amp; printing. Not affiliated with CSC e-Governance,
          UIDAI, NSDL, or UTIITSL.
        </div>
      </div>
    </footer>
  );
}
