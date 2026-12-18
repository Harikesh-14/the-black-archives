
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Eye,
  EyeOff,
  Lightbulb,
  LockKeyhole,
  ChevronRight,
} from "lucide-react";

interface HintPanelProps {
  hints: string[];
}

export default function HintPanel({ hints }: HintPanelProps) {
  const t = useTranslations("HintPanel");

  const [revealedCount, setRevealedCount] = useState(0);

  const currentHint =
    revealedCount > 0 ? hints[revealedCount - 1] : null;

  const hasMoreHints = revealedCount < hints.length;

  function revealNextHint() {
    if (hasMoreHints) {
      setRevealedCount((count) => count + 1);
    }
  }

  return (
    <section className="border border-[#B89559]/20 bg-[#0C100D]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B89559]/10 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#B89559]/20 bg-[#B89559]/5 text-[#B89559]">
            <Lightbulb size={17} />
          </div>

          <div>
            <p className="text-[10px] tracking-[0.25em] text-[#B89559]">
              {t("protocol")}
            </p>

            <h3 className="mt-1 text-sm text-[#D5DED5]">
              {t("title")}
            </h3>
          </div>
        </div>

        <span className="font-mono text-[10px] tracking-widest text-[#69766C]">
          {String(revealedCount).padStart(2, "0")} /{" "}
          {String(hints.length).padStart(2, "0")} {t("accessed")}
        </span>
      </div>

      <div className="p-5">
        {/* Hint progress indicators */}
        <div className="mb-6 flex gap-2">
          {hints.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 transition-colors ${
                index < revealedCount
                  ? "bg-[#B89559]"
                  : "bg-[#69766C]/20"
              }`}
            />
          ))}
        </div>

        {currentHint ? (
          <div className="border border-[#B89559]/10 bg-[#080A09] p-5">
            <div className="mb-4 flex items-center gap-2">
              <Eye size={13} className="text-[#B89559]" />

              <span className="text-[9px] tracking-[0.25em] text-[#B89559]">
                HINT {String(revealedCount).padStart(2, "0")} /{" "}
                {t("declassified")}
              </span>
            </div>

            <p className="whitespace-pre-line text-sm leading-7 text-[#AAB6AA]">
              {currentHint}
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-dashed border-[#B89559]/15 bg-[#080A09] px-5 py-9 text-center">
            <EyeOff size={22} className="mb-4 text-[#69766C]" />

            <p className="text-xs tracking-widest text-[#89968A]">
              {t("noHints")}
            </p>

            <p className="mt-2 text-xs text-[#69766C]">
              {t("emptyDescription")}
            </p>
          </div>
        )}

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[10px] leading-5 text-[#69766C]">
            {t("progressDescription")}
          </p>

          <button
            onClick={revealNextHint}
            disabled={!hasMoreHints}
            className="flex items-center justify-center gap-2 border border-[#B89559]/30 px-5 py-3 text-[10px] tracking-[0.2em] text-[#B89559] transition hover:bg-[#B89559]/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {hasMoreHints ? (
              <>
                <LockKeyhole size={13} />

                {revealedCount === 0
                  ? t("revealFirst")
                  : t("revealNext")}

                <ChevronRight size={13} />
              </>
            ) : (
              t("allAccessed")
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
