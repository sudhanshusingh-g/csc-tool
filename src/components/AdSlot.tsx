"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slot: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({
  slot,
  format = "auto",
  className = "",
}: AdSlotProps) {
  const pubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID;
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!pubId || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense push errors in ad-blocked environments
    }
  }, [pubId]);

  if (!pubId) {
    return (
      <div
        className={`my-4 flex min-h-[90px] w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 px-4 py-3 text-center text-xs font-medium text-slate-500 ${className}`}
        aria-label={`Ad placeholder: ${slot}`}
      >
        <span>
          AdSense Slot ({slot}) — Set{" "}
          <code className="rounded bg-slate-200 px-1 py-0.5 text-[11px] text-slate-700">
            NEXT_PUBLIC_ADSENSE_PUB_ID
          </code>{" "}
          to enable live ads
        </span>
      </div>
    );
  }

  return (
    <div className={`my-4 w-full overflow-hidden text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={pubId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
