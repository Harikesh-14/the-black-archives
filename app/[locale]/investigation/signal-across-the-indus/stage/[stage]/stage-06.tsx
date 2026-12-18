
"use client";

import { useState, type ChangeEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  Archive,
  CheckCircle2,
  Download,
  FileText,
  Fingerprint,
  LockOpen,
  Radio,
  ShieldAlert,
  Terminal,
  Upload,
  Search,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

// --------------------------------------------------
// FINAL DIRECTORATE NOTE
// --------------------------------------------------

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

// --------------------------------------------------
// MASTER KEY
// --------------------------------------------------

const MASTER_KEY =
  "INDUS-07_26.8N-70.4E_19B_SIG-19B-04";

// --------------------------------------------------
// XOR DECRYPTION
// --------------------------------------------------

function decryptRepeatingKeyXorHex(
  hexInput: string,
  keyText: string
): {
  ok: boolean;
  text?: string;
  error?: string;
} {
  const cleanedHex = hexInput.replace(/[^0-9a-fA-F]/g, "");

  if (!cleanedHex.length) {
    return { ok: false, error: "emptyPayload" };
  }

  if (cleanedHex.length % 2 !== 0) {
    return { ok: false, error: "invalidHex" };
  }

  const encoder = new TextEncoder();
  const keyBytes = encoder.encode(keyText);

  const outputBytes = new Uint8Array(cleanedHex.length / 2);

  for (let i = 0; i < outputBytes.length; i++) {
    const byteVal = parseInt(
      cleanedHex.slice(i * 2, i * 2 + 2),
      16
    );

    outputBytes[i] = byteVal ^ keyBytes[i % keyBytes.length];
  }

  try {
    const decoder = new TextDecoder("utf-8", {
      fatal: true,
    });

    return {
      ok: true,
      text: decoder.decode(outputBytes),
    };
  } catch {
    return { ok: false, error: "invalidUtf8" };
  }
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function Stage06() {
  const t = useTranslations("SignalAcrossTheIndusStage06");
  const router = useRouter();

  const [selectedFile, setSelectedFile] = useState("");
  const [hexCipher, setHexCipher] = useState("");

  const [decryptedOutput, setDecryptedOutput] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);
  const [loading, setLoading] = useState(false);

  // ------------------------------------------------
  // HINTS
  // ------------------------------------------------

  const hints = [
    t("hints.items.hint1"),
    t("hints.items.hint2"),
    t("hints.items.hint3"),
    t("hints.items.hint4"),
  ];

  // ------------------------------------------------
  // FILE UPLOAD
  // ------------------------------------------------

  async function handleFileUpload(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSolved(false);
    setDecryptedOutput("");
    setHexCipher("");
    setSelectedFile("");

    if (!file.name.toLowerCase().endsWith(".enc")) {
      setError(t("terminal.errors.invalidFile"));
      event.target.value = "";
      return;
    }

    try {
      setLoading(true);

      const content = await file.text();

      if (!content.trim()) {
        throw new Error("emptyFile");
      }

      setHexCipher(content);
      setSelectedFile(file.name);
    } catch (err) {
      setError(
        err instanceof Error && err.message === "emptyFile"
          ? t("terminal.errors.emptyFile")
          : t("terminal.errors.readFailure")
      );

      event.target.value = "";
    } finally {
      setLoading(false);
    }
  }

  // ------------------------------------------------
  // DECRYPTION
  // ------------------------------------------------

  function handleDecrypt() {
    setError("");
    setSolved(false);
    setDecryptedOutput("");

    if (!selectedFile || !hexCipher) {
      setError(t("terminal.errors.noArtifact"));
      return;
    }

    const result = decryptRepeatingKeyXorHex(
      hexCipher,
      MASTER_KEY
    );

    if (!result.ok || result.text === undefined) {
      const errorKey = result.error ?? "decryptionFailure";

      setError(
        t(
          `terminal.errors.${errorKey}` as
            | "terminal.errors.emptyPayload"
            | "terminal.errors.invalidHex"
            | "terminal.errors.invalidUtf8"
            | "terminal.errors.decryptionFailure"
        )
      );

      return;
    }

    setDecryptedOutput(result.text);

    // Verify the complete recovered transmission.
    if (result.text !== FINAL_NOTE_CONTENT) {
      setError(t("terminal.errors.outputMismatch"));
      return;
    }

    completeStage(6);
    setSolved(true);
  }

  // ------------------------------------------------
  // DOWNLOAD FINAL NOTE
  // ------------------------------------------------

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

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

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
            {t("navigation.returnToInvestigation")}
          </button>

          <div className="flex items-center gap-2 text-[9px] tracking-widest text-[#86B98A]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
            {t("navigation.sessionStatus")}
          </div>
        </div>

        {/* STAGE HEADER */}

        <section className="border-b border-[#86B98A]/15 pb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="border border-[#B89559]/30 bg-[#B89559]/5 px-3 py-1.5 text-[9px] tracking-[0.2em] text-[#B89559]">
              {t("header.caseReference")}
            </span>

            <span className="border border-[#86B98A]/20 px-3 py-1.5 text-[9px] tracking-[0.2em] text-[#86B98A]">
              {t("header.stageIndicator")}
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <Radio size={14} />
            {t("header.department")}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {t("header.headline.line1")}
            <span className="text-[#86B98A]">
              {" "}
              {t("header.headline.line2")}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            {t("header.description")}
          </p>
        </section>

        {/* DIRECTORATE BRIEFING */}

        <section className="py-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#86B98A]/20 text-[#86B98A]">
              <Fingerprint size={17} />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("briefing.eyebrow")}
              </p>

              <h2 className="mt-1 text-sm tracking-wide">
                {t("briefing.title")}
              </h2>
            </div>
          </div>

          <div className="border border-[#B89559]/20 bg-[#0C100D] p-5 font-mono text-xs leading-7 text-[#AAB6AA] sm:p-6">
            <p className="text-[#B89559]">
              {t("briefing.memoTitle")}
            </p>

            <p className="mt-4">{t("briefing.greeting")}</p>

            <p className="mt-3">
              {t("briefing.paragraph1")}
            </p>

            <p className="mt-3">
              {t("briefing.paragraph2")}
            </p>

            <p className="mt-3 text-[#D5DED5]">
              {t("briefing.paragraph3")}
            </p>

            <p className="mt-4 text-[#86B98A]">
              {t("briefing.recoverySource")}
            </p>

            <p className="text-[#86B98A]">
              {t("briefing.submission")}
            </p>

            <p className="mt-4">
              {t("briefing.paragraph4")}
            </p>

            <p className="mt-4 text-[#B89559]">
              {t("briefing.warning")}
            </p>

            <p className="mt-4">
              {t("briefing.closing")}
            </p>

            <p className="mt-4 text-[#69766C]">
              {t("briefing.end")}
            </p>
          </div>
        </section>

        {/* RECOVERY GUIDANCE */}

        <section className="mb-10 border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <Search size={17} className="text-[#86B98A]" />

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("recovery.eyebrow")}
              </p>

              <h2 className="mt-1 text-sm">
                {t("recovery.title")}
              </h2>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <Archive size={19} className="mb-3 text-[#B89559]" />

              <p className="font-mono text-[10px] tracking-widest text-[#D5DED5]">
                {t("recovery.steps.step1.title")}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#89968A]">
                {t("recovery.steps.step1.description")}
              </p>
            </div>

            <div>
              <Search size={19} className="mb-3 text-[#B89559]" />

              <p className="font-mono text-[10px] tracking-widest text-[#D5DED5]">
                {t("recovery.steps.step2.title")}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#89968A]">
                {t("recovery.steps.step2.description")}
              </p>
            </div>

            <div>
              <Upload size={19} className="mb-3 text-[#B89559]" />

              <p className="font-mono text-[10px] tracking-widest text-[#D5DED5]">
                {t("recovery.steps.step3.title")}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#89968A]">
                {t("recovery.steps.step3.description")}
              </p>
            </div>
          </div>
        </section>

        {/* ARCHIVE UPLOAD TERMINAL */}

        <section className="border border-[#86B98A]/20 bg-[#0C100D]">
          <div className="flex items-center gap-3 border-b border-[#86B98A]/10 p-5">
            <Terminal size={17} className="text-[#86B98A]" />

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("terminal.eyebrow")}
              </p>

              <h2 className="mt-1 text-sm">
                {t("terminal.title")}
              </h2>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-7">

            {/* UPLOAD AREA */}

            <div>
              <p className="mb-3 font-mono text-[10px] tracking-widest text-[#86B98A]">
                {t("terminal.upload.step")}
              </p>

              <label
                htmlFor="artifact-upload"
                className="group flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#86B98A]/30 bg-[#080A09] px-5 py-12 text-center transition hover:border-[#86B98A]/60 hover:bg-[#86B98A]/3"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center border border-[#86B98A]/20 text-[#86B98A] transition group-hover:border-[#86B98A]/50">
                  <Upload size={23} />
                </div>

                <p className="font-mono text-xs tracking-widest text-[#D5DED5]">
                  {loading
                    ? t("terminal.upload.loading")
                    : t("terminal.upload.title")}
                </p>

                <p className="mt-2 max-w-sm text-xs leading-6 text-[#69766C]">
                  {t("terminal.upload.description")}
                </p>

                <span className="mt-4 border border-[#86B98A]/30 px-4 py-2 font-mono text-[9px] tracking-widest text-[#86B98A] transition group-hover:bg-[#86B98A]/10">
                  {t("terminal.upload.browse")}
                </span>

                <input
                  id="artifact-upload"
                  type="file"
                  accept=".enc"
                  onChange={handleFileUpload}
                  disabled={loading || solved}
                  className="sr-only"
                />
              </label>
            </div>

            {/* SELECTED FILE */}

            {selectedFile && (
              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#86B98A]/20 bg-[#080A09] p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText
                    size={20}
                    className="shrink-0 text-[#86B98A]"
                  />

                  <div className="min-w-0">
                    <p className="break-all font-mono text-xs text-[#D5DED5]">
                      {selectedFile}
                    </p>

                    <p className="mt-1 font-mono text-[9px] tracking-widest text-[#86B98A]">
                      {t("terminal.upload.loaded")}
                    </p>
                  </div>
                </div>

                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[#86B98A]"
                />
              </div>
            )}

            {/* ERROR */}

            {error && (
              <div className="flex items-start gap-2 border border-red-500/30 bg-red-950/20 p-3 font-mono text-xs leading-6 text-red-400">
                <ShieldAlert size={15} className="mt-1 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* DECRYPT */}

            <div className="border-t border-[#86B98A]/10 pt-6">
              <p className="mb-3 font-mono text-[10px] tracking-widest text-[#69766C]">
                {t("terminal.decrypt.step")}
              </p>

              <button
                type="button"
                onClick={handleDecrypt}
                disabled={!selectedFile || loading || solved}
                className="flex items-center gap-3 border border-[#86B98A]/40 bg-[#86B98A]/10 px-6 py-4 font-mono text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/20 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <LockOpen size={15} />
                {t("terminal.decrypt.button")}
              </button>
            </div>
          </div>

          {/* DECRYPTED OUTPUT */}

          {decryptedOutput && (
            <div className="space-y-6 border-t border-[#86B98A]/15 bg-[#080A09] p-5 sm:p-7">
              <div>
                <p className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                  {t("output.eyebrow")}
                </p>

                <pre className="mt-3 whitespace-pre-wrap wrap-break-word border border-[#86B98A]/20 bg-[#0C100D] p-4 font-mono text-xs leading-7 text-[#D5DED5]">
                  {decryptedOutput}
                </pre>
              </div>

              {/* SUCCESS */}

              {solved && (
                <div className="border border-[#B89559]/30 bg-[#0C100D] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#86B98A]/10 pb-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        size={20}
                        className="text-[#86B98A]"
                      />

                      <div>
                        <p className="font-mono text-[10px] tracking-[0.25em] text-[#86B98A]">
                          {t("success.status")}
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
                      {t("success.download")}
                    </button>
                  </div>

                  <div className="mt-4 flex items-start gap-2 font-mono text-xs text-[#B89559]">
                    <FileText size={15} className="mt-0.5 shrink-0" />

                    <span>
                      {t("success.nextCase")}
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
              {t("hints.eyebrow")}
            </p>

            <h2 className="mt-2 text-xl font-medium">
              {t("hints.title")}
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              {t("hints.description")}
            </p>
          </div>

          <HintPanel hints={hints} />
        </section>

        {/* FOOTER */}

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#86B98A]/10 pt-5 text-[9px] tracking-widest text-[#69766C]">
          <span>{t("footer.caseReference")}</span>
          <span>{t("footer.status")}</span>
        </div>
      </div>
    </main>
  );
}