"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Terminal } from "lucide-react";

interface Stage02ReceiverProps {
  expectedAnswer: string;
  onCorrectAnswer: () => void;
}

export default function Stage02Receiver({
  expectedAnswer,
  onCorrectAnswer,
}: Stage02ReceiverProps) {
  const t = useTranslations("Stage02Receiver");

  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);

  function handleSubmit() {
    setError("");

    if (!answer.trim()) {
      setError(t("errors.empty"));
      return;
    }

    if (
      answer.trim().toUpperCase() !==
      expectedAnswer.trim().toUpperCase()
    ) {
      setError(t("errors.incorrect"));
      return;
    }

    setComplete(true);
    onCorrectAnswer();
  }

  return (
    <div className="border border-[#86B98A]/20 bg-[#0C100D] p-5 sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <Terminal size={17} className="text-[#86B98A]" />

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
            {t("terminal")}
          </p>

          <p className="mt-1 font-mono text-[10px] tracking-widest text-[#69766C]">
            {t("verification")}
          </p>
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-[#89968A]">
        {t("description")}
      </p>

      <input
        type="text"
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          setError("");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !complete) {
            handleSubmit();
          }
        }}
        disabled={complete}
        autoComplete="off"
        spellCheck={false}
        placeholder={t("placeholder")}
        className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-4 font-mono text-sm tracking-wider text-[#D5DED5] outline-none placeholder:text-[#465248] focus:border-[#86B98A]/50 disabled:cursor-not-allowed disabled:opacity-50"
      />

      {error && (
        <p className="mt-3 font-mono text-xs text-red-400">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!answer.trim() || complete}
        className="mt-4 flex w-full items-center justify-center gap-2 bg-[#86B98A] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#080A09] transition hover:bg-[#A4CDA5] disabled:cursor-not-allowed disabled:opacity-30"
      >
        {complete ? (
          <>
            <CheckCircle2 size={15} />
            {t("verified")}
          </>
        ) : (
          t("submit")
        )}
      </button>
    </div>
  );
}