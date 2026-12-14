"use client";

import { useEffect, useState } from "react";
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
  { id: 1, title: "The First Transmission", subtitle: "Signal Acquisition", type: "INITIAL ANALYSIS" },
  { id: 2, title: "The Secondary Signal", subtitle: "Identity Verification", type: "SIGNAL ANALYSIS" },
  { id: 3, title: "The Silent Photograph", subtitle: "Metadata Investigation", type: "DIGITAL FORENSICS" },
  { id: 4, title: "The Final Coordinates", subtitle: "Geographic Anomaly", type: "EVIDENCE ANALYSIS" },
  { id: 5, title: "The Missing Logs", subtitle: "Archive Investigation", type: "RECORDS SEARCH" },
  { id: 6, title: "The Final Transmission", subtitle: "Case Resolution", type: "FINAL REPORT" },
];

export default function SignalAcrossTheIndusPage() {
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
        <div className="absolute inset-0 opacity-[0.04]"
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
              INVESTIGATION INDEX
            </Link>

            <span className="flex items-center gap-2 text-[10px] tracking-widest text-[#86B98A]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
              ACTIVE INVESTIGATION
            </span>
          </div>

          <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.3em] text-[#B89559]">
            <Radio size={16} />
            CASE FILE / IND-019
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            SIGNAL ACROSS
            <br />
            <span className="text-[#86B98A]">THE INDUS.</span>
          </h1>


          <div className="mt-8 max-w-3xl space-y-6 text-sm leading-8 text-[#89968A]">
            <p>
              At 2:14 AM on a humid monsoon night near the western
              border of Rajasthan, you are sitting in front of your
              SDR when your screen suddenly picks up a strange signal
              you have never heard before.
            </p>

            <p>
              The signal comes from a restricted frequency. It begins
              with a clear sequence of five numbers, followed by a
              calm voice speaking in Urdu with a military-style tone.
            </p>

            <p>
              You are an independent signal analyst in India, spending
              your nights searching for unusual radio signals near
              the Line of Control and the Thar Desert.
            </p>

            <div className="border-l-2 border-[#B89559]/50 bg-[#0C100D] p-5 sm:p-6">
              <p className="mb-5 text-[10px] tracking-[0.25em] text-[#B89559]">
                THREE ANOMALIES / INITIAL FINDINGS
              </p>

              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    01. GHOST CALLSIGN
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    The transmission uses a station name that is not
                    registered and does not match any known Indian or
                    Pakistani military or civilian callsign.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    02. IMPOSSIBLE TIMESTAMP
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    The file details and signal logs show that the
                    message was sent fourteen months in the future.
                    However, the signal pattern matches the ionospheric
                    weather over the Indus Basin tonight.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D5DED5]">
                    03. PHANTOM SECTOR
                  </p>
                  <p className="mt-2 text-xs leading-7 text-[#89968A]">
                    The voice repeatedly mentions a grid code called
                    <span className="text-[#B89559]"> Sector 19-B, Kalar Nullah</span>.
                    It describes a ridge and a dry riverbed, but neither
                    appears on any known survey map or satellite image.
                  </p>
                </div>
              </div>
            </div>

            <p>
              You begin checking the logs, comparing border
              communications, and following the signal&apos;s path
              across the frontier. Three days later, your contact at
              the listening post suddenly stops responding. One by
              one, your own relay stations go offline.
            </p>

            <p>
              Then, a locked folder appears on your computer. It
              contains pieces of data recovered from your last session.
            </p>

            <div className="border border-[#86B98A]/20 bg-[#86B98A]/3 p-5 sm:p-6">
              <p className="text-[10px] tracking-[0.25em] text-[#86B98A]">
                YOUR MISSION
              </p>
              <p className="mt-3 text-sm leading-8 text-[#D5DED5]">
                Find out who sent the signal, locate the mysterious
                coordinates, and discover what is really happening
                behind the strange radio transmissions near the border.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 border-y border-[#86B98A]/10 py-6 sm:grid-cols-4">
            {[
              ["CASE STATUS", "UNDER INVESTIGATION"],
              ["TOTAL STAGES", "06"],
              ["UNLOCKED", `${String(unlockedCount).padStart(2, "0")} / 06`],
              ["CLASSIFICATION", "TOP SECRET"],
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
              INVESTIGATION / PROGRESSION
            </p>
            <h2 className="text-2xl font-semibold tracking-wide">
              Investigation stages
            </h2>
            <p className="mt-2 text-sm text-[#69766C]">
              Complete each stage to gain access to the next.
            </p>
          </div>

          <div className="w-full sm:w-56">
            <div className="mb-2 flex justify-between text-[10px] tracking-widest">
              <span className="text-[#69766C]">CASE PROGRESS</span>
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
                className={`group flex w-full items-center gap-5 border p-5 text-left transition ${unlocked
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
                      {stage.type}
                    </span>
                    {isCompleted && (
                      <span className="text-[9px] tracking-widest text-[#86B98A]">
                        COMPLETED
                      </span>
                    )}
                  </div>

                  <h3 className="truncate text-sm font-medium tracking-wide">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#69766C]">
                    {stage.subtitle}
                  </p>
                </div>

                <div className="hidden text-[9px] tracking-widest text-[#69766C] sm:block">
                  {unlocked ? "ACCESS GRANTED" : "ACCESS RESTRICTED"}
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
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[#B89559]/30 text-[#B89559]">
              <ShieldAlert size={22} />
            </div>

            <p className="text-[10px] tracking-[0.3em] text-[#B89559]">
              SECURITY CLEARANCE / DENIED
            </p>

            <h3 className="mt-3 text-xl font-semibold tracking-wide">
              Restricted access.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#89968A]">
              Stage 0{lockedStage} is currently locked. You must complete
              Stage 0{lockedStage - 1} before this file can be accessed.
            </p>

            <div className="mt-6 border border-[#86B98A]/10 bg-[#080A09] p-4">
              <div className="flex items-center gap-2 text-[10px] tracking-widest text-[#69766C]">
                <Terminal size={13} />
                SYSTEM MESSAGE
              </div>
              <p className="mt-3 font-mono text-xs leading-6 text-[#86B98A]">
                ACCESS DENIED
                <br />
                PREVIOUS STAGE INCOMPLETE
                <br />
                COMPLETE REQUIRED OBJECTIVES TO PROCEED.
              </p>
            </div>

            <button
              onClick={() => setLockedStage(null)}
              className="mt-6 w-full border border-[#86B98A]/30 bg-[#86B98A]/5 px-5 py-3 text-[10px] tracking-[0.2em] text-[#86B98A] transition hover:bg-[#86B98A]/10"
            >
              ACKNOWLEDGE
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
