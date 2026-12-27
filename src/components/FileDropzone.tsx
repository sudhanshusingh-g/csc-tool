"use client";

import { useCallback, useId, useRef, useState } from "react";
import { UploadCloud, AlertCircle } from "lucide-react";

interface FileDropzoneProps {
  accept: string; // e.g., "image/jpeg,image/png,image/webp"
  multiple?: boolean;
  maxSizeMb?: number;
  label?: string;
  sublabel?: string;
  onFilesSelected: (files: File[]) => void;
  compact?: boolean;
}

export default function FileDropzone({
  accept,
  multiple = false,
  maxSizeMb = 20,
  label = "Click to upload or drag & drop",
  sublabel = "JPG, PNG, or WebP supported",
  onFilesSelected,
  compact = false,
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndEmit = useCallback(
    (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      setError(null);

      const acceptedTypes = accept
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const maxBytes = maxSizeMb * 1024 * 1024;
      const validFiles: File[] = [];
      const errors: string[] = [];

      const items = multiple ? Array.from(fileList) : [fileList[0]];

      for (const file of items) {
        const mime = file.type.toLowerCase();
        const ext = `.${file.name.split(".").pop()?.toLowerCase() || ""}`;

        const typeOk =
          acceptedTypes.length === 0 ||
          acceptedTypes.some(
            (a) =>
              a === mime ||
              a === ext ||
              (a.endsWith("/*") && mime.startsWith(a.replace("/*", "/")))
          );

        if (!typeOk) {
          errors.push(`"${file.name}" is not an accepted file type.`);
          continue;
        }
        if (file.size > maxBytes) {
          errors.push(`"${file.name}" exceeds ${maxSizeMb} MB limit.`);
          continue;
        }
        validFiles.push(file);
      }

      if (errors.length > 0) {
        setError(errors[0]);
      }
      if (validFiles.length > 0) {
        onFilesSelected(validFiles);
      }
    },
    [accept, maxSizeMb, multiple, onFilesSelected]
  );

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          validateAndEmit(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-colors ${
          compact ? "min-h-[120px] p-4" : "min-h-[176px] p-6"
        } ${
          isDragging
            ? "border-blue-600 bg-blue-50"
            : "border-slate-300 bg-slate-50/70 hover:border-blue-500 hover:bg-blue-50/40"
        }`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <UploadCloud className="h-6 w-6" />
        </div>
        <span className="text-center text-sm font-semibold text-slate-800 sm:text-base">
          {label}
        </span>
        <span className="mt-1 text-center text-xs text-slate-500">
          {sublabel} (Max {maxSizeMb} MB)
        </span>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            validateAndEmit(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      {error && (
        <div
          role="alert"
          className="mt-2 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
