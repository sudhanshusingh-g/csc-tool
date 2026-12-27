"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Star } from "lucide-react";
import {
  TOOLS,
  TOOL_CATEGORIES,
  type ToolCategory,
} from "@/config/tools";
import ToolIcon from "@/components/ToolIcon";

export default function ToolDirectoryClient() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ToolCategory
  >("All");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat =
        selectedCategory === "All" || tool.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      return (
        tool.title.toLowerCase().includes(q) ||
        tool.hindiTag.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  return (
    <section id="tools-grid" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Search + Category Pills */}
      <div className="mb-8 space-y-4">
        <div className="relative mx-auto max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (e.g. PAN photo, CR80, Aadhaar, WhatsApp, Age)..."
            aria-label="Search CSC tools"
            className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm font-medium text-slate-900 shadow-xs transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:outline-none sm:text-base"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {TOOL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Card Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-700">
            No tools matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-sm font-bold text-blue-600 hover:underline"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <ToolIcon name={tool.iconName} className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {tool.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        Popular
                      </span>
                    )}
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {tool.category}
                    </span>
                  </div>
                </div>

                <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700 sm:text-lg">
                  {tool.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-blue-700">
                  {tool.hindiTag}
                </p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-sm font-bold text-blue-600">
                <span>Open Tool</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
