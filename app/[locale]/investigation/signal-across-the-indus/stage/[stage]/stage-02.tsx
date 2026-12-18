"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("SignalAcrossTheIndusStage02");
  const router = useRouter();
  const [solved, setSolved] = useState(false);

  const hints = [
    t("hints.items.hint1"),
    t("hints.items.hint2"),
    t("hints.items.hint3"),
  ];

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
          {t("navigation.returnToInvestigation")}
        </button>

        {/* Stage heading */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-[#86B98A]/30 bg-[#86B98A]/5 px-3 py-1 font-mono text-[10px] tracking-widest text-[#86B98A]">
              {t("header.caseReference")}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#69766C]">
              {t("header.stageIndicator")}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#B89559]">
              {t("header.classification")}
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              {t("header.headline")}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#89968A]">
              {t("header.description")}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                {t("header.facts.transmission.label")}
              </p>
              <p className="mt-2 font-mono text-sm text-[#D5DED5]">
                9840.5 kHz
              </p>
            </div>

            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                {t("header.facts.source.label")}
              </p>
              <p className="mt-2 font-mono text-sm text-[#D5DED5]">
                UNKNOWN
              </p>
            </div>

            <div className="border border-[#86B98A]/10 bg-[#0C100D] p-4">
              <p className="font-mono text-[9px] tracking-widest text-[#69766C]">
                {t("header.facts.payloadState.label")}
              </p>
              <p className="mt-2 font-mono text-sm text-[#B89559]">
                {t("header.facts.payloadState.value")}
              </p>
            </div>
          </div>
        </section>

        {/* Mission briefing */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-[#B89559]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              {t("missionBriefing.title")}
            </h2>
          </div>

          <div className="border border-[#86B98A]/15 bg-[#0C100D] p-5 sm:p-6">
            <p className="text-sm leading-7 text-[#89968A]">
              {t("missionBriefing.paragraph1")}
            </p>
            <p className="mt-4 text-sm leading-7 text-[#89968A]">
              {t("missionBriefing.paragraph2")}
            </p>
          </div>
        </section>

        {/* Evidence */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Fingerprint size={16} className="text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              {t("evidence.title")}
            </h2>
          </div>

          <EvidenceFile
            title="intercept_02.txt"
            classification={t("evidence.files.intercept.classification")}
          >
            {t("evidence.files.intercept.content")}
          </EvidenceFile>

          <EvidenceFile
            title="tech_note_02.txt"
            classification={t("evidence.files.techNote.classification")}
          >
            {t("evidence.files.techNote.content")}
          </EvidenceFile>
        </section>

        {/* Receiver */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-[#86B98A]" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              {t("receiver.title")}
            </h2>
          </div>

          <p className="text-sm leading-7 text-[#89968A]">
            {t("receiver.description")}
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
            {t("hints.title")}
          </h2>
          <HintPanel hints={hints} />
        </section>

        {/* Completion */}
        {solved && (
          <section className="border border-[#86B98A]/30 bg-[#86B98A]/5 p-6">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-[#86B98A]" />
              <h2 className="font-mono text-sm tracking-widest text-[#B8D6B9]">
                {t("completion.title")}
              </h2>
            </div>

            <p className="mt-3 text-sm leading-7 text-[#89968A]">
              {t("completion.description")}
            </p>

            <button
              onClick={() =>
                router.push(
                  "/investigation/signal-across-the-indus/stage/3"
                )
              }
              className="mt-5 flex items-center gap-2 bg-[#86B98A] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#080A09] transition hover:bg-[#A4CDA5]"
            >
              {t("completion.continue")}
              <ArrowRight size={14} />
            </button>
          </section>
        )}
      </div>
    </main>
  );
}