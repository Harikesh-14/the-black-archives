"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  File,
  FileText,
  LockKeyhole,
  Search,
  ShieldAlert,
  Terminal,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

const hints = [
  `HINT 01 — FOLLOW THE DATES

The archive is organized into daily folders.

You do not need to read every entry individually.

Look across the four available dates. One of the records contains something relevant to the investigation.`,

  `HINT 02 — SEARCH THE TAG

Recall the reference discovered during the earlier investigation: NULLAH-19.

You can search through all log files at once using grep -rn "NULLAH-19" logs_05/.

Alternatively, inspect the numbered entries individually.`,

  `HINT 03 — THE PAIRED IDENTIFIER

Finding NULLAH-19 is only half the task.

Examine the complete matching record.

The signal identifier is enclosed in square brackets near the beginning of the entry. Do not confuse it with the frequency, timestamp, or relay coordinates.`,
];

function EvidenceFile({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#29352D] bg-[#0B100D] p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#354338] bg-[#131B15]">
        <FileText className="h-5 w-5 text-[#86B98A]" />
      </div>

      <div className="min-w-0">
        <p className="break-all font-mono text-sm text-[#D5DED5]">{name}</p>
        <p className="mt-1 text-xs text-[#78877B]">{description}</p>
      </div>
    </div>
  );
}

export default function Stage05() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!identifier.trim()) {
      setError("Enter the recovered signal identifier.");
      return;
    }

    const normalized = identifier
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");

    if (normalized !== "SIG-19B-04") {
      setError("Identifier not recognized. Re-examine the recovered logs.");
      return;
    }

    completeStage(5);
    setError("");
    setSolved(true);
  };

  return (
    <main className="min-h-screen bg-[#080A09] px-5 pb-20 pt-28 text-[#D5DED5] sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() =>
              router.push("/investigation/signal-across-the-indus")
            }
            className="flex items-center gap-2 text-[10px] tracking-widest text-[#89968A] transition hover:text-[#86B98A]"
          >
            <ArrowLeft size={14} />
            RETURN TO INVESTIGATION
          </button>

          <div className="flex items-center gap-2 text-[9px] tracking-widest text-[#86B98A]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
            SECURE SESSION ACTIVE
          </div>
        </div>

        <section className="border-b border-[#86B98A]/15 pb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="border border-[#B89559]/30 bg-[#B89559]/5 px-3 py-1.5 text-[9px] tracking-[0.2em] text-[#B89559]">
              CASE RAW-001
            </span>

            <span className="border border-[#86B98A]/20 px-3 py-1.5 text-[9px] tracking-[0.2em] text-[#86B98A]">
              STAGE 05 / 06
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <File size={14} />
            SIGNAL INTELLIGENCE / GEOGRAPHICAL ANALYSIS
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE MISSING
            <span className="text-[#86B98A]"> LOGS.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            A log book is discovered and it contains a code. What is this code about? Where does it leads?
          </p>
        </section>

        {/* Mission briefing */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#B89559]" />
            <h2 className="font-mono text-sm tracking-widest text-[#B89559]">
              MISSION BRIEFING
            </h2>
          </div>

          <div className="space-y-4 rounded-lg border border-[#29352D] bg-[#0C110E] p-5 sm:p-6">
            <div>
              <p className="mb-2 font-mono text-xs text-[#78877B]">
                DOCUMENT: RELAY ARCHIVE RECOVERY REPORT
              </p>
              <p className="text-sm leading-7 text-[#B8C4B9]">
                A collection of daily relay monitoring records has been
                recovered from an unidentified source. The archive contains
                operational logs spanning four consecutive days.
              </p>
            </div>

            <p className="text-sm leading-7 text-[#B8C4B9]">
              Most records document routine transmission checks, carrier
              activity, equipment status, and background interference.
              Initial inspection has revealed no obvious indication of the
              transmission associated with this investigation.
            </p>

            <div className="border-l-2 border-[#B89559] bg-[#15150F] px-4 py-3">
              <p className="mb-1 font-mono text-xs tracking-wider text-[#B89559]">
                INVESTIGATOR&apos;S OBJECTIVE
              </p>
              <p className="text-sm leading-7 text-[#D5DED5]">
                Previous evidence established a connection to the reference
                <span className="mx-1 font-mono font-semibold text-[#86B98A]">
                  NULLAH-19
                </span>
                . Search the recovered archive, locate the relevant record,
                and recover its associated signal identifier.
              </p>
            </div>
          </div>
        </section>

        {/* Evidence package */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <Archive className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-sm tracking-widest text-[#86B98A]">
              EVIDENCE PACKAGE
            </h2>
          </div>

          <div className="rounded-lg border border-[#29352D] bg-[#0C110E] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#354338] bg-[#131B15]">
                  <Archive className="h-6 w-6 text-[#86B98A]" />
                </div>

                <div>
                  <h3 className="font-mono text-sm font-semibold text-[#D5DED5]">
                    RELAY_LOGS_05.ZIP
                  </h3>
                  <p className="mt-1 text-xs text-[#78877B]">
                    Daily relay monitoring records
                  </p>
                </div>
              </div>

              <a
                href="/relay_logs_05.zip"
                download="relay_logs_05.zip"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#526C55] bg-[#17221A] px-4 py-2.5 font-mono text-xs tracking-wider text-[#A9C7AA] transition hover:border-[#86B98A] hover:bg-[#1C2C20]"
              >
                <Download className="h-4 w-4" />
                DOWNLOAD ARCHIVE
              </a>
            </div>

            <div className="my-5 border-t border-[#29352D]" />

            <div className="grid gap-3 sm:grid-cols-2">
              <EvidenceFile
                name="2026-12-09/"
                description="Two relay log files"
              />
              <EvidenceFile
                name="2026-12-10/"
                description="Two relay log files"
              />
              <EvidenceFile
                name="2026-12-11/"
                description="Two relay log files"
              />
              <EvidenceFile
                name="2026-12-12/"
                description="Two relay log files"
              />
            </div>

            <div className="mt-5 rounded-md border border-[#29352D] bg-[#080D0A] p-4">
              <div className="mb-2 flex items-center gap-2 text-[#B89559]">
                <Terminal className="h-4 w-4" />
                <span className="font-mono text-xs tracking-wider">
                  ANALYST INSTRUCTION
                </span>
              </div>

              <p className="text-sm leading-6 text-[#9BA99D]">
                Extract the archive and inspect the daily logs. You may search
                through the files using command-line tools or examine their
                entries individually. The relevant information is contained
                within the records.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[#78877B]">
              <span>8 LOG FILES</span>
              <span>160 ENTRIES</span>
              <span>4 DAILY DIRECTORIES</span>
            </div>
          </div>
        </section>

        {/* Search guidance */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <Search className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-sm tracking-widest text-[#86B98A]">
              FIELD NOTES
            </h2>
          </div>

          <div className="rounded-lg border border-[#29352D] bg-[#0C110E] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#AAB7AC]">
              The recovered records follow a consistent structure. Each entry
              contains a timestamp, a record identifier, an event description,
              and additional transmission information.
            </p>

            <p className="mt-3 text-sm leading-7 text-[#AAB7AC]">
              The investigation has already established several relevant
              details. Determine which record connects to the earlier
              findings, then extract the identifier associated with that
              record.
            </p>
          </div>
        </section>

        {/* Hints */}
        <section className="mb-8">
          <HintPanel hints={hints} />
        </section>

        {/* Answer submission */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <LockKeyhole className="h-4 w-4 text-[#B89559]" />
            <h2 className="font-mono text-sm tracking-widest text-[#B89559]">
              IDENTIFIER RECOVERY TERMINAL
            </h2>
          </div>

          <div className="rounded-lg border border-[#354338] bg-[#0C110E] p-5 sm:p-6">
            {!solved ? (
              <>
                <div className="mb-5">
                  <p className="font-mono text-xs text-[#78877B]">
                    AWAITING ANALYST INPUT
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#AAB7AC]">
                    Enter the signal identifier recovered from the relevant
                    relay log entry.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <label
                    htmlFor="signal-identifier"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#86B98A]"
                  >
                    SIGNAL IDENTIFIER
                  </label>

                  <input
                    id="signal-identifier"
                    type="text"
                    value={identifier}
                    onChange={(event) => {
                      setIdentifier(event.target.value);
                      setError("");
                    }}
                    placeholder="SIG-XX-X-XX"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full rounded-md border border-[#354338] bg-[#080D0A] px-4 py-3 font-mono text-sm tracking-widest text-[#D5DED5] outline-none transition placeholder:text-[#455348] focus:border-[#86B98A]"
                  />

                  {error && (
                    <p className="mt-3 font-mono text-xs text-[#D18A75]">
                      [ERROR] {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                  >
                    <Search className="h-4 w-4" />
                    VERIFY IDENTIFIER
                  </button>
                </form>
              </>
            ) : (
              <div className="py-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#86B98A]" />
                  <div>
                    <p className="font-mono text-sm tracking-wider text-[#86B98A]">
                      IDENTIFIER VERIFIED
                    </p>
                    <p className="mt-1 text-xs text-[#78877B]">
                      Relay record successfully matched.
                    </p>
                  </div>
                </div>

                <div className="my-5 rounded-md border border-[#354338] bg-[#080D0A] p-4">
                  <p className="font-mono text-[11px] text-[#78877B]">
                    INVESTIGATION STATUS
                  </p>
                  <p className="mt-2 font-mono text-lg tracking-widest text-[#D5DED5]">
                    STAGE 05 COMPLETE
                  </p>
                  <p className="mt-2 text-sm text-[#9BA99D]">
                    A final evidence package has been recovered. Proceed to
                    final review.
                  </p>
                </div>

                <button
                  onClick={() =>
                    router.push(
                      "/investigation/signal-across-the-indus/stage/6"
                    )
                  }
                  className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                >
                  PROCEED TO STAGE 06
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#29352D] pt-5 text-center">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#536055]">
            INVESTIGATION 001 // THE DEAD FREQUENCY
          </p>
          <p className="mt-2 text-[11px] text-[#455348]">
            UNAUTHORIZED ACCESS TO CLASSIFIED EVIDENCE IS PROHIBITED
          </p>
        </footer>
      </div>
    </main>
  );
}