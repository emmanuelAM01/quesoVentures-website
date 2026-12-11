"use client";

import { useState } from "react";
import { COHORT } from "copy/cohort";

/**
 * The Queso Cohort waitlist: name, school, resume, and a way to reach them.
 * Sent to /api/cohort, which emails it to Emmanuel with the resume attached.
 */

const inputClass =
  "w-full rounded-xl border border-transparent bg-black/[0.04] dark:bg-white/[0.06] px-4 py-3 text-base text-lightText dark:text-darkText placeholder:text-lightTextMuted/50 dark:placeholder:text-darkTextMuted/50 focus:outline-none focus:border-lightAccent/40 dark:focus:border-darkAccent/40 focus:bg-white dark:focus:bg-transparent transition-colors";
const labelClass = "text-sm font-medium text-lightText dark:text-darkText";
const hintClass = "mt-1.5 text-sm text-lightTextMuted dark:text-darkTextMuted";

/** Vercel refuses request bodies over 4.5 MB, so the file stays under that. */
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;

export default function CohortForm() {
  const f = COHORT.form;
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const data = new FormData(e.currentTarget);
    const resume = data.get("resume");
    if (resume instanceof File && resume.size > MAX_RESUME_BYTES) {
      setError("That file is over 4 MB. Try a PDF.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/cohort", { method: "POST", body: data });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(body.error ?? "That did not go through. Try again in a minute.");
        setStatus("idle");
        return;
      }
      setStatus("done");
    } catch {
      setError("That did not go through. Try again in a minute.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div>
        <p className="text-3xl font-light tracking-tight text-lightText dark:text-darkText">{f.doneHeading}</p>
        <p className="mt-3 text-lg font-light text-lightTextMuted dark:text-darkTextMuted">{f.doneLine}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <p className="text-3xl font-light tracking-tight text-lightText dark:text-darkText">{f.heading}</p>

      <label className="block">
        <span className={labelClass}>{f.name}</span>
        <input name="name" required autoComplete="name" className={`${inputClass} mt-1.5`} />
      </label>

      <label className="block">
        <span className={labelClass}>{f.school}</span>
        <input name="school" required autoComplete="organization" className={`${inputClass} mt-1.5`} />
      </label>

      <div>
        <span className={labelClass}>{f.resume}</span>
        <label className={`${inputClass} mt-1.5 flex cursor-pointer items-center justify-between gap-3`}>
          <span className={`truncate ${fileName ? "" : "text-lightTextMuted/70 dark:text-darkTextMuted/70"}`}>
            {fileName || "Choose a file"}
          </span>
          <span className="shrink-0 text-sm font-semibold text-lightAccent dark:text-darkAccent">
            {fileName ? "Change" : "Upload"}
          </span>
          <input
            type="file"
            name="resume"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
          />
        </label>
        <p className={hintClass}>{f.resumeHint}</p>
      </div>

      <label className="block">
        <span className={labelClass}>{f.email}</span>
        <input name="email" type="email" required autoComplete="email" className={`${inputClass} mt-1.5`} />
      </label>

      <label className="block">
        <span className={labelClass}>{f.phone}</span>
        <input name="phone" type="tel" autoComplete="tel" className={`${inputClass} mt-1.5`} />
        <p className={hintClass}>{f.phoneHint}</p>
      </label>

      {/* Honeypot: off screen, out of the tab order, never filled by a person. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && <p className="text-base font-medium text-red-700 dark:text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-lightButton px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-darkButton dark:text-darkBG"
      >
        {status === "sending" ? f.sending : f.button}
      </button>
    </form>
  );
}
