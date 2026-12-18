"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LockKeyhole } from "lucide-react";
import { getCompletedStages, isStageUnlocked } from "./progress";

export default function StageAccessGuard({
  stage,
  children,
}: {
  stage: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const t = useTranslations("StageAccessGuard");

  const [allowed, setAllowed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const completed = getCompletedStages();
    const access = isStageUnlocked(stage, completed);

    setAllowed(access);
    setChecked(true);
  }, [stage]);

  if (!checked) return null;

  if (!allowed) {
    const previousStage = String(stage - 1).padStart(2, "0");

    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080A09] px-6 pt-18 text-[#D5DED5]">
        <div className="w-full max-w-md border border-[#B89559]/30 bg-[#0C100D] p-8 text-center">
          <LockKeyhole className="mx-auto mb-5 text-[#B89559]" size={30} />

          <p className="text-[10px] tracking-[0.3em] text-[#B89559]">
            {t("securityClearance")}
          </p>

          <h1 className="mt-4 text-2xl">
            {t("restrictedAccess")}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#89968A]">
            {t("completePreviousStage", { stage: previousStage })}
          </p>

          <button
            onClick={() =>
              router.replace("/investigation/signal-across-the-indus")
            }
            className="mt-7 border border-[#86B98A]/30 px-5 py-3 text-[10px] tracking-widest text-[#86B98A] hover:bg-[#86B98A]/10"
          >
            {t("returnToInvestigation")}
          </button>
        </div>
      </main>
    );
  }

  return children;
}