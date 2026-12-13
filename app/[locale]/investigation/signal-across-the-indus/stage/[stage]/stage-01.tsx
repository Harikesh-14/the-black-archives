"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  CheckCircle2,
  FileText,
  Fingerprint,
  Radio,
  ShieldAlert,
  Terminal,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

const hints = [
  `HINT 1 — PATTERN RECOGNITION

The intercepted transmission is not random noise.

Examine its structure carefully. A combination of uppercase and lowercase letters, numbers, and special characters ending with '=' may reveal something about the encoding used.

Start by identifying the format before attempting to decipher the message.`,

  `HINT 2 — CIPHER IDENTIFICATION

The transmission involves two different transformations: one changes how the data is represented, while the other alters the alphabetic characters.

Think about reversing these transformations in the correct order.

A familiar letter-substitution technique involving a shift of 13 positions might be relevant.`,

  `HINT 3 — DECRYPTION TRAIL

The intercepted transmission requires the following sequence of operations:

1. Apply ROT13 to the original payload.
2. Decode the resulting string from Base64 into hexadecimal.
3. Convert the hexadecimal bytes into ASCII text.

The recovered message contains a radio frequency and a key identifier. Both are important for proceeding with the investigation.`,
];

// Replace this with the verified Stage 01 solution.
const STAGE_01_ANSWER = "REPLACE_WITH_EXPECTED_ANSWER";

function normalizeAnswer(value: string) {
  return value.trim().toUpperCase();
}

function EvidenceFile({
  filename,
  description,
  children,
}: {
  filename: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden border border-[#86B98A]/15 bg-[#0C100D]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#86B98A]/10 bg-[#101411] px-5 py-4">
        <div className="flex items-center gap-3">
          <FileText size={15} className="text-[#86B98A]" />
          <div>
            <p className="font-mono text-xs tracking-wider text-[#D5DED5]">
              {filename}
            </p>
            <p className="mt-1 text-[9px] tracking-widest text-[#69766C]">
              {description}
            </p>
          </div>
        </div>

        <span className="border border-[#86B98A]/20 px-2 py-1 text-[8px] tracking-widest text-[#86B98A]">
          RECOVERED
        </span>
      </div>

      <div className="overflow-x-auto p-5">
        {children}
      </div>
    </div>
  );
}

export default function Stage01() {
  const router = useRouter();

  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  function handleSubmit() {
    if (!answer.trim()) {
      setError("NO RESPONSE DETECTED. ENTER YOUR FINDING.");
      return;
    }

    if (
      normalizeAnswer(answer) !==
      normalizeAnswer(STAGE_01_ANSWER)
    ) {
      setError("INCORRECT FINDING. EVIDENCE DOES NOT MATCH.");
      return;
    }

    completeStage(1);
    setSolved(true);
    setError("");
  }

  return (
    <main className="min-h-screen bg-[#080A09] px-5 pb-20 pt-28 text-[#D5DED5] sm:px-8">
      <div className="mx-auto max-w-5xl">

        {/* BREADCRUMB */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => router.push("/investigations/signal-across-the-indus")}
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
              CASE IND-019
            </span>

            <span className="border border-[#86B98A]/20 px-3 py-1.5 text-[9px] tracking-[0.2em] text-[#86B98A]">
              STAGE 01 / 06
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <Radio size={14} />
            SIGNAL ACQUISITION / INITIAL ANALYSIS
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE FIRST
            <span className="text-[#86B98A]"> TRANSMISSION.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            Your first objective is to recover the information hidden
            inside an intercepted transmission. The payload contains
            information required to access the next piece of evidence.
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
              At 02:14 AM on a humid monsoon night near the western
              border of Rajasthan, an independent signal analyst
              monitoring unusual radio activity picks up a transmission
              unlike anything previously recorded.
            </p>

            <p>
              The signal originates from a restricted frequency.
              It begins with a clear sequence of five numbers, followed
              by a calm voice speaking in Urdu with a military-style tone.
            </p>

            <p>
              The transmission is associated with an unknown station
              identifier. Its origin and purpose remain unverified.
              The available recording is incomplete, but the recovered
              data packet appears to contain information that may unlock
              another audio recording.
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["GHOST CALLSIGN", "UNK-00"],
              ["FREQUENCY", "14,285.0 kHz"],
              ["RECEIVING NODE", "RJR-04"],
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

        {/* OBJECTIVE */}
        <section className="mb-10 border border-[#B89559]/20 bg-[#0C100D] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <ShieldAlert size={17} className="text-[#B89559]" />
            <p className="text-[10px] tracking-[0.25em] text-[#B89559]">
              PRIMARY OBJECTIVE
            </p>
          </div>

          <h2 className="text-lg font-medium">
            Recover the hidden transmission data.
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#89968A]">
            Examine the recovered payload and identify the radio
            frequency and key identifier contained within it.
            Both values are required to proceed with the investigation.
          </p>

          <p className="mt-4 font-mono text-[10px] tracking-wider text-[#86B98A]">
            REQUIRED RESPONSE: FREQUENCY + KEY IDENTIFIER
          </p>
        </section>

        {/* EVIDENCE FILES */}
        <section className="space-y-5">
          <div className="mb-2">
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              RECOVERED MATERIAL / 001
            </p>
            <h2 className="mt-2 text-xl font-medium">
              Evidence files
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              Three recovered files have been attached to this case.
              Examine their contents carefully.
            </p>
          </div>

          <EvidenceFile
            filename="intercept_01.txt"
            description="RAW BURST / INDUS-WEST RELAY"
          >
            <pre className="min-w-0 whitespace-pre-wrap font-mono text-xs leading-7 text-[#AAB6AA]">
              {`=== BEGIN RAW BURST // INDUS-WEST RELAY ===

FREQ_KHZ: 14285.0
RX_UTC:   2026-12-11T20:44:19Z
CALLSIGN: UNK-00
CRC_HINT: ROT13 -> BASE64 -> HEX_TO_ASCII

HxLtBGt0ZP41VRgVJvNiVRgSJGbtFH5RIIZgZQp=

=== END RAW BURST ===`}
            </pre>
          </EvidenceFile>

          <EvidenceFile
            filename="tech_note_01.txt"
            description="RECOVERY NOTE / NODE RJR-04"
          >
            <div className="space-y-4 font-mono text-xs leading-7 text-[#AAB6AA]">
              <p className="text-[#B89559]">
                RECOVERY NOTE — NODE RJR-04 (RAJASTHAN SECTOR)
              </p>

              <p>
                Logged by: Field Listener #04
                <br />
                Time: 02:14 IST (2026-12-11 20:44 UTC)
              </p>

              <p>
                The burst lasted 1.8 seconds on a narrow digital-voice
                sideband. Standard ASCII framing failed on the first
                pass, leaving a single line of printable characters
                ending with an equals sign (=).
              </p>

              <p>
                A second voice clip on 9840.5 kHz was logged right
                after the burst, but the audio file only opens once
                you extract the key tag from this text packet.
                Ignore the UNK-00 header for now—focus on decoding
                the payload string.
              </p>
            </div>
          </EvidenceFile>

          {/* HINTS */}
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
              <h2 className="mt-1 text-sm">
                Submit your findings
              </h2>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {solved ? (
              <div className="border border-[#86B98A]/20 bg-[#86B98A]/5 p-6">
                <CheckCircle2
                  size={28}
                  className="mb-4 text-[#86B98A]"
                />

                <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
                  VERIFICATION SUCCESSFUL
                </p>

                <h3 className="mt-3 text-xl">
                  Evidence recovered.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#89968A]">
                  Your findings have been verified. The next stage
                  of this investigation is now accessible.
                </p>

                <button
                  onClick={() =>
                    router.push(
                      "/investigations/signal-across-the-indus/stage/2"
                    )
                  }
                  className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                >
                  PROCEED TO STAGE 02
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <>
                <p className="mb-5 text-sm leading-7 text-[#89968A]">
                  Enter the recovered frequency and key identifier
                  in the required format. Your submission will be
                  checked against the investigation records.
                </p>

                <label
                  htmlFor="stage-answer"
                  className="mb-3 block text-[9px] tracking-[0.2em] text-[#69766C]"
                >
                  RECOVERED DATA / YOUR ANSWER
                </label>

                <input
                  id="stage-answer"
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value);
                    setError("");
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleSubmit();
                  }}
                  placeholder="ENTER FREQUENCY AND KEY IDENTIFIER..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-4 font-mono text-sm text-[#D5DED5] outline-none transition placeholder:text-[#465248] focus:border-[#86B98A]/60"
                />

                {error && (
                  <p className="mt-3 text-xs text-red-400">
                    {error}
                  </p>
                )}

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-[10px] leading-5 text-[#69766C]">
                    All submitted findings are case-sensitive only
                    where explicitly specified.
                  </p>

                  <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center gap-3 border border-[#86B98A]/30 bg-[#86B98A]/5 px-7 py-4 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                  >
                    <AudioLines size={15} />
                    VERIFY FINDING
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
          <span>END OF STAGE 01 RECORD</span>
        </div>
      </div>
    </main>
  );
}