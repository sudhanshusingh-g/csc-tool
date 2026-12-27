"use client";

import { useMemo, useState } from "react";
import { Calendar, Clock, AlertCircle } from "lucide-react";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalMonths: number;
  totalWeeks: number;
}

function calculateExactAge(dobIso: string, cutoffIso: string): AgeBreakdown | null {
  if (!dobIso || !cutoffIso) return null;

  const [dy, dm, dd] = dobIso.split("-").map(Number);
  const [cy, cm, cd] = cutoffIso.split("-").map(Number);

  const dobDate = new Date(Date.UTC(dy, dm - 1, dd));
  const cutoffDate = new Date(Date.UTC(cy, cm - 1, cd));

  if (
    Number.isNaN(dobDate.getTime()) ||
    Number.isNaN(cutoffDate.getTime()) ||
    dobDate > cutoffDate
  ) {
    return null;
  }

  let years = cy - dy;
  let months = cm - dm;
  let days = cd - dd;

  if (days < 0) {
    months -= 1;
    // Days in the previous month relative to cutoff month
    const prevMonthLastDay = new Date(Date.UTC(cy, cm - 1, 0)).getUTCDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor(
    (cutoffDate.getTime() - dobDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return {
    years,
    months,
    days,
    totalDays,
    totalMonths: years * 12 + months,
    totalWeeks: Math.floor(totalDays / 7),
  };
}

export default function AgeCalculatorClient() {
  const [today] = useState<string>(() => getTodayIso());
  const [dob, setDob] = useState<string>("2002-05-15");
  const [cutoff, setCutoff] = useState<string>(() => getTodayIso());

  const isInvalidOrder = Boolean(dob && cutoff && dob > cutoff);
  const result = useMemo(() => calculateExactAge(dob, cutoff), [dob, cutoff]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <label
            htmlFor="dob-input"
            className="flex items-center gap-2 text-sm font-bold text-slate-800"
          >
            <Calendar className="h-4 w-4 text-blue-600" />
            <span>Date of Birth (जन्म तिथि)</span>
          </label>
          <input
            id="dob-input"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="cutoff-input"
              className="flex items-center gap-2 text-sm font-bold text-slate-800"
            >
              <Clock className="h-4 w-4 text-blue-600" />
              <span>Exam Cut-off Date (आयु गणना तिथि)</span>
            </label>
            <button
              type="button"
              onClick={() => setCutoff(today)}
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Today
            </button>
          </div>
          <input
            id="cutoff-input"
            type="date"
            value={cutoff}
            onChange={(e) => setCutoff(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {isInvalidOrder && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>
            Date of Birth cannot be later than the Exam Cut-off Date.
          </span>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-center">
              <span className="block text-3xl font-extrabold text-blue-800 sm:text-4xl">
                {result.years}
              </span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-blue-700">
                Years (वर्ष)
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs">
              <span className="block text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {result.months}
              </span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Months (माह)
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs">
              <span className="block text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {result.days}
              </span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-slate-600">
                Days (दिन)
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center">
              <span className="block text-3xl font-extrabold text-emerald-800 sm:text-4xl">
                {result.totalDays.toLocaleString("en-IN")}
              </span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-emerald-700">
                Total Days (कुल दिन)
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm text-slate-700">
            Exact Age:{" "}
            <strong className="text-slate-900">
              {result.years} Years, {result.months} Months, {result.days} Days
            </strong>{" "}
            ({result.totalMonths} total months / {result.totalWeeks.toLocaleString("en-IN")} weeks)
          </div>
        </div>
      )}
    </div>
  );
}
