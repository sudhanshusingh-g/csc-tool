import Link from "next/link";
import {
  ShieldCheck,
  Zap,
  Printer,
  ArrowDown,
  Layers,
} from "lucide-react";
import { TOOLS } from "@/config/tools";
import ToolDirectoryClient from "@/components/ToolDirectoryClient";
import AdSlot from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      {/* Dashboard Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              <span>100% Client-Side • Zero Server Uploads</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Every Form, Photo &amp; Print Task —{" "}
              <span className="text-amber-300">Ready in Seconds</span>
            </h1>

            <p className="mt-1.5 text-base font-bold text-amber-200 sm:text-lg">
              हर फॉर्म, फोटो और प्रिंट का काम — बस कुछ सेकंड में!
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-blue-100">
              Resize PAN &amp; exam photos (300/600 DPI) to exact KB, print
              CR80 ID cards &amp; 35×45mm passport sheets on A4, and clean dark
              WhatsApp scans — 100% privately in your browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:shrink-0">
            <a
              href="#tools-grid"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-xs transition-colors hover:bg-blue-50"
            >
              <span>See Tools</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <Link
              href="/tools/pan-photo-resizer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-blue-500/30 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-500/50"
            >
              <span>PAN Photo Resizer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard Quick Stats */}
      <section
        aria-label="Workspace overview"
        className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Layers className="h-4 w-4 text-blue-600" />
            <span>Available Tools</span>
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-slate-900">
            {TOOLS.length} Utilities
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Privacy Mode</span>
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-emerald-700">
            Zero Upload
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>DPI &amp; Size</span>
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-slate-900">
            200–600 DPI
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Printer className="h-4 w-4 text-blue-600" />
            <span>Print Ready</span>
          </div>
          <p className="mt-1.5 text-xl font-extrabold text-slate-900">
            Exact A4 PDF
          </p>
        </div>
      </section>

      <AdSlot slot="home-top-banner" format="horizontal" />

      {/* Dynamic Tool Directory from src/config/tools.ts */}
      <div className="-mx-4 sm:-mx-6">
        <ToolDirectoryClient />
      </div>
    </div>
  );
}
