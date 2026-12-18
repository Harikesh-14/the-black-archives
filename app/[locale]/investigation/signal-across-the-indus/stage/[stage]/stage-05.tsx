"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("SignalAcrossTheIndusStage05");

  const hints = [
    `${t("hints.items.0.title")}\n\n${t("hints.items.0.description")}`,
    `${t("hints.items.1.title")}\n\n${t("hints.items.1.description")}`,
    `${t("hints.items.2.title")}\n\n${t("hints.items.2.description")}`,
  ];

  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!identifier.trim()) {
      setError(t("answerSubmission.errors.empty"));
      return;
    }

    const normalized = identifier
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");

    if (normalized !== "SIG-19B-04") {
      setError(t("answerSubmission.errors.invalid"));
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
            <File size={14} />
            {t("header.department")}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {t("header.headline.line1")}
            <span className="text-[#86B98A]"> {t("header.headline.line2")}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#89968A]">
            {t("header.description")}
          </p>
        </section>

        {/* MISSION BRIEFING */}
        <section className="py-10">
          <div className="mb-4 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#B89559]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#B89559]">
              {t("missionBriefing.title")}
            </h2>
          </div>

          <div className="space-y-4 border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <div>
              <p className="mb-2 font-mono text-xs text-[#78877B]">
                {t("missionBriefing.document")}
              </p>
              <p className="text-sm leading-7 text-[#B8C4B9]">
                {t("missionBriefing.description")}
              </p>
            </div>

            <p className="text-sm leading-7 text-[#B8C4B9]">
              {t("missionBriefing.instruction.before")} {" "}
              <span className="font-mono font-semibold text-[#86B98A]">
                {t("missionBriefing.instruction.reference")}
              </span>{" "}
              {t("missionBriefing.instruction.after")}
            </p>

            <p className="font-mono text-[10px] tracking-wider text-[#86B98A]">
              {t("missionBriefing.requiredResponse")}
            </p>
          </div>
        </section>

        {/* EVIDENCE PACKAGE */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Archive className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#86B98A]">
              {t("evidencePackage.title")}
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
                    {t("evidencePackage.archive.filename")}
                  </h3>
                  <p className="mt-1 text-xs text-[#78877B]">
                    {t("evidencePackage.archive.description")}
                  </p>
                </div>
              </div>

              <a
                href="/relay_logs_05.zip"
                download="relay_logs_05.zip"
                className="inline-flex items-center justify-center gap-2 border border-[#86B98A]/30 bg-[#86B98A]/5 px-4 py-2.5 font-mono text-xs tracking-wider text-[#A9C7AA] transition hover:bg-[#86B98A]/10"
              >
                <Download className="h-4 w-4" />
                {t("evidencePackage.archive.download")}
              </a>
            </div>

            <div className="my-5 border-t border-[#86B98A]/10" />

            <div className="grid gap-3 sm:grid-cols-2">
              <EvidenceFile
                name={t("evidencePackage.directories.date1.name")}
                description={t("evidencePackage.directories.date1.description")}
              />
              <EvidenceFile
                name={t("evidencePackage.directories.date2.name")}
                description={t("evidencePackage.directories.date2.description")}
              />
              <EvidenceFile
                name={t("evidencePackage.directories.date3.name")}
                description={t("evidencePackage.directories.date3.description")}
              />
              <EvidenceFile
                name={t("evidencePackage.directories.date4.name")}
                description={t("evidencePackage.directories.date4.description")}
              />
            </div>

            <div className="mt-5 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <div className="mb-2 flex items-center gap-2 text-[#B89559]">
                <Terminal className="h-4 w-4" />
                <span className="font-mono text-xs tracking-wider">
                  {t("evidencePackage.analystInstruction.title")}
                </span>
              </div>

              <p className="text-sm leading-6 text-[#9BA99D]">
                {t("evidencePackage.analystInstruction.description")}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[#78877B]">
              <span>{t("evidencePackage.statistics.logFiles")}</span>
              <span>{t("evidencePackage.statistics.entries")}</span>
              <span>{t("evidencePackage.statistics.directories")}</span>
            </div>
          </div>
        </section>

        {/* FIELD NOTES */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Search className="h-4 w-4 text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#86B98A]">
              {t("fieldNotes.title")}
            </h2>
          </div>

          <div className="border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#AAB7AC]">
              {t("fieldNotes.description")}
            </p>

            <p className="mt-3 text-sm leading-7 text-[#AAB7AC]">
              {t("fieldNotes.instruction.before")} {" "}
              <span className="font-mono text-[#D5DED5]">
                {t("fieldNotes.instruction.reference")}
              </span>{" "}
              {t("fieldNotes.instruction.after")}
            </p>
          </div>
        </section>

        {/* HINTS */}
        <section className="mb-10 space-y-4">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              {t("hints.eyebrow")}
            </p>
            <h2 className="mt-2 text-xl font-medium">
              {t("hints.heading")}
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
                {t("answerSubmission.title")}
              </p>
              <h2 className="mt-1 text-sm">
                {t("answerSubmission.heading")}
              </h2>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            {!solved ? (
              <>
                <div className="mb-5">
                  <p className="font-mono text-xs text-[#78877B]">
                    {t("answerSubmission.input.status")}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#AAB7AC]">
                    {t("answerSubmission.input.description")}
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <label
                    htmlFor="signal-identifier"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#86B98A]"
                  >
                    {t("answerSubmission.input.label")}
                  </label>

                  <input
                    id="signal-identifier"
                    type="text"
                    value={identifier}
                    onChange={(event) => {
                      setIdentifier(event.target.value);
                      setError("");
                    }}
                    placeholder={t("answerSubmission.input.placeholder")}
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
                    {t("answerSubmission.input.submit")}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#86B98A]" />
                  <div>
                    <p className="font-mono text-sm tracking-wider text-[#86B98A]">
                      {t("answerSubmission.success.status")}
                    </p>
                    <p className="mt-1 text-xs text-[#78877B]">
                      {t("answerSubmission.success.description")}
                    </p>
                  </div>
                </div>

                <div className="my-5 border border-[#86B98A]/20 bg-[#080A09] p-4">
                  <p className="font-mono text-[11px] text-[#78877B]">
                    {t("answerSubmission.success.investigationStatus")}
                  </p>
                  <p className="mt-2 font-mono text-lg tracking-widest text-[#D5DED5]">
                    {t("answerSubmission.success.completion")}
                  </p>
                  <p className="mt-2 text-sm text-[#9BA99D]">
                    {t("answerSubmission.success.message")}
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
                  {t("answerSubmission.success.continue")}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-[#86B98A]/10 pt-5 text-[9px] tracking-widest text-[#69766C]">
          <span>{t("footer.copyright")}</span>
          <span>{t("footer.status")}</span>
        </div>
      </div>
    </main>
  );
}