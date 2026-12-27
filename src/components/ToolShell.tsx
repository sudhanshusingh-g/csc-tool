import Link from "next/link";
import { ChevronRight, ShieldCheck, HelpCircle } from "lucide-react";
import { getToolBySlug, getSiteUrl } from "@/config/tools";
import AdSlot from "@/components/AdSlot";
import ToolIcon from "@/components/ToolIcon";

interface ToolShellProps {
  slug: string;
  children: React.ReactNode;
}

export default function ToolShell({ slug, children }: ToolShellProps) {
  const tool = getToolBySlug(slug);

  if (!tool) {
    return <div className="mx-auto max-w-5xl px-4 py-10">{children}</div>;
  }

  const faqSchema =
    tool.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getSiteUrl(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tool.title,
        item: `${getSiteUrl()}/tools/${tool.slug}`,
      },
    ],
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm"
      >
        <Link href="/" className="hover:text-blue-700">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-slate-400">{tool.category}</span>
        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
        <span className="truncate font-semibold text-slate-800">
          {tool.title}
        </span>
      </nav>

      {/* Header */}
      <header className="mb-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <ToolIcon name={tool.iconName} className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {tool.title}
              </h1>
              <p className="mt-1 text-sm font-medium text-blue-700 sm:text-base">
                {tool.hindiTag}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>100% Browser-Side (No Upload)</span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {tool.description}
        </p>
      </header>

      {/* Top Ad */}
      <AdSlot slot="tool-top-banner" format="horizontal" />

      {/* Tool Workspace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6">
        {children}
      </section>

      {/* Bottom Ad */}
      <AdSlot slot="tool-bottom-banner" format="horizontal" />

      {/* SEO FAQ Accordion */}
      {tool.faqs.length > 0 && (
        <section
          aria-labelledby="faq-heading"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="mb-4 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            <h2
              id="faq-heading"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Frequently Asked Questions (FAQs)
            </h2>
          </div>

          <div className="divide-y divide-slate-200">
            {tool.faqs.map((faq, idx) => (
              <details key={idx} className="group py-3.5" open={idx === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-800 hover:text-blue-700 sm:text-base">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-lg font-normal text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
