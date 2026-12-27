"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Menu,
  X,
  ShieldCheck,
  Wrench,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Crown,
  Lock,
  Wand2,
  ScanText,
  UserCheck,
} from "lucide-react";
import { TOOLS } from "@/config/tools";
import ToolIcon from "@/components/ToolIcon";

interface DashboardShellProps {
  children: React.ReactNode;
  footer: React.ReactNode;
}

const UPCOMING_AI_FEATURES = [
  {
    id: "ai-bg-remover",
    title: "AI Photo BG Remover",
    icon: Wand2,
  },
  {
    id: "ai-face-align",
    title: "AI Auto-Crop & Align",
    icon: UserCheck,
  },
  {
    id: "ai-doc-ocr",
    title: "AI Doc OCR (Hindi/Eng)",
    icon: ScanText,
  },
];

export default function DashboardShell({
  children,
  footer,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const activeTool = TOOLS.find((t) => pathname === `/tools/${t.slug}`);

  const renderNavContent = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-5">
        {/* Brand + Collapse Toggle */}
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "justify-between px-1"
          }`}
        >
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5"
            title="CSC Smart Tools"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <Wrench className="h-5 w-5" />
            </div>
            {!isCollapsed && (
              <div>
                <span className="block text-sm font-bold tracking-tight text-slate-900">
                  CSC Smart Tools
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  Photo, PDF &amp; ID Utilities
                </span>
              </div>
            )}
          </Link>

          {!isCollapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:inline-flex"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Expand button when collapsed on desktop */}
        {isCollapsed && (
          <div className="hidden justify-center lg:flex">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Overview Link */}
        <div>
          {!isCollapsed && (
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Dashboard
            </p>
          )}
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            title="All Tools Directory"
            className={`flex items-center ${
              isCollapsed ? "justify-center px-2" : "justify-between px-3"
            } rounded-xl py-2.5 text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <LayoutGrid className="h-4 w-4 shrink-0" />
              {!isCollapsed && <span>All Tools Directory</span>}
            </span>
            {!isCollapsed && pathname === "/" && (
              <ChevronRight className="h-4 w-4" />
            )}
          </Link>
        </div>

        {/* Dynamic Tools Navigation */}
        <div>
          {!isCollapsed && (
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Utilities ({TOOLS.length})
            </p>
          )}
          <nav aria-label="Tools sidebar" className="space-y-1">
            {TOOLS.map((tool) => {
              const href = `/tools/${tool.slug}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={tool.slug}
                  href={href}
                  title={tool.title}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center ${
                    isCollapsed ? "justify-center px-2" : "gap-2.5 px-3"
                  } rounded-xl py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <ToolIcon name={tool.iconName} className="h-4 w-4" />
                  </span>
                  {!isCollapsed && (
                    <span className="truncate">{tool.title}</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Locked AI Features (Coming Soon) with Golden Crown */}
        <div className="border-t border-slate-100 pt-4">
          {!isCollapsed ? (
            <div className="mb-2 flex items-center justify-between px-3">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                <Crown className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                <span>AI Features</span>
              </span>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                Soon
              </span>
            </div>
          ) : (
            <div
              className="mb-2 flex justify-center"
              title="AI Features (Coming Soon)"
            >
              <Crown className="h-4 w-4 fill-amber-400 text-amber-500" />
            </div>
          )}

          <div className="space-y-1">
            {UPCOMING_AI_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  aria-disabled="true"
                  title={`${item.title} — Coming Soon`}
                  className={`flex cursor-not-allowed items-center ${
                    isCollapsed
                      ? "justify-center px-2"
                      : "justify-between px-3"
                  } rounded-xl border border-dashed border-amber-200/80 bg-amber-50/40 py-2 text-xs font-semibold text-slate-500 opacity-85 select-none`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100/80 text-amber-600">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {!isCollapsed && (
                      <span className="truncate">{item.title}</span>
                    )}
                  </span>
                  {!isCollapsed && (
                    <Lock className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sidebar Bottom Privacy Card */}
      {!isCollapsed ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>100% Browser-Side</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-emerald-700">
            All photos, IDs &amp; PDFs stay on your device. Zero server uploads.
          </p>
        </div>
      ) : (
        <div
          className="mt-6 flex justify-center"
          title="100% Browser-Side (Zero Upload)"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600">
            <ShieldCheck className="h-4 w-4" />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Fixed/Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-200 bg-white p-3.5 transition-all duration-200 lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        {renderNavContent(collapsed)}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-slate-200 bg-white p-4 shadow-xl transition-transform duration-200 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Right Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Dashboard Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                {activeTool ? activeTool.title : "CSC Smart Tools — Dashboard"}
              </p>
              {activeTool && (
                <p className="hidden truncate text-xs font-medium text-blue-700 sm:block">
                  {activeTool.hindiTag}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/about"
              className="hidden text-xs font-semibold text-slate-600 hover:text-blue-700 sm:inline"
            >
              About
            </Link>
            <Link
              href="/privacy-policy"
              className="hidden text-xs font-semibold text-slate-600 hover:text-blue-700 sm:inline"
            >
              Privacy
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Zero Upload</span>
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        {footer}
      </div>
    </div>
  );
}
