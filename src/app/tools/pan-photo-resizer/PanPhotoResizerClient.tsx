"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, RefreshCw, CheckCircle2, AlertTriangle } from "lucide-react";
import FileDropzone from "@/components/FileDropzone";
import {
  formatBytes,
  loadImageFromFile,
  resizeAndCompressPhoto,
  type CompressedPhotoResult,
} from "@/lib/imageUtils";
import { downloadUint8Array } from "@/lib/pdfUtils";

interface Preset {
  id: string;
  label: string;
  badge: string;
  width: number;
  height: number;
  dpi: number;
  targetKb: number;
  fitMode: "cover" | "contain";
}

const PRESETS: Preset[] = [
  {
    id: "nsdl-photo",
    label: "NSDL Photo",
    badge: "213×213 • 300 DPI • <50KB",
    width: 213,
    height: 213,
    dpi: 300,
    targetKb: 48,
    fitMode: "cover",
  },
  {
    id: "nsdl-sign",
    label: "NSDL Signature",
    badge: "400×200 • 600 DPI • <50KB",
    width: 400,
    height: 200,
    dpi: 600,
    targetKb: 48,
    fitMode: "contain",
  },
  {
    id: "utiitsl-photo",
    label: "UTIITSL Photo",
    badge: "213×213 • 300 DPI • <30KB",
    width: 213,
    height: 213,
    dpi: 300,
    targetKb: 28,
    fitMode: "cover",
  },
  {
    id: "ssc-railway",
    label: "SSC / Railway Photo",
    badge: "200×230 • 200 DPI • <20KB",
    width: 200,
    height: 230,
    dpi: 200,
    targetKb: 19,
    fitMode: "cover",
  },
  {
    id: "custom",
    label: "Custom",
    badge: "Manual px, DPI & KB",
    width: 300,
    height: 300,
    dpi: 300,
    targetKb: 50,
    fitMode: "cover",
  },
];

export default function PanPhotoResizerClient() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);

  const [presetId, setPresetId] = useState<string>("nsdl-photo");
  const [width, setWidth] = useState<number>(213);
  const [height, setHeight] = useState<number>(213);
  const [dpi, setDpi] = useState<number>(300);
  const [targetKb, setTargetKb] = useState<number>(48);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");

  const [showNameDate, setShowNameDate] = useState<boolean>(false);
  const [nameText, setNameText] = useState<string>("");
  const [dateText, setDateText] = useState<string>("");

  const [processing, setProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompressedPhotoResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const handlePresetSelect = (preset: Preset) => {
    setPresetId(preset.id);
    if (preset.id !== "custom") {
      setWidth(preset.width);
      setHeight(preset.height);
      setDpi(preset.dpi);
      setTargetKb(preset.targetKb);
      setFitMode(preset.fitMode);
    }
  };

  const handleFilesSelected = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      setSourceFile(file);
      setLoadedImg(img);
    } catch {
      setError("Could not read this image file. Please try another JPG/PNG.");
    }
  }, []);

  useEffect(() => {
    if (!loadedImg) return;
    let cancelled = false;

    const run = async () => {
      setProcessing(true);
      setError(null);
      try {
        const res = await resizeAndCompressPhoto(loadedImg, {
          width,
          height,
          dpi,
          targetKb,
          fitMode,
          showNameDate,
          nameText,
          dateText,
        });
        if (cancelled) return;

        const copy = new Uint8Array(res.bytes.byteLength);
        copy.set(res.bytes);
        const blob = new Blob([copy], { type: "image/jpeg" });
        const url = URL.createObjectURL(blob);

        if (previewUrlRef.current) {
          URL.revokeObjectURL(previewUrlRef.current);
        }
        previewUrlRef.current = url;
        setPreviewUrl(url);
        setResult(res);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to process image."
          );
        }
      } finally {
        if (!cancelled) setProcessing(false);
      }
    };

    const timer = setTimeout(run, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    loadedImg,
    width,
    height,
    dpi,
    targetKb,
    fitMode,
    showNameDate,
    nameText,
    dateText,
  ]);

  const handleDownload = () => {
    if (!result) return;
    const base = sourceFile?.name.replace(/\.[^.]+$/, "") || "csc-photo";
    downloadUint8Array(
      result.bytes,
      `${base}-${result.width}x${result.height}-${result.dpi}dpi.jpg`,
      "image/jpeg"
    );
  };

  return (
    <div className="space-y-6">
      {/* Step 1: 1-Click Presets */}
      <div>
        <h2 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-slate-500">
          1. Select Portal Preset (पोर्टल चुनें)
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PRESETS.map((preset) => {
            const active = presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetSelect(preset)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600/20"
                    : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`text-sm font-bold ${
                    active ? "text-blue-800" : "text-slate-800"
                  }`}
                >
                  {preset.label}
                </span>
                <span className="mt-0.5 text-xs font-medium text-slate-500">
                  {preset.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Dimensions / DPI / Target KB */}
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-5">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Width (px)
          </label>
          <input
            type="number"
            min={32}
            max={3000}
            value={width}
            onChange={(e) => {
              setPresetId("custom");
              setWidth(Math.max(32, Number(e.target.value) || 213));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Height (px)
          </label>
          <input
            type="number"
            min={32}
            max={3000}
            value={height}
            onChange={(e) => {
              setPresetId("custom");
              setHeight(Math.max(32, Number(e.target.value) || 213));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            DPI Metadata
          </label>
          <select
            value={dpi}
            onChange={(e) => {
              setPresetId("custom");
              setDpi(Number(e.target.value));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <option value={200}>200 DPI</option>
            <option value={300}>300 DPI</option>
            <option value={600}>600 DPI</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Max Size (KB)
          </label>
          <input
            type="number"
            min={5}
            max={2000}
            value={targetKb}
            onChange={(e) => {
              setPresetId("custom");
              setTargetKb(Math.max(5, Number(e.target.value) || 50));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs font-semibold text-slate-600">
            Fit Mode
          </label>
          <select
            value={fitMode}
            onChange={(e) => {
              setPresetId("custom");
              setFitMode(e.target.value as "cover" | "contain");
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <option value="cover">Crop to Fill (Photo)</option>
            <option value="contain">Fit Whole (Sign)</option>
          </select>
        </div>
      </div>

      {/* Optional Name & Date on Photo */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <label className="flex cursor-pointer items-center gap-2.5">
          <input
            type="checkbox"
            checked={showNameDate}
            onChange={(e) => setShowNameDate(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          <span className="text-sm font-semibold text-slate-800">
            Add Name &amp; Date on Photo (फोटो पर नाम व तारीख लिखें)
          </span>
        </label>

        {showNameDate && (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Applicant Name
              </label>
              <input
                type="text"
                placeholder="e.g. RAHUL KUMAR"
                value={nameText}
                onChange={(e) => setNameText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Date of Photo (DOP)
              </label>
              <input
                type="text"
                placeholder="e.g. DOP: 25-12-2026"
                value={dateText}
                onChange={(e) => setDateText(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Upload & Live Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-2.5 text-sm font-bold uppercase tracking-wider text-slate-500">
            2. Upload Photo or Signature
          </h2>
          <FileDropzone
            accept="image/jpeg,image/png,image/webp"
            label={
              sourceFile
                ? `Selected: ${sourceFile.name}`
                : "Upload Photo or Signature"
            }
            sublabel="JPG, PNG, or WebP — Processed locally"
            onFilesSelected={handleFilesSelected}
          />
          {sourceFile && (
            <button
              type="button"
              onClick={() => {
                setSourceFile(null);
                setLoadedImg(null);
                setResult(null);
                if (previewUrlRef.current) {
                  URL.revokeObjectURL(previewUrlRef.current);
                  previewUrlRef.current = null;
                }
                setPreviewUrl(null);
              }}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Clear &amp; Upload Another
            </button>
          )}
        </div>

        {/* Live Output Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
            3. Live Output Preview
          </h2>

          {error && (
            <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {!previewUrl ? (
            <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-center text-sm text-slate-400">
              Upload an image to see live dimensions, DPI &amp; exact KB
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="flex max-h-[240px] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Resized output preview"
                  className="max-h-[200px] w-auto object-contain"
                />
              </div>

              {result && (
                <div className="mt-4 w-full space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg border border-slate-200 bg-white p-2">
                      <span className="block text-[11px] font-medium text-slate-500">
                        Dimensions
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {result.width}×{result.height}px
                      </span>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-2">
                      <span className="block text-[11px] font-medium text-slate-500">
                        Embedded DPI
                      </span>
                      <span className="text-sm font-bold text-blue-700">
                        {result.dpi} DPI
                      </span>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-2">
                      <span className="block text-[11px] font-medium text-slate-500">
                        Final Size
                      </span>
                      <span className="text-sm font-bold text-emerald-700">
                        {formatBytes(result.sizeBytes)}
                      </span>
                    </div>
                  </div>

                  {result.hitTarget ? (
                    <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Ready for upload (under {targetKb} KB with {result.dpi} DPI
                      JFIF header)
                    </p>
                  ) : (
                    <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-amber-700">
                      <AlertTriangle className="h-4 w-4" />
                      Minimum JPEG size reached ({formatBytes(result.sizeBytes)})
                    </p>
                  )}

                  <button
                    type="button"
                    disabled={processing}
                    onClick={handleDownload}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" />
                    {processing ? "Compressing..." : "Download Ready JPEG"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
