"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("SignalAcrossTheIndusStage04");
  const router = useRouter();

  const [coordinates, setCoordinates] = useState("");
  const [sector, setSector] = useState("");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState(false);

  const hints = [
    t("hints.items.hint1"),
    t("hints.items.hint2"),
    t("hints.items.hint3"),
  ];

  function handleSubmit() {
    if (!coordinates.trim() || !sector.trim()) {
      setError(t("answerSubmission.errors.empty"));
      return;
    }

    if (
      normalizeCoords(coordinates) !== EXPECTED_SHIFTED_COORDS ||
      normalizeSector(sector) !== EXPECTED_SECTOR
    ) {
      setError(t("answerSubmission.errors.invalid"));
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

        {/* MISSION BRIEFING */}
        <section className="py-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#86B98A]/20 text-[#86B98A]">
              <Fingerprint size={17} />
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("missionBriefing.eyebrow")}
              </p>

              <h2 className="mt-1 text-sm tracking-wide">
                {t("missionBriefing.title")}
              </h2>
            </div>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#AAB6AA]">
            <p>{t("missionBriefing.paragraph1")}</p>
            <p>{t("missionBriefing.paragraph2")}</p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              [
                t("missionBriefing.facts.transmission.label"),
                t("missionBriefing.facts.transmission.value"),
              ],
              [
                t("missionBriefing.facts.geographicalReference.label"),
                t("missionBriefing.facts.geographicalReference.value"),
              ],
              [
                t("missionBriefing.facts.spokenSector.label"),
                t("missionBriefing.facts.spokenSector.value"),
              ],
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
              {t("objective.eyebrow")}
            </p>
          </div>

          <h2 className="text-lg font-medium">
            {t("objective.title")}
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#89968A]">
            {t("objective.description")}
          </p>

          <p className="mt-4 font-mono text-[10px] tracking-wider text-[#86B98A]">
            {t("objective.expectedFormat")}
          </p>
        </section>

        {/* INTERCEPT REPORT */}
        <section className="space-y-5">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              {t("evidence.eyebrow")}
            </p>

            <h2 className="mt-2 text-xl font-medium">
              {t("evidence.title")}
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#69766C]">
              {t("evidence.description")}
            </p>
          </div>

          <EvidenceFile
            filename={t("evidence.files.intercept.filename")}
            classification={t("evidence.files.intercept.classification")}
          >
            <p className="text-[#B89559]">
              {t("evidence.files.intercept.documentTitle")}
            </p>

            <p>{t("evidence.files.intercept.document")}</p>
            <p>{t("evidence.files.intercept.origin")}</p>

            <div className="my-4 border-t border-[#86B98A]/10" />

            <p className="text-[#86B98A]">
              {t("evidence.files.intercept.summaryHeading")}
            </p>

            <p>{t("evidence.files.intercept.summary")}</p>

            <p className="mt-3 text-[#D5DED5]">
              {t("evidence.files.intercept.frequency")}
            </p>

            <div className="my-4 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <p className="mb-3 text-[9px] tracking-widest text-[#69766C]">
                {t("evidence.files.intercept.fragmentHeading")}
              </p>

              <p className="text-[#B89559]">
                {t("evidence.files.intercept.fragment.line1")}
              </p>

              <p className="text-[#B89559]">
                {t("evidence.files.intercept.fragment.line2")}
              </p>

              <p className="text-[#B89559]">
                {t("evidence.files.intercept.fragment.line3")}
              </p>
            </div>

            <p className="text-[#86B98A]">
              {t("evidence.files.intercept.fieldNotesHeading")}
            </p>

            <p>{t("evidence.files.intercept.fieldNotes")}</p>

            <div className="my-4 border-t border-[#86B98A]/10" />

            <p className="text-[#69766C]">
              {t("evidence.files.intercept.endOfReport")}
            </p>
          </EvidenceFile>
        </section>

        {/* INVESTIGATION DIRECTIVE */}
        <section className="mt-10 border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <MapPin size={17} className="text-[#86B98A]" />

            <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
              {t("investigationDirective.eyebrow")}
            </p>
          </div>

          <ul className="space-y-3 text-sm leading-7 text-[#AAB6AA]">
            <li className="flex gap-3">
              <span className="font-mono text-[#86B98A]">01.</span>

              <span>
                {t("investigationDirective.items.item1")}
              </span>
            </li>

            <li className="flex gap-3">
              <span className="font-mono text-[#86B98A]">02.</span>

              <span>
                {t("investigationDirective.items.item2")}
              </span>
            </li>
          </ul>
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

        {/* ANSWER SUBMISSION */}
        <section className="mt-12 border border-[#86B98A]/20 bg-[#0C100D]">
          <div className="flex items-center gap-3 border-b border-[#86B98A]/10 p-5">
            <Terminal size={17} className="text-[#86B98A]" />

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#86B98A]">
                {t("answerSubmission.eyebrow")}
              </p>

              <h2 className="mt-1 text-sm">
                {t("answerSubmission.title")}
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
                  {t("answerSubmission.success.status")}
                </p>

                <h3 className="mt-3 text-xl">
                  {t("answerSubmission.success.heading")}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#89968A]">
                  {t("answerSubmission.success.description")}
                </p>

                <button
                  onClick={() =>
                    router.push(
                      "/investigation/signal-across-the-indus/stage/5"
                    )
                  }
                  className="mt-6 flex items-center gap-3 border border-[#86B98A]/30 px-6 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                >
                  {t("answerSubmission.success.continue")}
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <>
                <p className="mb-7 text-sm leading-7 text-[#89968A]">
                  {t("answerSubmission.input.description")}
                </p>

                {/* COORDINATES INPUT */}
                <div className="mb-6">
                  <label
                    htmlFor="coordinates"
                    className="mb-3 block text-[9px] tracking-[0.2em] text-[#69766C]"
                  >
                    {t("answerSubmission.input.coordinates.label")}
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
                    {t("answerSubmission.input.sector.label")}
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
                  <p className="mb-4 text-xs text-red-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-col justify-between gap-4 border-t border-[#86B98A]/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-[10px] leading-5 text-[#69766C]">
                    {t("answerSubmission.input.note")}
                  </p>

                  <button
                    onClick={handleSubmit}
                    className="flex items-center justify-center gap-3 border border-[#86B98A]/30 bg-[#86B98A]/5 px-7 py-4 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
                  >
                    {t("answerSubmission.input.submit")}
                    <ArrowRight size={14} />
                  </button>
                </div>
              </>
            )}
          </div>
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