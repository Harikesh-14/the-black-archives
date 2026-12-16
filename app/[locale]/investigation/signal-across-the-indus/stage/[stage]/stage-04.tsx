"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Fingerprint,
  MapPin,
  Radio,
  ShieldAlert,
  Terminal,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

const hints = [
  `HINT 01 — THE SHIFT CODE

Recall the code recovered alongside the target coordinates in Stage 03 (SHIFT-04).

Treat that code as an instruction to offset the recovered coordinates rather than taking them at face value.`,

  `HINT 02 — APPLYING THE OFFSET

Add 0.4 degrees to the northern latitude and subtract 0.4 degrees from the eastern longitude of the Stage 03 target (27.2000N, 70.2000E).

Keep four decimal places when writing the shifted latitude and longitude.`,

  `HINT 03 — SECTOR DESIGNATION

Translate the spoken phonetic reference ("one-nine-bravo") into its compact sector code (19B).

Once verified, carry the Kalar Nullah / NULLAH-19 reference into Stage 05's log archive.`,
];

const EXPECTED_SHIFTED_COORDS = "27.6000N69.8000E";
const EXPECTED_SECTOR = "19B";

function EvidenceFile({
  filename,
  classification,
  children,
}: {
  filename: string;
  classification: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden border border-[#86B98A]/15 bg-[#0C100D]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#86B98A]/10 bg-[#101411] px-5 py-4">
        <div className="flex items-center gap-3">
          <FileText size={15} className="text-[#86B98A]" />
          <span className="font-mono text-xs tracking-wider text-[#D5DED5]">
            {filename}
          </span>
        </div>

        <span className="border border-[#B89559]/20 px-2 py-1 text-[8px] tracking-widest text-[#B89559]">
          {classification}
        </span>
      </div>

      <div className="p-5 font-mono text-xs leading-7 text-[#AAB6AA]">
        {children}
      </div>
    </div>
  );
}

function normalizeCoords(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9.]/g, "");
}

function normalizeSector(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export default function Stage04() {
  const router = useRouter();

  const [coordinates, setCoordinates] = useState("");
  const [sector, setSector] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  function handleSubmit() {
    if (!coordinates.trim() || !sector.trim()) {
      setError("INCOMPLETE FINDING. BOTH FIELDS ARE REQUIRED.");
      return;
    }

    if (
      normalizeCoords(coordinates) !== EXPECTED_SHIFTED_COORDS ||
      normalizeSector(sector) !== EXPECTED_SECTOR
    ) {
      setError(
        "INCORRECT FINDING. THE COORDINATES OR SECTOR DESIGNATION DO NOT MATCH."
      );
      return;
    }

    completeStage(4);
    setSolved(true);
    setError("");
  }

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
              STAGE 04 / 06
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <Radio size={14} />
            SIGNAL INTELLIGENCE / GEOGRAPHICAL ANALYSIS
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE FINAL
            <span className="text-[#86B98A]"> COORDINATES.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            Reconcile the target and code recovered from Stage 03 with the
            9840.5 kHz transmission log to establish the adjusted
            coordinates and sector code.
          </p>
        </section>

        {/* MISSION BRIEFING */}
        <section className="py-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#86B98A]/20 text-[#86B98A]">
              <Fingerprint size={17} />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                FIELD INTELLIGENCE
              </p>
              <h2 className="mt-1 text-sm tracking-wide">
                Mission briefing
              </h2>
            </div>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#AAB6AA]">
            <p>
              Stage 03 extracted a target coordinate and shift code from
              the reconnaissance image. Cross-checking those values against
              the 9840.5 kHz voice log points toward Kalar Nullah and a
              phonetic sector callout.
            </p>

            <p>
              Apply the coordinate offset indicated by the Stage 03 code
              and confirm the compact sector code so analysts can query the
              relay archive in Stage 05.
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["TRANSMISSION", "9840.5 kHz"],
              ["GEOGRAPHICAL REFERENCE", "Kalar Nullah"],
              ["SPOKEN SECTOR", "One-Nine-Bravo"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border border-[#86B98A]/10 bg-[#0C100D] p-4"
              >
                <p className="text-[9px] tracking-[0.2em] text-[#69766C]">
                  {label}
                </p>

                <p className="mt-2 font-mono text-sm text-[#D5DED5]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PRIMARY OBJECTIVE */}
        <section className="mb-10 border border-[#B89559]/20 bg-[#0C100D] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <ShieldAlert size={17} className="text-[#B89559]" />

            <p className="text-[10px] tracking-[0.25em] text-[#B89559]">
              PRIMARY OBJECTIVE
            </p>
          </div>

          <h2 className="text-lg font-medium">
            Compute the shifted coordinates and confirm the sector code.
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#89968A]">
            Use the Stage 03 target and shift instruction alongside the
            intercepted voice transcript to submit the updated coordinates
            and sector designation.
          </p>

          <p className="mt-4 font-mono text-[10px] tracking-wider text-[#86B98A]">
            REQUIRED RESPONSE: SHIFTED COORDINATES + SECTOR CODE
          </p>
        </section>

        {/* INTERCEPT REPORT */}
        <section className="space-y-5">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              RECOVERED MATERIAL / 004
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Intercept report
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              Original intelligence report recovered from the
              communications division.
            </p>
          </div>

          <EvidenceFile
            filename="intercept_04.txt"
            classification="RESTRICTED // INTERCEPT REPORT"
          >
            <p className="text-[#B89559]">
              INVESTIGATION 001 — THE DEAD FREQUENCY
            </p>

            <p>DOCUMENT: INTERCEPT REPORT</p>
            <p>ORIGIN: UNKNOWN RADIO SOURCE</p>

            <div className="my-4 border-t border-[#86B98A]/10" />

            <p className="text-[#86B98A]">INTERCEPT SUMMARY</p>

            <p>
              A low-power transmission was logged on 9840.5 kHz with a
              brief voice check before dropping back to carrier noise.
            </p>

            <p className="mt-3 text-[#D5DED5]">FREQUENCY: 9840.5 kHz</p>

            <div className="my-4 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <p className="mb-3 text-[9px] tracking-widest text-[#69766C]">
                TRANSMISSION FRAGMENT
              </p>

              <p className="text-[#B89559]">
                &quot;Relay check on nine-eight-four-zero decimal five.
              </p>

              <p className="text-[#B89559]">
                Sector one-nine-bravo, Kalar Nullah.
              </p>

              <p className="text-[#B89559]">Confirm zero-seven.&quot;</p>
            </div>

            <p className="text-[#86B98A]">FIELD NOTES</p>

            <p>
              The voice check pairs sector one-nine-bravo with Kalar
              Nullah. Cross-reference this against the Stage 03 target and
              shift code to log the adjusted position.
            </p>

            <div className="my-4 border-t border-[#86B98A]/10" />

            <p className="text-[#69766C]">END OF INTERCEPT REPORT.</p>
          </EvidenceFile>
        </section>

        {/* INVESTIGATION DIRECTIVE */}
        <section className="mt-10 border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <MapPin size={17} className="text-[#86B98A]" />

            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              INVESTIGATION DIRECTIVE
            </p>
          </div>

          <ul className="space-y-3 text-sm leading-7 text-[#AAB6AA]">
            <li className="flex gap-3">
              <span className="font-mono text-[#86B98A]">01.</span>
              <span>
                Apply the Stage 03 shift instruction to obtain the updated
                geographical coordinates.
              </span>
            </li>

            <li className="flex gap-3">
              <span className="font-mono text-[#86B98A]">02.</span>
              <span>
                Convert the spoken sector reference into its compact sector
                code.
              </span>
            </li>
          </ul>
        </section>

        {/* HINTS */}
        <section className="mt-10 space-y-4">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              ANALYST ASSISTANCE
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Investigation hints
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              Open hints progressively if you need help applying the shift
              code or sector reference.
            </p>
          </div>

          <HintPanel hints={hints} />
        </section>

        {/* ANSWER SUBMISSION */}
        <section className="mt-12 border border-[#86B98A]/20 bg-[#0C100D]">
          <div className="flex items-center gap-3 border-b border-[#86B98A]/10 p-5">
            <Terminal size={17} className="text-[#86B98A]" />

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                ANALYST TERMINAL
              </p>

              <h2 className="mt-1 text-sm">Submit your findings</h2>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {solved ? (
              <div className="border border-[#86B98A]/20 bg-[#86B98A]/5 p-6">
                <CheckCircle2 size={28} className="mb-4 text-[#86B98A]" />

                <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
                  VERIFICATION SUCCESSFUL
                </p>

                <h3 className="mt-3 text-xl">
                  Shifted coordinates and sector verified.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#89968A]">
                  Both findings are logged. Proceed to Stage 05 to search
                  the relay logs using the Kalar Nullah / 19-B reference.
                </p>

                <button
                  onClick={() =>
                    router.push(
                      "/investigation/signal-across-the-indus/stage/5"
                    )
                  }
                  className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                >
                  PROCEED TO STAGE 05
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <>
                <p className="mb-7 text-sm leading-7 text-[#89968A]">
                  Enter the shifted geographical coordinates and sector code
                  in their respective fields.
                </p>

                {/* COORDINATES INPUT */}
                <div className="mb-6">
                  <label
                    htmlFor="coordinates"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#69766C]"
                  >
                    FINDING 01 / SHIFTED COORDINATES
                  </label>

                  <input
                    id="coordinates"
                    type="text"
                    value={coordinates}
                    onChange={(event) => {
                      setCoordinates(event.target.value);
                      setError("");
                    }}
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-4 font-mono text-sm text-[#D5DED5] outline-none transition placeholder:text-[#465248] focus:border-[#86B98A]/60"
                  />
                </div>

                {/* SECTOR INPUT */}
                <div className="mb-6">
                  <label
                    htmlFor="sector"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#69766C]"
                  >
                    FINDING 02 / SECTOR CODE
                  </label>

                  <input
                    id="sector"
                    type="text"
                    value={sector}
                    maxLength={3}
                    onChange={(event) => {
                      const value = event.target.value
                        .toUpperCase()
                        .replace(/[^A-Z0-9]/g, "");

                      setSector(value);
                      setError("");
                    }}
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full max-w-45 border border-[#86B98A]/20 bg-[#080A09] px-4 py-4 font-mono text-sm uppercase tracking-[0.3em] text-[#D5DED5] outline-none transition placeholder:text-[#465248] focus:border-[#86B98A]/60"
                  />
                </div>

                {error && (
                  <p className="mb-4 text-xs text-red-400">{error}</p>
                )}

                <div className="flex flex-col justify-between gap-4 border-t border-[#86B98A]/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-[10px] leading-5 text-[#69766C]">
                    Both fields must match the shifted coordinates and sector
                    code.
                  </p>

                  <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center gap-3 border border-[#86B98A]/30 bg-[#86B98A]/5 px-7 py-4 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                  >
                    VERIFY FINDINGS
                    <ArrowRight size={14} />
                  </button>
                </div>
              </>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#86B98A]/10 pt-5 text-[9px] tracking-widest text-[#69766C]">
          <span>THE BLACK ARCHIVES / IND-019</span>
          <span>END OF STAGE 04 RECORD</span>
        </div>
      </div>
    </main>
  );
}