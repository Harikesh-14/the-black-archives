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

The archive is organized into daily folders across four dates.

Scan for anomalies or references tied to the Kalar Nullah / Sector 19B trail rather than reading every routine entry line by line.`,

  `HINT 02 — SEARCH THE TAG

Search the extracted daily logs for NULLAH-19 using command-line search tools (such as grep) or by inspecting the numbered entries directly.`,

  `HINT 03 — THE PAIRED IDENTIFIER

Once you locate the matching record containing NULLAH-19, read the full entry carefully.

Extract the signal code in SIG-XX-X-XX format—it will be required as the fourth part of the Stage 06 master key.`,
];

function EvidenceFile({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 border border-[#86B98A]/15 bg-[#0B100D] p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#86B98A]/20 bg-[#131B15]">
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

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!identifier.trim()) {
      setError("NO RESPONSE DETECTED. ENTER THE SIGNAL IDENTIFIER.");
      return;
    }

    const normalized = identifier
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");

    if (normalized !== "SIG-19B-04") {
      setError("IDENTIFIER NOT RECOGNIZED. RE-EXAMINE THE RECOVERED LOGS.");
      return;
    }

    completeStage(5);
    setError("");
    setSolved(true);
  };

  return (
    <main className="min-h-screen bg-[#080A09] px-5 pb-20 pt-28 text-[#D5DED5] sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* BREADCRUMB */}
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

        {/* STAGE HEADER */}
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
            SIGNAL INTELLIGENCE / ARCHIVE CORRELATION
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE MISSING
            <span className="text-[#86B98A]"> LOGS.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            Following the shifted coordinates and sector 19B lead from
            Stage 04, a four-day relay log archive was recovered. Locate
            the matching record and extract its signal code for the final
            stage.
          </p>
        </section>

        {/* MISSION BRIEFING */}
        <section className="py-10">
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#B89559]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#B89559]">
              MISSION BRIEFING
            </h2>
          </div>

          <div className="space-y-4 border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <div>
              <p className="mb-2 font-mono text-xs text-[#78877B]">
                DOCUMENT: RELAY ARCHIVE RECOVERY REPORT
              </p>
              <p className="text-sm leading-7 text-[#B8C4B9]">
                Analysts recovered four days of daily relay monitoring logs
                tied to the regional sector trail. Most entries record
                routine carrier checks, equipment status, and background
                noise.
              </p>
            </div>

            <p className="text-sm leading-7 text-[#B8C4B9]">
              Correlate the archive against the{" "}
              <span className="font-mono font-semibold text-[#86B98A]">
                NULLAH-19
              </span>{" "}
              reference to isolate the relevant record and retrieve its
              paired signal identifier.
            </p>

            <p className="font-mono text-[10px] tracking-wider text-[#86B98A]">
              REQUIRED RESPONSE: SIGNAL LOG CODE (XXX-XX-X-XX)
            </p>
          </div>
        </section>

        {/* EVIDENCE PACKAGE */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Archive className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#86B98A]">
              EVIDENCE PACKAGE
            </h2>
          </div>

          <div className="border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#86B98A]/20 bg-[#131B15]">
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
                className="inline-flex items-center justify-center gap-2 border border-[#86B98A]/30 bg-[#86B98A]/5 px-4 py-2.5 font-mono text-xs tracking-wider text-[#A9C7AA] transition hover:bg-[#86B98A]/10"
              >
                <Download className="h-4 w-4" />
                DOWNLOAD ARCHIVE
              </a>
            </div>

            <div className="my-5 border-t border-[#86B98A]/10" />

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

            <div className="mt-5 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <div className="mb-2 flex items-center gap-2 text-[#B89559]">
                <Terminal className="h-4 w-4" />
                <span className="font-mono text-xs tracking-wider">
                  ANALYST INSTRUCTION
                </span>
              </div>

              <p className="text-sm leading-6 text-[#9BA99D]">
                Extract the archive and inspect the daily log files using
                terminal utilities or a text editor to locate the matching
                entry.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[#78877B]">
              <span>8 LOG FILES</span>
              <span>160 ENTRIES</span>
              <span>4 DAILY DIRECTORIES</span>
            </div>
          </div>
        </section>

        {/* FIELD NOTES */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Search className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#86B98A]">
              FIELD NOTES
            </h2>
          </div>

          <div className="border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#AAB7AC]">
              Entries across the daily logs follow a consistent format with
              timestamps, record identifiers, event notes, and routing
              details.
            </p>

            <p className="mt-3 text-sm leading-7 text-[#AAB7AC]">
              Identify the entry tied to{" "}
              <span className="font-mono text-[#D5DED5]">NULLAH-19</span>{" "}
              and record its signal code before moving to the final lock in
              Stage 06.
            </p>
          </div>
        </section>

        {/* HINTS */}
        <section className="mb-10 space-y-4">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              ANALYST ASSISTANCE
            </p>
            <h2 className="mt-2 text-xl font-medium">
              Investigation hints
            </h2>
          </div>
          <HintPanel hints={hints} />
        </section>

        {/* ANSWER SUBMISSION */}
        <section className="mb-12 border border-[#86B98A]/20 bg-[#0C100D]">
          <div className="flex items-center gap-3 border-b border-[#86B98A]/10 p-5">
            <LockKeyhole className="h-4 w-4 text-[#B89559]" />
            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                ANALYST TERMINAL
              </p>
              <h2 className="mt-1 text-sm">
                Identifier recovery terminal
              </h2>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {!solved ? (
              <>
                <div className="mb-5">
                  <p className="font-mono text-xs text-[#78877B]">
                    AWAITING ANALYST INPUT
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#AAB7AC]">
                    Enter the signal identifier recovered from the matching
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
                    placeholder="XXX-XX-X-XX"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-3 font-mono text-sm tracking-widest text-[#D5DED5] outline-none transition placeholder:text-[#455348] focus:border-[#86B98A]"
                  />

                  {error && (
                    <p className="mt-3 font-mono text-xs text-[#D18A75]">
                      [ERROR] {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 bg-[#86B98A]/5 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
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

                <div className="my-5 border border-[#86B98A]/20 bg-[#080A09] p-4">
                  <p className="font-mono text-[11px] text-[#78877B]">
                    INVESTIGATION STATUS
                  </p>
                  <p className="mt-2 font-mono text-lg tracking-widest text-[#D5DED5]">
                    STAGE 05 COMPLETE
                  </p>
                  <p className="mt-2 text-sm text-[#9BA99D]">
                    Log identifier recorded. Proceed to Stage 06 to assemble
                    the final key and decrypt dead_frequency.enc.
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

        {/* FOOTER */}
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#86B98A]/10 pt-5 text-[9px] tracking-widest text-[#69766C]">
          <span>THE BLACK ARCHIVES / IND-019</span>
          <span>END OF STAGE 05 RECORD</span>
        </div>
      </div>
    </main>
  );
}