/**
 * 100% Client-Side PDF Generation Utilities using pdf-lib
 * Exact physical millimeter-to-point conversions: 1 mm = 2.83465 pt
 */

import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { loadImageFromFile } from "./imageUtils";

export const MM_TO_PT = 2.83465;
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const A4_WIDTH_PT = A4_WIDTH_MM * MM_TO_PT;
export const A4_HEIGHT_PT = A4_HEIGHT_MM * MM_TO_PT;

// Standard ISO/IEC 7810 ID-1 (CR80) card size
export const CR80_WIDTH_MM = 85.6;
export const CR80_HEIGHT_MM = 54.0;

// Indian Passport Photo physical size
export const PASSPORT_WIDTH_MM = 35.0;
export const PASSPORT_HEIGHT_MM = 45.0;

async function fileToPdfEmbeddable(
  pdfDoc: PDFDocument,
  file: File
) {
  const mime = file.type.toLowerCase();
  if (mime === "image/jpeg" || mime === "image/jpg") {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return pdfDoc.embedJpg(bytes);
  }
  if (mime === "image/png") {
    const bytes = new Uint8Array(await file.arrayBuffer());
    return pdfDoc.embedPng(bytes);
  }

  // Normalize WebP/BMP/etc. via Canvas to JPEG
  const img = await loadImageFromFile(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Image conversion failed"))),
      "image/jpeg",
      0.95
    );
  });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  return pdfDoc.embedJpg(bytes);
}

/**
 * Generates an A4 PDF with Front & optional Back ID card at exact CR80 (85.6mm x 54.0mm)
 * with thin cut borders.
 */
export async function createIdCardA4Pdf(
  frontFile: File,
  backFile?: File | null
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const cardW = CR80_WIDTH_MM * MM_TO_PT;
  const cardH = CR80_HEIGHT_MM * MM_TO_PT;
  const centerX = (A4_WIDTH_PT - cardW) / 2;

  const frontImg = await fileToPdfEmbeddable(pdfDoc, frontFile);

  // Place Front card in upper-middle area (or centered if no back)
  const gapPt = 16 * MM_TO_PT;
  const frontY = backFile
    ? A4_HEIGHT_PT - 35 * MM_TO_PT - cardH
    : A4_HEIGHT_PT - 40 * MM_TO_PT - cardH;

  page.drawText("FRONT SIDE (85.6mm x 54.0mm)", {
    x: centerX,
    y: frontY + cardH + 6,
    size: 8,
    font,
    color: rgb(0.4, 0.45, 0.52),
  });

  page.drawImage(frontImg, {
    x: centerX,
    y: frontY,
    width: cardW,
    height: cardH,
  });

  page.drawRectangle({
    x: centerX,
    y: frontY,
    width: cardW,
    height: cardH,
    borderColor: rgb(0.35, 0.4, 0.48),
    borderWidth: 0.75,
  });

  if (backFile) {
    const backImg = await fileToPdfEmbeddable(pdfDoc, backFile);
    const backY = frontY - gapPt - cardH;

    page.drawText("BACK SIDE (85.6mm x 54.0mm)", {
      x: centerX,
      y: backY + cardH + 6,
      size: 8,
      font,
      color: rgb(0.4, 0.45, 0.52),
    });

    page.drawImage(backImg, {
      x: centerX,
      y: backY,
      width: cardW,
      height: cardH,
    });

    page.drawRectangle({
      x: centerX,
      y: backY,
      width: cardW,
      height: cardH,
      borderColor: rgb(0.35, 0.4, 0.48),
      borderWidth: 0.75,
    });
  }

  // Footer print calibration note
  page.drawText(
    "Print Tip: Set Printer Scale to 100% / Actual Size for exact CR80 (85.6 x 54 mm) dimensions.",
    {
      x: 15 * MM_TO_PT,
      y: 12 * MM_TO_PT,
      size: 8,
      font,
      color: rgb(0.45, 0.5, 0.58),
    }
  );

  return pdfDoc.save();
}

export type PassportCopyCount = 6 | 12 | 24 | 30;

/**
 * Auto-tiles 6, 12, 24, or 30 passport photos at exact 35mm x 45mm on an A4 PDF
 * with thin cutting guides.
 */
export async function createPassportSheetA4Pdf(
  photoFile: File,
  copyCount: PassportCopyCount
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const embedded = await fileToPdfEmbeddable(pdfDoc, photoFile);

  const photoW = PASSPORT_WIDTH_MM * MM_TO_PT;
  const photoH = PASSPORT_HEIGHT_MM * MM_TO_PT;
  const gap = 3 * MM_TO_PT;

  const colsMap: Record<PassportCopyCount, number> = {
    6: 3,
    12: 4,
    24: 4,
    30: 5,
  };
  const cols = colsMap[copyCount];
  const rows = Math.ceil(copyCount / cols);

  const gridWidth = cols * photoW + (cols - 1) * gap;
  const startX = (A4_WIDTH_PT - gridWidth) / 2;
  const topMargin = rows === 6 ? 7 * MM_TO_PT : 14 * MM_TO_PT;
  const firstRowY = A4_HEIGHT_PT - topMargin - photoH;

  let drawn = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (drawn >= copyCount) break;

      const x = startX + c * (photoW + gap);
      const y = firstRowY - r * (photoH + gap);

      page.drawImage(embedded, {
        x,
        y,
        width: photoW,
        height: photoH,
      });

      // Thin cut border
      page.drawRectangle({
        x,
        y,
        width: photoW,
        height: photoH,
        borderColor: rgb(0.45, 0.5, 0.58),
        borderWidth: 0.6,
      });

      drawn++;
    }
  }

  page.drawText(
    `Passport Sheet: ${copyCount} copies @ 35mm x 45mm | Print at 100% / Actual Size`,
    {
      x: 12 * MM_TO_PT,
      y: 4 * MM_TO_PT,
      size: 7.5,
      font,
      color: rgb(0.45, 0.5, 0.58),
    }
  );

  return pdfDoc.save();
}

/**
 * Combines multiple JPG/PNG images into a single centered A4 PDF with clean margins.
 */
export async function createImagesToA4Pdf(
  files: File[],
  marginMm = 10
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const marginPt = marginMm * MM_TO_PT;
  const maxW = A4_WIDTH_PT - marginPt * 2;
  const maxH = A4_HEIGHT_PT - marginPt * 2;

  for (const file of files) {
    const embedded = await fileToPdfEmbeddable(pdfDoc, file);
    const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);

    const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
    const drawW = embedded.width * scale;
    const drawH = embedded.height * scale;
    const x = (A4_WIDTH_PT - drawW) / 2;
    const y = (A4_HEIGHT_PT - drawH) / 2;

    page.drawImage(embedded, {
      x,
      y,
      width: drawW,
      height: drawH,
    });
  }

  return pdfDoc.save();
}

/**
 * Exports a single HTML5 Canvas (e.g., enhanced WhatsApp document) to a centered A4 PDF.
 */
export async function createCanvasA4Pdf(
  canvas: HTMLCanvasElement,
  marginMm = 8
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Canvas export failed"))),
      "image/jpeg",
      0.92
    );
  });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const embedded = await pdfDoc.embedJpg(bytes);

  const marginPt = marginMm * MM_TO_PT;
  const maxW = A4_WIDTH_PT - marginPt * 2;
  const maxH = A4_HEIGHT_PT - marginPt * 2;
  const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
  const drawW = embedded.width * scale;
  const drawH = embedded.height * scale;

  page.drawImage(embedded, {
    x: (A4_WIDTH_PT - drawW) / 2,
    y: (A4_HEIGHT_PT - drawH) / 2,
    width: drawW,
    height: drawH,
  });

  return pdfDoc.save();
}

/**
 * Triggers a clean browser download from Uint8Array and immediately revokes the object URL.
 */
export function downloadUint8Array(
  bytes: Uint8Array,
  filename: string,
  mimeType: string
) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
