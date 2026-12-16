"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  Fingerprint,
  Radio,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";
import Stage02Receiver from "../../components/stage-02-receiver";

const hints = [
  `HINT 1 — FOLLOWING THE CLUE

Look at the geographical context and the maintenance annotation together:

"The river's name is the key. It repeats where the signal begins."

Focus on how a keyword tied to the region's river can act as a repeating shift across alphabetic characters.`,

  `HINT 2 — UNDERSTANDING THE CIPHER

Unlike a single fixed shift such as ROT13, a repeating keyword changes the shift letter-by-letter and cycles back to its first letter once exhausted.

Examine which characters in the ciphered fragment are letters versus numbers or punctuation.`,

  `HINT 3 — THE DECRYPTION APPROACH

Use the river name associated with the case sector as a Vigenère key starting at the beginning of the encrypted fragment.

Once decoded into the grid format (GRID: <LAT>-<LON>), retain that grid coordinate for Stage 03.`,
];

function EvidenceFile({
  title,
  classification,
  children,
}: {
  title: string;
  classification: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden border border-[#86B98A]/15 bg-[#0C100D]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#86B98A]/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText size={14} className="text-[#86B98A]" />
          <span className="font-mono text-xs tracking-wider text-[#D5DED5]">
            {title}
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-widest text-[#B89559]">
          {classification}
        </span>
      </div>
      <div className="whitespace-pre-wrap wrap-break-word p-4 font-mono text-xs leading-6 text-[#89968A]">
        {children}
      </div>
    </div>
  );
}

export default function Stage02() {
  const router = useRouter();
  const [solved, setSolved] = useState(false);

  return (
    <main className="min-h-screen bg-[#080A09] px-5 pb-20 pt-28 text-[#D5DED5]">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Breadcrumb */}
        <button
          onClick={() =>
            router.push("/investigation/signal-across-the-indus")
          }
          className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#89968A] transition hover:text-[#B8D6B9]"
        >
          <ArrowLeft size={13} />
          RETURN TO INVESTIGATION
        </button>

        {/* Stage heading */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-[#86B98A]/30 bg-[#86B98A]/5 px-3 py-1 font-mono text-[10px] tracking-widest text-[#86B98A]">
              CASE RAW-001
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#69766C]">
              STAGE 02 / 06
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#B89559]">
              INTERCEPTED TRANSMISSION
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              THE SECONDARY SIGNAL.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#89968A]">
              Tuning to the frequency recovered in Stage 01 yields an
              18-second voice capture and an accompanying coded string.
              Decode the hidden grid location to direct Stage 03
              reconnaissance.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                TRANSMISSION
              </p>
              <p className="mt-2 font-mono text-sm text-[#D5DED5]">
                9840.5 kHz
              </p>
            </div>
            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                SOURCE
              </p>
              <p className="mt-2 font-mono text-sm text-[#D5DED5]">
                UNKNOWN
              </p>
            </div>
            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                PAYLOAD STATE
              </p>
              <p className="mt-2 font-mono text-sm text-[#B89559]">
                ENCODED
              </p>
            </div>
          </div>
        </section>

        {/* Mission briefing */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-[#B89559]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              MISSION BRIEFING
            </h2>
          </div>

          <div className="border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#89968A]">
              With the routing frequency from Stage 01 locked in, node
              RJR-04 isolates a clean 18-second voice transmission on
              9840.5 kHz. The speaker references Sector 19-B, Kalar
              Nullah, and a confirmation code before signing off.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#89968A]">
              A short coded string attached to the log appears to mask
              target coordinates. Recover the clear grid designation so a
              reconnaissance team can be tasked for Stage 03.
            </p>
          </div>
        </section>

        {/* Evidence */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Fingerprint size={16} className="text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              RECOVERED EVIDENCE
            </h2>
          </div>

          <EvidenceFile
            title="intercept_02.txt"
            classification="RESTRICTED // RAW TRANSCRIPT"
          >
            {`TECHNICAL NOTE — NODE RJR-04 (RAJASTHAN SECTOR)
Logged by: Communications Division
Classification: INTERCEPTED / RESTRICTED

--------------------------------------------------

SECONDARY TRANSMISSION LOGGED

Frequency: 9840.5 kHz
Source: UNKNOWN
Signal Type: VOICE
Duration: 00:18.0

--------------------------------------------------

TRANSCRIPTION

"Relay check on nine-eight-four-zero decimal five.
Sector one-nine-bravo, Kalar Nullah.
Confirm zero-seven."

--------------------------------------------------

ATTACHED PACKET FRAGMENT

OELX: 26.8F-70.4M

Maintenance log note:
"The river's name is the key.
It repeats where the signal begins."

--------------------------------------------------

DIRECTIVE

1. Confirm the 9840.5 kHz carrier on the receiver terminal.
2. Decode the attached packet fragment into a clear grid location.
3. Carry the recovered grid designation forward to Stage 03.

— END OF NOTE —`}
          </EvidenceFile>

          <EvidenceFile
            title="tech_note_02.txt"
            classification="RESTRICTED // FIELD NOTE"
          >
            {`TECHNICAL NOTE — NODE RJR-04 (RAJASTHAN SECTOR)
Logged by: Communications Division
Classification: INTERCEPTED / RESTRICTED

Across the scanned band, only 9840.5 kHz held a steady carrier without
rolling into static. The voice read-back repeats the same check line
with flat cadence and no callsign broadcast.

The attached fragment sits alongside the voice timestamp, but its
coordinate markers are altered. Recover the true grid designation and
log it for reconnaissance tasking.

— END OF NOTE —`}
          </EvidenceFile>
        </section>

        {/* Receiver */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              SIGNAL INTERCEPTION TERMINAL
            </h2>
          </div>

          <p className="text-sm leading-7 text-[#89968A]">
            Tune the field receiver to lock onto the secondary
            transmission, decode the attached fragment, and submit the
            recovered grid designation.
          </p>

          <Stage02Receiver
            expectedAnswer="GRID: 26.8N-70.4E"
            onCorrectAnswer={() => {
              completeStage(2);
              setSolved(true);
            }}
          />
        </section>

        {/* Hints */}
        <section className="space-y-4">
          <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
            ANALYST ASSISTANCE
          </h2>
          <HintPanel hints={hints} />
        </section>

        {/* Completion */}
        {solved && (
          <section className="border border-[#86B98A]/30 bg-[#86B98A]/5 p-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-[#86B98A]" />
              <h2 className="font-mono text-sm tracking-widest text-[#B8D6B9]">
                FINDING VERIFIED
              </h2>
            </div>

            <p className="mt-3 text-sm leading-7 text-[#89968A]">
              Grid designation confirmed. Proceed to Stage 03 to examine
              photographic evidence captured from the area.
            </p>

            <button
              onClick={() =>
                router.push(
                  "/investigation/signal-across-the-indus/stage/3"
                )
              }
              className="mt-5 flex items-center gap-2 bg-[#86B98A] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#080A09] transition hover:bg-[#A4CDA5]"
            >
              PROCEED TO STAGE 03
              <ArrowRight size={14} />
            </button>
          </section>
        )}
      </div>
    </main>
  );
}