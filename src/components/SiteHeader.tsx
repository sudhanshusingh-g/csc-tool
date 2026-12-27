import Link from "next/link";
import { ShieldCheck, Wrench } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              QuickDoc Tools
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Photo, PDF &amp; ID Utilities
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/#tools-grid"
            className="text-sm font-semibold text-slate-700 hover:text-blue-700"
          >
            All Tools
          </Link>
          <Link
            href="/about"
            className="hidden text-sm font-medium text-slate-600 hover:text-blue-700 sm:inline"
          >
            About
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">No Upload</span>
          </span>
        </nav>
      </div>
    </header>
  );
}
