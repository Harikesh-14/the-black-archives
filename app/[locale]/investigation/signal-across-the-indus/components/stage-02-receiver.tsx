"use client";

import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  Radio,
  Signal,
  Volume2,
  Lock,
  Unlock,
  CheckCircle2,
} from "lucide-react";

interface Stage02ReceiverProps {
  expectedAnswer: string;
  onCorrectAnswer: () => void;
}

const TARGET_FREQUENCY = 9840.5;
const LOCK_DELAY = 3000;

type ReceiverStatus =
  | "idle"
  | "locking"
  | "playing"
  | "complete"
  | "error";

export default function Stage02Receiver({
  expectedAnswer,
  onCorrectAnswer,
}: Stage02ReceiverProps) {
  const [frequency, setFrequency] = useState(9835.0);
  const [status, setStatus] = useState<ReceiverStatus>("idle");
  const [countdown, setCountdown] = useState(3);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [hasHeardSignal, setHasHeardSignal] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isTargetFrequency = Math.abs(frequency - TARGET_FREQUENCY) < 0.001;

  function stopReceiver() {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }

  useEffect(() => {
    return () => stopReceiver();
  }, []);

  function handleFrequencyChange(value: number) {
    stopReceiver();

    setFrequency(value);
    setStatus("idle");
    setCountdown(3);
    setHasHeardSignal(false);
    setError("");
  }

  function handleLockFrequency() {
    stopReceiver();

    setStatus("locking");
    setCountdown(3);
    setError("");
    setHasHeardSignal(false);

    let remaining = 3;

    countdownRef.current = setInterval(() => {
      remaining -= 1;
      setCountdown(remaining);

      if (remaining <= 0 && countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    }, 1000);

    timerRef.current = setTimeout(async () => {
      const audio = audioRef.current;

      if (!audio) return;

      // Replace these files with your actual audio assets.
      audio.src = isTargetFrequency
        ? "/audio/intercept-02.mp3"
        : "/audio/static-noise.mp3";

      audio.load();

      try {
        await audio.play();
        setStatus("playing");
      } catch {
        setStatus("error");
        setError(
          "AUDIO UNAVAILABLE. CHECK THE RECEIVER'S AUDIO FILE."
        );
      }
    }, LOCK_DELAY);
  }

  function handleSubmit() {
    setError("");

    if (
      answer.trim().toUpperCase() !==
      expectedAnswer.trim().toUpperCase()
    ) {
      setError("INCORRECT RESPONSE. RE-EXAMINE THE TRANSMISSION.");
      return;
    }

    setStatus("complete");
    onCorrectAnswer();
  }

  function handleAudioEnded() {
    if (isTargetFrequency) {
      setHasHeardSignal(true);
      setStatus("idle");
    } else {
      setStatus("idle");
    }
  }

  return (
    <section className="space-y-6">
      {/* Receiver */}
      <div className="overflow-hidden border border-[#86B98A]/20 bg-[#0C100D]">
        <div className="flex items-center justify-between border-b border-[#86B98A]/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <Radio size={17} className="text-[#86B98A]" />
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
                FIELD RECEIVER
              </p>
              <p className="mt-1 text-[10px] tracking-widest text-[#69766C]">
                NODE RJR-04 // SECONDARY CHANNEL
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#86B98A]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#86B98A]" />
            POWER ON
          </span>
        </div>

        <div className="space-y-7 p-5 sm:p-7">
          {/* Frequency display */}
          <div className="border border-[#86B98A]/15 bg-[#080A09] p-5 text-center">
            <p className="mb-3 font-mono text-[10px] tracking-[0.25em] text-[#69766C]">
              CURRENT FREQUENCY
            </p>

            <div className="flex items-baseline justify-center gap-2">
              <span className="font-mono text-4xl font-semibold tracking-wider text-[#B8D6B9] sm:text-5xl">
                {frequency.toFixed(1)}
              </span>
              <span className="font-mono text-sm text-[#86B98A]">
                kHz
              </span>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <Signal
                size={13}
                className={
                  isTargetFrequency
                    ? "text-[#86B98A]"
                    : "text-[#69766C]"
                }
              />
              <span className="font-mono text-[10px] tracking-widest text-[#89968A]">
                {status === "locking"
                  ? "SYNCHRONIZING..."
                  : status === "playing"
                    ? "SIGNAL RECEIVED"
                    : status === "complete"
                      ? "TRANSMISSION VERIFIED"
                      : "STANDBY"}
              </span>
            </div>
          </div>

          {/* Dial controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-mono text-[10px] tracking-widest text-[#89968A]">
                FREQUENCY TUNING
              </label>
              <span className="font-mono text-[10px] text-[#69766C]">
                9830.0 — 9850.0
              </span>
            </div>

            <input
              type="range"
              min="9830"
              max="9850"
              step="0.1"
              value={frequency}
              onChange={(e) =>
                handleFrequencyChange(Number(e.target.value))
              }
              className="w-full cursor-pointer accent-[#86B98A]"
              aria-label="Tune receiver frequency"
            />

            <div className="flex items-center justify-between font-mono text-[10px] text-[#69766C]">
              <span>9830.0</span>
              <span>9840.0</span>
              <span>9850.0 kHz</span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center border border-[#86B98A]/20 bg-[#080A09] px-3">
                <input
                  type="number"
                  min="9830"
                  max="9850"
                  step="0.1"
                  value={frequency.toFixed(1)}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value >= 9830 && value <= 9850) {
                      handleFrequencyChange(value);
                    }
                  }}
                  className="w-full bg-transparent py-3 font-mono text-sm text-[#D5DED5] outline-none"
                  aria-label="Enter frequency manually"
                />
                <span className="font-mono text-xs text-[#69766C]">
                  kHz
                </span>
              </div>

              <button
                onClick={handleLockFrequency}
                disabled={status === "locking" || status === "playing"}
                className="flex items-center justify-center gap-2 border border-[#86B98A]/40 bg-[#86B98A]/10 px-6 py-3 font-mono text-xs tracking-widest text-[#B8D6B9] transition hover:bg-[#86B98A]/20 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "locking" ? (
                  <>
                    <Lock size={14} />
                    LOCKING ({countdown})
                  </>
                ) : (
                  <>
                    <Unlock size={14} />
                    LOCK FREQUENCY
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Receiver status */}
          <div className="flex items-start gap-3 border border-[#86B98A]/10 bg-[#101411] p-4">
            <AudioLines
              size={17}
              className="mt-0.5 shrink-0 text-[#86B98A]"
            />

            <div>
              <p className="font-mono text-[10px] tracking-widest text-[#D5DED5]">
                RECEIVER STATUS
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#89968A]">
                {status === "locking"
                  ? `Stabilizing frequency. Audio will begin in ${countdown} seconds.`
                  : status === "playing"
                    ? "Audio transmission is currently playing."
                    : status === "error"
                      ? error
                      : "Adjust the dial and lock a frequency to begin reception."}
              </p>
            </div>
          </div>

          <audio
            ref={audioRef}
            onEnded={handleAudioEnded}
            className="hidden"
          />
        </div>
      </div>

      {/* Answer terminal */}
      <div className="border border-[#86B98A]/20 bg-[#0C100D] p-5 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <Volume2 size={17} className="text-[#86B98A]" />
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#D5DED5]">
              ANALYST TERMINAL
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-widest text-[#69766C]">
              TRANSMISSION DECRYPTION
            </p>
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-[#89968A]">
          Recover the message from the intercepted transmission.
          Enter your finding below once the recording has been examined.
        </p>

        <input
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={!hasHeardSignal || status === "complete"}
          placeholder={
            hasHeardSignal
              ? "ENTER RECOVERED MESSAGE..."
              : "AWAITING TRANSMISSION..."
          }
          className="w-full border border-[#86B98A]/20 bg-[#080A09] px-4 py-4 font-mono text-sm tracking-wider text-[#D5DED5] outline-none placeholder:text-[#465248] focus:border-[#86B98A]/50 disabled:cursor-not-allowed disabled:opacity-40"
        />

        {error && status !== "error" && (
          <p className="mt-3 font-mono text-xs text-red-400">
            {error}
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!hasHeardSignal || !answer.trim() || status === "complete"}
          className="mt-4 flex w-full items-center justify-center gap-2 bg-[#86B98A] px-5 py-3 font-mono text-xs font-semibold tracking-widest text-[#080A09] transition hover:bg-[#A4CDA5] disabled:cursor-not-allowed disabled:opacity-30"
        >
          {status === "complete" ? (
            <>
              <CheckCircle2 size={15} />
              FINDING VERIFIED
            </>
          ) : (
            "SUBMIT FINDING"
          )}
        </button>
      </div>
    </section>
  );
}