"use client";

import { useMemo, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Fingerprint,
  KeyRound,
  LockOpen,
  Radio,
  ShieldAlert,
  Terminal,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

const hints = [
  `HINT 01 — ASSEMBLING THE MASTER KEY

Review the exact values recovered in earlier stages:
- Stage 01 key tag: INDUS-07
- Stage 02 grid coordinate: 26.8N-70.4E
- Stage 04 sector code: 19B
- Stage 05 log identifier: SIG-19B-04

Join all four segments with single underscores (_) and no spaces.`,

  `HINT 02 — REPEATING-KEY XOR MECHANICS

Convert your assembled master key string into raw UTF-8 byte values (ASCII/UTF-8 char codes).

Read the hex bytes of dead_frequency.enc in pairs (0x00–0xFF). For byte index i, XOR ciphertextByte[i] with keyBytes[i % keyBytes.length].`,

  `HINT 03 — DECODING THE OUTPUT

Once every byte is XORed with the repeating key, decode the resulting byte array as UTF-8 text.

The decrypted message will confirm your evaluation status and unlock the directorate's final note.`,
];

const FINAL_NOTE_CONTENT = `====================================================================
CLASSIFICATION: EYES ONLY // PROJECT SARASWATI - SIGNAL DIRECTORATE
SUBJECT:        FIELD EVALUATION 001 — PASSED
ANALYST:        [OPERATOR AT TERMINAL]
====================================================================

1. THE TRUTH BEHIND THE BURST
You were never tracking a rogue cross-border transmission from across
the Indus. Every artifact you inspected—the 9840.5 kHz burst, the
ultrasonic spectrogram at 15.5 kHz, the shifted ridge coordinates at
26.8000N, 70.6000E (Sector 19B), and the tampered RJR-04 relay logs—was
planted on a closed frequency loop monitored solely by your receiver.

2. WHY YOU WERE CHOSEN
Most listeners ignore a 1.8-second carrier anomaly or dismiss clock
drift as hardware noise. You decoded layered framing, inspected raw
frequency spectra, checked image structure beyond pixels, verified
coordinates, and traced a single anomalous line across 80 log entries.
That chain of discipline cannot be taught from a manual.

3. YOUR CLEARANCE & NEXT ASSIGNMENT
Your terminal fingerprint has been logged as ACTIVE.
Do not contact the listening post—we will reach out on 9840.5 kHz.

4. UPCOMING ANOMALY LOG (PRE-INCIDENT RECORD)
--------------------------------------------------------------------
CASE ID:      CASE-002 // "SILENT MONSOON"
SECTOR:       ANDAMAN SEA RELAY CORRIDOR
LOGGED UTC:   2027-01-04T03:12:00Z  [STATUS: SCHEDULED / NOT YET OCCURRED]
NOTE:         "When the second carrier wakes, you will already know
               where to look."
====================================================================`;

function normalizePart(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

function decryptRepeatingKeyXorHex(hexInput: string, keyText: string): {
  ok: boolean;
  text?: string;
  error?: string;
} {
  const cleanedHex = hexInput.replace(/[^0-9a-fA-F]/g, "");

  if (!cleanedHex.length) {
    return { ok: false, error: "HEX PAYLOAD IS EMPTY." };
  }

  if (cleanedHex.length % 2 !== 0) {
    return {
      ok: false,
      error: "INVALID HEX LENGTH. EXPECTED EVEN NUMBER OF HEX DIGITS.",
    };
  }

  const encoder = new TextEncoder();
  const keyBytes = encoder.encode(keyText);
  if (keyBytes.length === 0) {
    return { ok: false, error: "MASTER KEY CANNOT BE EMPTY." };
  }

  const outputBytes = new Uint8Array(cleanedHex.length / 2);
  for (let i = 0; i < outputBytes.length; i++) {
    const byteVal = parseInt(cleanedHex.slice(i * 2, i * 2 + 2), 16);
    outputBytes[i] = byteVal ^ keyBytes[i % keyBytes.length];
  }

  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    return { ok: true, text: decoder.decode(outputBytes) };
  } catch {
    return {
      ok: false,
      error:
        "DECRYPTION PRODUCED INVALID UTF-8 BYTES. CHECK MASTER KEY OR HEX INPUT.",
    };
  }
}

export default function Stage06() {
  const router = useRouter();

  const [stage01Key, setStage01Key] = useState("");
  const [stage02Tag, setStage02Tag] = useState("");
  const [stage04Sector, setStage04Sector] = useState("");
  const [stage05Code, setStage05Code] = useState("");
  const [hexCipher, setHexCipher] = useState("");

  const [decryptedOutput, setDecryptedOutput] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  const assembledKey = useMemo(() => {
    const p1 = normalizePart(stage01Key);
    const p2 = normalizePart(stage02Tag);
    const p4 = normalizePart(stage04Sector);
    const p5 = normalizePart(stage05Code);
    return `${p1}_${p2}_${p4}_${p5}`;
  }, [stage01Key, stage02Tag, stage04Sector, stage05Code]);

  function handleDecrypt(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !stage01Key.trim() ||
      !stage02Tag.trim() ||
      !stage04Sector.trim() ||
      !stage05Code.trim()
    ) {
      setError("ALL FOUR KEY SEGMENTS ARE REQUIRED TO ASSEMBLE THE MASTER KEY.");
      return;
    }

    const result = decryptRepeatingKeyXorHex(hexCipher, assembledKey);
    if (!result.ok || !result.text) {
      setError(result.error ?? "UNABLE TO DECRYPT PAYLOAD.");
      return;
    }

    const upperText = result.text.toUpperCase();
    const looksValid =
      upperText.includes("SARASWATI") ||
      upperText.includes("EVALUATION") ||
      upperText.includes("SILENT MONSOON") ||
      upperText.includes("CASE-002");

    if (!looksValid) {
      setDecryptedOutput(result.text);
      setSolved(false);
      setError(
        "DECRYPTED TEXT DOES NOT MATCH EXPECTED DIRECTORATE MARKERS. VERIFY YOUR 4-PART KEY AND HEX FILE."
      );
      return;
    }

    completeStage(6);
    setDecryptedOutput(result.text);
    setError("");
    setSolved(true);
  }

  function handleDownloadFinalNote() {
    const blob = new Blob([FINAL_NOTE_CONTENT], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "final_note.txt";
    link.click();
    URL.revokeObjectURL(url);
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
              STAGE 06 / 06 // FINAL LOCK
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <Radio size={14} />
            ARCHIVE DECRYPTION / DIRECTORATE HANDOFF
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE FINAL
            <span className="text-[#86B98A]"> TRANSMISSION.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            Every earlier artifact pointed toward a single encrypted file:
            dead_frequency.enc. Assemble the four-part master key from
            your prior findings and apply repeating-key XOR to open the
            final transmission.
          </p>
        </section>

        {/* BRIEFING */}
        <section className="py-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#86B98A]/20 text-[#86B98A]">
              <Fingerprint size={17} />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                FINAL LOCK // INDUS-WEST ARCHIVE
              </p>
              <h2 className="mt-1 text-sm tracking-wide">
                Cipher protocol & key structure
              </h2>
            </div>
          </div>

          <div className="border border-[#B89559]/20 bg-[#0C100D] p-5 font-mono text-xs leading-7 text-[#AAB6AA] sm:p-6">
            <p className="text-[#B89559]">
              === FINAL LOCK // INDUS-WEST ARCHIVE ===
            </p>
            <p className="mt-2">
              To decrypt dead_frequency.enc, assemble the 4-part master key:
            </p>
            <p className="mt-2 text-[#D5DED5]">
              [STAGE-01 KEY]_[STAGE-02 TAG]_[STAGE-04 SECTOR]_[STAGE-05 LOG CODE]
            </p>
            <p className="mt-4">
              Cipher: Repeating-Key XOR (Hex input -&gt; UTF-8 output)
            </p>
            <p className="text-[#86B98A]">
              Note: Do not add spaces. Use uppercase letters and hyphens
              exactly as recovered.
            </p>
          </div>
        </section>

        {/* KEY ASSEMBLER & XOR CONSOLE */}
        <section className="border border-[#86B98A]/20 bg-[#0C100D]">
          <div className="flex items-center gap-3 border-b border-[#86B98A]/10 p-5">
            <Terminal size={17} className="text-[#86B98A]" />
            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                ANALYST TERMINAL
              </p>
              <h2 className="mt-1 text-sm">
                Master key assembler &amp; XOR decryptor
              </h2>
            </div>
          </div>

          <form onSubmit={handleDecrypt} className="space-y-6 p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="k1"
                  className="mb-2 block font-mono text-[10px] tracking-widest text-[#86B98A]"
                >
                  01 / STAGE-01 KEY
                </label>
                <input
                  id="k1"
                  type="text"
                  value={stage01Key}
                  onChange={(e) => {
                    setStage01Key(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g. INDUS-07"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-3 font-mono text-xs uppercase text-[#D5DED5] outline-none focus:border-[#86B98A]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="k2"
                  className="mb-2 block font-mono text-[10px] tracking-widest text-[#86B98A]"
                >
                  02 / STAGE-02 TAG
                </label>
                <input
                  id="k2"
                  type="text"
                  value={stage02Tag}
                  onChange={(e) => {
                    setStage02Tag(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g. 26.8N-70.4E"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-3 font-mono text-xs uppercase text-[#D5DED5] outline-none focus:border-[#86B98A]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="k4"
                  className="mb-2 block font-mono text-[10px] tracking-widest text-[#86B98A]"
                >
                  03 / STAGE-04 SECTOR
                </label>
                <input
                  id="k4"
                  type="text"
                  value={stage04Sector}
                  onChange={(e) => {
                    setStage04Sector(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g. 19B"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-3 font-mono text-xs uppercase text-[#D5DED5] outline-none focus:border-[#86B98A]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="k5"
                  className="mb-2 block font-mono text-[10px] tracking-widest text-[#86B98A]"
                >
                  04 / STAGE-05 LOG CODE
                </label>
                <input
                  id="k5"
                  type="text"
                  value={stage05Code}
                  onChange={(e) => {
                    setStage05Code(e.target.value);
                    setError("");
                  }}
                  placeholder="e.g. SIG-19B-04"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-3 font-mono text-xs uppercase text-[#D5DED5] outline-none focus:border-[#86B98A]/60"
                />
              </div>
            </div>

            {/* ASSEMBLED KEY PREVIEW */}
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#86B98A]/15 bg-[#080A09] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#69766C]">
                <KeyRound size={14} className="text-[#B89559]" />
                <span>ASSEMBLED MASTER KEY</span>
              </div>
              <span className="break-all font-mono text-xs text-[#B89559]">
                {assembledKey}
              </span>
            </div>

            {/* HEX PAYLOAD INPUT */}
            <div>
              <label
                htmlFor="hex-payload"
                className="mb-2 block font-mono text-[10px] tracking-widest text-[#69766C]"
              >
                DEAD_FREQUENCY.ENC (HEX BYTES)
              </label>
              <textarea
                id="hex-payload"
                rows={4}
                value={hexCipher}
                onChange={(e) => {
                  setHexCipher(e.target.value);
                  setError("");
                }}
                placeholder="PASTE HEX BYTES FROM DEAD_FREQUENCY.ENC..."
                autoComplete="off"
                spellCheck={false}
                className="w-full border border-[#86B98A]/20 bg-[#080A09] p-4 font-mono text-xs leading-6 text-[#D5DED5] outline-none focus:border-[#86B98A]/60"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 border border-red-500/30 bg-red-950/20 p-3 font-mono text-xs text-red-400">
                <ShieldAlert size={15} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="flex items-center gap-3 border border-[#86B98A]/40 bg-[#86B98A]/10 px-6 py-4 font-mono text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/20"
            >
              <LockOpen size={15} />
              EXECUTE XOR DECRYPTION
            </button>
          </form>

          {/* DECRYPTED OUTPUT & FINAL NOTE UNLOCK */}
          {(decryptedOutput || solved) && (
            <div className="space-y-6 border-t border-[#86B98A]/15 bg-[#080A09] p-5 sm:p-7">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                  RECOVERED PLAINTEXT // UTF-8
                </p>
                <pre className="mt-3 whitespace-pre-wrap wrap-break-word border border-[#86B98A]/20 bg-[#0C100D] p-4 font-mono text-xs leading-7 text-[#D5DED5]">
                  {decryptedOutput}
                </pre>
              </div>

              {solved && (
                <div className="border border-[#B89559]/30 bg-[#0C100D] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#86B98A]/10 pb-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 size={20} className="text-[#86B98A]" />
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                          EVALUATION COMPLETE // DOSSIER UNLOCKED
                        </p>
                        <h3 className="mt-1 font-mono text-sm text-[#D5DED5]">
                          final_note.txt
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleDownloadFinalNote}
                      className="flex items-center gap-2 border border-[#86B98A]/30 bg-[#86B98A]/5 px-4 py-2.5 font-mono text-[10px] tracking-[0.15em] text-[#86B98A] transition hover:bg-[#86B98A]/15"
                    >
                      <Download size={14} />
                      DOWNLOAD FINAL_NOTE.TXT
                    </button>
                  </div>

                  <div className="mt-4 flex items-start gap-2 font-mono text-xs text-[#B89559]">
                    <FileText size={15} className="mt-0.5 shrink-0" />
                    <span>
                      EYES ONLY // PROJECT SARASWATI — NEXT CASE QUEUED:
                      CASE-002 // &quot;SILENT MONSOON&quot;
                    </span>
                  </div>

                  <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-[#86B98A]/10 bg-[#080A09] p-4 font-mono text-xs leading-6 text-[#AAB6AA]">
                    {FINAL_NOTE_CONTENT}
                  </pre>
                </div>
              )}
            </div>
          )}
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
          </div>
          <HintPanel hints={hints} />
        </section>

        {/* FOOTER */}
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#86B98A]/10 pt-5 text-[9px] tracking-widest text-[#69766C]">
          <span>THE BLACK ARCHIVES / IND-019</span>
          <span>END OF CASE RAW-001</span>
        </div>
      </div>
    </main>
  );
}