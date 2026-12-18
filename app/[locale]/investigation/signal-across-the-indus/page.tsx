"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  LockKeyhole,
  Radio,
  ShieldAlert,
  Terminal,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  getCompletedStages,
  isStageUnlocked,
} from "./progress";

const stages = [
  { id: 1, key: "stage1" },
  { id: 2, key: "stage2" },
  { id: 3, key: "stage3" },
  { id: 4, key: "stage4" },
  { id: 5, key: "stage5" },
  { id: 6, key: "stage6" },
] as const;

export default function SignalAcrossTheIndusPage() {
  const t = useTranslations("SignalAcrossTheIndusPage");

  const [completed, setCompleted] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [lockedStage, setLockedStage] = useState<number | null>(null);

  useEffect(() => {
    setCompleted(getCompletedStages());
    setReady(true);
  }, []);

  const unlockedCount = stages.filter((stage) =>
    isStageUnlocked(stage.id, completed)
  ).length;

  const progress = Math.round((completed.length / stages.length) * 100);

  if (!ready) return null;

  return (
    <main className="min-h-screen bg-[#080A09] pt-18 text-[#D5DED5]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#86B98A]/10 px-6 py-20">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#86B98A 1px, transparent 1px), linear-gradient(90deg, #86B98A 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <Link
              href="/investigations"
              className="flex items-center gap-2 text-xs tracking-widest text-[#89968A] transition hover:text-[#86B98A]"
            >
              <ArrowLeft size={14} />
              {t("navigation.investigationIndex")}
            </Link>

            <span className="flex items-center gap-2 text-[10px] tracking-widest text-[#86B98A]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
              {t("navigation.activeInvestigation")}
            </span>
          </div>

          <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.3em] text-[#B89559]">
            <Radio size={16} />
            {t("header.caseFile")}
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            {t("header.title.line1")}
            <br />
            <span className="text-[#86B98A]">
              {t("header.title.line2")}
            </span>
          </h1>

          <div className="mt-8 max-w-3xl space-y-6 text-sm leading-8 text-[#89968A]">
            <p>{t("header.story.paragraph1")}</p>

            <p>{t("header.story.paragraph2")}</p>

            <p>{t("header.story.paragraph3")}</p>

            <div className="border-l-2 border-[#B89559]/50 bg-[#0C100D] p-5 sm:p-6">
              <p className="mb-5 text-[10px] tracking-[0.25em] text-[#B89559]">
                {t("header.anomalies.heading")}
              </p>

              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    {t("header.anomalies.ghostCallsign.title")}
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    {t("header.anomalies.ghostCallsign.description")}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    {t("header.anomalies.impossibleTimestamp.title")}
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    {t("header.anomalies.impossibleTimestamp.description")}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    {t("header.anomalies.phantomSector.title")}
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    {t("header.anomalies.phantomSector.description.before")}{" "}
                    <span className="text-[#B89559]">
                      {t("header.anomalies.phantomSector.description.reference")}
                    </span>
                    {t("header.anomalies.phantomSector.description.after")}
                  </p>
                </div>
              </div>
            </div>

            <p>{t("header.story.paragraph4")}</p>

            <p>{t("header.story.paragraph5")}</p>

            <div className="border border-[#86B98A]/20 bg-[#86B98A]/3 p-5 sm:p-6">
              <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
                {t("header.mission.heading")}
              </p>
              <p className="mt-3 text-sm leading-8 text-[#D5DED5]">
                {t("header.mission.description")}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#86B98A]/10 py-6 sm:grid-cols-4">
            {[
              [
                t("header.statistics.caseStatus.label"),
                t("header.statistics.caseStatus.value"),
              ],
              [
                t("header.statistics.totalStages.label"),
                t("header.statistics.totalStages.value"),
              ],
              [
                t("header.statistics.unlocked.label"),
                t("header.statistics.unlocked.value", {
                  count: String(unlockedCount).padStart(2, "0"),
                }),
              ],
              [
                t("header.statistics.classification.label"),
                t("header.statistics.classification.value"),
              ],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[9px] tracking-[0.2em] text-[#69766C]">
                  {label}
                </p>
                <p className="mt-2 text-xs tracking-wider text-[#D5DED5]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAGE DIRECTORY */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#86B98A]">
              {t("stages.eyebrow")}
            </p>
            <h2 className="text-2xl font-semibold tracking-wide">
              {t("stages.heading")}
            </h2>
            <p className="mt-2 text-sm text-[#69766C]">
              {t("stages.description")}
            </p>
          </div>

          <div className="w-full sm:w-56">
            <div className="mb-2 flex justify-between text-[10px] tracking-widest">
              <span className="text-[#69766C]">{t("stages.progress")}</span>
              <span className="text-[#86B98A]">{progress}%</span>
            </div>
            <div className="h-1 overflow-hidden bg-[#101411]">
              <div
                className="h-full bg-[#86B98A] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {stages.map((stage) => {
            const unlocked = isStageUnlocked(stage.id, completed);
            const isCompleted = completed.includes(stage.id);

            return (
              <button
                key={stage.id}
                onClick={() => {
                  if (!unlocked) {
                    setLockedStage(stage.id);
                    return;
                  }

                  window.location.href =
                    `/investigation/signal-across-the-indus/stage/${stage.id}`;
                }}
                className={`group flex w-full items-center gap-5 border p-5 text-left transition ${
                  unlocked
                    ? "border-[#86B98A]/20 bg-[#0C100D] hover:border-[#86B98A]/50"
                    : "cursor-not-allowed border-[#86B98A]/5 bg-[#0A0D0B] opacity-60 hover:border-[#B89559]/30"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#86B98A]/15 text-sm text-[#86B98A]">
                  {isCompleted ? (
                    <Check size={19} />
                  ) : unlocked ? (
                    <span>0{stage.id}</span>
                  ) : (
                    <LockKeyhole size={17} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="text-[9px] tracking-[0.2em] text-[#B89559]">
                      {t(`stages.items.${stage.key}.type`)}
                    </span>
                    {isCompleted && (
                      <span className="text-[9px] tracking-widest text-[#86B98A]">
                        {t("stages.completed")}
                      </span>
                    )}
                  </div>

                  <h3 className="truncate text-sm font-medium tracking-wide">
                    {t(`stages.items.${stage.key}.title`)}
                  </h3>
                  <p className="mt-1 text-xs text-[#69766C]">
                    {t(`stages.items.${stage.key}.subtitle`)}
                  </p>
                </div>

                <div className="hidden text-[9px] tracking-widest text-[#69766C] sm:block">
                  {unlocked
                    ? t("stages.accessGranted")
                    : t("stages.accessRestricted")}
                </div>

                {unlocked ? (
                  <ArrowRight
                    size={17}
                    className="shrink-0 text-[#86B98A] transition group-hover:translate-x-1"
                  />
                ) : (
                  <LockKeyhole
                    size={16}
                    className="shrink-0 text-[#69766C]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* LOCKED STAGE MODAL */}
      {lockedStage !== null && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 px-5 backdrop-blur-sm">
          <div className="relative w-full max-w-md border border-[#B89559]/30 bg-[#0C100D] p-7 shadow-2xl">
            <button
              onClick={() => setLockedStage(null)}
              className="absolute right-5 top-5 text-[#69766C] hover:text-white"
              aria-label={t("lockedModal.close")}
            >
              <X size={18} />
            </button>

            <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[#B89559]/30 text-[#B89559]">
              <ShieldAlert size={22} />
            </div>

            <p className="text-[10px] tracking-[0.3em] text-[#B89559]">
              {t("lockedModal.clearance")}
            </p>

            <h3 className="mt-3 text-xl font-semibold tracking-wide">
              {t("lockedModal.heading")}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#89968A]">
              {t("lockedModal.description", {
                stage: lockedStage,
                previousStage: lockedStage - 1,
              })}
            </p>

            <div className="mt-6 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <div className="flex items-center gap-2 text-[10px] tracking-widest text-[#69766C]">
                <Terminal size={13} />
                {t("lockedModal.systemMessage")}
              </div>
              <p className="mt-3 font-mono text-xs leading-6 text-[#86B98A]">
                {t("lockedModal.terminal.line1")}
                <br />
                {t("lockedModal.terminal.line2")}
                <br />
                {t("lockedModal.terminal.line3")}
              </p>
            </div>

            <button
              onClick={() => setLockedStage(null)}
              className="mt-6 w-full border border-[#86B98A]/30 bg-[#86B98A]/5 px-5 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
            >
              {t("lockedModal.acknowledge")}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}