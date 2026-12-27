"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  RotateCcw,
  RotateCw,
  Sparkles,
  Download,
  FileText,
  RefreshCw,
} from "lucide-react";
import FileDropzone from "@/components/FileDropzone";
import {
  loadImageFromFile,
  renderEnhancedDocumentCanvas,
} from "@/lib/imageUtils";
import { createCanvasA4Pdf, downloadUint8Array } from "@/lib/pdfUtils";

export default function WhatsappDocPrintClient() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [loadedImg, setLoadedImg] = useState<HTMLImageElement | null>(null);

  const [brightness, setBrightness] = useState<number>(15);
  const [contrast, setContrast] = useState<number>(25);
  const [bwMagic, setBwMagic] = useState<boolean>(true);
  const [rotationDeg, setRotationDeg] = useState<number>(0);

  const [exporting, setExporting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFilesSelected = useCallback(async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setError(null);
    try {
      const img = await loadImageFromFile(file);
      setSourceFile(file);
      setLoadedImg(img);
      setRotationDeg(0);
    } catch {
      setError("Unable to load this image. Please try another JPG/PNG.");
    }
  }, []);

  useEffect(() => {
    if (!loadedImg || !canvasRef.current) return;
    renderEnhancedDocumentCanvas(
      loadedImg,
      { brightness, contrast, bwMagic, rotationDeg },
      canvasRef.current
    );
  }, [loadedImg, brightness, contrast, bwMagic, rotationDeg]);

  const handleReset = () => {
    setBrightness(0);
    setContrast(0);
    setBwMagic(false);
    setRotationDeg(0);
  };

  const handleDownloadJpg = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvasRef.current!.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("JPEG export failed"))),
          "image/jpeg",
          0.92
        );
      });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const base = sourceFile?.name.replace(/\.[^.]+$/, "") || "cleaned-doc";
      downloadUint8Array(bytes, `${base}-cleaned.jpg`, "image/jpeg");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to export JPG.");
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      const pdfBytes = await createCanvasA4Pdf(canvasRef.current);
      const base = sourceFile?.name.replace(/\.[^.]+$/, "") || "cleaned-doc";
      downloadUint8Array(pdfBytes, `${base}-a4-print.pdf`, "application/pdf");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to export A4 PDF.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {!loadedImg ? (
        <FileDropzone
          accept="image/jpeg,image/png,image/webp"
          label="Upload WhatsApp / Phone Document Photo"
          sublabel="Fix dark shadows, yellow tint & crooked rotation locally"
          onFilesSelected={handleFilesSelected}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                Enhancement Controls
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Reset Filters
              </button>
            </div>

            {/* B&W Magic Filter Toggle */}
            <button
              type="button"
              onClick={() => setBwMagic((v) => !v)}
              className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                bwMagic
                  ? "border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-600/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles
                  className={`h-5 w-5 ${
                    bwMagic ? "text-blue-600" : "text-slate-400"
                  }`}
                />
                <div>
                  <span className="block text-sm font-bold">
                    B&amp;W Magic Scan Filter
                  </span>
                  <span className="block text-xs text-slate-500">
                    Whitens dark paper &amp; saves printer ink
                  </span>
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  bwMagic
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {bwMagic ? "ON" : "OFF"}
              </span>
            </button>

            {/* Brightness Slider */}
            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                <span>Brightness (चमक)</span>
                <span>{brightness > 0 ? `+${brightness}` : brightness}</span>
              </div>
              <input
                type="range"
                min={-60}
                max={80}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Contrast Slider */}
            <div>
              <div className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                <span>Contrast (कंट्रास्ट)</span>
                <span>{contrast > 0 ? `+${contrast}` : contrast}</span>
              </div>
              <input
                type="range"
                min={-50}
                max={90}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Rotation */}
            <div>
              <span className="mb-2 block text-xs font-semibold text-slate-700">
                Rotate Document ({rotationDeg}°)
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setRotationDeg((r) => (r - 90 + 360) % 360)
                  }
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-4 w-4" />
                  Rotate Left 90°
                </button>
                <button
                  type="button"
                  onClick={() => setRotationDeg((r) => (r + 90) % 360)}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCw className="h-4 w-4" />
                  Rotate Right 90°
                </button>
              </div>
            </div>

            {/* Export Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                disabled={exporting}
                onClick={handleDownloadPdf}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
              >
                <FileText className="h-4 w-4" />
                Download Clean A4 PDF
              </button>
              <button
                type="button"
                disabled={exporting}
                onClick={handleDownloadJpg}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                Download Enhanced JPG
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setLoadedImg(null);
                setSourceFile(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Upload Different Document
            </button>
          </div>

          {/* Live Canvas Preview */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-100 p-4 lg:col-span-7">
            <canvas
              ref={canvasRef}
              className="max-h-[540px] w-auto max-w-full rounded-lg border border-slate-300 bg-white shadow-sm"
            />
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
