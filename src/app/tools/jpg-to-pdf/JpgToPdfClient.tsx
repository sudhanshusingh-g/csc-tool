"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  FilePlus2,
} from "lucide-react";
import FileDropzone from "@/components/FileDropzone";
import { formatBytes } from "@/lib/imageUtils";
import { createImagesToA4Pdf, downloadUint8Array } from "@/lib/pdfUtils";

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

export default function JpgToPdfClient() {
  const [items, setItems] = useState<QueuedImage[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const itemsRef = useRef<QueuedImage[]>([]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => {
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  const handleFilesSelected = useCallback((files: File[]) => {
    setError(null);
    const added: QueuedImage[] = files.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setItems((prev) => [...prev, ...added]);
  }, []);

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const clearAll = () => {
    for (const item of items) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setItems([]);
  };

  const handleGeneratePdf = async () => {
    if (items.length === 0) return;
    setGenerating(true);
    setError(null);
    try {
      const pdfBytes = await createImagesToA4Pdf(items.map((i) => i.file));
      downloadUint8Array(pdfBytes, "merged-documents-a4.pdf", "application/pdf");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create A4 PDF."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropzone
        accept="image/jpeg,image/png,image/webp"
        multiple
        compact={items.length > 0}
        label={
          items.length > 0
            ? "Add More JPG / PNG Pages"
            : "Select or Drop Multiple JPG / PNG Images"
        }
        sublabel="Combine multiple scans into 1 centered A4 PDF"
        onFilesSelected={handleFilesSelected}
      />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {items.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <FilePlus2 className="h-4 w-4 text-blue-600" />
              <span>{items.length} Page(s) Queued (Order: Top to Bottom)</span>
            </h2>
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-red-600 hover:underline"
            >
              Clear All Pages
            </button>
          </div>

          <div className="space-y-2.5">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                    {idx + 1}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={`Page ${idx + 1}`}
                    className="h-14 w-11 shrink-0 rounded border border-slate-300 bg-white object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {item.file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatBytes(item.file.size)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Move page up"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move page down"
                    disabled={idx === items.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove page"
                    onClick={() => removeItem(item.id)}
                    className="rounded-lg border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={generating}
            onClick={handleGeneratePdf}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {generating
              ? "Combining into A4 PDF..."
              : `Download ${items.length}-Page A4 PDF`}
          </button>
        </div>
      )}
    </div>
  );
}
