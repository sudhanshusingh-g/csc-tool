import Link from "next/link";
import { ShieldCheck, Zap, Printer, ArrowRight } from "lucide-react";
import ToolDirectoryClient from "@/components/ToolDirectoryClient";
import AdSlot from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div>
      {/* Client-Specific Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50/80 to-white px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800 sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>100% Browser-Side Processing — Zero Server Uploads</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Get Every Form Photo, ID Print &amp; PDF{" "}
            <span className="text-blue-700">Ready in Seconds</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Resize photos &amp; signatures to exact KB and 300/600 DPI for PAN,
            SSC &amp; exam portals, print Aadhaar/Voter IDs at true CR80 size or
            35×45mm passport sheets on A4, and clean dark WhatsApp scans—all
            privately on your device.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools/pan-photo-resizer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              <span>Resize PAN / Exam Photo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/id-card-print"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
            >
              <Printer className="h-4 w-4 text-blue-600" />
              <span>Print ID Card / Passport Sheet</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-500" />
              Exact KB &amp; True DPI Output
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Printer className="h-4 w-4 text-blue-600" />
              Millimeter-Accurate A4 PDFs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Your Documents Never Leave Your Device
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <AdSlot slot="home-top-banner" format="horizontal" />
      </div>

      {/* Dynamic Tool Directory from src/config/tools.ts */}
      <ToolDirectoryClient />
    </div>
  );
}
