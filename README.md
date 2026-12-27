# Bharat CSC Tools

A 100% client-side Next.js (App Router, TypeScript, Tailwind CSS) utility suite built for Indian CSC VLEs (Common Service Centres) and Cyber Cafes. All image, ID card, and PDF processing runs locally inside the browser using HTML5 Canvas, Web APIs, and `pdf-lib` — zero files are ever uploaded to a server.

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_ADSENSE_PUB_ID`).

## Architecture

- **`src/config/tools.ts`** — Single source of truth for all tool metadata (`slug`, `title`, `hindiTag`, `description`, `category`, `keywords`, `popular`, `iconName`, `faqs`). Drives the homepage directory, search, category filters, `sitemap.ts`, breadcrumbs, FAQ JSON-LD, and Next.js SEO metadata.
- **`src/lib/imageUtils.ts`** — Client-side image resizing, binary-search JPEG KB compression, JFIF APP0 DPI header patching (200/300/600 DPI), Name & Date strip rendering, and document enhancement filters.
- **`src/lib/pdfUtils.ts`** — Client-side `pdf-lib` engine for CR80 (85.6×54.0 mm) ID cards, 35×45 mm passport photo sheets, and multi-image A4 PDFs.
- **`src/components/ToolShell.tsx`** — Shared wrapper rendering breadcrumbs, H1 + Hindi subtitle, privacy badge, top/bottom `<AdSlot />`, and FAQ accordion with `FAQPage` JSON-LD.

## How to Add a New Tool

Adding a new tool only requires 2 steps:

1. **Register the tool in `src/config/tools.ts`:**
   Add a new entry to the `TOOLS` array with a unique `slug`, `title`, `hindiTag`, `description`, `category`, `keywords`, `popular`, `iconName` (update `ToolIconName` & `src/components/ToolIcon.tsx` if adding a new icon), and `faqs`.
2. **Create the tool route under `src/app/tools/<slug>/`:**
   - `page.tsx`: Export `metadata = getToolMetadata("<slug>")` and render your client component inside `<ToolShell slug="<slug>">`.
   - `<ToolName>Client.tsx`: Implement the `"use client"` workspace using `FileDropzone` and `src/lib/` utilities.

The homepage directory, search bar, category filters, and `sitemap.xml` will automatically include the new tool.
