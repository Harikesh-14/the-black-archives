"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  CheckCircle2,
  Download,
  FileText,
  Fingerprint,
  Image as ImageIcon,
  ScanSearch,
  ShieldAlert,
  Terminal,
} from "lucide-react";

import { completeStage } from "../../progress";
import HintPanel from "@/components/hints-panel";

const hints = [
  `HINT 1 — BEYOND THE PHOTOGRAPH

The photograph may look ordinary, but images can contain information beyond what is visible to the human eye.

Investigate the file itself rather than focusing exclusively on the landscape.

Start by examining its metadata.`,

  `HINT 2 — HIDDEN LAYERS

Standard image metadata is only one place where information can be concealed.

PNG files have a defined internal structure. Additional data may exist beyond the visible image or even beyond the standard ending of the file.

You should also investigate how individual pixel values are stored.

Tools such as ExifTool, xxd, strings, and Python may prove useful.`,

  `HINT 3 — THE FORENSIC TRAIL

There are three separate pieces of evidence to recover:

1. Inspect the metadata for a reference identifier and timestamp.
2. Examine the bytes following the PNG IEND chunk for a coordinate offset.
3. Investigate the least significant bits (LSBs) of the red colour channel.

The final hidden message contains a new geographical coordinate and an identifier.

Do not confuse the reconnaissance location from the previous stage with the new survey destination.`,
];

function normalizeAnswer(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9.]/g, "");
}

export default function Stage03() {
  const router = useRouter();

  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  function handleSubmit() {
    if (!answer.trim()) {
      setError("NO RESPONSE DETECTED. ENTER YOUR FINDING.");
      return;
    }

    const normalized = normalizeAnswer(answer);

    const hasCoordinate = normalized.includes("27.2000N70.2000E");

    if (!hasCoordinate) {
      setError(
        "INCORRECT FINDING. THE RECOVERED COORDINATES AND IDENTIFIER DO NOT MATCH."
      );
      return;
    }

    completeStage(3);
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
              STAGE 03 / 06
            </span>
          </div>

          <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.3em] text-[#86B98A]">
            <ScanSearch size={14} />
            DIGITAL FORENSICS / IMAGE RECONNAISSANCE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            THE SILENT
            <span className="text-[#86B98A]"> PHOTOGRAPH.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            The coordinates recovered from the secondary transmission
            have led investigators to a remote reconnaissance location.
            A photograph was recovered from the site, but its contents
            may be more significant than they initially appear.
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
              Following the recovery of the encrypted coordinates in
              the previous investigation, a reconnaissance team was
              directed to a remote location in the Rajasthan sector.
            </p>

            <p>
              The team recovered a single digital photograph from
              the designated location. The image depicts a dry,
              eroded ridge surrounded by sparse scrubland and
              sun-baked earth.
            </p>

            <p>
              Nothing unusual appears in the photograph. There are
              no visible structures, markings, or identifiable
              objects. However, an initial inspection suggests that
              the file may contain information that cannot be
              discovered through ordinary viewing.
            </p>

            <p>
              The photograph has been transferred to the digital
              forensics division for a complete examination.
              Investigators suspect that multiple layers of
              information have been concealed within the file.
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["RECON LOCATION", "33.6164° N, 73.0997° E"],
              ["FILE IDENTIFIER", "RECON_03.PNG"],
              ["IMAGE FORMAT", "PNG / RGB"],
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
            Determine what the photograph is hiding.
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#89968A]">
            Conduct a digital forensic examination of the recovered
            photograph. Investigate its metadata, internal file
            structure, and pixel data to uncover the information
            concealed within it.
          </p>

          <p className="mt-4 font-mono text-[10px] tracking-wider text-[#86B98A]">
            REQUIRED RESPONSE: NEW COORDINATES + IDENTIFIER
          </p>
        </section>

        {/* PHOTOGRAPH */}

        <section className="mb-12">
          <div className="mb-5">
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              RECOVERED MATERIAL / 003
            </p>

            <h2 className="mt-2 text-xl font-medium">
              Reconnaissance photograph
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              Original photographic evidence recovered from the
              designated reconnaissance location.
            </p>
          </div>

          <div className="overflow-hidden border border-[#86B98A]/15 bg-[#0C100D]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#86B98A]/10 bg-[#101411] px-4 py-3">
              <div className="flex items-center gap-2">
                <ImageIcon size={15} className="text-[#86B98A]" />

                <span className="font-mono text-xs tracking-wider text-[#D5DED5]">
                  recon_03.png
                </span>
              </div>

              <span className="font-mono text-[9px] tracking-widest text-[#69766C]">
                ORIGINAL EVIDENCE
              </span>
            </div>

            <div className="bg-[#080A09] p-3 sm:p-5">
              <img
                src="/recon_03.png"
                alt="Reconnaissance photograph depicting a dry, eroded ridge surrounded by sparse scrubland."
                className="mx-auto h-auto max-h-140 w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#86B98A]/10 px-4 py-4">
              <div>
                <p className="font-mono text-[10px] text-[#D5DED5]">
                  RECON_03.PNG
                </p>
                <p className="mt-1 text-[9px] tracking-wider text-[#69766C]">
                  DIGITAL FORENSIC EVIDENCE
                </p>
              </div>

              <a
                href="/recon_03.png"
                download="recon_03.png"
                className="flex items-center gap-2 border border-[#86B98A]/30 bg-[#86B98A]/5 px-4 py-3 text-[9px] tracking-[0.15em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
              >
                <Download size={14} />
                DOWNLOAD ORIGINAL PNG
              </a>
            </div>
          </div>

          <p className="mt-3 text-[10px] leading-6 text-[#69766C]">
            Note: Download the original image before beginning
            your examination. Avoid using screenshots or
            re-encoded copies, as they may alter the underlying
            file data.
          </p>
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
              Stuck during the forensic examination? Request
              hints progressively. Each hint reveals another
              part of the investigation.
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
                  Hidden evidence recovered.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#89968A]">
                  The coordinates and identifier have been
                  verified. The reconnaissance investigation
                  has revealed another location that requires
                  further examination.
                </p>

                <button
                  onClick={() =>
                    router.push(
                      "/investigation/signal-across-the-indus/stage/4"
                    )
                  }
                  className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                >
                  PROCEED TO STAGE 04
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <>
                <p className="mb-5 text-sm leading-7 text-[#89968A]">
                  Enter the new geographical coordinates and
                  the associated identifier recovered from
                  your forensic examination.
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
                  placeholder="ENTER COORDINATES AND IDENTIFIER..."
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
                    Both the geographical coordinates and
                    identifier are required.
                  </p>

                  <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center gap-3 border border-[#86B98A]/30 bg-[#86B98A]/5 px-7 py-4 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                  >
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
          <span>END OF STAGE 03 RECORD</span>
        </div>
      </div>
    </main>
  );
}