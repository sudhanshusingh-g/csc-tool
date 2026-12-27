"use client";

import { useEffect, useRef, useState } from "react";
import {
  CreditCard,
  Images,
  Printer,
  Download,
  Trash2,
} from "lucide-react";
import FileDropzone from "@/components/FileDropzone";
import {
  createIdCardA4Pdf,
  createPassportSheetA4Pdf,
  downloadUint8Array,
  type PassportCopyCount,
} from "@/lib/pdfUtils";

type ActiveTab = "id-card" | "passport-sheet";

const COPY_OPTIONS: PassportCopyCount[] = [6, 12, 24, 30];

export default function IdCardPrintClient() {
  const [tab, setTab] = useState<ActiveTab>("id-card");

  // ID Card Print state
  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [frontUrl, setFrontUrl] = useState<string | null>(null);
  const [backFile, setBackFile] = useState<File | null>(null);
  const [backUrl, setBackUrl] = useState<string | null>(null);

  // Passport Sheet state
  const [passportFile, setPassportFile] = useState<File | null>(null);
  const [passportUrl, setPassportUrl] = useState<string | null>(null);
  const [copyCount, setCopyCount] = useState<PassportCopyCount>(12);

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const urlsRef = useRef<{
    front: string | null;
    back: string | null;
    passport: string | null;
  }>({ front: null, back: null, passport: null });

  useEffect(() => {
    const refs = urlsRef.current;
    return () => {
      if (refs.front) URL.revokeObjectURL(refs.front);
      if (refs.back) URL.revokeObjectURL(refs.back);
      if (refs.passport) URL.revokeObjectURL(refs.passport);
    };
  }, []);

  const setManagedFile = (
    kind: "front" | "back" | "passport",
    file: File | null
  ) => {
    if (urlsRef.current[kind]) {
      URL.revokeObjectURL(urlsRef.current[kind]!);
      urlsRef.current[kind] = null;
    }
    const url = file ? URL.createObjectURL(file) : null;
    urlsRef.current[kind] = url;

    if (kind === "front") {
      setFrontFile(file);
      setFrontUrl(url);
    } else if (kind === "back") {
      setBackFile(file);
      setBackUrl(url);
    } else {
      setPassportFile(file);
      setPassportUrl(url);
    }
  };

  const handleGenerateIdPdf = async () => {
    if (!frontFile) return;
    setGenerating(true);
    setError(null);
    try {
      const pdfBytes = await createIdCardA4Pdf(frontFile, backFile);
      downloadUint8Array(pdfBytes, "cr80-id-card-a4.pdf", "application/pdf");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate ID Card PDF."
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleGeneratePassportPdf = async () => {
    if (!passportFile) return;
    setGenerating(true);
    setError(null);
    try {
      const pdfBytes = await createPassportSheetA4Pdf(passportFile, copyCount);
      downloadUint8Array(
        pdfBytes,
        `passport-sheet-${copyCount}-copies-a4.pdf`,
        "application/pdf"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to generate Passport Sheet PDF."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Print Calibration Tip */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
        <Printer className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div>
          <span className="font-bold">
            Print Tip: Set Printer Scale to 100% / Actual Size.
          </span>{" "}
          Do not use &ldquo;Fit to Page&rdquo;, otherwise the CR80 card
          (85.6×54.0 mm) or Passport photo (35×45 mm) will shrink slightly.
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5">
        <button
          type="button"
          onClick={() => {
            setError(null);
            setTab("id-card");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${
            tab === "id-card"
              ? "bg-white text-blue-700 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <CreditCard className="h-4 w-4" />
          <span>ID Card Print (CR80)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setError(null);
            setTab("passport-sheet");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all ${
            tab === "passport-sheet"
              ? "bg-white text-blue-700 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Images className="h-4 w-4" />
          <span>Passport Sheet (35×45mm)</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* TAB 1: CR80 ID CARD */}
      {tab === "id-card" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Front */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">
                  Front Side (Required)
                </h2>
                {frontFile && (
                  <button
                    type="button"
                    onClick={() => setManagedFile("front", null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              {frontUrl ? (
                <div className="overflow-hidden rounded-xl border border-slate-300 bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={frontUrl}
                    alt="ID Card Front Preview"
                    className="mx-auto aspect-[85.6/54] w-full max-w-[320px] rounded-md object-fill"
                  />
                </div>
              ) : (
                <FileDropzone
                  compact
                  accept="image/jpeg,image/png,image/webp"
                  label="Upload Card Front"
                  sublabel="Aadhaar, PAN, Ayushman, Voter ID"
                  onFilesSelected={(files) =>
                    files[0] && setManagedFile("front", files[0])
                  }
                />
              )}
            </div>

            {/* Back */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">
                  Back Side (Optional)
                </h2>
                {backFile && (
                  <button
                    type="button"
                    onClick={() => setManagedFile("back", null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              {backUrl ? (
                <div className="overflow-hidden rounded-xl border border-slate-300 bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={backUrl}
                    alt="ID Card Back Preview"
                    className="mx-auto aspect-[85.6/54] w-full max-w-[320px] rounded-md object-fill"
                  />
                </div>
              ) : (
                <FileDropzone
                  compact
                  accept="image/jpeg,image/png,image/webp"
                  label="Upload Card Back (Optional)"
                  sublabel="Leave empty for single-sided print"
                  onFilesSelected={(files) =>
                    files[0] && setManagedFile("back", files[0])
                  }
                />
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!frontFile || generating}
            onClick={handleGenerateIdPdf}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Download className="h-4 w-4" />
            {generating
              ? "Generating A4 PDF..."
              : "Download Exact CR80 A4 PDF (85.6 × 54.0 mm)"}
          </button>
        </div>
      )}

      {/* TAB 2: PASSPORT SHEET */}
      {tab === "passport-sheet" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">
                  1. Upload Passport Photo
                </h2>
                {passportFile && (
                  <button
                    type="button"
                    onClick={() => setManagedFile("passport", null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                )}
              </div>

              {passportUrl ? (
                <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={passportUrl}
                    alt="Passport Photo Preview"
                    className="h-44 w-[136px] rounded-md border border-slate-300 bg-white object-cover shadow-xs"
                  />
                  <span className="mt-2 text-xs font-medium text-slate-500">
                    Tiled at exact 35mm × 45mm with cut borders
                  </span>
                </div>
              ) : (
                <FileDropzone
                  accept="image/jpeg,image/png,image/webp"
                  label="Upload 1 Passport Photo"
                  sublabel="Auto-tiled at 35mm × 45mm on A4"
                  onFilesSelected={(files) =>
                    files[0] && setManagedFile("passport", files[0])
                  }
                />
              )}
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold text-slate-800">
                2. Select Number of Copies on A4
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {COPY_OPTIONS.map((count) => {
                  const active = copyCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setCopyCount(count)}
                      className={`rounded-xl border p-4 text-center transition-all ${
                        active
                          ? "border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-600/20"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                      }`}
                    >
                      <span className="block text-2xl font-extrabold">
                        {count}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        Copies (35×45mm)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!passportFile || generating}
            onClick={handleGeneratePassportPdf}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Download className="h-4 w-4" />
            {generating
              ? "Generating Passport Sheet..."
              : `Download ${copyCount}-Copy Passport Sheet (A4 PDF)`}
          </button>
        </div>
      )}
    </div>
  );
}
