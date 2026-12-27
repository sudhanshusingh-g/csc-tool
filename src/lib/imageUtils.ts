/**
 * 100% Client-Side Image Processing Utilities
 * Uses HTML5 Canvas & ArrayBuffer manipulation — zero server uploads.
 */

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}`));
    };
    img.src = url;
  });
}

/**
 * Patches the JFIF APP0 header bytes in a JPEG buffer to embed exact X/Y DPI.
 * If no JFIF APP0 segment exists after SOI (0xFFD8), inserts a valid 18-byte APP0 segment.
 */
export function patchJpegDpi(buffer: ArrayBuffer, dpi: number): Uint8Array {
  const src = new Uint8Array(buffer);
  const clampedDpi = Math.max(1, Math.min(65535, Math.round(dpi)));
  const hi = (clampedDpi >> 8) & 0xff;
  const lo = clampedDpi & 0xff;

  // Verify JPEG SOI marker (0xFF 0xD8)
  if (src.length < 4 || src[0] !== 0xff || src[1] !== 0xd8) {
    return src;
  }

  // Scan top-level markers for APP0 (0xFF 0xE0) with "JFIF\0"
  let offset = 2;
  while (offset + 4 < src.length) {
    if (src[offset] !== 0xff) break;
    const marker = src[offset + 1];

    // SOS (0xDA) or EOI (0xD9) means header segments ended
    if (marker === 0xda || marker === 0xd9) break;

    // Standalone markers without length
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }

    const segLen = (src[offset + 2] << 8) | src[offset + 3];
    if (
      marker === 0xe0 &&
      segLen >= 16 &&
      offset + 2 + segLen <= src.length &&
      src[offset + 4] === 0x4a && // J
      src[offset + 5] === 0x46 && // F
      src[offset + 6] === 0x49 && // I
      src[offset + 7] === 0x46 && // F
      src[offset + 8] === 0x00 // \0
    ) {
      const copy = new Uint8Array(src);
      // Byte +11: units (1 = dots per inch)
      copy[offset + 11] = 0x01;
      // Bytes +12..13: Xdensity
      copy[offset + 12] = hi;
      copy[offset + 13] = lo;
      // Bytes +14..15: Ydensity
      copy[offset + 14] = hi;
      copy[offset + 15] = lo;
      return copy;
    }

    offset += 2 + segLen;
  }

  // No JFIF APP0 found — insert a valid 18-byte JFIF APP0 right after SOI
  const app0 = new Uint8Array([
    0xff,
    0xe0,
    0x00,
    0x10, // length = 16
    0x4a,
    0x46,
    0x49,
    0x46,
    0x00, // "JFIF\0"
    0x01,
    0x01, // version 1.1
    0x01, // units = DPI
    hi,
    lo, // Xdensity
    hi,
    lo, // Ydensity
    0x00,
    0x00, // thumbnail 0x0
  ]);

  const out = new Uint8Array(src.length + app0.length);
  out.set(src.subarray(0, 2), 0);
  out.set(app0, 2);
  out.set(src.subarray(2), 2 + app0.length);
  return out;
}

export function canvasToJpegBuffer(
  canvas: HTMLCanvasElement,
  quality: number
): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Canvas failed to export JPEG"));
          return;
        }
        blob.arrayBuffer().then(resolve).catch(reject);
      },
      "image/jpeg",
      quality
    );
  });
}

export interface CompressedPhotoResult {
  bytes: Uint8Array;
  sizeBytes: number;
  width: number;
  height: number;
  dpi: number;
  qualityUsed: number;
  hitTarget: boolean;
}

/**
 * Binary-searches JPEG quality to reliably land under targetKb,
 * then patches JFIF APP0 DPI metadata.
 */
export async function compressCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  targetKb: number,
  dpi: number
): Promise<CompressedPhotoResult> {
  const maxBytes = Math.max(1024, Math.floor(targetKb * 1024));
  let low = 0.05;
  let high = 0.98;
  let bestBytes: Uint8Array | null = null;
  let bestQuality = low;

  // First check max quality
  const maxBuf = await canvasToJpegBuffer(canvas, high);
  const maxPatched = patchJpegDpi(maxBuf, dpi);
  if (maxPatched.byteLength <= maxBytes) {
    return {
      bytes: maxPatched,
      sizeBytes: maxPatched.byteLength,
      width: canvas.width,
      height: canvas.height,
      dpi,
      qualityUsed: high,
      hitTarget: true,
    };
  }

  // Binary search 9 iterations for highest quality <= maxBytes
  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    const buf = await canvasToJpegBuffer(canvas, mid);
    const patched = patchJpegDpi(buf, dpi);

    if (patched.byteLength <= maxBytes) {
      bestBytes = patched;
      bestQuality = mid;
      low = mid;
    } else {
      high = mid;
    }
  }

  if (bestBytes) {
    return {
      bytes: bestBytes,
      sizeBytes: bestBytes.byteLength,
      width: canvas.width,
      height: canvas.height,
      dpi,
      qualityUsed: bestQuality,
      hitTarget: true,
    };
  }

  // Fallback to minimum quality if target KB is extremely tight
  const minBuf = await canvasToJpegBuffer(canvas, 0.05);
  const minPatched = patchJpegDpi(minBuf, dpi);
  return {
    bytes: minPatched,
    sizeBytes: minPatched.byteLength,
    width: canvas.width,
    height: canvas.height,
    dpi,
    qualityUsed: 0.05,
    hitTarget: minPatched.byteLength <= maxBytes,
  };
}

export interface PhotoResizeOptions {
  width: number;
  height: number;
  dpi: number;
  targetKb: number;
  fitMode: "cover" | "contain";
  showNameDate?: boolean;
  nameText?: string;
  dateText?: string;
}

/**
 * Renders resized image onto a white-backed canvas, optionally draws a
 * "Name & Date on Photo" white strip at the bottom, and compresses to target KB + DPI.
 */
export async function resizeAndCompressPhoto(
  img: HTMLImageElement,
  options: PhotoResizeOptions
): Promise<CompressedPhotoResult> {
  const {
    width,
    height,
    dpi,
    targetKb,
    fitMode,
    showNameDate = false,
    nameText = "",
    dateText = "",
  } = options;

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(16, Math.round(width));
  canvas.height = Math.max(16, Math.round(height));

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas context unavailable");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Crisp white background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const hasStrip =
    showNameDate && (nameText.trim().length > 0 || dateText.trim().length > 0);
  const stripHeight = hasStrip
    ? Math.max(28, Math.round(canvas.height * 0.2))
    : 0;
  const drawAreaHeight = canvas.height - stripHeight;

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = canvas.width / drawAreaHeight;

  if (fitMode === "cover") {
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (imgRatio > boxRatio) {
      sw = img.naturalHeight * boxRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / boxRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, drawAreaHeight);
  } else {
    // Contain mode (ideal for signatures)
    let dw = canvas.width;
    let dh = drawAreaHeight;
    if (imgRatio > boxRatio) {
      dh = canvas.width / imgRatio;
    } else {
      dw = drawAreaHeight * imgRatio;
    }
    const dx = (canvas.width - dw) / 2;
    const dy = (drawAreaHeight - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  if (hasStrip) {
    // White bottom strip with thin top divider
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, drawAreaHeight, canvas.width, stripHeight);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, drawAreaHeight, canvas.width, 1);

    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const lines: string[] = [];
    if (nameText.trim()) lines.push(nameText.trim().toUpperCase());
    if (dateText.trim()) lines.push(dateText.trim());

    const baseFontSize = Math.max(
      9,
      Math.min(18, Math.floor(stripHeight / (lines.length === 2 ? 2.4 : 1.7)))
    );
    ctx.font = `700 ${baseFontSize}px Arial, sans-serif`;

    if (lines.length === 2) {
      ctx.fillText(
        lines[0],
        canvas.width / 2,
        drawAreaHeight + stripHeight * 0.33,
        canvas.width - 8
      );
      ctx.font = `600 ${Math.max(8, baseFontSize - 1)}px Arial, sans-serif`;
      ctx.fillText(
        lines[1],
        canvas.width / 2,
        drawAreaHeight + stripHeight * 0.72,
        canvas.width - 8
      );
    } else if (lines.length === 1) {
      ctx.fillText(
        lines[0],
        canvas.width / 2,
        drawAreaHeight + stripHeight / 2,
        canvas.width - 8
      );
    }
  }

  return compressCanvasToTargetKb(canvas, targetKb, dpi);
}

export interface DocumentEnhanceOptions {
  brightness: number; // -100 to +100 (0 = default)
  contrast: number; // -100 to +100 (0 = default)
  bwMagic: boolean;
  rotationDeg: number; // 0, 90, 180, 270
}

/**
 * Applies rotation, brightness/contrast, and optional B&W Magic Scan filter
 * directly via ImageData for consistent cross-browser results.
 */
export function renderEnhancedDocumentCanvas(
  img: HTMLImageElement,
  options: DocumentEnhanceOptions,
  targetCanvas?: HTMLCanvasElement
): HTMLCanvasElement {
  const rot = ((options.rotationDeg % 360) + 360) % 360;
  const swapAxes = rot === 90 || rot === 270;
  const w = swapAxes ? img.naturalHeight : img.naturalWidth;
  const h = swapAxes ? img.naturalWidth : img.naturalHeight;

  // Cap max dimension at 2400px to keep browser memory fast on huge phone photos
  const maxDim = 2400;
  const scale = Math.min(1, maxDim / Math.max(w, h));
  const cw = Math.max(1, Math.round(w * scale));
  const ch = Math.max(1, Math.round(h * scale));

  const canvas = targetCanvas || document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas context unavailable");

  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, cw, ch);
  ctx.translate(cw / 2, ch / 2);
  ctx.rotate((rot * Math.PI) / 180);

  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  const needsPixelPass =
    options.brightness !== 0 || options.contrast !== 0 || options.bwMagic;

  if (!needsPixelPass) {
    return canvas;
  }

  const imageData = ctx.getImageData(0, 0, cw, ch);
  const data = imageData.data;

  const brightnessOffset = (options.brightness / 100) * 128;
  const cVal = (options.contrast / 100) * 128;
  const contrastFactor = (259 * (cVal + 255)) / (255 * (259 - cVal));

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // Brightness + Contrast
    r = contrastFactor * (r + brightnessOffset - 128) + 128;
    g = contrastFactor * (g + brightnessOffset - 128) + 128;
    b = contrastFactor * (b + brightnessOffset - 128) + 128;

    if (options.bwMagic) {
      // Luminance grayscale + document whitening curve
      let gray = 0.299 * r + 0.587 * g + 0.114 * b;
      // Push light/shadowed paper toward crisp white, keep ink dark
      gray = ((gray - 135) * 1.65) + 145;
      if (gray > 215) gray = 255;
      if (gray < 25) gray = 0;
      const clamped = Math.max(0, Math.min(255, gray));
      data[i] = clamped;
      data[i + 1] = clamped;
      data[i + 2] = clamped;
    } else {
      data[i] = Math.max(0, Math.min(255, r));
      data[i + 1] = Math.max(0, Math.min(255, g));
      data[i + 2] = Math.max(0, Math.min(255, b));
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
