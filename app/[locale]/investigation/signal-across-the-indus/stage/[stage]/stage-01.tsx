"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { completeStage } from "../../progress";

export default function Stage01() {
  const router = useRouter();
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    // Replace this with Stage 01's actual answer.
    const isCorrect = answer.trim().toUpperCase() === "YOUR_ANSWER";

    if (!isCorrect) {
      setError("INCORRECT RESPONSE. TRY AGAIN.");
      return;
    }

    completeStage(1);

    router.push("/investigations/signal-across-the-indus/stage/2");
  }

  return (
    <main className="min-h-screen bg-[#080A09] px-6 pt-28 text-[#D5DED5]">
      <h1 className="text-3xl">STAGE 01 / THE FIRST TRANSMISSION</h1>

      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="ENTER YOUR FINDING"
        className="mt-8 w-full max-w-md border border-[#86B98A]/20 bg-[#0C100D] p-4 font-mono text-sm outline-none focus:border-[#86B98A]"
      />

      {error && (
        <p className="mt-3 text-xs text-red-400">{error}</p>
      )}

      <button
        onClick={handleSubmit}
        className="mt-5 border border-[#86B98A]/30 px-6 py-3 text-xs tracking-widest text-[#86B98A]"
      >
        SUBMIT FINDING
      </button>
    </main>
  );
}