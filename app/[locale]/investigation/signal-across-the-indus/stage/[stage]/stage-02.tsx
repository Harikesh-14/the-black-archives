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
  `HINT 1 — Following the Clue

The note attached to the receiver contains more than just a cryptic statement.

"The river's name is the key. It repeats where the signal begins."

Pay attention to the words "river" and "repeats". They may describe something directly related to the encryption rather than the physical transmission itself.

Do not overlook the geographical clues in the previous evidence.`,

  `HINT 2 — Understanding the Cipher

The message may have been encrypted using a repeating-key substitution cipher.

In this method, a keyword is used to determine how each letter of the original message is shifted. Once the keyword ends, it starts again from the beginning.

This is different from a fixed-shift cipher like ROT13.

The attached note provides an important clue about the nature of this keyword and how it is used.`,

  `HINT 3 — The Decryption Approach

Investigate the river associated with the location or sector referenced in the previous evidence.

Its name may provide the keyword required to decrypt the intercepted message.

A cipher that uses a repeating keyword to determine different alphabetical shifts is commonly known as the Vigenère cipher.

Try using the suspected river name as the repeating key. Pay attention to the beginning of the intercepted message, where the key sequence starts.

The correct keyword and cipher configuration should turn the unreadable transmission into something meaningful.`,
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
            router.push("/investigations/signal-across-the-indus")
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
              CASE IND-019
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
              A second transmission has surfaced in the receiver logs.
              The voice recording is short, the source is unknown, and
              the accompanying text appears to be encrypted. Recover
              what the operator intended to conceal.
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
                ENCRYPTION
              </p>
              <p className="mt-2 font-mono text-sm text-[#B89559]">
                SUSPECTED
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
              Following the recovery of the first data packet, the
              communications division identified a secondary transmission
              recorded by node RJR-04. Unlike the previous burst, this
              transmission contains a spoken message.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#89968A]">
              The recording references Sector 19-B and Kalar Nullah.
              Alongside it, analysts recovered an encrypted fragment:
            </p>
            <div className="my-5 border border-[#B89559]/20 bg-[#080A09] px-4 py-4 text-center">
              <p className="font-mono text-lg tracking-[0.15em] text-[#B89559] sm:text-xl">
                OELX: 26.8F-70.4M
              </p>
            </div>
            <p className="text-sm leading-7 text-[#89968A]">
              A handwritten note suggests that the river's name is
              connected to the encryption. Your task is to recover the
              transmission and determine what the encrypted fragment
              represents.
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

SECONDARY TRANSMISSION RECOVERED

A second transmission has been detected within the receiver's scanning range.

Initial analysis suggests that the signal is being transmitted from an unidentified location within the Rajasthan sector.

The receiver has registered multiple signals across the monitored frequency spectrum. Most contain nothing beyond continuous background noise.

However, one frequency produces a stable transmission.

SIGNAL IDENTIFICATION

Frequency: 9840.5 kHz
Source: UNKNOWN
Signal Type: VOICE
Encryption: SUSPECTED
Duration: 00:18.0

--------------------------------------------------

PRELIMINARY TRANSCRIPTION

The recovered audio contains a short spoken message:

"Relay check on nine-eight-four-zero decimal five.
Sector one-nine-bravo, Kalar Nullah.
Confirm zero-seven."

The transmission appears deliberate. The speaker provides no further identification.

--------------------------------------------------

ADDITIONAL INTELLIGENCE

A fragment of encrypted text was recovered alongside the transmission:

OELX: 26.8F-70.4M

The fragment appears to contain geographical information, although its meaning remains uncertain.

A handwritten annotation was found on the receiver's maintenance log:

"The river's name is the key.
It repeats where the signal begins."

Earlier intelligence suggests that this may involve the same encryption technique encountered in the previous investigation.

--------------------------------------------------

INVESTIGATION DIRECTIVE

1. Verify the transmission using the recovered frequency.
2. Examine the spoken message for geographical references.
3. Investigate the encrypted fragment.
4. Reconsider the significance of the river mentioned in the maintenance log.
5. Preserve all recovered coordinates and identifiers for the next investigation.

Do not assume that the spoken transmission contains the complete message.

The receiver may have revealed only what the operator intended investigators to hear.

— END OF NOTE —`}
          </EvidenceFile>

          <EvidenceFile
            title="tech_note_02.txt"
            classification="RESTRICTED // FIELD NOTE"
          >
            {`TECHNICAL NOTE — NODE RJR-04 (RAJASTHAN SECTOR)
Logged by: Communications Division
Classification: INTERCEPTED / RESTRICTED

The secondary transmission has been recovered.

The receiver was configured to scan a narrow frequency range, but only one signal produced a stable response. The frequency recovered from the previous data packet appears to correspond to this transmission.

Signal identification:
    Frequency: 9840.5 kHz
    Source: UNKNOWN
    Encryption: SUSPECTED

The intercepted message does not appear to be ordinary radio chatter. Its contents have been transcribed, but the text remains unreadable.

A note was found attached to the receiver:

"The river's name is the key.
It repeats where the signal begins."

The previous packet may contain more than just the frequency required to locate this transmission.

Do not discard earlier evidence.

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
            The recovered frequency range is available on the field
            receiver. Tune the dial, lock onto a frequency, and listen
            to the resulting transmission.
          </p>

          <Stage02Receiver
            expectedAnswer="REPLACE_WITH_EXPECTED_ANSWER"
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
              The recovered information has been accepted and added to
              the investigation record.
            </p>

            <button
              onClick={() =>
                router.push(
                  "/investigations/signal-across-the-indus/stage/3"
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